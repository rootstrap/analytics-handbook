import { useState } from 'react'
import { AREAS } from '@/data/areas'
import { PATHS } from '@/data/tools'
import { STEPS, PHASES } from '@/data/steps'
import { Tile } from '@/components/Tile'
import { Badge } from '@/components/Badge'
import { Sprite } from '@/components/Sprite'

const SHORT = [
  'Analytics is **opt-in per project**. One line turns it on, and nothing downstream exists until it does.',
  'When it is on, a **measurement contract** becomes part of the Ground Truth from intake: six to ten metrics, the events that make them computable, and what must never be tracked.',
  'A person approves it. From there each feature **declares the events it fires**, the tracking code lands at that feature’s close, and QA proves in the tool that the event actually arrived.',
  'The method **never names a vendor**. Metrics carry abstract chart shapes, and everything specific to your analytics tool lives in two files.',
  'Today only **one tool** has both files. Another can be planned and instrumented but not verified.',
]

function bold(s: string) {
  return s.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))
}

export function MapView() {
  const [path, setPath] = useState<string | null>(null)
  const active = PATHS.find((p) => p.id === path)
  const lit = (stepNs: string[]) => !active || stepNs.some((n) => active.steps.includes(n))

  return (
    <main className="page">
      <header className="hero">
        <div className="eyebrow"><span>Rootstrap</span><Badge>Internal</Badge></div>
        <h1>How We Instrument a Product</h1>
        <p className="lede">
          Eleven steps from an empty project to a verified event. Start from the map, or pick what
          you are here to do and see only the parts you touch.
        </p>
      </header>

      <section className="short">
        <h2>The Short Version</h2>
        <ol>{SHORT.map((s, i) => <li key={i}>{bold(s)}</li>)}</ol>
      </section>

      <h2 className="sh">What are you here to do</h2>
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

      <h2 className="sh">The map</h2>
      <p className="hint">Six areas. The four phases hold the eleven steps; both gates sit on the same seam.</p>

      <div className="diagram">
        <a className={`dnode method ${lit([]) || !active ? '' : 'dim'}`} href="#/area/method">
          <Tile icon="book" accent="yellow-soft" size={44} />
          <div><b>Method</b><span>Governs all of it. Names no tool.</span></div>
        </a>

        <div className="dphases">
          {PHASES.map((ph, i) => {
            const steps = STEPS.filter((s) => s.phase === ph)
            return (
              <div key={ph} className={`dphase ${lit(steps.map((s) => s.n)) ? '' : 'dim'}`}>
                <b>{ph}</b>
                <ul>
                  {steps.map((s) => (
                    <li key={s.n}>
                      <a href={`#/step/${s.slug}`}>
                        <em>{s.n}</em>
                        <span>{s.title}</span>
                        {s.needsTool && <i className="dot" title="Needs your tool" />}
                      </a>
                    </li>
                  ))}
                </ul>
                {i === 1 && (
                  <a className="dgate" href="#/area/gates">
                    <Sprite name="lock" size={16} /> 2 gates
                  </a>
                )}
              </div>
            )
          })}
        </div>

        <a className="dnode tooling" href="#/area/tooling">
          <Tile icon="plug" accent="sky" size={44} />
          <div><b>Tooling</b><span>Two files per tool. They feed five of the eleven steps, all above.</span></div>
        </a>

        <div className="drow">
          {AREAS.filter((a) => a.id === 'example' || a.id === 'state').map((a) => (
            <a key={a.id} className="dnode" href={`#/area/${a.id}`}>
              <Tile icon={a.icon} accent={a.accent} size={44} />
              <div><b>{a.title}</b><span>{a.blurb}</span></div>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
