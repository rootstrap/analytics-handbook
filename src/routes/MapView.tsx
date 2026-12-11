import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { AREAS } from '@/data/areas'
import { PATHS } from '@/data/tools'
import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { PathOption, Step } from '@/data/types'
import { Tile } from '@/components/Tile'
import { Badge } from '@/components/Badge'
import { StepDetail } from '@/components/StepDetail'
import { AreaDetail } from '@/components/AreaDetail'
import { rich } from '@/lib/rich'
import { href, type Route } from '@/lib/router'

/**
 * Below this width the track runs top to bottom and details open inside it. From this width
 * up, an open detail collapses the track into the rail at its side. Keep in step with views.css.
 */
const VERTICAL = '(max-width: 999px)'
const REDUCED = '(prefers-reduced-motion: reduce)'
/** The design system's one motion: --dur and --ease in tokens.css. */
const DUR = 240
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

const area = (id: string) => AREAS.find((a) => a.id === id)!
const stepKey = (n: string) => `step-${n}`
const phaseKey = (p: string) => `phase-${p}`
const ASIDE = ['example', 'state'] as const
const SEAM = PHASES.indexOf(MAP.gates.after)
const phaseOf = (s: Step) => PHASES.indexOf(s.phase)
const needsToolWire = (s: Step) => (TOOL_STEPS as readonly string[]).includes(s.n)

type Cell =
  | { kind: 'phase'; phase: Step['phase']; col: number; span: number; row: number }
  | { kind: 'step'; step: Step; col: number; row: number }
  | { kind: 'gate'; col: number; row: number }

/**
 * The track, derived from the data: the whole procedure, or only the steps of a path.
 * Horizontally each step is a column, between two flexible gutters so a short track sits in
 * the middle; vertically each cell is a row. The gate barrier is always drawn on the seam.
 */
function buildTrack(sequence: readonly Step[]) {
  const cells: Cell[] = []
  const template = ['minmax(0, 1fr)']
  let col = 2
  let row = 1
  PHASES.forEach((phase, i) => {
    const steps = sequence.filter((s) => s.phase === phase)
    if (steps.length) {
      cells.push({ kind: 'phase', phase, col, span: steps.length, row: row++ })
      for (const step of steps) {
        cells.push({ kind: 'step', step, col: col++, row: row++ })
        template.push('minmax(0, 160px)')
      }
    }
    if (i === SEAM) {
      cells.push({ kind: 'gate', col: col++, row: row++ })
      template.push('56px')
    }
  })
  template.push('minmax(0, 1fr)')
  const toolCols = cells.flatMap((c) => (c.kind === 'step' && needsToolWire(c.step) ? [c.col] : []))
  return {
    cells,
    sequence,
    rows: row - 1,
    template: template.join(' '),
    /** Where the Tooling band ends on the wide canvas, or null when no step here needs a tool. */
    toolEnd: toolCols.length ? Math.max(...toolCols) + 1 : null,
  }
}

type Track = ReturnType<typeof buildTrack>
const FULL = buildTrack(STEPS)
const PATH_TRACKS = new Map<string, Track>()
function trackFor(path: PathOption, steps: Step[]) {
  if (!PATH_TRACKS.has(path.id)) PATH_TRACKS.set(path.id, buildTrack(steps))
  return PATH_TRACKS.get(path.id)!
}

interface Box { l: number; t: number; r: number; b: number; cx: number; cy: number }
interface Wire {
  id: string
  kind: 'track' | 'method' | 'tool' | 'leash'
  d: string
  touches: string[]
  /** New after a rebuild of the track: fades in once. */
  enter?: boolean
}

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

/** The node that stands for an area on the canvas. Procedure is the track itself. */
const hotOfArea = (id: string) => (id === 'gates' ? 'gate' : id)

