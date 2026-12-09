import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  LayoutGroup,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from 'motion/react'
import { ThemeProvider } from './contexts/ThemeContext'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { CommandPalette } from './components/layout/CommandPalette'
import { CursorGlow } from './components/layout/CursorGlow'
import { Home } from './pages/Home'
import { getProjectBySlug } from './data'
import { getProjectSeo, getHomeSeo, applyPageSeo } from './data/seo'

const ProjectDetail = lazy(() =>
  import('./pages/ProjectDetail').then((module) => ({
    default: module.ProjectDetail,
  })),
)

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="popLayout">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Home />
            </m.div>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense
                fallback={
                  <div className="container-page py-32 text-[var(--muted)]">
                    Loading project…
                  </div>
                }
              >
                <ProjectDetail />
              </Suspense>
            </m.div>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const projectSlug = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]
    const project = projectSlug ? getProjectBySlug(projectSlug) : null
    applyPageSeo(project ? getProjectSeo(project) : getHomeSeo())
  }, [pathname])

  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
          <LayoutGroup>
            <SeoManager />
            <ScrollToTop />
            <ScrollProgress />
            <CursorGlow />
            <CommandPalette />
            <Navbar />
            <a href="#main-content" className="skip-link">Skip to content</a>
            <main id="main-content">
              <AnimatedRoutes />
            </main>
            <Footer />
          </LayoutGroup>
          </BrowserRouter>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  )
}
