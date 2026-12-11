import { STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { Step } from '@/data/types'
import { Badge } from './Badge'
import { Sprite } from './Sprite'

const D = MAP.detail

interface Props {
  step: Step
  /** The track as it stands: every step, or only the steps of the chosen path. */
  sequence: readonly Step[]
  link: (s: Step) => string
  /** Where closing goes: the map, or the chosen path with nothing open. */
  close: string
}

/** Level 2, opened in place under the track. The track itself shows where this step sits. */
export function StepDetail({ step, sequence, link, close }: Props) {
  const i = sequence.indexOf(step)
  const prev = sequence[i - 1]
  const next = sequence[i + 1]

  return (
    <>
      <header className="dhead">
        <div className="eyebrow">
          <span>{D.procedure} · {step.phase}</span>
          <Badge>{D.stepOf(step.n, STEPS.length)}</Badge>
        </div>
        <h2 className="dtitle" id="detail-title">{step.title}</h2>
        <p className="lede">{step.what}</p>
        <div className="meta">
          <Badge tone="purple">{step.who}</Badge>
          {step.needsTool && <Badge tone="purple">{D.needsTool}</Badge>}
        </div>
      </header>

      <div className="panel">
        <div className="prow">
          <div className="k">{D.why}</div>
          <p>{step.why}</p>
        </div>
        {step.cost && (
          <div className="prow cost">
            <div className="k">{D.cost}</div>
            <p>
              <Sprite name="bunny" size={32} className="bun" />
              <span>{step.cost}</span>
            </p>
          </div>
        )}
        <div className="prow">
          <div className="k">{D.yourTool}</div>
          {step.tool ? <p>{step.tool}</p> : <p className="subtle">{D.noTool}</p>}
        </div>
        <div className="prow sunk">
          <div className="k">{D.inPractice}</div>
          <p>{step.inPractice}</p>
        </div>
      </div>

      <nav className="next">
        {prev && <a href={link(prev)}><em>← {D.stepLink(prev.n)}</em><b>{prev.title}</b></a>}
        {next && <a href={link(next)}><em>{D.stepLink(next.n)} →</em><b>{next.title}</b></a>}
        <a href={close}><em>{D.close}</em><b>{D.closeTarget}</b></a>
      </nav>
    </>
  )
}
