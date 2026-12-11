import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { AREAS } from '@/data/areas'
import { PATHS } from '@/data/tools'
import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { Step } from '@/data/types'
import { Tile } from '@/components/Tile'
import { Badge } from '@/components/Badge'
import { StepDetail } from '@/components/StepDetail'
import { AreaDetail } from '@/components/AreaDetail'
import { rich } from '@/lib/rich'
import { href, type Route } from '@/lib/router'

/** Below this width the track runs top to bottom. Keep in step with views.css. */
const VERTICAL = '(max-width: 999px)'

const area = (id: string) => AREAS.find((a) => a.id === id)!
const stepKey = (n: string) => `step-${n}`
const phaseKey = (p: string) => `phase-${p}`
const ASIDE = ['example', 'state'] as const

type Cell =
  | { kind: 'phase'; phase: Step['phase']; col: number; span: number; row: number }
  | { kind: 'step'; step: Step; col: number; row: number }
  | { kind: 'gate'; col: number; row: number }

/**
 * The track, derived from the data. Horizontally each step is a column; vertically each
 * cell is a row. Adding a step or moving the seam means editing data, never this.
 */
function buildTrack() {
  const cells: Cell[] = []
  const template: string[] = []
  let col = 1
  let row = 1
  for (const phase of PHASES) {
    const steps = STEPS.filter((s) => s.phase === phase)
    cells.push({ kind: 'phase', phase, col, span: steps.length, row: row++ })
    for (const step of steps) {
      cells.push({ kind: 'step', step, col: col++, row: row++ })
      template.push('minmax(0, 1fr)')
    }
    if (phase === MAP.gates.after) {
      cells.push({ kind: 'gate', col: col++, row: row++ })
      template.push('56px')
    }
  }
  const colOf = (n: string) => cells.find((c) => c.kind === 'step' && c.step.n === n)!.col
  const toolEnd = Math.max(...TOOL_STEPS.map(colOf)) + 1
  return { cells, rows: row - 1, template: template.join(' '), toolEnd }
}

const TRACK = buildTrack()

