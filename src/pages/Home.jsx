import { useEffect, useRef, useState } from 'react'
import { About } from '../components/about/About'
import { ContactForm } from '../components/contact/ContactForm'
import { Timeline } from '../components/experience/Timeline'
import { Hero } from '../components/hero/Hero'
import { Projects } from '../components/projects/Projects'
import { SkillCloud } from '../components/skills/SkillCloud'
import { LatestRepos } from '../components/github/LatestRepos'

const SIGNALS = ['Laravel', 'React', 'Node.js', 'Flutter', 'Product systems', 'Jaipur, India']

function SignalBand() {
  const root = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = root.current
    if (!node || !('IntersectionObserver' in window)) {
      setActive(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={root} className={`signal-band${active ? ' is-active' : ''}`} aria-label="Core disciplines">
      <div className="signal-band__track">
        {[...SIGNALS, ...SIGNALS].map((signal, index) => (
          <span key={`${signal}-${index}`} aria-hidden={index >= SIGNALS.length}>{signal}</span>
        ))}
      </div>
    </div>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <SignalBand />
      <Projects />
      <About />
      <SkillCloud />
      <Timeline />
      <LatestRepos />
      <ContactForm />
    </>
  )
}
