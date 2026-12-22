import { STEPS, PHASES, TOOL_STEPS } from '@/data/steps'
import { TOOLS, LAYERS, PLUG_CHECKLIST, OPEN_ITEMS } from '@/data/tools'
import { MAP } from '@/data/map'
import type { Area } from '@/data/types'
import { rich } from '@/lib/rich'
import { href } from '@/lib/router'
import { t, fill } from '@/lib/i18n'
import { glosser } from '@/lib/gloss'
import { Badge } from '@/components/Badge'
import { CoverageBar } from '@/components/CoverageBar'

const D = MAP.detail

/**
 * The stage of an area, with the step stage's anatomy: a top bar with a pill back to the map,
 * the title, then the area's content. The dock's header names the area.
 */
export function AreaView({ area, close }: { area: Area; close: string }) {
  const g = glosser()
  return (
    <article className="stage area-stage" aria-labelledby="stage-title">
      <header className="topbar">
        <div>
          <a className="kicker lime home-link" href={href({ name: 'map' })}>{t(MAP.eyebrow)}</a>
          <p className="kicker">{fill(D.kicker, { title: t(area.title) })}</p>
        </div>
        {/* areas are not a sequence, so there is no next one: the way on is back to the map */}
        <a className="pill" href={close}>
          {t(D.back)}
        </a>
      </header>

      <h1 className="stage-title" id="stage-title">{t(area.title)}</h1>
      <p className="lede area-lede">{g(area.intro)}</p>

      {area.sections.map((s) => (
        <section key={s.heading.en}>
          <h2 className="section">{t(s.heading)}</h2>
          {s.flow && (
            <ol className="flow">
              {s.flow.map((f) => (
                <li key={f.steps}>
                  <p>{g(f.text)}</p>
                  <span className="mono">{f.steps}</span>
                </li>
              ))}
            </ol>
          )}
          {s.body && <div className="prose">{s.body.map((b, i) => <p key={i}>{rich(g(b))}</p>)}</div>}
          {s.blocks && (
            <ol className="numbered">
              {s.blocks.map((b) => (
                <li key={b.title.en} className="block">
                  <h3>{t(b.title)}</h3>
                  <p>{rich(g(b.body))}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}

      {area.id === 'procedure' && (
        <section>
          <h2 className="section">{t(D.procedureList)}</h2>
          <p className="hint">{t(D.procedureHint)}</p>
          <div className="phasegrid">
            {PHASES.map((ph) => (
              <div key={ph} className="dphase">
                <b>{t(MAP.phase[ph])}</b>
                <ul>
                  {STEPS.filter((s) => s.phase === ph).map((s) => (
                    <li key={s.n}>
                      <a href={href({ name: 'step', slug: s.slug })}>
                        <em>{s.n}</em><span>{t(s.title)}</span>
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
            <h2 className="section">{t(D.toolingLayers)}</h2>
            <div className="layers">
              {LAYERS.map((l) => (
                <div key={l.title.en} className="layer">
                  <span className="scope">{t(l.scope)}</span>
                  <div><b>{t(l.title)}</b><p>{g(l.body)}</p></div>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="section">{t(D.toolingReady)}</h2>
            <p className="hint">{fill(D.toolingReadyHint, { steps: TOOL_STEPS.join(', ') })}</p>
            <div className="toolrows">
              {TOOLS.map((tool) => (
                <div key={tool.name.en} className="toolrow">
                  <div className="th"><b>{t(tool.name)}</b><CoverageBar coverage={tool.coverage} /></div>
                  <p>{g(tool.note)}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="section">{t(D.toolingAdd)}</h2>
            <ol className="checklist">
              {PLUG_CHECKLIST.map((c) => (
                <li key={c.title.en}>
                  <span className="tag">{fill(D.unblocks, { n: c.unblocks })}</span>
                  <b>{t(c.title)}</b><p>{g(c.body)}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {area.id === 'state' && (
        <section>
          <h2 className="section">{t(D.openItems)}</h2>
          <div className="items">
            {OPEN_ITEMS.map((o) => (
              <div key={o.title.en} className="item">
                <div className="ih"><b>{t(o.title)}</b><Badge tone={o.tone}>{t(o.label)}</Badge></div>
                <p>{g(o.body)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

    </article>
  )
}
