import { useRoute } from '@/lib/router'
import { Dock } from '@/components/Dock'
import { MapView } from '@/routes/MapView'

/** The shell: the dock fixed at the left, the stage beside it that scrolls and changes. */
export default function App() {
  const route = useRoute()
  return (
    <div className="shell">
      <Dock route={route} />
      <main className="stage-wrap">
        <MapView route={route} />
        <footer className="foot">
          <span>Analytics Handbook · Rootstrap</span>
          <span>made with love by Jasu</span>
        </footer>
      </main>
    </div>
  )
}
