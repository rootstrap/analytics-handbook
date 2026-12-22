import { useEffect, useState } from 'react'
import { getLocale, type Locale } from '@/lib/i18n'

/**
 * Which stage is open, and optionally which path is chosen.
 * #/path/verifying alone opens the path at its first step; a step or area can follow it;
 * #/path/verifying/track is the landing with that path chosen and nothing open.
 * Any of them can be prefixed with a locale, #/es/...; without one it is English.
 */
export type Route = (
  | { name: 'map'; closed?: boolean }
  | { name: 'area'; id: string }
  | { name: 'step'; slug: string }
) & { path?: string; lang?: Locale }

const HASH = /^#\/(?:path\/([a-z-]+))?(?:\/?(area|step)\/([a-z0-9-]+)|\/(track))?$/

const LANG = /^#\/(en|es)(?:\/|$)/

export function parse(full: string): Route {
  const l = LANG.exec(full)
  const lang: Locale = l?.[1] === 'es' ? 'es' : 'en'
  const hash = l ? '#/' + full.slice(l[0].length) : full
  return { ...route(hash), lang }
}

function route(hash: string): Route {
  const m = HASH.exec(hash)
  if (!m) return { name: 'map' }
  const path = m[1] ? { path: m[1] } : {}
  if (m[2] === 'area') return { name: 'area', id: m[3], ...path }
  if (m[2] === 'step') return { name: 'step', slug: m[3], ...path }
  return m[1] && m[4] ? { name: 'map', closed: true, ...path } : { name: 'map', ...path }
}

/** A link to a route, in the locale it names or else the one in force. */
export function href(route: Route): string {
  const root = (route.lang ?? getLocale()) === 'es' ? '#/es' : '#'
  const base = route.path ? `${root}/path/${route.path}` : root
  switch (route.name) {
    case 'area': return `${base}/area/${route.id}`
    case 'step': return `${base}/step/${route.slug}`
    default: return !route.path ? `${root}/` : route.closed ? `${base}/track` : base
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    const onHash = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}
