import { Link, Navigate, useParams } from 'react-router-dom'
import { m } from 'motion/react'
import { getProjectBySlug } from '../data'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  if (!project) return <Navigate to="/" replace />

  return (
    <article className="case-study">
      <header className="case-study__hero">
        <div className="container-page">
          <Link to="/#projects" className="case-study__back focus-ring">Back to selected work</Link>
          <p className="case-study__category">{project.category} · {project.year}</p>
          <m.h1
            layoutId={`project-title-${project.slug}`}
          >
            {project.title}
          </m.h1>
          <div className="case-study__meta">
            <p>{project.role}</p>
            <p>{project.duration}</p>
            <p>{project.status}</p>
          </div>
        </div>
      </header>

      <div className="case-study__visual">
        {project.image ? (
          <img src={project.image} alt={`${project.title} interface overview`} width="1440" height="900" />
        ) : (
          <div className="case-study__fallback">{project.title}</div>
        )}
      </div>

      <div className="container-page case-study__body">
        <section className="case-study__overview">
          <h2>Overview</h2>
          <p>{project.longDescription}</p>
          <div className="case-study__actions">
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="line-action focus-ring">
                Open live project
              </a>
            ) : null}
            {project.playStoreUrl ? (
              <a href={project.playStoreUrl} target="_blank" rel="noreferrer" className="line-action focus-ring">
                Get it on Google Play
              </a>
            ) : null}
            <Link to="/#contact" className="line-action focus-ring">Discuss similar work</Link>
          </div>
        </section>

        <aside className="case-study__stack">
          <h2>Working stack</h2>
          <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </aside>

        {project.features.length ? (
          <section className="case-study__features">
            <h2>What shipped</h2>
            <ol>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ol>
          </section>
        ) : null}

        {project.challenges.length ? (
          <section className="case-study__challenges">
            <h2>Problems solved</h2>
            {project.challenges.map((challenge) => (
              <article key={challenge.title}>
                <h3>{challenge.title}</h3>
                <p>{challenge.solution}</p>
              </article>
            ))}
          </section>
        ) : null}
      </div>

      {project.gallery.length ? (
        <div className="case-study__gallery">
          {project.gallery.map((item) => (
            <figure key={item.image}>
              <img src={item.image} alt={item.caption} loading="lazy" decoding="async" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </article>
  )
}
