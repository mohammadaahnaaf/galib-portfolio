// Faint smoke that drifts slowly on its own: domain-warped noise, drawn in one pass.

// Smoke features per screen height: higher means smaller, busier wisps.
const zoom = 1.4;
// Speed of the drift.
const drift = 0.18;

// A single triangle that covers the screen; no vertex buffer needed.
const vertex = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float time;
out vec4 color;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = turn * p * 2.02 + 17.0;
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 st = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / resolution.y;
  vec2 p = st * ${zoom.toFixed(1)};
  float t = time;
  // Each layer of noise bends the next, which gives soft, folding plumes.
  vec2 q = vec2(fbm(p + vec2(0.0, 0.12 * t)), fbm(p + vec2(5.2, 1.3) - 0.09 * t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.15 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.11 * t));
  float w = smoothstep(0.3, 0.92, fbm(p + 2.5 * r + vec2(0.0, 0.2 * t))) * (0.55 + 0.45 * length(r));
  vec3 col = vec3(0.027, 0.027, 0.047) + vec3(0.78, 0.76, 0.74) * 0.3 * w + vec3(1.0, 0.33, 0.34) * 0.06 * w * w * w;
  // Dither by under one step of 8-bit colour so the dark gradients don't band.
  col += (hash(gl_FragCoord.xy + fract(time)) - 0.5) / 255.0;
  color = vec4(col, 1.0);
}`;

export function createSmoke(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl || gl.isContextLost()) return;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return void gl.deleteProgram(program);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return void gl.deleteProgram(program);
  gl.useProgram(program);

  const resolution = gl.getUniformLocation(program, "resolution");
  const time = gl.getUniformLocation(program, "time");
  let elapsed = 0;

  return {
    resize() {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      // Smoke is soft, so about half a megapixel scaled up looks the same and costs far less.
      const scale = Math.min(1, Math.sqrt(500_000 / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    },
    draw(delta: number) {
      elapsed += delta * drift;
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