interface Box { l: number; t: number; r: number; b: number; cx: number; cy: number }
interface Wire { id: string; kind: 'track' | 'method' | 'tool' | 'leash'; d: string; touches: string[] }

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
  const [path, setPath] = useState<string | null>(null)
  const active = PATHS.find((p) => p.id === path)
  const off = (n: string) => !!active && active.steps.length > 0 && !active.steps.includes(n)

  const vertical = useMedia(VERTICAL)
  const canvas = useRef<HTMLDivElement>(null)
  const nodes = useRef(new Map<string, HTMLElement>())
  const [wires, setWires] = useState<Wire[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [hot, setHot] = useState<string | null>(null)
  const detail = useRef<HTMLElement>(null)
  const pendingFocus = useRef<string | null>(null)

  // Where you are. Levels 1 and 2 open on this canvas; the URL says which node is open.
  const currentStep = route.name === 'step' ? STEPS.find((s) => s.slug === route.slug) : undefined
  const currentArea = route.name === 'area' ? AREAS.find((a) => a.id === route.id) : undefined
  const currentHot = currentStep ? stepKey(currentStep.n) : currentArea ? hotOfArea(currentArea.id) : null
  const stepIndex = currentStep ? STEPS.indexOf(currentStep) : -1
  const routeKey = href(route)

  // Narrow: the detail opens inside the track, right under its node, and later rows move down.
  // Wide: it opens under the whole track. Areas without a node on the track open at the end.
  const anchorCell =
    route.name === 'map'
      ? undefined
      : TRACK.cells.find(
          (c) => (c.kind === 'step' && currentStep === c.step) || (c.kind === 'gate' && currentHot === 'gate'),
        )
  const anchorRow = anchorCell ? anchorCell.row : null
  const rowOf = (r: number) => (anchorRow !== null && r > anchorRow ? r + 1 : r)
  const rows = TRACK.rows + (anchorRow !== null ? 1 : 0)
  const detailRow = anchorRow !== null ? anchorRow + 1 : rows + 2

  const reg = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      if (el) nodes.current.set(key, el)
      else nodes.current.delete(key)
    },
    [],
  )

  const measure = useCallback(() => {
    const root = canvas.current
    if (!root) return
    const R = root.getBoundingClientRect()
    const box = (key: string): Box => {
      const r = nodes.current.get(key)!.getBoundingClientRect()
      const l = r.left - R.left
      const t = r.top - R.top
      return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 }
    }
    const out: Wire[] = []

    // Method drops into every phase.
    const m = box('method')
    for (const phase of PHASES) {
      const p = box(phaseKey(phase))
      out.push({
        id: `m-${phase}`,
        kind: 'method',
        d: vertical ? `M ${m.l} ${p.cy} H ${p.r}` : `M ${p.cx} ${m.b} V ${p.t}`,
        touches: ['method', ...STEPS.filter((s) => s.phase === phase).map((s) => stepKey(s.n))],
      })
    }

    // Tooling rises into the tool-dependent steps, and only those.
    const tl = box('tooling')
    for (const n of TOOL_STEPS) {
      const s = box(stepKey(n))
      out.push({
        id: `t-${n}`,
        kind: 'tool',
        d: vertical ? `M ${tl.r} ${s.cy} H ${s.l}` : `M ${s.cx} ${tl.t} V ${s.b}`,
        touches: ['tooling', stepKey(n)],
      })
    }

    // The track itself, one segment per pair so a hover can light just its neighbours.
    STEPS.slice(1).forEach((step, i) => {
      const prev = STEPS[i]
      const a = box(stepKey(prev.n))
      const b = box(stepKey(step.n))
      const seam = prev.phase === MAP.gates.after && step.phase !== prev.phase
      out.push({
        id: `k-${prev.n}`,
        kind: 'track',
        d: vertical ? `M ${a.cx} ${a.b} V ${b.t}` : `M ${a.r} ${a.cy} H ${b.l}`,
        touches: [stepKey(prev.n), stepKey(step.n), ...(seam ? ['gate'] : [])],
      })
    })

    // Example and State hang off the end of the track.
    const last = box(stepKey(STEPS[STEPS.length - 1].n))
    for (const id of ASIDE) {
      const c = box(id)
      out.push({
        id: `l-${id}`,
        kind: 'leash',
        d: `M ${last.cx} ${last.b} V ${c.t - 20} C ${last.cx} ${c.t - 8}, ${c.cx} ${c.t - 12}, ${c.cx} ${c.t}`,
        touches: [id, stepKey(STEPS[STEPS.length - 1].n)],
      })
    }

    setWires(out)
    setSize({ w: R.width, h: R.height })
  }, [vertical])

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
  // Then bring the detail into view only as far as it needs to come.
  useLayoutEffect(() => {
    measure()
    const key = pendingFocus.current
    pendingFocus.current = null
    if (key) canvas.current?.querySelector<HTMLElement>(`[data-hot="${key}"]`)?.focus({ preventScroll: true })
    if (route.name === 'map' || !detail.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    detail.current.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' })
    // Runs once per route on purpose: everything else it reads follows from the route.
  }, [routeKey]) // eslint-disable-line react-hooks/exhaustive-deps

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

  // Left and right move along the track; Escape closes the detail.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'Escape') {
        if (route.name !== 'map') window.location.hash = '#/'
        return
      }
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      const last = STEPS.length - 1
      const to =
        e.key === 'ArrowRight'
          ? stepIndex < 0 ? 0 : Math.min(stepIndex + 1, last)
          : stepIndex < 0 ? last : Math.max(stepIndex - 1, 0)
      if (to === stepIndex) return
      e.preventDefault()
      if (canvas.current?.contains(document.activeElement)) pendingFocus.current = stepKey(STEPS[to].n)
      window.location.hash = `#/step/${STEPS[to].slug}`
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route.name, stepIndex])

  const pick = (target: EventTarget | null) =>
    setHot((target as HTMLElement | null)?.closest<HTMLElement>('[data-hot]')?.dataset.hot ?? null)

  const canvasStyle = {
    '--cols': TRACK.template,
    '--rows': rows,
    '--tool-end': TRACK.toolEnd,
    '--aside-row': rows + 1,
  } as CSSProperties

  const here = (key: string) => (currentHot === key ? ('page' as const) : undefined)

  const detailEl =
    route.name === 'map' ? null : (
      <section
        key="detail"
        ref={detail}
        className="cv-detail"
        aria-labelledby="detail-title"
        style={{ '--r': detailRow } as CSSProperties}
      >
        {keyboard && <p className="keys">{MAP.detail.keys}</p>}
        {currentStep ? (
          <StepDetail step={currentStep} />
        ) : currentArea ? (
          <AreaDetail area={currentArea} />
        ) : (
          <p className="lede" id="detail-title">{MAP.detail.notFound}</p>
        )}
      </section>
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
          className="cv-gate"
          href={`#/area/${gates.id}`}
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
        className={`cv-step${off(s.n) ? ' off' : ''}`}
        href={`#/step/${s.slug}`}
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

  const method = area('method')
  const tooling = area('tooling')
  const gates = area('gates')

  return (
    <main className="page">
      <header className="hero compact">
        <div className="eyebrow"><span>{MAP.eyebrow}</span><Badge>{MAP.badge}</Badge></div>
        <h1>{MAP.title}</h1>
        <p className="lede">{MAP.lede}</p>
      </header>

      <h2 className="sh">{MAP.mapHeading}</h2>
      <p className="hint">{MAP.hint}</p>

      <div
        ref={canvas}
        className={`canvas${hot ? ' has-hot' : ''}${currentArea?.id === 'procedure' ? ' on-procedure' : ''}`}
        style={canvasStyle}
        onPointerOver={(e) => pick(e.target)}
        onPointerLeave={() => setHot(null)}
        onFocus={(e) => pick(e.target)}
        onBlur={() => setHot(null)}
      >
        <svg className="wires" width={size.w} height={size.h} aria-hidden="true">
          {wires.map((w) => (
            <path
              key={w.id}
              data-w={w.id}
              d={w.d}
              className={`wire ${w.kind}${hot && w.touches.includes(hot) ? ' lit' : ''}`}
            />
          ))}
        </svg>

        <a ref={reg('method')} className="band cv-method" href={`#/area/${method.id}`} data-hot="method" aria-current={here('method')}>
          <Tile icon={method.icon} accent={method.accent} size={40} />
          <b>{method.title}</b>
          <span className="blurb">{MAP.method.blurb}</span>
          {here('method') && <Badge tone="purple">{MAP.detail.here}</Badge>}
        </a>

        {TRACK.cells.map((c) => {
          const cell = renderCell(c)
          return vertical && c === anchorCell && detailEl ? [cell, detailEl] : cell
        })}

        <a ref={reg('tooling')} className="band cv-tooling" href={`#/area/${tooling.id}`} data-hot="tooling" aria-current={here('tooling')}>
          <Tile icon={tooling.icon} accent={tooling.accent} size={40} />
          <b>{tooling.title}</b>
          <span className="blurb">{MAP.tooling.blurb}</span>
          {here('tooling') && <Badge tone="purple">{MAP.detail.here}</Badge>}
        </a>

        <div className="cv-aside">
          {ASIDE.map((id) => {
            const a = area(id)
            return (
              <a key={id} ref={reg(id)} className="chip" href={`#/area/${a.id}`} data-hot={id} title={a.blurb} aria-current={here(id)}>
                <Tile icon={a.icon} accent={a.accent} size={27} />
                <span>{a.title}</span>
                <span className="vh">: {a.blurb}</span>
                {here(id) && <Badge tone="purple">{MAP.detail.here}</Badge>}
              </a>
            )
          })}
        </div>

        {!(vertical && anchorCell) && detailEl}
      </div>

      <h2 className="sh">{MAP.pathsHeading}</h2>
      <div className="paths">
        {PATHS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={path === p.id}
            onClick={() => setPath(path === p.id ? null : p.id)}
          >
            <b>{p.label}</b>
            <span>{p.sub}</span>
          </button>
        ))}
      </div>
      {active && <p className="guidance">{active.guidance}</p>}

      <section className="short">
        <h2>{MAP.shortHeading}</h2>
        <ol>{MAP.short.map((s, i) => <li key={i}>{rich(s)}</li>)}</ol>
      </section>
    </main>
  )
}
