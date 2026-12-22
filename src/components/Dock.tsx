import { useEffect, useState } from 'react'
import { AREAS } from '@/data/areas'
import { STEPS, PHASES } from '@/data/steps'
import { MAP } from '@/data/map'
import { href, type Route } from '@/lib/router'
import { where } from '@/lib/where'
import { t, LOCALES } from '@/lib/i18n'

const D = MAP.dock
const ACCENT = (a: string) => `var(--rs-accent-${a})`

/**
 * The map, as the frame of everything: fixed at the left on a wide screen, never moving.
 * It says where you are, lists the eleven steps by phase with the gates across them in front
 * of the signature, and
 * holds the areas. On a phone it is a bar at the top whose step list opens as a panel.
 */
export function Dock({ route }: { route: Route }) {
  const { path, pathSteps, currentStep, currentArea, lit } = where(route)
  const procedure = AREAS.find((a) => a.id === 'procedure')!
  const [open, setOpen] = useState(false)
  // Choosing anything closes the phone panel.
  useEffect(() => {
    setOpen(false)
  }, [route])

  const link = (r: Route) => href({ ...r, path: path?.id })
  const home = href({ name: 'map' })
  // Dimmed: off the chosen path; or, with no path, every step but the open one.
  const dim = (n: string) =>
    pathSteps ? !pathSteps.some((s) => s.n === n) : !!currentStep && currentStep.n !== n

  // The guide does a job: the stretch from the step before to the open one is lit, and the
  // gates fill once the open step is past them.
  const at = currentStep ? STEPS.indexOf(currentStep) : -1
  const from = at > 0 ? STEPS[at - 1] : undefined
  const seam = STEPS.find((s) => s.n === MAP.gates.after)!
  const pastGates = at > STEPS.indexOf(seam)

  const heading = t(currentStep ? procedure.title : currentArea ? currentArea.title : D.start)
  const section = currentStep ? `${t(D.section)} · ${t(MAP.phase[currentStep.phase])}` : t(D.section)

  return (
    <nav className={`dock${open ? ' open' : ''}`} aria-label={t(D.label)}>
      <div className="dk-head">
        <div>
          {/* the way home, from anywhere; on a phone the bar's title is one too */}
          <a className="dk-home" href={home}>{t(D.home)}</a>
          <p className="dk-section">{section}</p>
          <a className="dk-here" href={home}>{heading}</a>
        </div>
        <div className="dk-tools">
          {/* the language, as two letters: languages, not countries, so no flags. Same page, other locale */}
          <div className="dk-lang" role="group" aria-label={t(D.language)}>
            {LOCALES.map((l) => (
              <a key={l} href={href({ ...route, lang: l })} hrefLang={l} lang={l} aria-current={(route.lang ?? 'en') === l ? 'true' : undefined}>
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="dk-toggle"
            aria-expanded={open}
            aria-controls="dock-body"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? t(D.close) : t(D.open)}
          </button>
        </div>
      </div>

      <div className="dk-body" id="dock-body">
        <div className="dk-steps">
          {PHASES.map((ph) => (
            <div key={ph} className="dk-phase">
              <p className="dk-phase-label">{t(MAP.phase[ph])}</p>
              <ol>
                {STEPS.filter((s) => s.phase === ph).map((s) => [
                  <li key={s.n} className={s === from ? 'from' : currentStep === s && from ? 'to' : undefined}>
                    <a
                      href={link({ name: 'step', slug: s.slug })}
                      className={`dk-step${dim(s.n) ? ' dim' : ''}`}
                      aria-current={currentStep === s ? 'step' : undefined}
                    >
                      <span className="n"><i>{s.n}</i></span>
                      <span className="t">{t(s.title)}</span>
                    </a>
                  </li>,
                  s === seam && (
                    <li key="gates" className="dk-gates-row">
                      <p className={`dk-gates${pastGates ? ' passed' : ''}`}>
                        <b>{t(MAP.gates.label)}</b>
                        <span>{t(D.gatesNote)}</span>
                      </p>
                    </li>
                  ),
                ])}
              </ol>
            </div>
          ))}
        </div>

        <ul className="dk-areas">
          {D.areas.map((id) => {
            const a = AREAS.find((x) => x.id === id)!
            return (
              <li key={id}>
                <a
                  href={link({ name: 'area', id })}
                  className={lit(id) ? undefined : 'dim'}
                  aria-current={currentArea?.id === id ? 'page' : undefined}
                >
                  <i style={{ background: ACCENT(a.accent) }} aria-hidden="true" />
                  {t(a.title)}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
