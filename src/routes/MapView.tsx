import { AREAS } from '@/data/areas'
import { PATHS } from '@/data/tools'
import { STEPS } from '@/data/steps'
import { MAP } from '@/data/map'
import type { PathOption } from '@/data/types'
import { href, type Route } from '@/lib/router'
import { where } from '@/lib/where'
import { t, fill } from '@/lib/i18n'
import { glosser } from '@/lib/gloss'
import { FlowDiagram } from '@/components/FlowDiagram'

const ACCENT = (a: string) => `var(--rs-accent-${a})`

/**
 * The landing stage. The map is the dock; this is where you start: what the handbook is, its
 * six areas as tiles, and the paths. Choosing a path dims, in the dock, the steps it skips.
 */
export function MapView({ route }: { route: Route }) {
  const { path, pathSteps } = where(route)
  const first = pathSteps ? pathSteps[0] : STEPS[0]
  const g = glosser()

  /** Choosing a path keeps you here, with the dock showing its reach; choosing it again clears it. */
  const choose = (p: PathOption) => {
    window.location.hash = route.path === p.id ? href({ name: 'map' }) : href({ name: 'map', closed: true, path: p.id })
  }

  return (
    <div className="stage landing">
      <header className="topbar">
        <a className="kicker lime home-link" href={href({ name: 'map' })}>{t(MAP.eyebrow)}</a>
        {/* with no path the way in is the story of the contract; a path starts at its own first step */}
        <a className="pill lime" href={pathSteps ? href({ name: 'step', slug: first.slug, path: path?.id }) : href({ name: 'area', id: 'procedure' })}>
          {pathSteps ? fill(MAP.start, { n: first.n }) : t(MAP.startFlow)} <span aria-hidden="true">→</span>
        </a>
      </header>

      <h1 className="hero-title">{t(MAP.title)}</h1>
      <p className="lede">{g(MAP.lede)}</p>

      <FlowDiagram path={path?.id} g={g} />

      <ul className="tiles">
        {AREAS.map((a) => (
          <li key={a.id}>
            <a className="tile-area" href={href({ name: 'area', id: a.id, path: path?.id })} style={{ background: ACCENT(a.accent) }}>
              <span className="key">{t(a.title)}</span>
              <span className="name">{t(a.title)}</span>
              <span className="blurb">{t(a.blurb)}</span>
            </a>
          </li>
        ))}
      </ul>

      <h2 className="sh">{t(MAP.pathsHeading)}</h2>
      <div className="paths">
        {PATHS.map((p) => (
          <button key={p.id} type="button" aria-pressed={route.path === p.id} onClick={() => choose(p)}>
            <b>{t(p.label)}</b>
            <span>{t(p.sub)}</span>
          </button>
        ))}
      </div>
      {path && <p className="guidance">{g(path.guidance)}</p>}
    </div>
  )
}
