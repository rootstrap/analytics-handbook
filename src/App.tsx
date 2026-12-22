import { useEffect, useLayoutEffect } from 'react'
import { useRoute, href } from '@/lib/router'
import { where } from '@/lib/where'
import { STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import { t, useLocaleFromUrl } from '@/lib/i18n'
import { Dock } from '@/components/Dock'
import { MapView } from '@/routes/MapView'
import { StepView } from '@/routes/StepView'
import { AreaView } from '@/routes/AreaView'

/** The shell: the dock fixed at the left, the stage beside it that scrolls and changes. */
export default function App() {
  const route = useRoute()
  // first, so every t() below reads the URL's locale
  useLocaleFromUrl(MAP.meta)
  const { path, pathSteps, strayPath, open, currentStep, currentArea } = where(route)
  const sequence = pathSteps ?? STEPS
  const link = (slug: string) => href({ name: 'step', slug, path: path?.id })
  /** Closing a stage goes back to the landing, keeping the path; closing again clears it. */
  const closeHref = path ? href({ name: 'map', closed: true, path: path.id }) : href({ name: 'map' })

  // An unknown path, or a step linked outside its path, drops the path from the URL.
  useEffect(() => {
    if (strayPath) window.location.replace(href({ ...route, path: undefined }))
  }, [strayPath, route])

  // A new stage starts at its top.
  const key = href(open)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [key])

  // Escape closes the stage, then the path. With a step open, up and down (and left and right)
  // move to the previous and next step, on the chosen path if there is one.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const t = e.target as Element | null
      if (t instanceof Element && t.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'Escape') {
        if (open.name !== 'map') window.location.hash = closeHref
        else if (path) window.location.hash = href({ name: 'map' })
        return
      }
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
      if (!currentStep || !step) return
      const to = sequence[sequence.indexOf(currentStep) + step]
      if (!to) return
      e.preventDefault()
      window.location.hash = link(to.slug)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="shell">
      <Dock route={route} />
      <main className="stage-wrap">
        {/* keyed by what is open, so each new stage fades in; the dock is outside and holds still */}
        <div className="stage-in" key={key}>
          {open.name === 'map' ? (
            <MapView route={route} />
          ) : currentStep ? (
            <StepView step={currentStep} sequence={sequence} link={(s) => link(s.slug)} close={closeHref} />
          ) : currentArea ? (
            <AreaView area={currentArea} close={closeHref} />
          ) : (
            <div className="stage"><p className="lede">{t(MAP.detail.notFound)}</p></div>
          )}
        </div>
        <footer className="foot">
          <span>Analytics Handbook · Rootstrap</span>
          <span>made with love by Jasu</span>
        </footer>
      </main>
    </div>
  )
}
