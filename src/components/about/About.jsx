import { m, useReducedMotion } from 'motion/react'
import { about, site } from '../../data'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const reduceMotion = useReducedMotion()

  return (
    <Section id="about" className="about-section">
      <SectionHeading
        title="Built for the difficult middle"
        description="The place where product decisions, interfaces, APIs, data, and delivery have to work together."
      />

      <div className="about-editorial">
        <m.p
          className="about-editorial__lead"
          initial={reduceMotion ? false : { x: '-7vw', opacity: 0.35 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {about.intro}
        </m.p>
        <m.div
          className="about-editorial__body"
          initial={reduceMotion ? false : { y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>{about.details}</p>
          <p className="about-editorial__location">{site.location.display}</p>
        </m.div>
      </div>

      <div className="about-proof" aria-label="Career highlights">
        {about.stats.map((stat, index) => (
          <m.div
            key={stat.label}
            initial={reduceMotion ? false : { y: 42, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.62, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <strong>{stat.value}{stat.suffix}</strong>
            <span>{stat.label}</span>
          </m.div>
        ))}
      </div>
    </Section>
  )
}
