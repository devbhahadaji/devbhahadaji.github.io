import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export function MagneticLink({ children, className = '', strength = 0.18, ...props }) {
  const reduceMotion = useReducedMotion()
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const x = useSpring(targetX, { stiffness: 300, damping: 22, mass: 0.35 })
  const y = useSpring(targetY, { stiffness: 300, damping: 22, mass: 0.35 })

  function onPointerMove(event) {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    targetX.set((event.clientX - bounds.left - bounds.width / 2) * strength)
    targetY.set((event.clientY - bounds.top - bounds.height / 2) * strength)
  }

  function reset() {
    targetX.set(0)
    targetY.set(0)
  }

  return (
    <m.a
      {...props}
      className={className}
      style={{ x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </m.a>
  )
}
