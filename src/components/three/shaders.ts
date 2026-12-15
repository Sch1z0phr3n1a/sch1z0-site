/* Custom GLSL for the Sch1z0 cipher frames. No scene lights: lighting is computed here. */

export const frameVertex = /* glsl */ `
  attribute float aT;
  attribute float aBar;
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying float vT;
  varying float vBar;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vT = aT;
    vBar = aBar;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

export const frameFragment = /* glsl */ `
  uniform float uTime;
  uniform float uFlow;
  uniform float uOpacity;
  uniform float uHeat;
  uniform vec3 uCore;
  uniform vec3 uBase;
  uniform vec3 uRim;
  uniform vec3 uAccent;
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying float vT;
  varying float vBar;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(cameraPosition - vWorld);
    vec3 keyDir = normalize(vec3(-0.45, 0.75, 0.55));
    float diff = max(dot(n, keyDir), 0.0);
    float fres = pow(1.0 - max(dot(n, v), 0.0), 2.5);

    // the red core lights the faces that look at it
    vec3 toCore = uCore - vWorld;
    float d = length(toCore);
    float coreLight = max(dot(n, toCore / d), 0.0) * (1.4 / (1.0 + d * d * 0.9)) * uHeat;

    // a short red pulse travelling along some of the bars
    float p = fract(vT * 0.5 - uTime * 0.11 * uFlow + vBar * 7.13);
    float pulse = smoothstep(0.0, 0.015, p) * smoothstep(0.07, 0.015, p) * step(0.55, vBar);

    vec3 col = uBase * (0.28 + 0.72 * diff) + uRim * fres * 0.55;
    col += uAccent * (coreLight + pulse * 1.3);
    gl_FragColor = vec4(col, uOpacity);
    #include <colorspace_fragment>
  }
`

export const haloVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy;
    gl_Position = projectionMatrix * mv;
  }
`

export const haloFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(1.0 - d, 0.0), 3.0);
    gl_FragColor = vec4(uColor, a * uOpacity);
    #include <colorspace_fragment>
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
