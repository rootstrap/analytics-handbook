import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { Step } from '@/data/types'
import { Sprite } from '@/components/Sprite'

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
  const file = (TOOL_STEPS as readonly string[]).includes(step.n) ? D.file[step.n] : undefined

  return (
    <article className="stage step-stage" aria-labelledby="stage-title">
      <header className="topbar">
        <p className="kicker">{D.kicker(step.n, STEPS.length)}</p>
        {next ? (
          <a className="pill" href={link(next)}>
            {next.n} {next.short} <span aria-hidden="true">→</span>
          </a>
        ) : (
          <a className="pill" href={close}>
            {MAP.detail.close} {MAP.detail.closeTarget.toLowerCase()}
          </a>
        )}
      </header>

      <p className="kicker phase">{D.phase(step.phase, PHASES.indexOf(step.phase) + 1, PHASES.length)}</p>
      <h1 className="stage-title" id="stage-title">{step.title}</h1>

      <div className="chips">
        <ul className="actors" aria-label={D.actors}>
          {step.actors.map((a, i) => (
            <li key={a}>
              {i > 0 && <span className="then" aria-hidden="true">→</span>}
              <span className={`chip actor ${a === 'rootshift' ? 'agent' : ''}`}>{D.actor[a]}</span>
            </li>
          ))}
        </ul>
        {file && <span className="chip sky">{D.needsTool(file)}</span>}
      </div>

      {step.produces && (
        <div className={`io${step.needs ? '' : ' solo'}`}>
          {step.needs && (
            <>
              <div>
                <h2 className="kicker">{D.needs}</h2>
                <p>{step.needs}</p>
              </div>
              <span className="io-arrow" aria-hidden="true">→</span>
            </>
          )}
          <div>
            <h2 className="kicker">{D.produces}</h2>
            <p>{step.produces}</p>
          </div>
        </div>
      )}

      <div className="pair">
        <section className="block">
          <h2 className="kicker">{D.what}</h2>
          <p>{step.what}</p>
        </section>
        <section className="block">
          <h2 className="kicker">{D.why}</h2>
          <p>{step.why}</p>
        </section>
      </div>

      {file && step.tool && (
        <aside className="callout sky">
          <b>{D.calloutTitle}</b>
          <p>{D.covers(file)} {step.tool}</p>
        </aside>
      )}

      {step.cost && (
        <section className="block cost">
          <h2 className="kicker">{D.cost}</h2>
          <p>
            <Sprite name="bunny" size={32} className="bun" />
            <span>{step.cost}</span>
          </p>
        </section>
      )}

      <section className="practice">
        <h2 className="kicker">{D.inPractice}</h2>
        <p>{step.inPractice}</p>
      </section>
    </article>
  )
}
