import { useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { experience } from '../../data'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

function ExperienceCard({ job, expanded, onToggle, index, reduceMotion }) {
  const hasOutcomes = job.achievements?.length > 0 || job.technologies?.length > 0

  return (
    <m.article
      className="experience-card"
      initial={reduceMotion ? false : { x: index % 2 === 0 ? 42 : -24, opacity: 0.25 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.32 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
    >
      <m.span
        className="experience-node"
        aria-hidden
        initial={reduceMotion ? false : { scale: 0, rotate: -45 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.4, delay: 0.12 }}
      />
      <div className="experience-card__header">
        <div>
          <p className="experience-card__period">{job.duration}</p>
          <h3>{job.position}</h3>
          <p className="experience-card__company">
            {job.companyUrl ? (
              <a href={job.companyUrl} target="_blank" rel="noreferrer" className="focus-ring">
                {job.company}
              </a>
            ) : job.company}
            {job.location ? <span>{job.location}</span> : null}
          </p>
        </div>
        {hasOutcomes ? (
          <button
            type="button"
            className="experience-toggle focus-ring"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={`experience-${job.id}`}
          >
            {expanded ? 'Collapse' : 'Read outcomes'}
            <span aria-hidden>{expanded ? '−' : '+'}</span>
          </button>
        ) : null}
      </div>
      <p className="experience-card__summary">{job.description}</p>
      <AnimatePresence initial={false}>
        {expanded && hasOutcomes ? (
          <m.div
            id={`experience-${job.id}`}
            className="experience-card__details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.3, 1] }}
          >
            <ul>
              {job.achievements.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="experience-card__stack">
              {job.technologies.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </m.article>
  )
}

export function Timeline() {
  const ref = useRef(null)
  const [openId, setOpenId] = useState(experience.find((job) => job.achievements?.length)?.id)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.78', 'end 0.28'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 })

  return (
    <Section id="experience" className="experience-section">
      <SectionHeading
        title="Experience"
        description="A traced record of products delivered, systems improved, and responsibility earned."
      />
      <div ref={ref} className="experience-timeline">
        <div className="experience-line" aria-hidden>
          <m.span style={{ scaleY: reduceMotion ? 1 : progress }} />
        </div>
        {experience.map((job, index) => (
          <ExperienceCard
            key={job.id}
            job={job}
            index={index}
            reduceMotion={reduceMotion}
            expanded={openId === job.id}
            onToggle={() => setOpenId((current) => current === job.id ? null : job.id)}
          />
        ))}
      </div>
    </Section>
  )
}
