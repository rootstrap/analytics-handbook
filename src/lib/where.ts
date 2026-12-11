import { AREAS } from '@/data/areas'
import { PATHS } from '@/data/tools'
import { STEPS } from '@/data/steps'
import type { Route } from '@/lib/router'

/**
 * Where a route puts you: the path in force, what is open, and the step or area that is.
 * The canvas and the header both read this, so they never disagree.
 */
export function where(route: Route) {
  // A path with steps rebuilds the track to them; a path without steps opens its area and
  // leaves the track whole.
  const named = PATHS.find((p) => p.id === route.path)
  const namedSteps = named && named.steps.length ? STEPS.filter((s) => named.steps.includes(s.n)) : null
  // A link to a step that is not on its path drops the path: the step shows on the whole
  // track, and the URL is corrected so no path button stays pressed over a full track.
  const linkedStep = route.name === 'step' ? STEPS.find((s) => s.slug === route.slug) : undefined
  const offPath = !!namedSteps && !!linkedStep && !namedSteps.includes(linkedStep)
  const path = offPath ? undefined : named
  const pathSteps = offPath ? null : namedSteps
  const strayPath = !!route.path && !path

  // What is open. A path entered on its own (#/path/verifying) opens at its start;
  // #/path/verifying/track is the rebuilt track with nothing open.
  const open: Route =
    route.name !== 'map' || !path || route.closed
      ? route
      : pathSteps
        ? { name: 'step', slug: pathSteps[0].slug, path: path.id }
        : path.areas.length
          ? { name: 'area', id: path.areas[0], path: path.id }
          : route
  const currentStep = open.name === 'step' ? STEPS.find((s) => s.slug === open.slug) : undefined
  const currentArea = open.name === 'area' ? AREAS.find((a) => a.id === open.id) : undefined
  /**
   * A path that rebuilds the track lights the areas it needs and dims the rest, on the canvas
   * and in the header alike. Procedure is always lit: the path's steps are its steps. A path
   * with no steps is a recommendation, not a filter: everything stays lit.
   */
  const lit = (areaId: string) => !path || !pathSteps || areaId === 'procedure' || path.areas.includes(areaId)
  return { path, pathSteps, strayPath, open, currentStep, currentArea, lit }
}
