import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { RINGS, buildDust, buildRibbon, ringPose, tumbleAxes } from './orbitGeometry'
import { dustVertex, pointFragment, ribbonFragment, ribbonVertex } from './shaders'
import { SCENE_CONFIGS, type SceneVariant } from './sceneConfig'
import { motionState } from '../../lib/scroll'

type Props = { variant: SceneVariant; tier: 'low' | 'high' }

const RED = new THREE.Color('#ea2a1f')
const DEEP = new THREE.Color('#5e0906')
const HI = new THREE.Color('#ffd9cf')
const INK = new THREE.Color('#080808')
const BONE = new THREE.Color('#ececea')

const damp = THREE.MathUtils.damp
const TAU = Math.PI * 2
const nearest = (a: number, step: number) => Math.round(a / step) * step

function Orbits({ variant, tier }: Props) {
  const group = useRef<THREE.Group>(null!)
  const rings = useRef<THREE.Group[]>([])
  const ribbons = useRef<THREE.Mesh[]>([])
  const { viewport, gl, camera } = useThree()

  const geos = useMemo(() => RINGS.map((r) => buildRibbon(r.phase, tier === 'high' ? 360 : 200)), [tier])
  const poses = useMemo(() => RINGS.map((_, i) => ringPose(i)), [])
  const axes = useMemo(() => tumbleAxes(RINGS.length), [])
  const dustGeo = useMemo(() => buildDust(tier === 'high' ? 900 : 320), [tier])

  const mats = useMemo(
    () =>
      RINGS.map(
        (_, i) =>
          new THREE.ShaderMaterial({
            vertexShader: ribbonVertex,
            fragmentShader: ribbonFragment,
            side: THREE.DoubleSide,
            uniforms: {
              uBase: { value: RED },
              uDeep: { value: DEEP },
              uHi: { value: HI },
              uInk: { value: INK },
              uTime: { value: 0 },
              uFlow: { value: 1 },
              uOpacity: { value: 0 },
              uPhase: { value: i * 0.33 },
              uCenterZ: { value: -8.5 },
            },
          }),
      ),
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
      mats.forEach((m) => m.dispose())
      dustGeo.dispose()
      dustMat.dispose()
    },
    [geos, mats, dustGeo, dustMat],
  )

  // a short burst of motion whenever the route changes
  const surge = useRef(0)
  const prevVariant = useRef(variant)
  useEffect(() => {
    if (prevVariant.current !== variant) surge.current = 1
    prevVariant.current = variant
  }, [variant])

  const angles = useRef(RINGS.map((_, i) => 0.9 + i * 1.7))
  const orbit = useRef(RINGS.map(() => 0))
  const spin = useRef(0)
  const align = useRef(SCENE_CONFIGS[variant].order)
  const spread = useRef(0)
  const opacity = useRef(0)
  const flow = useRef(1)
  const ptr = useRef(new THREE.Vector2())
  const q = useMemo(() => new THREE.Quaternion(), [])
  const center = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const cfg = SCENE_CONFIGS[variant]
    const narrow = viewport.width < 7.5
    dustMat.uniforms.uTime!.value += dt
    surge.current = damp(surge.current, 0, 2.2, dt)

    // home: the orbits start in the logo pose and come apart as you scroll the hero
    const vh = window.innerHeight || 1
    const hero = Math.min(motionState.scrollY / vh, 1.5)
    const alignTarget = Math.max(0, Math.min(1, (variant === 'home' ? cfg.order - hero * 0.9 : cfg.order) - surge.current * 0.6))
    align.current = damp(align.current, alignTarget, 2.4, dt)
    const a = align.current
    spread.current = damp(spread.current, (variant === 'home' ? hero * 0.5 : 0) + surge.current * 0.25, 3, dt)

    flow.current = damp(flow.current, cfg.flow, 2, dt)
    const target = cfg.opacity * (variant === 'home' ? 1 - Math.min(hero, 1) * 0.45 : 1) * (narrow ? 0.75 : 1)
    opacity.current = damp(opacity.current, target, 2.4, dt)

    // every ring keeps orbiting in its own plane; when unlocked it also tumbles about its own axis
    const tumble = cfg.chaos + Math.min(Math.abs(motionState.velocity) * 0.02, 0.8)
    rings.current.forEach((ring, i) => {
      if (!ring) return
      let ang = angles.current[i]! + dt * RINGS[i]!.speed * 1.4 * tumble * (1 - a)
      ang = damp(ang, nearest(ang, TAU), 3.2 * a * a, dt)
      angles.current[i] = ang
      ring.quaternion.copy(q.setFromAxisAngle(axes[i]!, ang)).multiply(poses[i]!)
      const k = 1 + spread.current * (i - 1) * -0.3
      ring.scale.set(cfg.stretch[0] * k, cfg.stretch[1] * k, cfg.stretch[2] * k)
      orbit.current[i] = orbit.current[i]! + dt * RINGS[i]!.speed * flow.current * (0.6 + surge.current)
      const rib = ribbons.current[i]
      if (rib) rib.rotation.z = orbit.current[i]!
      const u = mats[i]!.uniforms
      u.uTime!.value += dt
      u.uFlow!.value = flow.current
      u.uOpacity!.value = opacity.current
    })
    dustMat.uniforms.uOpacity!.value = damp(dustMat.uniforms.uOpacity!.value, 0.5, 1.5, dt)

    // pointer: eased, subtle, and calmer when the orbits are locked
    ptr.current.x = damp(ptr.current.x, motionState.pointerX, 3, dt)
    ptr.current.y = damp(ptr.current.y, motionState.pointerY, 3, dt)
    dustMat.uniforms.uPointer!.value.copy(ptr.current)
    const calm = 1 - a * 0.75

    const g = group.current
    spin.current += dt * (cfg.spin + surge.current * 1.2) * (1 - a)
    spin.current = damp(spin.current, nearest(spin.current, TAU), 2.6 * a * a, dt)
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
    // the shader darkens whatever sits behind the centre of the structure
    center.setFromMatrixPosition(g.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
    mats.forEach((m) => (m.uniforms.uCenterZ!.value = center.z))
  })

  return (
    <>
      <group ref={group}>
        {geos.map((geo, i) => (
          <group key={i} ref={(r) => { if (r) rings.current[i] = r }}>
            <mesh ref={(m) => { if (m) ribbons.current[i] = m }} geometry={geo} material={mats[i]} frustumCulled={false} />
          </group>
        ))}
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

export default function OrbitScene({ variant, tier }: Props) {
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
      <Orbits variant={variant} tier={tier} />
    </Canvas>
  )
}
