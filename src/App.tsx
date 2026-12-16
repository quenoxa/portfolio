import { ChristmasOverlay } from '@/components/ChristmasOverlay'
import LightwellCaseOrbit from '@/components/ui/lightwell-case-orbit'

export function App() {
  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <LightwellCaseOrbit
        height="100dvh"
        defaultTheme="dark"
        studio="Quenoxa"
        email="hello@quenoxa.com"
      />
      <ChristmasOverlay />
    </div>
  )
}

export default App
