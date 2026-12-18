// Each impulse stores a position on the fabric, its start time and its strength.
const rippleCount = 12;

const vertex = `#version 300 es
uniform vec2 grid, extent, crop;
uniform float time;
uniform vec4 ripples[${rippleCount}];
out vec2 uv;
out float sheen, gloss, glint;

// Height and its two spatial derivatives give the surface normal without
// sampling neighbouring vertices. Each wave travels in a different direction.
vec3 wave(vec2 p, vec2 k, float speed) {
  float phase = dot(p, k) - time * speed;
  return vec3(sin(phase), k * cos(phase));
}

void main() {
  // Each instance is a row of a triangle strip, alternating top and bottom.
  vec2 st = vec2(gl_VertexID / 2, gl_InstanceID + gl_VertexID % 2) / grid;
  uv = 0.5 + (st - 0.5) * crop;
  vec2 p = (st - 0.5) * extent;

  vec3 wind = 0.032 * wave(p, vec2(6.2, 2.8), 1.05)
            + 0.016 * wave(p, vec2(10.1, -4.5), 1.38)
            + 0.008 * wave(p, vec2(3.8, -9.2), 0.73)
            + 0.005 * wave(p, vec2(16.0, 6.8), 1.82);

  vec3 wake = vec3(0.0);
  for (int i = 0; i < ${rippleCount}; i++) {
    vec4 drop = ripples[i];
    float age = time - drop.z;
    if (drop.w == 0.0 || age > 1.1) continue;
    vec2 delta = (st - drop.xy) * extent;
    float radius = sqrt(dot(delta, delta) + 0.0004);
    float d = radius - 0.40 * age;
    // A travelling crest with a soft trailing trough, fading as it spreads.
    float envelope = drop.w * exp(-180.0 * d*d - 2.8 * age)
                   * smoothstep(0.0, 0.07, age) * (1.0 - smoothstep(0.8, 1.1, age));
    float h = cos(39.0 * d);
    float slope = -39.0 * sin(39.0 * d) - 360.0 * d * h;
    wake += envelope * vec3(h, slope * delta / radius);
  }

  vec3 surface = wind + wake;
  vec3 normal = normalize(vec3(-surface.yz, 1.0));
  float facing = max(0.0, dot(normal, normalize(vec3(-0.42, -0.32, 1.0))));
  sheen = pow(facing, 14.0);
  // A tight specular highlight: the bright satin streak that travels along each fold.
  gloss = pow(facing, 90.0);
  // The illuminated side of a ripple catches light even in the darkest folds.
  glint = min(1.0, length(wake.yz) + dot(wake.yz, vec2(0.6, 0.45)));

  // Let the silk billow towards the viewer. Pin the perimeter to prevent gaps.
  vec2 edge = smoothstep(vec2(0.0), vec2(0.16), min(st, 1.0 - st) * extent);
  vec2 drift = vec2(0.38, 0.24) * surface.x - 0.045 * wind.yz - 0.018 * wake.yz;
  float depth = 1.0 - 0.4 * surface.x;
  vec2 position = mix(p * depth, p + drift, edge);
  gl_Position = vec4(position * vec2(2.0, -2.0) / extent, -surface.x, depth);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D silk;
in vec2 uv;
in float sheen, gloss, glint;
out vec4 color;

void main() {
  vec3 cloth = texture(silk, uv).rgb;
  vec3 lit = cloth * (0.9 + 1.1 * sheen) + 0.03 * sheen + 0.22 * gloss * (0.25 + cloth) + 0.10 * glint;
  // Soft shoulder: dark cloth stays as it is, highlights roll off towards white instead of clipping.
  color = vec4(lit * inversesqrt(1.0 + 0.9 * lit * lit), 1.0);
}`;

export function createSilk(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl || gl.isContextLost()) return;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  if (!texture) {
    gl.useProgram(null);
    gl.deleteProgram(program);
    return;
  }
  gl.bindTexture(gl.TEXTURE_2D, texture);
  // Mipmaps keep the fine weave from shimmering where the texture is drawn smaller than its source.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);

  const time = gl.getUniformLocation(program, "time");
  const ripples = gl.getUniformLocation(program, "ripples[0]");
  const drops = new Float32Array(rippleCount * 4);
  let next = 0;
  let elapsed = 0;
  let lastRipple = -1;
  let columns = 0;
  let rows = 0;

  return {
    resize() {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      const scale = Math.min(window.devicePixelRatio, 2, Math.sqrt(4_000_000 / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);

      // Match object-cover and keep ripples circular on both phones and desktops.
      const aspect = (width / height) / (image.naturalWidth / image.naturalHeight);
      gl.uniform2f(gl.getUniformLocation(program, "crop"), Math.min(1, aspect), Math.min(1, 1 / aspect));
      const unit = Math.min(height, width * 1.5);
      columns = Math.ceil(112 * width / unit);
      rows = Math.ceil(112 * height / unit);
      gl.uniform2f(gl.getUniformLocation(program, "extent"), width / unit, height / unit);
      gl.uniform2f(gl.getUniformLocation(program, "grid"), columns, rows);
    },
    ripple(x: number, y: number, press: boolean) {
      if (!press && elapsed - lastRipple < 0.09) return;
      drops.set([x, y, elapsed, press ? 0.024 : 0.009], next);
      next = (next + 4) % drops.length;
      lastRipple = elapsed;
    },
    draw(delta: number) {
      elapsed += delta;
      gl.uniform1f(time, elapsed);
      gl.uniform4fv(ripples, drops);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (columns + 1) * 2, rows);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
