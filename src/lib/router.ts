import { useEffect, useState } from 'react'

/**
 * Where you are on the canvas, and optionally which path the track is rebuilt to.
 * #/path/verifying alone opens the path at its start; a step or area can follow it;
 * #/path/verifying/track is the rebuilt track with nothing open.
 */
export type Route = (
  | { name: 'map'; closed?: boolean }
  | { name: 'area'; id: string }
  | { name: 'step'; slug: string }
) & { path?: string }

const HASH = /^#\/(?:path\/([a-z-]+))?(?:\/?(area|step)\/([a-z0-9-]+)|\/(track))?$/

export function parse(hash: string): Route {
  const m = HASH.exec(hash)
  if (!m) return { name: 'map' }
  const path = m[1] ? { path: m[1] } : {}
  if (m[2] === 'area') return { name: 'area', id: m[3], ...path }
  if (m[2] === 'step') return { name: 'step', slug: m[3], ...path }
  return m[1] && m[4] ? { name: 'map', closed: true, ...path } : { name: 'map', ...path }
}

export function href(route: Route): string {
  const base = route.path ? `#/path/${route.path}` : '#'
  switch (route.name) {
    case 'area': return `${base}/area/${route.id}`
    case 'step': return `${base}/step/${route.slug}`
    default: return !route.path ? '#/' : route.closed ? `${base}/track` : base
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
