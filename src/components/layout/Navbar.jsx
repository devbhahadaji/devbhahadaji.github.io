import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react'
import { site } from '../../data'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => setSolid(value > 32))
  const homeLink = (href) => (pathname === '/' ? href : `/${href}`)

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className={`site-nav ${solid ? 'is-solid' : ''}`}>
      <div className="site-nav__inner">
        <nav className="site-nav__cluster site-nav__cluster--start" aria-label="Primary navigation">
          <a href={homeLink('#projects')} className="focus-ring">Work</a>
          <a href={homeLink('#experience')} className="focus-ring">Experience</a>
        </nav>

        <Link to="/" className="site-nav__mark focus-ring" aria-label={`${site.name}, home`}>
          <span>SB</span>
        </Link>

        <nav className="site-nav__cluster site-nav__cluster--end" aria-label="Secondary navigation">
          <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="focus-ring">Resume</a>
          <a href={homeLink('#contact')} className="focus-ring">Contact</a>
          <ThemeToggle />
        </nav>

        <button
          type="button"
          className="site-nav__menu focus-ring"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <m.nav
            id="mobile-navigation"
            className="site-nav__mobile"
            aria-label="Mobile navigation"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {site.nav.map((item) => (
              <a key={item.href} href={homeLink(item.href)} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={site.resumeUrl} target="_blank" rel="noreferrer">Open resume</a>
            <div className="site-nav__mobile-theme">
              <span>Appearance</span>
              <ThemeToggle />
            </div>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
