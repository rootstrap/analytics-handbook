import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { Step } from '@/data/types'
import { Sprite } from '@/components/Sprite'
import { t, fill } from '@/lib/i18n'
import { href } from '@/lib/router'
import { glosser } from '@/lib/gloss'

const D = MAP.step

interface Props {
  step: Step
  /** The steps in order: every step, or only those of the chosen path. */
  sequence: readonly Step[]
  link: (s: Step) => string
  /** Where the last step's pill goes: back to the landing. */
  close: string
}

/** The stage of one step. The dock already says where it sits, so nothing here repeats it. */
export function StepView({ step, sequence, link, close }: Props) {
  const next = sequence[sequence.indexOf(step) + 1]
  // Needs and produces are labels; the glosses start with the prose under them.
  const g = glosser()
  const file = (TOOL_STEPS as readonly string[]).includes(step.n) ? D.file[step.n] : undefined

  return (
    <article className="stage step-stage" aria-labelledby="stage-title">
      <header className="topbar">
        <div>
          <a className="kicker lime home-link" href={href({ name: 'map' })}>{t(MAP.eyebrow)}</a>
          <p className="kicker">{fill(D.kicker, { n: step.n, total: STEPS.length })}</p>
        </div>
        {next ? (
          <a className="pill" href={link(next)}>
            {next.n} {t(next.short)} <span aria-hidden="true">→</span>
          </a>
        ) : (
          <a className="pill" href={close}>
            {t(MAP.detail.back)}
          </a>
        )}
      </header>

      <p className="kicker phase">{fill(D.phase, { name: t(MAP.phase[step.phase]), i: PHASES.indexOf(step.phase) + 1, total: PHASES.length })}</p>
      <h1 className="stage-title" id="stage-title">{t(step.title)}</h1>

      <div className="chips">
        <ul className="actors" aria-label={t(D.actors)}>
          {step.actors.map((a, i) => (
            <li key={a}>
              {i > 0 && <span className="then" aria-hidden="true">→</span>}
              <span className={`chip actor ${a === 'rootshift' ? 'agent' : ''}`}>{t(D.actor[a])}</span>
            </li>
          ))}
        </ul>
        {file && <span className="chip sky">{fill(D.needsTool, { file })}</span>}
      </div>

      {step.produces && (
        <div className={`io${step.needs ? '' : ' solo'}`}>
          {step.needs && (
            <>
              <div>
                <h2 className="kicker">{t(D.needs)}</h2>
                <p>{t(step.needs)}</p>
              </div>
              <span className="io-arrow" aria-hidden="true">→</span>
            </>
          )}
          <div>
            <h2 className="kicker">{t(D.produces)}</h2>
            <p>{t(step.produces)}</p>
          </div>
        </div>
      )}

      <div className="pair">
        <section className="block">
          <h2 className="kicker">{t(D.what)}</h2>
          <p>{g(step.what)}</p>
        </section>
        <section className="block">
          <h2 className="kicker">{t(D.why)}</h2>
          <p>{g(step.why)}</p>
        </section>
      </div>

      {file && step.tool && (
        <aside className="callout sky">
          <b>{t(D.calloutTitle)}</b>
          <p>{fill(D.covers, { file })} {g(step.tool)}</p>
        </aside>
      )}

      {step.cost && (
        <section className="block cost">
          <h2 className="kicker">{t(D.cost)}</h2>
          <p>
            <Sprite name="bunny" size={32} className="bun" />
            <span>{g(step.cost)}</span>
          </p>
        </section>
      )}

      <section className="practice">
        <h2 className="kicker">{t(D.inPractice)}</h2>
        <p>{g(step.inPractice)}</p>
      </section>
    </article>
  )
}
