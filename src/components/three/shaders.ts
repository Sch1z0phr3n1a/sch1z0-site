/** Ribbon shading: lacquered red, darker where the ring turns away, a soft rim and a highlight that travels along each orbit. */
export const ribbonVertex = /* glsl */ `
  attribute float aT;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vT;
  varying float vDepth;
  uniform float uCenterZ;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    vT = aT;
    vDepth = mv.z - uCenterZ;
    gl_Position = projectionMatrix * mv;
  }
`

export const ribbonFragment = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uDeep;
  uniform vec3 uHi;
  uniform vec3 uInk;
  uniform float uTime;
  uniform float uFlow;
  uniform float uOpacity;
  uniform float uPhase;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vT;
  varying float vDepth;
  void main() {
    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 v = normalize(vView);
    vec3 l = normalize(vec3(-0.45, 0.7, 0.55));
    float diff = max(dot(n, l), 0.0) * 0.55 + 0.45;
    float spec = pow(max(dot(n, normalize(l + v)), 0.0), 36.0);
    float fres = pow(1.0 - abs(dot(n, v)), 2.0);
    float front = smoothstep(-1.5, 1.1, vDepth);
    vec3 col = mix(uDeep, uBase, front * diff);
    col += uHi * spec * 0.55 + uBase * fres * 0.35;
    float g = fract(vT - uTime * uFlow * 0.06 + uPhase);
    col += uHi * smoothstep(0.035, 0.0, abs(g - 0.5)) * 0.35 * front;
    gl_FragColor = vec4(mix(uInk, col, uOpacity), 1.0);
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
