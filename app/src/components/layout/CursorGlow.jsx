import { useEffect, useState } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export function CursorGlow() {
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 420, damping: 36, mass: 0.45 })
  const springY = useSpring(y, { stiffness: 420, damping: 36, mass: 0.45 })
  const [active, setActive] = useState(false)
  const [finePointer] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches)
  const enabled = finePointer && !reduceMotion

  useEffect(() => {
    if (!enabled) return undefined
    const move = (event) => { x.set(event.clientX); y.set(event.clientY) }
    const over = (event) => setActive(Boolean(event.target.closest('a, button, input, textarea, [data-cursor]')))
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return <m.div className="cursor-glow" aria-hidden style={{ x: springX, y: springY, scale: active ? 1.8 : 1 }} />
}
