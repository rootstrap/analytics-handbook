import { useRoute } from '@/lib/router'
import { Nav } from '@/components/Nav'
import { MapView } from '@/routes/MapView'

/** One canvas for every level: areas and steps open on the map, never on a page of their own. */
export default function App() {
  const route = useRoute()
  return (
    <>
      <Nav route={route} />
      <MapView route={route} />
      <footer className="foot">
        <span>Analytics Handbook · Rootstrap</span>
        <span>made with love by Jasu</span>
      </footer>
    </>
  )
}
