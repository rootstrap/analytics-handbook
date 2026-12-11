import { STEPS } from '@/data/steps'
import { Badge } from '@/components/Badge'

export function StepView({ slug }: { slug: string }) {
  const i = STEPS.findIndex((s) => s.slug === slug)
  if (i < 0) return <main className="page"><h1>Not found</h1><p className="lede"><a href="#/">Back to the map</a></p></main>
  const step = STEPS[i]
  const prev = STEPS[i - 1]
  const next = STEPS[i + 1]

  return (
    <main className="page">
      <header className="hero">
        <div className="eyebrow">
          <span>Procedure · {step.phase}</span>
          <Badge>Step {step.n} of 11</Badge>
        </div>
        <h1>{step.title}</h1>
        <p className="lede">{step.what}</p>
        <div className="meta">
          <Badge tone="purple">{step.who}</Badge>
          {step.needsTool && <Badge tone="purple">Needs your tool</Badge>}
        </div>
      </header>

      <div className="panel">
        <div className="prow">
          <div className="k">Why</div>
          <p>{step.why}</p>
        </div>
        <div className="prow">
          <div className="k">Your tool</div>
          {step.tool
            ? <p>{step.tool}</p>
            : <p className="subtle">Nothing. This step is identical whichever analytics tool the project uses.</p>}
        </div>
        <div className="prow sunk">
          <div className="k">In practice</div>
          <p>{step.inPractice}</p>
        </div>
      </div>

      <nav className="next">
        {prev && <a href={`#/step/${prev.slug}`}><em>Step {prev.n}</em><b>{prev.title}</b></a>}
        {next && <a href={`#/step/${next.slug}`}><em>Step {next.n}</em><b>{next.title}</b></a>}
        <a href="#/area/procedure"><em>Back to</em><b>All eleven steps</b></a>
      </nav>
    </main>
  )
}
