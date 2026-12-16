import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { buildDust, buildFrame, frameAxes } from './cipherGeometry'
import { dustVertex, frameFragment, frameVertex, haloFragment, haloVertex, pointFragment } from './shaders'
import { SCENE_CONFIGS, type SceneVariant } from './sceneConfig'
import { motionState } from '../../lib/scroll'

type Props = { variant: SceneVariant; tier: 'low' | 'high' }

const ACCENT = new THREE.Color('#d0282e')
const BASE = new THREE.Color('#3b3a37')
const RIM = new THREE.Color('#e9e6df')
const BONE = new THREE.Color('#e9e6df')

/** The three nested frames: half size, bar thickness, tumble speed. */
const FRAMES = [
  { half: 1.25, thick: 0.115, speed: 0.32 },
  { half: 0.86, thick: 0.095, speed: -0.46 },
  { half: 0.5, thick: 0.08, speed: 0.6 },
]

const damp = THREE.MathUtils.damp
const TAU = Math.PI * 2
const QUARTER = Math.PI / 2
const nearest = (a: number, step: number) => Math.round(a / step) * step

function Cipher({ variant, tier }: Props) {
  const group = useRef<THREE.Group>(null!)
  const frames = useRef<THREE.Mesh[]>([])
  const { viewport, gl } = useThree()

  const geos = useMemo(() => FRAMES.map((f, i) => buildFrame(f.half, f.thick, 11 + i * 7)), [])
  const axes = useMemo(() => frameAxes(FRAMES.length), [])
  const dustGeo = useMemo(() => buildDust(tier === 'high' ? 900 : 320), [tier])

  const frameMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: frameVertex,
        fragmentShader: frameFragment,
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uFlow: { value: 1 },
          uOpacity: { value: 0 },
          uHeat: { value: 1 },
          uCore: { value: new THREE.Vector3() },
          uBase: { value: BASE },
          uRim: { value: RIM },
          uAccent: { value: ACCENT },
        },
      }),
    [],
  )
  const coreMat = useMemo(() => new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0, toneMapped: false }), [])
  const haloMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: haloVertex,
        fragmentShader: haloFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: ACCENT }, uOpacity: { value: 0 } },
      }),
    [],
  )
  const dustMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dustVertex,
        fragmentShader: pointFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
          uSize: { value: 5 },
          uPointer: { value: new THREE.Vector2() },
          uColor: { value: BONE },
          uOpacity: { value: 0 },
        },
      }),
    [gl],
  )

  useEffect(
    () => () => {
      geos.forEach((g) => g.dispose())
      dustGeo.dispose()
      frameMat.dispose()
      coreMat.dispose()
      haloMat.dispose()
      dustMat.dispose()
    },
    [geos, dustGeo, frameMat, coreMat, haloMat, dustMat],
  )

  // a short burst of motion whenever the route changes
  const surge = useRef(0)
  const prevVariant = useRef(variant)
  useEffect(() => {
    if (prevVariant.current !== variant) surge.current = 1
    prevVariant.current = variant
  }, [variant])

  const angles = useRef(FRAMES.map((_, i) => 0.9 + i * 1.7))
  const spin = useRef(0)
  const align = useRef(SCENE_CONFIGS[variant].order)
  const spread = useRef(0)
  const ptr = useRef(new THREE.Vector2())
  const q = useMemo(() => new THREE.Quaternion(), [])

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const cfg = SCENE_CONFIGS[variant]
    const narrow = viewport.width < 7.5
    const fu = frameMat.uniforms
    fu.uTime!.value += dt
    dustMat.uniforms.uTime!.value += dt
    surge.current = damp(surge.current, 0, 2.2, dt)

    // home: the frames start locked into the logo and come apart as you scroll the hero
    const vh = window.innerHeight || 1
    const hero = Math.min(motionState.scrollY / vh, 1.5)
    const alignTarget = Math.max(0, Math.min(1, (variant === 'home' ? cfg.order - hero * 0.9 : cfg.order) - surge.current * 0.6))
    align.current = damp(align.current, alignTarget, 2.4, dt)
    const a = align.current
    spread.current = damp(spread.current, (variant === 'home' ? hero * 0.5 : 0) + surge.current * 0.25, 3, dt)

    // each frame tumbles about its own axis; as it aligns it settles back to rest
    const tumble = cfg.chaos + Math.min(Math.abs(motionState.velocity) * 0.02, 0.8)
    frames.current.forEach((m, i) => {
      if (!m) return
      let ang = angles.current[i]! + dt * FRAMES[i]!.speed * tumble * (1 - a)
      ang = damp(ang, nearest(ang, TAU), 3.2 * a * a, dt)
      angles.current[i] = ang
      m.quaternion.copy(q.setFromAxisAngle(axes[i]!, ang))
      const sx = cfg.stretch[0], sy = cfg.stretch[1], sz = cfg.stretch[2]
      const k = 1 + spread.current * (i - 1) * -0.35
      m.scale.set(sx * k, sy * k, sz * k)
    })

    fu.uFlow!.value = damp(fu.uFlow!.value, cfg.flow, 2, dt)
    const opacity = cfg.opacity * (variant === 'home' ? 1 - Math.min(hero, 1) * 0.45 : 1) * (narrow ? 0.75 : 1)
    fu.uOpacity!.value = damp(fu.uOpacity!.value, opacity, 2.4, dt)
    coreMat.opacity = fu.uOpacity!.value
    haloMat.uniforms.uOpacity!.value = fu.uOpacity!.value * (0.55 + surge.current * 0.6)
    dustMat.uniforms.uOpacity!.value = damp(dustMat.uniforms.uOpacity!.value, 0.5, 1.5, dt)

    // pointer: eased, subtle, and calmer when the frames are locked
    ptr.current.x = damp(ptr.current.x, motionState.pointerX, 3, dt)
    ptr.current.y = damp(ptr.current.y, motionState.pointerY, 3, dt)
    dustMat.uniforms.uPointer!.value.copy(ptr.current)
    const calm = 1 - a * 0.7

    const g = group.current
    spin.current += dt * (cfg.spin + surge.current * 1.2) * (1 - a)
    spin.current = damp(spin.current, nearest(spin.current, QUARTER), 2.6 * a * a, dt)
    g.rotation.y = spin.current + (motionState.scrollProgress * Math.PI * 0.8 + ptr.current.x * 0.4) * calm
    g.rotation.x = damp(g.rotation.x, (cfg.tilt - ptr.current.y * 0.25 + motionState.scrollProgress * 0.3) * calm, 3, dt)
    g.rotation.z = damp(g.rotation.z, ptr.current.x * 0.05 * calm, 3, dt)

    const tx = narrow ? 0 : cfg.x
    const ty = (narrow ? cfg.y * 0.4 : cfg.y) + (variant === 'home' ? hero * 0.9 : 0)
    const ts = cfg.scale * (narrow ? Math.max(0.62, viewport.width / 7.5) : 1)
    g.position.x = damp(g.position.x, tx, 2.2, dt)
    g.position.y = damp(g.position.y, ty, 2.2, dt)
    g.scale.setScalar(damp(g.scale.x, ts, 2.2, dt))
    g.updateMatrixWorld()
    fu.uCore!.value.setFromMatrixPosition(g.matrixWorld)
  })

  return (
    <>
      <group ref={group}>
        {geos.map((geo, i) => (
          <mesh key={i} ref={(m) => { if (m) frames.current[i] = m }} geometry={geo} material={frameMat} frustumCulled={false} />
        ))}
        <mesh material={coreMat}>
          <sphereGeometry args={[0.16, 32, 16]} />
        </mesh>
        <mesh material={haloMat} frustumCulled={false}>
          <planeGeometry args={[1.5, 1.5]} />
        </mesh>
      </group>
      <points geometry={dustGeo} material={dustMat} frustumCulled={false} />
    </>
  )
}

function CameraRig() {
  useFrame((state, dt) => {
    const cam = state.camera
    cam.position.x = damp(cam.position.x, motionState.pointerX * 0.35, 2, Math.min(dt, 0.05))
    cam.position.y = damp(cam.position.y, motionState.pointerY * 0.25, 2, Math.min(dt, 0.05))
    cam.lookAt(0, 0, 0)
  })
  return null
}

export default function CipherScene({ variant, tier }: Props) {
  return (
    <Canvas
      className="!fixed inset-0 !h-[100lvh] !w-screen"
      style={{ pointerEvents: 'none' }}
      dpr={tier === 'high' ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 8.5], fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
      aria-hidden
    >
      <PerformanceMonitor />
      <AdaptiveDpr pixelated={false} />
      <CameraRig />
      <Cipher variant={variant} tier={tier} />
    </Canvas>
  )
}
