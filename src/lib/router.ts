import { useEffect, useState } from 'react'

export type Route =
  | { name: 'map' }
  | { name: 'area'; id: string }
  | { name: 'step'; slug: string }

const AREA = /^#\/area\/([a-z-]+)$/
const STEP = /^#\/step\/([a-z0-9-]+)$/

export function parse(hash: string): Route {
  const a = AREA.exec(hash)
  if (a) return { name: 'area', id: a[1] }
  const s = STEP.exec(hash)
  if (s) return { name: 'step', slug: s[1] }
  return { name: 'map' }
}

export function href(route: Route): string {
  switch (route.name) {
    case 'area': return `#/area/${route.id}`
    case 'step': return `#/step/${route.slug}`
    default: return '#/'
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    // No scroll to top: every route is the same canvas, and the map keeps its place.
    const onHash = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}
