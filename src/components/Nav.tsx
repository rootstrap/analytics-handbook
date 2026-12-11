import { AREAS } from '@/data/areas'
import type { Route } from '@/lib/router'

export function Nav({ route }: { route: Route }) {
  return (
    <nav className="nav">
      <a className="brand" href="#/">Analytics Handbook<i>.</i></a>
      <span className="spacer" />
      {AREAS.map((a) => (
        <a
          key={a.id}
          className="link"
          href={`#/area/${a.id}`}
          aria-current={route.name === 'area' && route.id === a.id ? 'page' : undefined}
        >
          {a.title}
        </a>
      ))}
    </nav>
  )
}
