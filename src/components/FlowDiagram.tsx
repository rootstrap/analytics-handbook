import type { CSSProperties } from 'react'
import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { L, Step } from '@/data/types'
import { href } from '@/lib/router'
import { t } from '@/lib/i18n'
import { rich } from '@/lib/rich'

const F = MAP.flow
const at = (n: string) => STEPS.findIndex((s) => s.n === n)
const isTool = (s: Step) => (TOOL_STEPS as readonly string[]).includes(s.n)
const range = (from: string, to: string) => (from === to ? from : `${from} – ${to}`)

/**
 * The whole procedure at a glance, on the landing: the phases, who produces each step, the
 * eleven steps on one track with the gates across it, and the state the contract is in along
 * the way. Everything is read from steps.ts, so a renamed or moved step redraws itself.
 * Where the stage is too narrow for eleven columns, the same story is told stacked.
 */
export function FlowDiagram({ path, g }: { path?: string; g: (l: L) => string }) {
  const gate = at(MAP.gates.after) + 1 // columns before the barrier
  const link = (s: Step) => href({ name: 'step', slug: s.slug, path })
  const phases = PHASES.map((ph) => {
    const steps = STEPS.filter((s) => s.phase === ph)
    return { ph, steps, start: at(steps[0].n) }
  })
  const gateLabel = `${t(MAP.gates.label)} · ${t(MAP.dock.gatesNote)}`

  return (
    <section className="fd" aria-labelledby="fd-title">
      <h2 className="sh" id="fd-title">{t(F.heading)}</h2>

      {/* wide: eleven columns */}
      <div className="fd-wide" style={{ '--n': STEPS.length, '--gate': gate } as CSSProperties}>
        <span className="fd-gtag">{gateLabel}</span>
        <span className="fd-gate" aria-hidden="true" />
        <div className="fd-phases">
          {phases.map(({ ph, steps, start }) => {
            // a phase the barrier crosses keeps its line clear of it
            const before = gate - start
            const crossed = before > 0 && before < steps.length
            return (
              <div key={ph} className="fd-ph" style={{ gridColumn: `span ${steps.length}` }}>
                <b>{t(MAP.phase[ph])}</b>
                <i style={crossed ? { maxWidth: `calc(${before} * 100% / ${steps.length} - 16px)` } : undefined}>
                  {t(F.phases[ph])}
                </i>
              </div>
            )
          })}
        </div>
        <ol className="fd-track">
          {STEPS.map((s) => (
            <li key={s.n} className={isTool(s) ? 'tool' : undefined}>
              <span className={`fd-actor${s.actors[0] === 'rootshift' ? ' agent' : ''}`}>{t(F.actor[s.actors[0]])}</span>
              <a href={link(s)}>
                <span className="dot">{s.n}</span>
                <span className="lbl">{t(s.title)}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="fd-bandlabel">{t(F.bandLabel)}</p>
        <ol className="fd-band">
          {F.band.map((b) => (
            <li key={b.from} className={b.tone} style={{ gridColumn: `${at(b.from) + 1} / ${at(b.to) + 2}` }}>
              {t(b.text)}
            </li>
          ))}
        </ol>
      </div>

      {/* narrow: the phases stacked, the gates as a row where they fall, the band as a column */}
      <div className="fd-stack">
        {phases.map(({ ph, steps }) => (
          <div key={ph} className="fd-sph">
            <b>{t(MAP.phase[ph])}</b>
            <i>{t(F.phases[ph])}</i>
            <ul>
              {steps.map((s) => [
                <li key={s.n} className={isTool(s) ? 'tool' : undefined}>
                  <a href={link(s)}>
                    <em>{s.n}</em>
                    <span>{t(s.title)}</span>
                    <span className={`fd-actor${s.actors[0] === 'rootshift' ? ' agent' : ''}`}>{t(F.actor[s.actors[0]])}</span>
                  </a>
                </li>,
                s.n === MAP.gates.after && (
                  <li key="gates" className="fd-sgate">{gateLabel}</li>
                ),
              ])}
            </ul>
          </div>
        ))}
        <p className="fd-bandlabel">{t(F.bandLabel)}</p>
        <ol className="fd-sband">
          {F.band.map((b) => (
            <li key={b.from} className={b.tone}>
              <span>{t(b.text)}</span>
              <em>{range(b.from, b.to)}</em>
            </li>
          ))}
        </ol>
      </div>

      <p className="fd-note">{rich(g(F.note))}</p>
      <ul className="fd-key">
        <li><i className="agent" />{t(F.key.agent)}</li>
        <li><i className="person" />{t(F.key.person)}</li>
        <li><i className="tool" />{t(F.key.tool)}</li>
        <li><i className="gate" />{t(F.key.gate)}</li>
      </ul>
    </section>
  )
}
