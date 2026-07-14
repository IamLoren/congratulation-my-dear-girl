import './styles/globals.css'
import { AuroraBackground } from './components/AuroraBackground'
import { CareSection } from './components/CareSection'
import { Finale } from './components/Finale'
import { GreetingCarousel } from './components/GreetingCarousel'
import { Hero } from './components/Hero'
import { MusicPlayer } from './components/MusicPlayer'
import { Quiz } from './components/Quiz'
import { ScrollProgress } from './components/ScrollProgress'
import { SuperSkills } from './components/SuperSkills'

export default function App() {
  return (
    <>
      <AuroraBackground />
      <ScrollProgress />
      <MusicPlayer />
      <main>
        <Hero />
        <CareSection />
        <SuperSkills />
        <GreetingCarousel />
        <Quiz />
        <Finale />
      </main>
    </>
  )
}
