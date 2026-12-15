/* Custom GLSL for the Sch1z0 filament. No scene lights: lighting is computed here. */

const morph = /* glsl */ `
  uniform float uTime;
  uniform float uOrder;
  uniform float uChaos;
  uniform float uUnravel;
  uniform vec3 uStretch;

  vec3 morphPos(vec3 a, vec3 b, float seed) {
    // per-loop staggered morph so the change ripples through the structure
    float o = smoothstep(0.0, 1.0, clamp(uOrder * 1.35 - seed * 0.35, 0.0, 1.0));
    vec3 p = mix(a, b, o);
    float t = uTime * 0.22;
    float amp = uChaos * 0.085 * (1.0 - o * 0.7);
    p += amp * vec3(
      sin(p.y * 1.7 + t + seed * 6.28),
      sin(p.z * 2.1 + t * 1.3 + seed * 3.1),
      sin(p.x * 1.5 + t * 0.8 + seed * 9.4)
    );
    p *= 1.0 + uUnravel * (0.18 + 0.55 * seed);
    return p * uStretch;
  }
`

export const filamentVertex = /* glsl */ `
  ${morph}
  attribute vec3 aPosB;
  attribute vec3 aNormB;
  attribute float aSeed;
  varying vec2 vUv;
  varying float vSeed;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vDepth;

  void main() {
    vec3 p = morphPos(position, aPosB, aSeed);
    float o = smoothstep(0.0, 1.0, clamp(uOrder * 1.35 - aSeed * 0.35, 0.0, 1.0));
    vec3 n = normalize(mix(normal, aNormB, o));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vUv = uv;
    vSeed = aSeed;
    vNormal = normalize(normalMatrix * n);
    vView = normalize(-mv.xyz);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

export const filamentFragment = /* glsl */ `
  uniform float uTime;
  uniform float uFlow;
  uniform float uOpacity;
  uniform vec3 uColor;
  uniform vec3 uDeep;
  uniform vec3 uHot;
  varying vec2 vUv;
  varying float vSeed;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vDepth;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 L = normalize(vec3(-0.45, 0.75, 0.55));
    float diff = dot(n, L) * 0.5 + 0.5;                    // wrapped diffuse
    float rim = pow(1.0 - max(dot(n, vView), 0.0), 2.2);   // fresnel rim
    vec3 H = normalize(L + vView);
    float spec = pow(max(dot(n, H), 0.0), 48.0);

    vec3 col = mix(uDeep, uColor, smoothstep(0.05, 0.95, diff));
    col += rim * uColor * 0.9;
    col += spec * uHot * 0.65;

    // signal pulses travelling along each filament
    float f = fract(vUv.x * 2.0 - uTime * 0.07 * uFlow * (0.6 + vSeed) + vSeed * 7.0);
    float pulse = smoothstep(0.0, 0.012, f) * exp(-f * 38.0);
    col += uHot * pulse * 1.6;

    // atmospheric depth: far strands sink into the dark
    float fog = smoothstep(14.0, 7.0, vDepth);
    col *= mix(0.22, 1.0, fog);

    gl_FragColor = vec4(col, uOpacity);
    #include <colorspace_fragment>
  }
`

export const sparkVertex = /* glsl */ `
  ${morph}
  attribute vec3 aPosB;
  attribute float aRand;
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vAlpha;
  void main() {
    vec3 p = morphPos(position, aPosB, aRand);
    p += 0.06 * vec3(sin(uTime * 0.6 + aRand * 40.0), cos(uTime * 0.5 + aRand * 23.0), sin(uTime * 0.4 + aRand * 11.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float tw = 0.55 + 0.45 * sin(uTime * (1.2 + aRand * 2.5) + aRand * 60.0);
    vAlpha = tw * smoothstep(15.0, 6.0, -mv.z);
    gl_PointSize = uSize * (0.35 + aRand * 0.9) * uPixelRatio * (8.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

export const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform vec2 uPointer;
  attribute float aRand;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y = mod(position.y + 7.0 + uTime * 0.05 * (0.3 + aRand), 14.0) - 7.0;
    p.x += sin(uTime * 0.1 + aRand * 30.0) * 0.3;
    p.xy += uPointer * (0.15 + 0.5 * (p.z + 8.0) / 10.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vAlpha = (0.25 + 0.75 * aRand) * smoothstep(18.0, 4.0, -mv.z);
    gl_PointSize = uSize * (0.4 + aRand) * uPixelRatio * (6.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

export const pointFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