export function MapView({ route }: { route: Route }) {
  const vertical = useMedia(VERTICAL)
  const reduced = useMedia(REDUCED)
  // Connectors draw in once, on first paint. Later re-measures (fonts arriving, resizes)
  // only move them: pathLength="1" keeps the dash normalised, so a move mid-draw keeps its
  // progress, and once the class is gone there is no dash left to animate.
  const [drawing, setDrawing] = useState(true)
  const wireIds = useRef<Set<string> | null>(null)
  const enterUntil = useRef(new Map<string, number>())
  const canvas = useRef<HTMLDivElement>(null)
  const nodes = useRef(new Map<string, HTMLElement>())
  const [wires, setWires] = useState<Wire[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })
  const stage = useRef<HTMLDivElement>(null)
  const [hot, setHot] = useState<string | null>(null)
  const detail = useRef<HTMLElement>(null)
  const pendingFocus = useRef<string | null>(null)

  // The path, from the URL. A path with steps rebuilds the track to them; a path without
  // steps opens its area and leaves the track whole.
  const named = PATHS.find((p) => p.id === route.path)
  const namedSteps = named && named.steps.length ? STEPS.filter((s) => named.steps.includes(s.n)) : null
  // A link to a step that is not on its path drops the path: the step shows on the whole
  // track, and the URL is corrected so no path button stays pressed over a full track.
  const linkedStep = route.name === 'step' ? STEPS.find((s) => s.slug === route.slug) : undefined
  const offPath = !!namedSteps && !!linkedStep && !namedSteps.includes(linkedStep)
  const path = offPath ? undefined : named
  const pathSteps = offPath ? null : namedSteps
  const strayPath = !!route.path && !path
  useEffect(() => {
    if (strayPath) window.location.replace(href({ ...route, path: undefined }))
  }, [strayPath, route])

  // What is open. A path entered on its own (#/path/verifying) opens at its start;
  // #/path/verifying/track is the rebuilt track with nothing open.
  const open: Route =
    route.name !== 'map' || !path || route.closed
      ? route
      : pathSteps
        ? { name: 'step', slug: pathSteps[0].slug, path: path.id }
        : path.areas.length
          ? { name: 'area', id: path.areas[0], path: path.id }
          : route
  const currentStep = open.name === 'step' ? STEPS.find((s) => s.slug === open.slug) : undefined
  const currentArea = open.name === 'area' ? AREAS.find((a) => a.id === open.id) : undefined
  const currentHot = currentStep ? stepKey(currentStep.n) : currentArea ? hotOfArea(currentArea.id) : null

  const track = path && pathSteps ? trackFor(path, pathSteps) : FULL
  /**
   * A path that rebuilds the track also lights its areas and dims the rest. A path with no
   * steps is a recommendation, not a filter: everything stays lit.
   */
  const lit = (areaId: string) => !path || !pathSteps || path.areas.includes(areaId)
  const wireMuted = (w: Wire) =>
    w.kind === 'method' ? !lit('method') : w.kind === 'tool' ? !lit('tooling') : w.kind === 'leash' ? !lit(w.touches[0]) : false
  const sequence = track.sequence

  // The track on screen lags the one asked for by one beat when steps have to leave: they
  // fade out first, then the track rebuilds and any steps that arrive fade in.
  const [shown, setShown] = useState(track)
  const [leaving, setLeaving] = useState<Set<string> | null>(null)
  const entering = useRef(new Set<string>())
  useEffect(() => {
    if (track === shown) return
    const next = new Set(track.sequence.map((s) => s.n))
    const prev = new Set(shown.sequence.map((s) => s.n))
    const rebuild = () => {
      entering.current = reduced ? new Set() : new Set([...next].filter((n) => !prev.has(n)))
      setLeaving(null)
      setShown(track)
    }
    const out = [...prev].filter((n) => !next.has(n))
    if (reduced || !out.length) return rebuild()
    setLeaving(new Set(out))
    const t = window.setTimeout(rebuild, DUR)
    return () => window.clearTimeout(t)
  }, [track, shown, reduced])
  const stepIndex = currentStep ? sequence.indexOf(currentStep) : -1
  // Wide, an open detail collapses the track into a rail at its side: the rail stays put and
  // the detail beside it is what scrolls. Back on the map, the rail opens into the track again.
  const railed = !vertical && open.name !== 'map'
  const wasRailed = useRef(false)
  useEffect(() => {
    if (railed || !drawing) return
    const t = window.setTimeout(() => setDrawing(false), DUR + 80)
    return () => window.clearTimeout(t)
  }, [railed, drawing])
  const routeKey = href(route)
  /** Links on the canvas keep the path while one is chosen. */
  const link = (r: Route) => href({ ...r, path: path?.id })
  /** Closing the detail keeps the path; closing again (from the track) leaves it. */
  const closeHref = path ? href({ name: 'map', closed: true, path: path.id }) : '#/'

  // Narrow: the detail opens inside the track, right under its node, and later rows move down.
  // Wide: it opens under the whole track. Areas without a node on the track open at the end.
  const anchorCell =
    open.name === 'map'
      ? undefined
      : shown.cells.find(
          (c) => (c.kind === 'step' && currentStep === c.step) || (c.kind === 'gate' && currentHot === 'gate'),
        )
  const anchorRow = anchorCell ? anchorCell.row : null
  const rowOf = (r: number) => (anchorRow !== null && r > anchorRow ? r + 1 : r)
  const rows = shown.rows + (anchorRow !== null ? 1 : 0)
  const detailRow = anchorRow !== null ? anchorRow + 1 : rows + 2
  // Narrow, the open detail cuts the side bands in two; their labels go in the longer piece.
  const bandsLow = anchorRow !== null && rows - anchorRow > anchorRow

  const reg = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      if (el) nodes.current.set(key, el)
      else nodes.current.delete(key)
    },
    [],
  )

  const measure: () => void = useCallback(() => {
    const root = canvas.current
    if (!root) return
    const R = root.getBoundingClientRect()
    const box = (key: string): Box => {
      const r = nodes.current.get(key)!.getBoundingClientRect()
      const l = r.left - R.left
      const t = r.top - R.top
      return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 }
    }
    const seq = shown.sequence
    const out: Wire[] = []

    // Method drops into every phase on the track.
    const m = box('method')
    for (const c of shown.cells) {
      if (c.kind !== 'phase') continue
      const p = box(phaseKey(c.phase))
      out.push({
        id: `m-${c.phase}`,
        kind: 'method',
        d: vertical ? `M ${m.l} ${p.cy} H ${p.r}` : `M ${p.cx} ${m.b} V ${p.t}`,
        touches: ['method', ...seq.filter((s) => s.phase === c.phase).map((s) => stepKey(s.n))],
      })
    }

    // Tooling rises into the tool-dependent steps on the track, and only those.
    const tl = box('tooling')
    for (const step of seq.filter(needsToolWire)) {
      const s = box(stepKey(step.n))
      out.push({
        id: `t-${step.n}`,
        kind: 'tool',
        d: vertical ? `M ${tl.r} ${s.cy} H ${s.l}` : `M ${s.cx} ${tl.t} V ${s.b}`,
        touches: ['tooling', stepKey(step.n)],
      })
    }

    // The track itself, one segment per pair so a hover can light just its neighbours.
    seq.slice(1).forEach((step, i) => {
      const prev = seq[i]
      const a = box(stepKey(prev.n))
      const b = box(stepKey(step.n))
      const seam = phaseOf(prev) <= SEAM && phaseOf(step) > SEAM
      out.push({
        id: `k-${prev.n}`,
        kind: 'track',
        d: vertical ? `M ${a.cx} ${a.b} V ${b.t}` : `M ${a.r} ${a.cy} H ${b.l}`,
        touches: [stepKey(prev.n), stepKey(step.n), ...(seam ? ['gate'] : [])],
      })
    })

    // Example and State hang off the end of the track.
    const lastStep = seq[seq.length - 1]
    const last = box(stepKey(lastStep.n))
    for (const id of ASIDE) {
      const c = box(id)
      out.push({
        id: `l-${id}`,
        kind: 'leash',
        d: `M ${last.cx} ${last.b} V ${c.t - 20} C ${last.cx} ${c.t - 8}, ${c.cx} ${c.t - 12}, ${c.cx} ${c.t}`,
        touches: [id, stepKey(lastStep.n)],
      })
    }

    // Wires that a rebuild brings in fade in; the first paint draws instead.
    const now = performance.now()
    const before = wireIds.current
    for (const w of out) {
      if (before && !before.has(w.id) && !window.matchMedia(REDUCED).matches) enterUntil.current.set(w.id, now + DUR)
      w.enter = (enterUntil.current.get(w.id) ?? 0) > now
    }
    wireIds.current = new Set(out.map((w) => w.id))
    setWires(out)
    // Once their fade is over, arriving wires drop the class.
    if (out.some((w) => w.enter)) window.setTimeout(measure, DUR + 20)
    setSize({ w: R.width, h: R.height })
    // railed is here so the observers below re-attach when the track comes back from the rail.
  }, [vertical, shown, railed]) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    measure()
    // Re-measure whenever the layout can move under the wires: the container resizing (which
    // includes crossing the breakpoint where the canvas turns), any node reflowing, and the
    // web fonts arriving after first paint and re-wrapping the labels.
    const ro = new ResizeObserver(measure)
    if (canvas.current) ro.observe(canvas.current)
    nodes.current.forEach((el) => ro.observe(el))
    let alive = true
    const onFonts = () => alive && measure()
    document.fonts?.ready.then(onFonts)
    document.fonts?.addEventListener('loadingdone', onFonts)
    return () => {
      alive = false
      ro.disconnect()
      document.fonts?.removeEventListener('loadingdone', onFonts)
    }
  }, [measure])

  // Opening, moving or closing the detail can move nodes without resizing any of them.
  // Then bring the right thing into view. Wide with a detail open, the rail and the detail
  // start at the top of the screen, so every new detail is read from its first line. Back on
  // the map from the rail, the track comes into view. Narrow, the detail opens inside the
  // track and comes only as far as it needs to.
  useLayoutEffect(() => {
    measure()
    const key = pendingFocus.current
    pendingFocus.current = null
    if (key) stage.current?.querySelector<HTMLElement>(`[data-hot="${key}"]`)?.focus({ preventScroll: true })
    const behavior = window.matchMedia(REDUCED).matches ? 'auto' : 'smooth'
    const back = wasRailed.current && !railed
    wasRailed.current = railed
    if (railed) stage.current?.scrollIntoView({ block: 'start', behavior })
    else if (back) canvas.current?.scrollIntoView({ block: 'nearest', behavior })
    else if (open.name !== 'map') detail.current?.scrollIntoView({ block: 'nearest', behavior })
    // Runs once per route on purpose: everything else it reads follows from the route.
  }, [routeKey, railed]) // eslint-disable-line react-hooks/exhaustive-deps

  // When the open node changes, the detail cross-fades and shifts 8px: along the track when
  // moving between steps (forward from the right, back from the left), up otherwise. The
  // outgoing content is a clone of the last one shown, inert and without ids.
  const detailBody = useRef<HTMLDivElement>(null)
  const lastBody = useRef<{ key: string; order: number; node: HTMLElement } | null>(null)
  const detailKey = open.name === 'map' ? null : currentHot ?? routeKey
  useLayoutEffect(() => {
    const body = detailBody.current
    if (!body || !detailKey) {
      lastBody.current = null
      return
    }
    const order = currentStep ? STEPS.indexOf(currentStep) : -1
    const prev = lastBody.current
    if (prev?.key !== detailKey && !window.matchMedia(REDUCED).matches) {
      const dx = prev && prev.order >= 0 && order >= 0 ? Math.sign(order - prev.order) * 8 : 0
      const from = dx ? `translateX(${dx}px)` : 'translateY(8px)'
      body.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: DUR, easing: EASE })
      if (prev) {
        const ghost = prev.node
        ghost.classList.add('dghost')
        ghost.style.top = `${body.offsetTop}px`
        body.parentElement!.appendChild(ghost)
        const to = dx ? `translateX(${-dx}px)` : 'translateY(-8px)'
        ghost
          .animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: to }], { duration: DUR, easing: EASE, fill: 'forwards' })
          .finished.finally(() => ghost.remove())
      }
    }
    if (prev?.key !== detailKey) {
      const clone = body.cloneNode(true) as HTMLElement
      clone.removeAttribute('class')
      clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
      clone.setAttribute('aria-hidden', 'true')
      clone.inert = true
      lastBody.current = { key: detailKey, order, node: clone }
    }
  }, [detailKey]) // eslint-disable-line react-hooks/exhaustive-deps

  // The keyboard hint is earned: it appears once someone has pressed Tab or an arrow.
  const [keyboard, setKeyboard] = useState(false)
  useEffect(() => {
    if (keyboard) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') setKeyboard(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [keyboard])

  // Left and right move along the track as it stands; Escape closes the detail and the path.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'Escape') {
        if (open.name !== 'map') window.location.hash = closeHref
        else if (path) window.location.hash = '#/'
        return
      }
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      const last = sequence.length - 1
      const to =
        e.key === 'ArrowRight'
          ? stepIndex < 0 ? 0 : Math.min(stepIndex + 1, last)
          : stepIndex < 0 ? last : Math.max(stepIndex - 1, 0)
      if (to === stepIndex) return
      e.preventDefault()
      if (document.activeElement?.closest('.canvas, .rail')) pendingFocus.current = stepKey(sequence[to].n)
      window.location.hash = link({ name: 'step', slug: sequence[to].slug })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open.name, path, sequence, stepIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  /** Choosing a path rebuilds the track; choosing it again restores the whole one. */
  const choose = (p: PathOption) => {
    if (route.path === p.id) {
      window.location.hash = href(open.name === 'map' ? { name: 'map' } : { ...open, path: undefined })
    } else {
      window.location.hash = href({ name: 'map', path: p.id })
    }
  }

  const pick = (target: EventTarget | null) =>
    setHot((target as HTMLElement | null)?.closest<HTMLElement>('[data-hot]')?.dataset.hot ?? null)

  const canvasStyle = {
    '--cols': shown.template,
    '--rows': rows,
    '--tool-end': shown.toolEnd ?? -1,
    '--aside-row': rows + 1,
  } as CSSProperties

  const here = (key: string) => (currentHot === key ? ('page' as const) : undefined)

  const method = area('method')
  const tooling = area('tooling')
  const gates = area('gates')

  const detailEl =
    open.name === 'map' ? null : (
      <section
        key="detail"
        ref={detail}
        className="cv-detail"
        aria-labelledby="detail-title"
        style={{ '--r': detailRow } as CSSProperties}
      >
        {keyboard && <p className="keys">{MAP.detail.keys}</p>}
        <div className="dbody" ref={detailBody}>
          {currentStep ? (
            <StepDetail
              step={currentStep}
              sequence={sequence}
              link={(s) => link({ name: 'step', slug: s.slug })}
              close={closeHref}
            />
          ) : currentArea ? (
            <AreaDetail area={currentArea} close={closeHref} />
          ) : (
            <p className="lede" id="detail-title">{MAP.detail.notFound}</p>
          )}
        </div>
      </section>
    )

  // The rail: the same track, collapsed to a column beside the open detail. Method sits above
  // it and Tooling below, compact. The line runs from the first station to the last.
  const railRows = shown.cells
  const firstStep = railRows.findIndex((c) => c.kind === 'step')
  const lastStep = railRows.length - 1 - [...railRows].reverse().findIndex((c) => c.kind === 'step')
  const lineOf = (i: number) =>
    firstStep === lastStep || i < firstStep || i > lastStep ? '' : i === firstStep ? ' from' : i === lastStep ? ' to' : ' through'
  const railBand = (a: typeof method, cls: string) => (
    <a
      className={`r-band ${cls}${lit(a.id) ? '' : ' muted'}`}
      href={link({ name: 'area', id: a.id })}
      data-hot={a.id}
      aria-current={here(a.id)}
    >
      <Tile icon={a.icon} accent={a.accent} size={24} />
      <b>{a.title}</b>
    </a>
  )
  const railEl = (
    <nav className={`rail${currentArea?.id === 'procedure' ? ' on-procedure' : ''}`} aria-label={MAP.mapHeading}>
      {railBand(method, 'r-method')}
      <div className="r-track">
        {railRows.map((c, i) => {
          if (c.kind === 'phase') {
            return <span key={c.phase} className={`r-phase${lineOf(i)}`}>{c.phase}</span>
          }
          if (c.kind === 'gate') {
            return (
              <a
                key="gate"
                className={`r-gate${lineOf(i)}${lit('gates') ? '' : ' muted'}`}
                href={link({ name: 'area', id: gates.id })}
                data-hot="gate"
                aria-current={here('gate')}
              >
                <i className="bar" aria-hidden="true" />
                <Tile icon={gates.icon} accent={gates.accent} size={24} />
                <span className="lbl" aria-hidden="true">{MAP.gates.label}</span>
                <span className="vh">{MAP.gates.sr}</span>
              </a>
            )
          }
          const st = c.step
          return (
            <a
              key={st.n}
              className={`r-step${lineOf(i)}${leaving?.has(st.n) ? ' leaving' : ''}${entering.current.has(st.n) ? ' entering' : ''}`}
              aria-hidden={leaving?.has(st.n) || undefined}
              tabIndex={leaving?.has(st.n) ? -1 : undefined}
              href={link({ name: 'step', slug: st.slug })}
              data-hot={stepKey(st.n)}
              aria-current={currentStep === st ? 'step' : undefined}
              title={st.title}
            >
              <span className="dot">{st.n}</span>
              <span className="lbl">{st.short}</span>
              <span className="vh">
                , {st.title}{st.needsTool ? `, ${MAP.needsTool}` : ''}
              </span>
            </a>
          )
        })}
      </div>
      {railBand(tooling, 'r-tooling')}
    </nav>
  )

  const renderCell = (c: Cell) => {
    if (c.kind === 'phase') {
      return (
        <span
          key={c.phase}
          ref={reg(phaseKey(c.phase))}
          className="cv-phase"
          style={{ '--c': `${c.col} / span ${c.span}`, '--r': rowOf(c.row) } as CSSProperties}
        >
          {c.phase}
        </span>
      )
    }
    if (c.kind === 'gate') {
      return (
        <a
          key="gate"
          className={`cv-gate${lit('gates') ? '' : ' muted'}`}
          href={link({ name: 'area', id: gates.id })}
          data-hot="gate"
          aria-current={here('gate')}
          style={{ '--c': c.col, '--r': rowOf(c.row) } as CSSProperties}
        >
          <i className="bar" aria-hidden="true" />
          <span className="lbl" aria-hidden="true">{MAP.gates.label}</span>
          <Tile icon={gates.icon} accent={gates.accent} size={40} />
          <span className="vh">{MAP.gates.sr}</span>
        </a>
      )
    }
    const s = c.step
    return (
      <a
        key={s.n}
        className={`cv-step${leaving?.has(s.n) ? ' leaving' : ''}${entering.current.has(s.n) ? ' entering' : ''}`}
        aria-hidden={leaving?.has(s.n) || undefined}
        tabIndex={leaving?.has(s.n) ? -1 : undefined}
        href={link({ name: 'step', slug: s.slug })}
        data-hot={stepKey(s.n)}
        aria-current={currentStep === s ? 'step' : undefined}
        title={s.title}
        style={{ '--c': c.col, '--r': rowOf(c.row) } as CSSProperties}
      >
        <span ref={reg(stepKey(s.n))} className="dot">{s.n}</span>
        <span className="lbl">{s.short}</span>
        <span className="vh">
          , {s.title}{s.needsTool ? `, ${MAP.needsTool}` : ''}
        </span>
      </a>
    )
  }

  return (
    <main className="page">
      <header className="hero compact">
        <div className="eyebrow"><span>{MAP.eyebrow}</span><Badge>{MAP.badge}</Badge></div>
        <h1>{MAP.title}</h1>
        <p className="lede">{MAP.lede}</p>
      </header>

      <h2 className="sh">{MAP.mapHeading}</h2>
      <p className="hint">{MAP.hint}</p>

      <div ref={stage} className={`stage${railed ? ' railed' : ''}`}>
        {railed ? railEl : (
          <div
            ref={canvas}
            className={`canvas${hot ? ' has-hot' : ''}${currentArea?.id === 'procedure' ? ' on-procedure' : ''}${bandsLow ? ' bands-low' : ''}${wasRailed.current ? ' unrail' : ''}`}
            style={canvasStyle}
            onPointerOver={(e) => pick(e.target)}
            onPointerLeave={() => setHot(null)}
            onFocus={(e) => pick(e.target)}
            onBlur={() => setHot(null)}
          >
            <svg className={`wires${drawing ? ' drawing' : ''}`} width={size.w} height={size.h} aria-hidden="true">
              {wires.map((w) => (
                <path
                  key={w.id}
                  data-w={w.id}
                  d={w.d}
                  pathLength={w.kind === 'leash' ? undefined : 1}
                  className={[
                    'wire',
                    w.kind,
                    hot && w.touches.includes(hot) ? 'lit' : '',
                    wireMuted(w) ? 'muted' : '',
                    leaving && w.touches.some((t) => leaving.has(t.slice(5))) ? 'leaving' : '',
                    w.enter ? 'enter' : '',
                  ].filter(Boolean).join(' ')}
                />
              ))}
            </svg>

            <a ref={reg('method')} className={`band cv-method${lit('method') ? '' : ' muted'}`} href={link({ name: 'area', id: method.id })} data-hot="method" aria-current={here('method')}>
              <Tile icon={method.icon} accent={method.accent} size={40} />
              <b>{method.title}</b>
              <span className="blurb">{MAP.method.blurb}</span>
              {here('method') && <Badge tone="purple">{MAP.detail.here}</Badge>}
            </a>

            {shown.cells.map((c) => {
              const cell = renderCell(c)
              return vertical && c === anchorCell && detailEl ? [cell, detailEl] : cell
            })}

            <a
              ref={reg('tooling')}
              className={`band cv-tooling${lit('tooling') ? '' : ' muted'}`}
              href={link({ name: 'area', id: tooling.id })}
              data-hot="tooling"
              aria-current={here('tooling')}
            >
              <Tile icon={tooling.icon} accent={tooling.accent} size={40} />
              <b>{tooling.title}</b>
              <span className="blurb">{MAP.tooling.blurb}</span>
              {here('tooling') && <Badge tone="purple">{MAP.detail.here}</Badge>}
            </a>

            <div className="cv-aside">
              {ASIDE.map((id) => {
                const a = area(id)
                return (
                  <a key={id} ref={reg(id)} className={`chip${lit(id) ? '' : ' muted'}`} href={link({ name: 'area', id: a.id })} data-hot={id} title={a.blurb} aria-current={here(id)}>
                    <Tile icon={a.icon} accent={a.accent} size={27} />
                    <span>{a.title}</span>
                    <span className="vh">: {a.blurb}</span>
                    {here(id) && <Badge tone="purple">{MAP.detail.here}</Badge>}
                  </a>
                )
              })}
            </div>
          </div>
          )}

        {!(vertical && anchorCell) && detailEl}
      </div>

      <h2 className="sh">{MAP.pathsHeading}</h2>
      <div className="paths">
        {PATHS.map((p) => (
          <button key={p.id} type="button" aria-pressed={route.path === p.id} onClick={() => choose(p)}>
            <b>{p.label}</b>
            <span>{p.sub}</span>
          </button>
        ))}
      </div>
      {path && <p className="guidance">{path.guidance}</p>}

      <section className="short">
        <h2>{MAP.shortHeading}</h2>
        <ol>{MAP.short.map((s, i) => <li key={i}>{rich(s)}</li>)}</ol>
      </section>
    </main>
  )
}
