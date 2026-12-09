import { Link } from 'react-router-dom'
import { m } from 'motion/react'

export function ProjectCard({ project, compact = false }) {
  return (
    <Link
      to={`/projects/${project.slug}/`}
      className="focus-ring group block h-full rounded-[var(--radius)]"
    >
      <m.article
        layoutId={`project-card-${project.slug}`}
        className={`project-card flex h-full flex-col overflow-hidden rounded-[var(--radius)] ${compact ? 'project-card--compact' : ''}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              loading="lazy"
              decoding="async"
              width={640}
              height={400}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="project-cover">
              <span aria-hidden>{project.title.slice(0, 2).toUpperCase()}</span>
              <strong>{project.title}</strong>
              <small>case study / {project.year}</small>
            </div>
          )}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="frost-chip px-2.5 py-1 text-xs text-[var(--ink)]">
              {project.projectType}
            </span>
            <span className="frost-chip px-2.5 py-1 text-xs text-[var(--muted)]">
              {project.status}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <m.h3
            layoutId={`project-title-${project.slug}`}
            className="font-display text-lg font-semibold tracking-tight"
          >
            {project.title}
          </m.h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </m.article>
    </Link>
  )
}
