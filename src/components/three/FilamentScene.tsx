import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { buildDust, buildFilamentGeometry, buildFilamentParticles, buildLoops } from './filamentGeometry'
import { dustVertex, filamentFragment, filamentVertex, pointFragment, sparkVertex } from './shaders'
import { SCENE_CONFIGS, type SceneVariant } from './sceneConfig'
import { motionState } from '../../lib/scroll'

type Props = { variant: SceneVariant; tier: 'low' | 'high' }

const ACCENT = new THREE.Color('#ff4328')
const DEEP = new THREE.Color('#3a0a04')
const HOT = new THREE.Color('#ffd9c9')
const BONE = new THREE.Color('#f2f0ea')

const damp = THREE.MathUtils.damp

function Structure({ variant, tier }: Props) {
  const group = useRef<THREE.Group>(null!)
  const { viewport, gl } = useThree()
  const quality = tier === 'high'
    ? { loops: 16, tubular: 420, radial: 7, sparks: 900, dust: 900 }
    : { loops: 10, tubular: 220, radial: 5, sparks: 320, dust: 320 }

  const loops = useMemo(() => buildLoops(quality.loops), [quality.loops])
  const tubeGeo = useMemo(() => buildFilamentGeometry(loops, quality.tubular, quality.radial), [loops, quality.tubular, quality.radial])
  const sparkGeo = useMemo(() => buildFilamentParticles(loops, quality.sparks), [loops, quality.sparks])
  const dustGeo = useMemo(() => buildDust(quality.dust), [quality.dust])

  const shared = useMemo(
    () => ({
      uTime: { value: 0 },
      uOrder: { value: SCENE_CONFIGS[variant].order },
      uChaos: { value: SCENE_CONFIGS[variant].chaos },
      uUnravel: { value: 0 },
      uStretch: { value: new THREE.Vector3(...SCENE_CONFIGS[variant].stretch) },
    }),
    [],
  )

  const tubeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: filamentVertex,
        fragmentShader: filamentFragment,
        transparent: true,
        uniforms: {
          ...shared,
          uFlow: { value: 1 },
          uOpacity: { value: 0 },
          uColor: { value: ACCENT },
          uDeep: { value: DEEP },
          uHot: { value: HOT },
        },
      }),
    [shared],
  )
  const sparkMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: sparkVertex,
        fragmentShader: pointFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          ...shared,
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
          uSize: { value: 9 },
          uColor: { value: new THREE.Color('#ff7a5c') },
          uOpacity: { value: 0 },
        },
      }),
    [shared, gl],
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
          uTime: shared.uTime,
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
          uSize: { value: 5 },
          uPointer: { value: new THREE.Vector2() },
          uColor: { value: BONE },
          uOpacity: { value: 0 },
        },
      }),
    [shared, gl],
  )

  useEffect(
    () => () => {
      tubeGeo.dispose()
      sparkGeo.dispose()
      dustGeo.dispose()
      tubeMat.dispose()
      sparkMat.dispose()
      dustMat.dispose()
    },
    [tubeGeo, sparkGeo, dustGeo, tubeMat, sparkMat, dustMat],
  )

  // a short "surge" of energy whenever the composition changes
  const surge = useRef(0)
  const prevVariant = useRef(variant)
  useEffect(() => {
    if (prevVariant.current !== variant) surge.current = 1
    prevVariant.current = variant
  }, [variant])

  const spinAngle = useRef(0)
  const ptr = useRef(new THREE.Vector2())

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const cfg = SCENE_CONFIGS[variant]
    const narrow = viewport.width < 7.5
    const u = tubeMat.uniforms
    shared.uTime.value += dt
    surge.current = damp(surge.current, 0, 2.2, dt)

    // scroll response: home hero unravels as you scroll, everywhere it rotates & drifts
    const vh = window.innerHeight || 1
    const heroProgress = Math.min(motionState.scrollY / vh, 1.5)
    const unravelTarget = (variant === 'home' ? heroProgress * 0.55 : 0) + surge.current * 0.35
    shared.uUnravel.value = damp(shared.uUnravel.value, unravelTarget, 4, dt)
    shared.uOrder.value = damp(shared.uOrder.value, cfg.order, 2.2, dt)
    shared.uChaos.value = damp(shared.uChaos.value, cfg.chaos + surge.current * 1.2 + Math.min(Math.abs(motionState.velocity) * 0.02, 0.6), 3, dt)
    shared.uStretch.value.set(
      damp(shared.uStretch.value.x, cfg.stretch[0], 2.5, dt),
      damp(shared.uStretch.value.y, cfg.stretch[1], 2.5, dt),
      damp(shared.uStretch.value.z, cfg.stretch[2], 2.5, dt),
    )
    u.uFlow!.value = damp(u.uFlow!.value, cfg.flow, 2, dt)

    const fadeHero = variant === 'home' ? 1 - Math.min(heroProgress, 1) * 0.55 : 1
    const opacity = cfg.opacity * fadeHero * (narrow ? 0.7 : 1)
    u.uOpacity!.value = damp(u.uOpacity!.value, opacity, 2.4, dt)
    sparkMat.uniforms.uOpacity!.value = u.uOpacity!.value * 0.9
    dustMat.uniforms.uOpacity!.value = damp(dustMat.uniforms.uOpacity!.value, 0.55, 1.5, dt)

    // pointer: eased, subtle
    ptr.current.x = damp(ptr.current.x, motionState.pointerX, 3, dt)
    ptr.current.y = damp(ptr.current.y, motionState.pointerY, 3, dt)
    dustMat.uniforms.uPointer!.value.copy(ptr.current)

    const g = group.current
    spinAngle.current += dt * (cfg.spin + surge.current * 1.4)
    g.rotation.y = spinAngle.current + motionState.scrollProgress * Math.PI * 1.2 + ptr.current.x * 0.45
    g.rotation.x = damp(g.rotation.x, cfg.tilt - ptr.current.y * 0.25 + motionState.scrollProgress * 0.4, 3, dt)
    g.rotation.z = damp(g.rotation.z, -0.18 + ptr.current.x * 0.06, 3, dt)

    const tx = narrow ? 0 : cfg.x
    const ty = (narrow ? cfg.y * 0.4 : cfg.y) + (variant === 'home' ? heroProgress * 0.9 : 0)
    const ts = cfg.scale * (narrow ? Math.max(0.62, viewport.width / 7.5) : 1)
    g.position.x = damp(g.position.x, tx, 2.2, dt)
    g.position.y = damp(g.position.y, ty, 2.2, dt)
    const s = damp(g.scale.x, ts, 2.2, dt)
    g.scale.setScalar(s)
  })

  return (
    <>
      <group ref={group}>
        <mesh geometry={tubeGeo} material={tubeMat} frustumCulled={false} />
        <points geometry={sparkGeo} material={sparkMat} frustumCulled={false} />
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

export default function FilamentScene({ variant, tier }: Props) {
  return (
    <Canvas
      className="!fixed inset-0 !h-[100lvh] !w-screen"
      style={{ pointerEvents: 'none' }}
      dpr={tier === 'high' ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 8.5], fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: tier === 'high', alpha: true, powerPreference: 'high-performance', stencil: false }}
      aria-hidden
    >
      <PerformanceMonitor />
      <AdaptiveDpr pixelated={false} />
      <CameraRig />
      <Structure variant={variant} tier={tier} />
    </Canvas>
  )
}
