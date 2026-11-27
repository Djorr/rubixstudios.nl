/** Backdrop (night sky, light rays, soft glow) and the light floor of the /v2 scene. */

export const backdropVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

export const backdropFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAspect;
  uniform vec2 uOrigin;
  uniform vec2 uGlow;
  uniform vec3 uColor;
  uniform float uRays;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  // Smooth noise on a circle, so the rays have no seam.
  float ring(float a, float freq, float seed) {
    float x = a * freq;
    float i = floor(x);
    float f = smoothstep(0.0, 1.0, fract(x));
    // floor(mod(.. + 0.5)) avoids mod(22.0, 22.0) returning 22.0 on some GPUs.
    float n0 = hash(vec2(floor(mod(i + 0.5, freq)), seed));
    float n1 = hash(vec2(floor(mod(i + 1.5, freq)), seed));
    return mix(n0, n1, f);
  }

  void main() {
    vec2 uv = vUv;
    vec3 col = mix(vec3(0.0033, 0.0042, 0.0075), vec3(0.0085, 0.0112, 0.0205), smoothstep(0.0, 1.0, 1.0 - distance(uv, vec2(0.5, 0.45))));

    vec2 d = (uv - uOrigin) * vec2(uAspect, 1.0);
    float dist = length(d);
    float a = fract(atan(d.y, d.x) / 6.2831853 + 0.5);
    float beams = pow(ring(fract(a + uTime * 0.006), 22.0, 1.7), 4.0)
                + pow(ring(fract(a - uTime * 0.010), 41.0, 7.3), 6.0) * 0.8
                + pow(ring(fract(a + uTime * 0.003), 9.0, 3.1), 3.0) * 0.55;
    float fall = exp(-dist * 1.55) * smoothstep(0.015, 0.2, dist);
    col += uColor * beams * fall * uRays * 0.44;
    col += uColor * exp(-dist * 6.0) * uRays * 0.12;

    vec2 g = (uv - uGlow) * vec2(uAspect, 1.0);
    col += mix(uColor, vec3(0.07, 0.11, 0.25), 0.85) * exp(-dot(g, g) * 7.0) * 0.09;

    // A few quiet stars.
    vec2 sky = uv * vec2(uAspect, 1.0) * 150.0;
    vec2 cell = floor(sky);
    float star = step(0.995, hash(cell)) * smoothstep(0.32, 0.0, length(fract(sky) - 0.5));
    col += vec3(0.5, 0.56, 0.7) * star * 0.05 * (0.6 + 0.4 * sin(uTime * 1.4 + hash(cell + 3.0) * 30.0));

    col *= 1.0 - 0.55 * pow(distance(uv, vec2(0.5)), 2.0);
    col += (hash(uv * 917.0 + fract(uTime)) - 0.5) * 0.0022;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const floorVertex = /* glsl */ `
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const floorFragment = /* glsl */ `
  varying vec2 vPos;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;

  float line(float v, float width) {
    float d = abs(fract(v - 0.5) - 0.5) / fwidth(v);
    return 1.0 - clamp(d - width, 0.0, 1.0);
  }

  void main() {
    float r = length(vPos * vec2(0.55, 1.0));
    float rings = line(r * 0.9 - uTime * 0.08, 0.3);
    float grid = line(vPos.x * 0.55, 0.15) * 0.35;
    float fade = exp(-length(vPos) * 0.2);
    vec3 col = uColor * (rings + grid) * fade * 1.5 + uColor * exp(-r * 1.3) * 0.25;
    gl_FragColor = vec4(col * uOpacity, 1.0);
  }
`;
