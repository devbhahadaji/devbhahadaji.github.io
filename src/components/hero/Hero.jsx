import { useRef } from 'react'
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { site } from '../../data'

export function Hero() {
  const root = useRef(null)
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const portraitX = useSpring(pointerX, { stiffness: 90, damping: 24 })
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ['start start', 'end end'],
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.28 })
  const nameTopX = useTransform(smoothProgress, [0, 0.45, 1], ['0vw', '0vw', '-7vw'])
  const nameBottomX = useTransform(smoothProgress, [0, 0.45, 1], ['0vw', '0vw', '7vw'])
  const nameTopY = useTransform(smoothProgress, [0, 0.55, 1], ['0vh', '-2vh', '-11vh'])
  const nameBottomY = useTransform(smoothProgress, [0, 0.55, 1], ['0vh', '2vh', '12vh'])
  const titleScale = useTransform(smoothProgress, [0, 0.55, 1], [1, 0.92, 0.78])
  const portraitScrollX = useTransform(smoothProgress, [0, 0.55, 1], ['0vw', '-8vw', '-24vw'])
  const portraitScrollY = useTransform(smoothProgress, [0, 0.55, 1], ['0vh', '0vh', '4vh'])
  const portraitScale = useTransform(smoothProgress, [0, 0.55, 1], [1, 0.86, 0.62])
  const portraitRadius = useTransform(smoothProgress, [0.45, 0.85], ['0rem', '0.3rem'])
  const copyOpacity = useTransform(smoothProgress, [0, 0.18, 0.38], [1, 1, 0])
  const metaOpacity = useTransform(smoothProgress, [0, 0.18, 0.32], [1, 1, 0])
  const nextOpacity = useTransform(smoothProgress, [0.58, 0.82, 1], [0, 1, 1])
  const nextY = useTransform(smoothProgress, [0.58, 1], ['3rem', '0rem'])
  const frameScale = useTransform(smoothProgress, [0.48, 0.85], [0.78, 1])
  const frameOpacity = useTransform(smoothProgress, [0.48, 0.72], [0, 1])

  function updatePointer(event) {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18)
  }

  function resetPointer() {
    pointerX.set(0)
  }

  return (
    <section
      ref={root}
      className="poster-hero"
      aria-labelledby="hero-title"
      onPointerMove={updatePointer}
      onPointerLeave={resetPointer}
    >
      <div className="poster-hero__stage">
        <div className="poster-hero__grain" aria-hidden />

        <m.div className="poster-hero__meta" style={{ opacity: reduceMotion ? 1 : metaOpacity }}>
          <p>{site.title}</p>
          <p>{site.location.city}, India</p>
        </m.div>

        <m.p
          className="poster-hero__kicker"
          style={{ opacity: reduceMotion ? 1 : copyOpacity }}
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Architecture to interface · one accountable build
        </m.p>

        <m.h1
          id="hero-title"
          className="poster-hero__title"
          style={{ scale: reduceMotion ? 1 : titleScale }}
        >
          <span className="sr-only">{site.name}</span>
          <m.span
            aria-hidden
            className="poster-hero__name poster-hero__name--top"
            style={{ x: reduceMotion ? 0 : nameTopX, y: reduceMotion ? 0 : nameTopY }}
            initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Shubham
          </m.span>
          <m.span
            aria-hidden
            className="poster-hero__name poster-hero__name--bottom"
            style={{ x: reduceMotion ? 0 : nameBottomX, y: reduceMotion ? 0 : nameBottomY }}
            initial={reduceMotion ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            Bhahada
          </m.span>
        </m.h1>

        <m.div
          className="poster-hero__portrait"
          style={{
            x: reduceMotion ? 0 : portraitScrollX,
            y: reduceMotion ? 0 : portraitScrollY,
            scale: reduceMotion ? 1 : portraitScale,
            borderRadius: reduceMotion ? 0 : portraitRadius,
          }}
          initial={reduceMotion ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          <m.div className="poster-hero__portrait-shift" style={{ x: reduceMotion ? 0 : portraitX }}>
            <img
              src="/images/shubham-hero-cutout.webp"
              alt="Shubham Bhahada, full stack developer in Jaipur"
              width="948"
              height="1659"
              fetchPriority="high"
            />
          </m.div>
        </m.div>

        <m.div
          className="poster-hero__portrait-frame"
          aria-hidden
          style={{
            opacity: reduceMotion ? 0 : frameOpacity,
            scale: reduceMotion ? 1 : frameScale,
          }}
        />

        <m.div
          className="poster-hero__statement"
          style={{ opacity: reduceMotion ? 1 : copyOpacity }}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>
            I design and ship production-ready platforms, APIs, and mobile apps—turning
            complex operations into clear products that teams can depend on.
          </p>
          <div className="poster-hero__specialties" aria-label="Core stack">
            <span>Laravel</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Flutter</span>
          </div>
          <div className="poster-hero__actions">
            <a href="#projects" className="line-action focus-ring">
              View selected work
            </a>
            <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="line-action focus-ring">
              Open resume
            </a>
          </div>
        </m.div>

        <m.div
          className="poster-hero__next"
          aria-hidden
          style={{ opacity: reduceMotion ? 0 : nextOpacity, y: reduceMotion ? 0 : nextY }}
        >
          <span>Next · selected work</span>
          <strong>Products<br />in motion</strong>
        </m.div>

        <m.div className="poster-hero__scroll" aria-hidden style={{ opacity: reduceMotion ? 1 : copyOpacity }}>
          <span>Scroll to explore</span>
          <i />
        </m.div>
      </div>
    </section>
  )
}
