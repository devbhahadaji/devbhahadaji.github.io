import { m, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { projects } from '../../data'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function LatestRepos() {
  const reduceMotion = useReducedMotion()
  const recent = projects.filter((project) => project.gitVerified).slice(0, 6)

  return (
    <Section id="github" className="github-section">
      <SectionHeading
        title="Recent build log"
        description="Verified from the latest private repositories: active product work without exposing client or source access."
      />
      <div className="repo-grid">
        {recent.map((project, index) => (
            <m.div
              key={project.slug}
              initial={reduceMotion ? false : { y: 28 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.72, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to={`/projects/${project.slug}`} className="repo-card focus-ring">
              <span className="repo-card__dot" aria-hidden />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <footer><span>{project.technologies[0]}</span><span>{project.year}</span></footer>
              </Link>
            </m.div>
        ))}
      </div>
      <p className="repo-privacy-note">Repositories are private; each row opens a public-facing case study instead.</p>
    </Section>
  )
}
