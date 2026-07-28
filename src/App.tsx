import { useState } from 'react'
import { Grain } from './components/Grain'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Marquee } from './components/Marquee'
import { Door } from './components/Door'
import { TearGate, hasTornBefore } from './components/TearGate'

export default function App() {
  const [torn, setTorn] = useState(hasTornBefore)
  const [gateGone, setGateGone] = useState(hasTornBefore)

  return (
    <div className="page">
      <Grain />
      {torn && (
        <>
          <Hero />
          <Manifesto />
          <Marquee />
          <Door />
        </>
      )}
      {!gateGone && (
        <TearGate onTorn={() => setTorn(true)} onExited={() => setGateGone(true)} />
      )}
    </div>
  )
}
