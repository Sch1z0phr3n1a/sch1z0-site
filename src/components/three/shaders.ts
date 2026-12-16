/** Dust: a sparse field of points around the orbits that drifts and leans away from the pointer. */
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
