import { useRoute } from '@/lib/router'
import { Nav } from '@/components/Nav'
import { MapView } from '@/routes/MapView'
import { AreaView } from '@/routes/AreaView'
import { StepView } from '@/routes/StepView'

export default function App() {
  const route = useRoute()
  return (
    <>
      <Nav route={route} />
      {route.name === 'map' && <MapView />}
      {route.name === 'area' && <AreaView id={route.id} />}
      {route.name === 'step' && <StepView slug={route.slug} />}
      <footer className="foot">
        <span>Analytics Handbook · Rootstrap</span>
        <span>made with love by Jasu</span>
      </footer>
    </>
  )
}
