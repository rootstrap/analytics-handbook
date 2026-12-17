import { useEffect, useLayoutEffect } from 'react'
import { useRoute, href } from '@/lib/router'
import { where } from '@/lib/where'
import { STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import { Dock } from '@/components/Dock'
import { MapView } from '@/routes/MapView'
import { StepDetail } from '@/components/StepDetail'
import { AreaDetail } from '@/components/AreaDetail'

/** The shell: the dock fixed at the left, the stage beside it that scrolls and changes. */
export default function App() {
  const route = useRoute()
  const { path, pathSteps, strayPath, open, currentStep, currentArea } = where(route)
  const sequence = pathSteps ?? STEPS
  const link = (slug: string) => href({ name: 'step', slug, path: path?.id })
  /** Closing a stage goes back to the landing, keeping the path; closing again clears it. */
  const closeHref = path ? href({ name: 'map', closed: true, path: path.id }) : '#/'

  // An unknown path, or a step linked outside its path, drops the path from the URL.
  useEffect(() => {
    if (strayPath) window.location.replace(href({ ...route, path: undefined }))
  }, [strayPath, route])

  // A new stage starts at its top.
  const key = href(open)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [key])

  // Escape closes the stage, then the path. Left and right move along the steps.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const t = e.target as Element | null
      if (t instanceof Element && t.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'Escape') {
        if (open.name !== 'map') window.location.hash = closeHref
        else if (path) window.location.hash = '#/'
        return
      }
      if (!currentStep || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return
      const i = sequence.indexOf(currentStep)
      const to = sequence[e.key === 'ArrowRight' ? i + 1 : i - 1]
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
        {open.name === 'map' ? (
          <MapView route={route} />
        ) : currentStep ? (
          <div className="stage">
            <StepDetail step={currentStep} sequence={sequence} link={(s) => link(s.slug)} close={closeHref} />
          </div>
        ) : currentArea ? (
          <div className="stage">
            <AreaDetail area={currentArea} close={closeHref} />
          </div>
        ) : (
          <div className="stage"><p className="lede" id="detail-title">{MAP.detail.notFound}</p></div>
        )}
        <footer className="foot">
          <span>Analytics Handbook · Rootstrap</span>
          <span>made with love by Jasu</span>
        </footer>
      </main>
    </div>
  )
}
