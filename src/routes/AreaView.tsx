import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { TOOLS, LAYERS, PLUG_CHECKLIST, OPEN_ITEMS } from '@/data/tools'
import { MAP } from '@/data/map'
import type { Area } from '@/data/types'
import { rich } from '@/lib/rich'
import { AREAS } from '@/data/areas'
import { Badge } from '@/components/Badge'
import { CoverageBar } from '@/components/CoverageBar'

const D = MAP.detail

/**
 * The stage of an area, with the step stage's anatomy: a top bar with a pill to the next area,
 * the title, then the area's content. The dock's header names the area.
 */
export function AreaView({ area, link, close }: { area: Area; link: (a: Area) => string; close: string }) {
  const i = AREAS.indexOf(area)
  const next = AREAS[i + 1]
  return (
    <article className="stage area-stage" aria-labelledby="stage-title">
      <header className="topbar">
        <p className="kicker">{D.kicker(i + 1, AREAS.length)}</p>
        {next ? (
          <a className="pill" href={link(next)}>
            {next.title} <span aria-hidden="true">→</span>
          </a>
        ) : (
          <a className="pill" href={close}>
            {D.close} {D.closeTarget.toLowerCase()}
          </a>
        )}
      </header>

      <h1 className="stage-title" id="stage-title">{area.title}</h1>
      <p className="lede area-lede">{area.intro}</p>

      {area.sections.map((s) => (
        <section key={s.heading}>
          <h2 className="section">{s.heading}</h2>
          {s.body && <div className="prose">{s.body.map((b, i) => <p key={i}>{rich(b)}</p>)}</div>}
          {s.blocks && (
            <ol className="numbered">
              {s.blocks.map((b, i) => (
                <li key={b.title} className="block">
                  <span className="kicker">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{b.title}</h3>
                  <p>{rich(b.body)}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}

      {area.id === 'procedure' && (
        <section>
          <h2 className="section">{D.procedureList}</h2>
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
            <h2 className="section">{D.toolingLayers}</h2>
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
            <h2 className="section">{D.toolingReady}</h2>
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
            <h2 className="section">{D.toolingAdd}</h2>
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
          <h2 className="section">{D.openItems}</h2>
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

    </article>
  )
}
