import { Grain } from './components/Grain'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Door } from './components/Door'

export default function App() {
  return (
    <div className="page">
      <Grain />
      <Hero />
      <Manifesto />
      <Door />
    </div>
  )
}
