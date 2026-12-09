import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useTheme } from '../../contexts/ThemeContext'

const POINTS = 10000
const LOGOS = [
  { label: 'React', mark: 'R', position: [-1.05, 0.55, 0.42] },
  { label: 'Laravel', mark: 'L', position: [0.9, 0.76, 0.2] },
  { label: 'Node', mark: 'N', position: [-0.68, -0.76, 0.5] },
  { label: 'Flutter', mark: 'F', position: [0.86, -0.55, 0.4] },
  { label: 'TypeScript', mark: 'TS', position: [0.04, 0.04, 0.82] },
]

function useInView(ref) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '160px', threshold: 0 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])

  return visible
}

function pointCloud() {
  const scatter = new Float32Array(POINTS * 3)
  const sphere = new Float32Array(POINTS * 3)
  const seeds = new Float32Array(POINTS)

  for (let index = 0; index < POINTS; index += 1) {
    const offset = index * 3
    const y = 1 - (index / (POINTS - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const angle = Math.PI * (3 - Math.sqrt(5)) * index
    const shell = 1.52 + Math.sin(index * 17.13) * 0.045
    sphere[offset] = Math.cos(angle) * radius * shell
    sphere[offset + 1] = y * shell
    sphere[offset + 2] = Math.sin(angle) * radius * shell

    const spread = 3.4 + (index % 17) * 0.08
    scatter[offset] = (Math.random() - 0.5) * spread
    scatter[offset + 1] = (Math.random() - 0.5) * spread
    scatter[offset + 2] = (Math.random() - 0.5) * spread
    seeds[index] = Math.random()
  }

  return { scatter, sphere, seeds }
}

const vertexShader = `
  attribute vec3 aTarget;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uPress;
  uniform float uHover;
  uniform vec2 uPointer;
  varying float vGlow;

  void main() {
    float eased = 1.0 - pow(1.0 - uProgress, 3.0);
    vec3 formed = mix(position, aTarget, eased);
    vec3 normalDir = normalize(aTarget);
    float wave = sin(uTime * 2.1 + aSeed * 34.0) * 0.035 * uHover;
    float pointerInfluence = max(0.0, 1.0 - distance(normalDir.xy, uPointer * 0.9));
    formed += normalDir * (wave + pointerInfluence * 0.15 * uHover);
    formed.xy *= 1.0 - uPress * 0.11;
    formed.z *= 1.0 + uPress * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(formed, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (2.1 + aSeed * 1.9 + pointerInfluence * 2.4) * (5.0 / -mvPosition.z);
    vGlow = 0.42 + aSeed * 0.55 + pointerInfluence * 0.4;
  }
`

const fragmentShader = `
  uniform vec3 uColor;
  varying float vGlow;

  void main() {
    float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
    float alpha = smoothstep(0.5, 0.08, distanceToCenter) * vGlow;
    gl_FragColor = vec4(uColor, alpha);
  }
`

function ParticleCore({ color }) {
  const group = useRef(null)
  const material = useRef(null)
  const progress = useRef(0)
  const hover = useRef(0)
  const press = useRef(0)
  const { scatter, sphere, seeds } = useMemo(() => pointCloud(), [])
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(color) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uPress: { value: 0 },
      uHover: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
    }),
    [color],
  )

  useFrame((state, delta) => {
    if (!group.current || !material.current) return
    progress.current = THREE.MathUtils.damp(progress.current, 1, 2.8, delta)
    hover.current = THREE.MathUtils.damp(hover.current, material.current.userData.hover ?? 0, 6, delta)
    press.current = THREE.MathUtils.damp(press.current, material.current.userData.press ?? 0, 9, delta)
    const liveUniforms = material.current.uniforms
    liveUniforms.uProgress.value = progress.current
    liveUniforms.uTime.value = state.clock.elapsedTime
    liveUniforms.uHover.value = hover.current
    liveUniforms.uPress.value = press.current
    liveUniforms.uPointer.value.lerp(state.pointer, 0.08)
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.22 + state.clock.elapsedTime * 0.055,
      3,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.15,
      3,
      delta,
    )
  })

  return (
    <group ref={group}>
      <points
        onPointerOver={() => {
          material.current.userData.hover = 1
          document.body.dataset.orbActive = 'true'
        }}
        onPointerOut={() => {
          material.current.userData.hover = 0
          material.current.userData.press = 0
          delete document.body.dataset.orbActive
        }}
        onPointerDown={(event) => {
          event.stopPropagation()
          material.current.userData.press = 1
        }}
        onPointerUp={() => {
          material.current.userData.press = 0
        }}
      >
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[scatter, 3]} />
          <bufferAttribute attach="attributes-aTarget" args={[sphere, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </points>
      <mesh scale={0.8}>
        <icosahedronGeometry args={[1, 5]} />
        <meshBasicMaterial color={color} transparent opacity={0.045} />
      </mesh>
    </group>
  )
}

export default function HeroScene() {
  const root = useRef(null)
  const visible = useInView(root)
  const { isDark } = useTheme()

  const color = isDark ? '#5DE2F2' : '#087C91'

  return (
    <div ref={root} className="hero-scene" aria-hidden>
      <div className="hero-scene__aura" />
      {visible ? (
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <ParticleCore color={color} />
        </Canvas>
      ) : null}
      {visible ? (
        <div className="hero-scene__logos">
          {LOGOS.map((logo) => <span key={logo.label} title={logo.label}>{logo.mark}</span>)}
        </div>
      ) : null}
      <p className="hero-scene__label">10,000 live points · press the core</p>
    </div>
  )
}
