import { useMemo, useRef, useState } from 'react'
import { m, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { projects } from '../../data'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectFilters } from './ProjectFilters'

const CHAPTER_COLORS = [
  ['#f2ef42', '#17376f'],
  ['#ff5b3f', '#ece8dc'],
  ['#3157d5', '#f1eddf'],
  ['#171717', '#f2ef42'],
  ['#f0eadc', '#17376f'],
  ['#ed3d32', '#111111'],
]

function matchesFilter(project, filter) {
  if (filter === 'all') return true
  if (filter === 'web' || filter === 'app') return project.projectType === filter
  return project.status === filter
}

function ProjectChapter({ project, index }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.28 })
  const mediaScale = useTransform(smoothProgress, [0, 0.48, 1], [1.22, 1.04, 0.94])
  const mediaY = useTransform(smoothProgress, [0, 0.55, 1], ['10%', '0%', '-7%'])
  const mediaClip = useTransform(
    smoothProgress,
    [0, 0.18, 0.58, 1],
    ['inset(35% 18% 35% 18%)', 'inset(20% 11% 20% 11%)', 'inset(3% 0% 3% 0%)', 'inset(0% 0% 0% 0%)'],
  )
  const titleX = useTransform(smoothProgress, [0, 0.55, 1], ['0vw', '1vw', '5vw'])
  const titleY = useTransform(smoothProgress, [0, 0.55, 1], ['18vh', '0vh', '-2vh'])
  const titleScale = useTransform(smoothProgress, [0, 0.6, 1], [1.08, 0.94, 0.78])
  const titleOpacity = useTransform(smoothProgress, [0, 0.12, 0.78, 0.92, 1], [0.72, 1, 1, 0, 0])
  const detailOpacity = useTransform(smoothProgress, [0.18, 0.48, 0.88, 1], [0, 1, 1, 0])
  const detailY = useTransform(smoothProgress, [0.18, 0.5], ['2.5rem', '0rem'])
  const indexY = useTransform(smoothProgress, [0, 1], ['-12vh', '12vh'])
  const [background, foreground] = CHAPTER_COLORS[index % CHAPTER_COLORS.length]

  return (
    <article
      ref={ref}
      className="project-chapter"
      style={{ '--chapter-bg': background, '--chapter-ink': foreground }}
    >
      <div className="project-chapter__sticky">
        <m.div
          className="project-chapter__index"
          aria-hidden
          style={{ y: reduceMotion ? 0 : indexY }}
        >
          {String(index + 1).padStart(2, '0')}
        </m.div>

        <div className="project-chapter__meta">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <p>{project.category}</p>
          <p>{project.year}</p>
        </div>

        <m.h3
          style={{
            x: reduceMotion ? 0 : titleX,
            y: reduceMotion ? 0 : titleY,
            scale: reduceMotion ? 1 : titleScale,
            opacity: reduceMotion ? 1 : titleOpacity,
          }}
        >
          {project.title}
        </m.h3>

        <m.div
          className="project-chapter__media-wrap"
          style={{ clipPath: reduceMotion ? 'inset(0%)' : mediaClip }}
        >
          <Link to={`/projects/${project.slug}/`} className="project-chapter__media focus-ring">
            {project.image ? (
              <m.img
                src={project.image}
                alt={`${project.title} interface preview`}
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                width="1200"
                height="750"
                style={{
                  y: reduceMotion ? 0 : mediaY,
                  scale: reduceMotion ? 1 : mediaScale,
                }}
              />
            ) : (
              <div className="project-chapter__fallback">
                <strong>{project.title}</strong>
                <span>Case study</span>
              </div>
            )}
            <span className="project-chapter__open">Open case study</span>
          </Link>
        </m.div>

        <m.div
          className="project-chapter__summary"
          style={{ opacity: reduceMotion ? 1 : detailOpacity, y: reduceMotion ? 0 : detailY }}
        >
          <p>{project.description}</p>
          <ul aria-label="Technologies">
            {project.technologies.slice(0, 5).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <div className="project-chapter__links">
            <Link to={`/projects/${project.slug}/`} className="focus-ring">Case study</Link>
            {project.playStoreUrl ? (
              <a href={project.playStoreUrl} target="_blank" rel="noreferrer" className="focus-ring">
                Google Play ↗
              </a>
            ) : null}
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="focus-ring">
                Visit live site ↗
              </a>
            ) : null}
          </div>
        </m.div>
      </div>
    </article>
  )
}

function ProjectArchive({ items }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="project-archive container-page">
      <div className="project-archive__heading">
        <p>Full project index</p>
        <span>{String(items.length).padStart(2, '0')} builds</span>
      </div>
      <div className="project-archive__list">
        {items.map((project, index) => (
          <m.article
            key={project.slug}
            className="project-archive__item"
            initial={reduceMotion ? false : { x: index % 2 === 0 ? -36 : 36, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.62, delay: Math.min(index * 0.025, 0.16), ease: [0.16, 1, 0.3, 1] }}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <p>{project.category} · {project.year}</p>
              <h3>{project.title}</h3>
            </div>
            <div className="project-archive__actions">
              <Link to={`/projects/${project.slug}/`} className="focus-ring">Case study</Link>
              {project.playStoreUrl ? (
                <a href={project.playStoreUrl} target="_blank" rel="noreferrer" className="focus-ring">
                  Google Play ↗
                </a>
              ) : null}
              {project.demoUrl ? (
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="focus-ring">
                  Visit ↗
                </a>
              ) : !project.playStoreUrl ? (
                <span>Private build</span>
              ) : null}
            </div>
          </m.article>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('all')
  const filtered = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)),
    [filter],
  )
  const featured = useMemo(() => filtered.filter((project) => project.featured).slice(0, 6), [filtered])
  const archive = useMemo(
    () => [...filtered].sort((a, b) => Number(b.year) - Number(a.year) || Number(Boolean(b.gitVerified)) - Number(Boolean(a.gitVerified))),
    [filtered],
  )

  return (
    <section id="projects" className="projects-section">
      <div className="container-page projects-section__header">
        <SectionHeading
          title="Selected work"
          description="Systems, service platforms, and mobile products built around real operational needs."
        />
        <ProjectFilters active={filter} onChange={setFilter} />
      </div>
      <div className="project-chapters" aria-live="polite">
        {featured.map((project, index) => (
          <ProjectChapter key={project.slug} project={project} index={index} />
        ))}
      </div>
      <ProjectArchive items={archive} />
    </section>
  )
}
