import { useState } from 'react'
import {
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { skills } from '../../data'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function SkillCloud() {
  const [groupIndex, setGroupIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const angle = useMotionValue(0)
  const easedAngle = useSpring(angle, { stiffness: 110, damping: 18, mass: 0.8 })
  const counterAngle = useTransform(easedAngle, (v) => -v)
  const velocity = useVelocity(easedAngle)
  const blur = useTransform(velocity, [-1600, -120, 120, 1600], [3.2, 0, 0, 3.2])
  const blurFilter = useTransform(blur, (value) => `blur(${value}px)`)
  const group = skills[groupIndex]
  const step = 360 / group.items.length
  const selected = group.items[selectedIndex]

  useMotionValueEvent(easedAngle, 'change', (value) => {
    const raw = Math.round(-value / step)
    const normalized = ((raw % group.items.length) + group.items.length) % group.items.length
    setSelectedIndex(normalized)
  })

  function selectSkill(index) {
    setSelectedIndex(index)
    angle.set(-index * step)
  }

  function selectGroup(index) {
    setGroupIndex(index)
    setSelectedIndex(0)
    angle.set(0)
  }

  return (
    <Section id="skills" className="skills-section">
      <div className="skills-heading-row">
        <SectionHeading
          title="Skills"
          description="Spin the dial. Each discipline is backed by shipped work, not a logo collection."
        />
        <div className="skill-tabs" role="tablist" aria-label="Skill groups">
          {skills.map((item, index) => (
            <button
              key={item.category}
              type="button"
              role="tab"
              aria-selected={groupIndex === index}
              onClick={() => selectGroup(index)}
              className="focus-ring"
            >
              {item.category}
            </button>
          ))}
        </div>
      </div>

      <div className="skill-dial-layout">
        <div
          className="skill-dial-wrap"
          onWheel={(event) => {
            if (reduceMotion) return
            angle.set(angle.get() - Math.sign(event.deltaY) * 10)

          }}
        >
          <div className="skill-dial__orbit skill-dial__orbit--outer" aria-hidden />
          <div className="skill-dial__orbit skill-dial__orbit--inner" aria-hidden />
          <m.div
            className="skill-dial"
            style={{ rotate: reduceMotion ? -selectedIndex * step : easedAngle }}
            initial={reduceMotion ? false : { scale: 0.86, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            drag={reduceMotion ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0}
            onDrag={(_, info) => angle.set(angle.get() + info.delta.x * 0.36)}
            onDragEnd={(_, info) => angle.set(angle.get() + info.velocity.x * 0.08)}
          >
            {group.items.map((item, index) => (
              <m.button
                key={item.name}
                type="button"
                onClick={() => selectSkill(index)}
                className={`skill-dial__label focus-ring ${selectedIndex === index ? 'is-active' : ''}`}
                style={{
                  '--skill-angle': `${index * step}deg`,
                  filter: reduceMotion ? 'none' : blurFilter,
                }}
                aria-pressed={selectedIndex === index}
              >
                <m.span
                  className="skill-dial__text"
                  style={{
                    rotate: reduceMotion ? selectedIndex * step : counterAngle,
                  }}
                >
                  <span className="skill-dial__upright">{item.name}</span>
                </m.span>
              </m.button>
            ))}
          </m.div>
          <div className="skill-dial__hub" aria-hidden>
            <span>{group.category}</span>
            <i>drag / scroll</i>
          </div>
        </div>

        <m.article
          key={`${group.category}-${selected.name}`}
          className="skill-readout"
          initial={reduceMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="skill-readout__path">stack/{group.category.toLowerCase().replaceAll(' ', '-')}</p>
          <h3>{selected.name}</h3>
          <div
            className="skill-meter"
            role="progressbar"
            aria-label={`${selected.name} working depth`}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={selected.level}
          >
            <m.span initial={{ scaleX: 0 }} animate={{ scaleX: selected.level / 100 }} />
          </div>
          <div className="skill-readout__stats">
            <p><strong>{selected.level}%</strong><span>working depth</span></p>
            <p><strong>{selected.years}</strong><span>in production</span></p>
          </div>
          <p className="skill-readout__label">Related work</p>
          <ul>
            {selected.projects.map((project) => <li key={project}>{project}</li>)}
          </ul>
        </m.article>
      </div>
    </Section>
  )
}
