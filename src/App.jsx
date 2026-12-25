import { LazyMotion, MotionConfig } from 'framer-motion'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Credentials from './components/sections/Credentials.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'

// Animation features are code-split so they never block the first render.
const loadMotionFeatures = () => import('./lib/motionFeatures.js').then((mod) => mod.default)

export default function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Credentials />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
