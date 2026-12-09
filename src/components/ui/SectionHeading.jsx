import { m, useReducedMotion } from 'motion/react'

export function SectionHeading({ title, description }) {
  const reduceMotion = useReducedMotion()

  return (
    <header className="section-heading">
      <m.h2
        initial={reduceMotion ? false : { y: '0.75em', opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.65 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      >
        {title}
      </m.h2>
      {description ? (
        <m.p
          initial={reduceMotion ? false : { y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{ duration: 0.66, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {description}
        </m.p>
      ) : null}
    </header>
  )
}
