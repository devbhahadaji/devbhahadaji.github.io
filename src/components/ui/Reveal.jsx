import { m, useReducedMotion } from 'motion/react'

const presets = {
  fadeUp: {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  },
  slideIn: {
    hidden: { opacity: 0, x: -36 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  },
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    visible: {
      opacity: 1,
      clipPath: 'inset(0 0 0% 0)',
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  },
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
  preset = 'fadeUp',
}) {
  const reduceMotion = useReducedMotion()
  const Tag = m[as] ?? m.div
  const base = presets[preset] ?? presets.fadeUp
  const variants = {
    hidden: base.hidden,
    visible: {
      ...base.visible,
      transition: { ...base.visible.transition, delay },
    },
  }

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -5% 0px' }}
    >
      {children}
    </Tag>
  )
}

export function Stagger({ children, className = '', stagger = 0.08 }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </m.div>
  )
}

export function StaggerItem({ children, className = '', preset = 'fadeUp' }) {
  return (
    <m.div className={className} variants={presets[preset] ?? presets.fadeUp}>
      {children}
    </m.div>
  )
}
