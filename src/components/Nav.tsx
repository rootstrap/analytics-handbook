import { AREAS } from '@/data/areas'
import { MAP } from '@/data/map'
import type { Route } from '@/lib/router'
import { where } from '@/lib/where'
import { Tile } from './Tile'

/**
 * The header stays on screen and says where you are: the open step (its number in the
 * purple dot it has on the track) or area, and the chosen path as a chip. Then the areas,
 * lit and dimmed by the path the way the canvas is.
 */
export function Nav({ route }: { route: Route }) {
  const { path, currentStep, currentArea, lit } = where(route)
  return (
    <nav className="nav">
      <a className="brand" href="#/">Analytics Handbook<i>.</i></a>
      {(currentStep || currentArea || path) && (
        <p className="where">
          <span className="vh">{MAP.header.here}: </span>
          {currentStep ? (
            <span className="wnode" title={currentStep.title}>
              <span className="wdot">{currentStep.n}</span>
              <span className="wname">{currentStep.short}</span>
            </span>
          ) : currentArea ? (
            <span className="wnode">
              <Tile icon={currentArea.icon} accent={currentArea.accent} size={22} />
              <span className="wname">{currentArea.title}</span>
            </span>
          ) : null}
          {path && (
            <span className="wpath" title={path.label}>
              <span className="vh">{MAP.header.path}: </span>
              {path.label}
            </span>
          )}
        </p>
      )}
      <span className="spacer" />
      {AREAS.map((a) => (
        <a
          key={a.id}
          className={`link${lit(a.id) ? '' : ' off'}`}
          href={`#/area/${a.id}`}
          aria-current={currentArea?.id === a.id ? 'page' : undefined}
        >
          {a.title}
        </a>
      ))}
    </nav>
  )
}
