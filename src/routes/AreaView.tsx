import { AREAS } from '@/data/areas'
import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { TOOLS, LAYERS, PLUG_CHECKLIST, OPEN_ITEMS } from '@/data/tools'
import { Tile } from '@/components/Tile'
import { Badge } from '@/components/Badge'
import { CoverageBar } from '@/components/CoverageBar'

function rich(s: string) {
  return s.split(/\*\*(.+?)\*\*/g).map((p, i) =>
    i % 2 ? <b key={i}>{p}</b> : p.split(/\*(.+?)\*/g).map((q, j) => (j % 2 ? <i key={j}>{q}</i> : q)),
  )
}

export function AreaView({ id }: { id: string }) {
  const area = AREAS.find((a) => a.id === id)
  if (!area) return <main className="page"><h1>Not found</h1><p className="lede"><a href="#/">Back to the map</a></p></main>

  return (
    <main className="page">
      <header className="hero">
        <div className="eyebrow"><span>Area</span><Badge>{area.title}</Badge></div>
        <div className="areahead">
          <Tile icon={area.icon} accent={area.accent} size={64} />
          <h1>{area.title}</h1>
        </div>
        <p className="lede">{area.intro}</p>
      </header>

      {area.sections.map((s) => (
        <section key={s.heading}>
          <h2 className="sh">{s.heading}</h2>
          <div className="prose">{s.body.map((b, i) => <p key={i}>{rich(b)}</p>)}</div>
        </section>
      ))}

      {area.id === 'procedure' && (
        <section>
          <h2 className="sh">Eleven steps, four phases</h2>
          <p className="hint">A dot marks a step that needs to know your tool.</p>
          <div className="phasegrid">
            {PHASES.map((ph) => (
              <div key={ph} className="dphase">
                <b>{ph}</b>
                <ul>
                  {STEPS.filter((s) => s.phase === ph).map((s) => (
                    <li key={s.n}>
                      <a href={`#/step/${s.slug}`}>
                        <em>{s.n}</em><span>{s.title}</span>
                        {s.needsTool && <i className="dot" />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {area.id === 'tooling' && (
        <>
          <section>
            <h2 className="sh">Where tool knowledge lives</h2>
            <div className="layers">
              {LAYERS.map((l) => (
                <div key={l.title} className="layer">
                  <span className="scope">{l.scope}</span>
                  <div><b>{l.title}</b><p>{l.body}</p></div>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="sh">Which tools are ready</h2>
            <p className="hint">The five tool-dependent steps: {TOOL_STEPS.join(', ')}.</p>
            <div className="toolrows">
              {TOOLS.map((t) => (
                <div key={t.name} className="toolrow">
                  <div className="th"><b>{t.name}</b><CoverageBar coverage={t.coverage} /></div>
                  <p>{t.note}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="sh">Adding a tool</h2>
            <ol className="checklist">
              {PLUG_CHECKLIST.map((c) => (
                <li key={c.title}>
                  <span className="tag">Unblocks step {c.unblocks}</span>
                  <b>{c.title}</b><p>{c.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {area.id === 'state' && (
        <section>
          <h2 className="sh">Open items</h2>
          <div className="items">
            {OPEN_ITEMS.map((o) => (
              <div key={o.title} className="item">
                <div className="ih"><b>{o.title}</b><Badge tone={o.tone}>{o.label}</Badge></div>
                <p>{o.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav className="next">
        {AREAS.filter((a) => a.id !== area.id).slice(0, 3).map((a) => (
          <a key={a.id} href={`#/area/${a.id}`}>
            <em>Area</em><b>{a.title}</b>
          </a>
        ))}
      </nav>
    </main>
  )
}
