import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { TOOLS, LAYERS, PLUG_CHECKLIST, OPEN_ITEMS } from '@/data/tools'
import { MAP } from '@/data/map'
import type { Area } from '@/data/types'
import { rich } from '@/lib/rich'
import { Tile } from './Tile'
import { Badge } from './Badge'
import { CoverageBar } from './CoverageBar'

const D = MAP.detail

/** Level 1, opened in place on the canvas with its longer content. */
export function AreaDetail({ area, close }: { area: Area; close: string }) {
  return (
    <>
      <header className="dhead">
        <div className="eyebrow"><span>{D.area}</span><Badge>{area.title}</Badge></div>
        <div className="areahead">
          <Tile icon={area.icon} accent={area.accent} size={48} />
          <h2 className="dtitle" id="detail-title">{area.title}</h2>
        </div>
        <p className="lede">{area.intro}</p>
      </header>

      {area.sections.map((s) => (
        <section key={s.heading}>
          <h3 className="sh">{s.heading}</h3>
          <div className="prose">{s.body.map((b, i) => <p key={i}>{rich(b)}</p>)}</div>
        </section>
      ))}

      {area.id === 'procedure' && (
        <section>
          <h3 className="sh">{D.procedureList}</h3>
          <p className="hint">{D.procedureHint}</p>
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
            <h3 className="sh">{D.toolingLayers}</h3>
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
            <h3 className="sh">{D.toolingReady}</h3>
            <p className="hint">{D.toolingReadyHint(TOOL_STEPS.join(', '))}</p>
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
            <h3 className="sh">{D.toolingAdd}</h3>
            <ol className="checklist">
              {PLUG_CHECKLIST.map((c) => (
                <li key={c.title}>
                  <span className="tag">{D.unblocks(c.unblocks)}</span>
                  <b>{c.title}</b><p>{c.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {area.id === 'state' && (
        <section>
          <h3 className="sh">{D.openItems}</h3>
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
        <a href={close}><em>{D.close}</em><b>{D.closeTarget}</b></a>
      </nav>
    </>
  )
}
