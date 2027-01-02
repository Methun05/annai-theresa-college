// The red satin ribbon on /launch: real cloth, drawn with WebGL. Until the cut it hangs in a drawn shape that breathes a little.
// At the cut every point gets weight (Verlet cloth), the middle is let go, and a moment later the two outer ends too.
const NX = 64, NY = 10, ROW = NY + 1, HALF = (NX + 1) * ROW, N = HALF * 2; // two halves, from the edge of the screen to the middle
const vertex = `
attribute vec3 p; attribute vec3 n; attribute vec3 a; attribute vec2 uv;
uniform vec2 size; uniform float shade;
varying vec3 N; varying vec3 T; varying vec2 UV;
void main() {
  N = n; T = a; UV = uv;
  vec3 q = p;
  if (shade > .5) q += vec3(0., 16. + p.z * .25, -90.);
  gl_Position = vec4(q.x / size.x * 2. - 1., 1. - q.y / size.y * 2., -q.z / 1000., 1.);
}`;
const pixel = `
precision highp float;
uniform float shade; varying vec3 N; varying vec3 T; varying vec2 UV;
void main() {
  if (shade > .5) { gl_FragColor = vec4(0., .015, .09, 1.) * .34 * smoothstep(0., .3, UV.y) * smoothstep(1., .7, UV.y); return; }
  vec3 n = normalize(N), t = normalize(T);
  float back = n.z < 0. ? 1. : 0.;
  if (back > .5) n = -n;
  vec3 light = normalize(vec3(-.35, -.62, .7)), fill = normalize(vec3(.7, .35, .6)), eye = vec3(0., 0., 1.);
  float d = max(dot(n, light), 0.), f = max(dot(n, fill), 0.);
  vec3 b = normalize(cross(n, t)), h = normalize(light + eye), h2 = normalize(fill + eye);
  // Satin: long soft shine that runs across the folds, and a tighter one on top
  float s1 = pow(max(1. - pow(dot(b, h), 2.), 0.), 14.) * smoothstep(.1, .9, dot(n, h));
  float s2 = pow(max(dot(n, h), 0.), 70.), s3 = pow(max(dot(n, h2), 0.), 26.);
  float weave = .5 + .5 * sin(UV.x * 1.9) * sin(UV.y * 190.);
  vec3 deep = vec3(.44, .005, .045), red = vec3(.8, .03, .085);
  vec3 c = mix(deep, red, smoothstep(.1, 1., d * .95 + f * .16));
  c += vec3(1., .33, .35) * s1 * .22 + vec3(1., .74, .72) * s2 * .3 + vec3(.9, .15, .2) * s3 * .14;
  c *= .965 + .05 * weave;
  float edge = min(UV.y, 1. - UV.y);
  c *= mix(.72, 1., smoothstep(0., .03, edge)); // the woven edge
  c += vec3(.16, .02, .03) * smoothstep(.028, .045, edge) * smoothstep(.075, .05, edge);
  c *= 1. - back * .3;
  gl_FragColor = vec4(c, 1.);
}`;

export function ribbon(canvas: HTMLCanvasElement, knot: HTMLElement, still: boolean) {
  const gl = canvas.getContext("webgl", { antialias: true })!;
  const program = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, pixel]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s);
  }
  gl.linkProgram(program); gl.useProgram(program);

  const pos = new Float32Array(N * 3), old = new Float32Array(N * 3), normal = new Float32Array(N * 3), along = new Float32Array(N * 3), uv = new Float32Array(N * 2);
  const at = (side: number, i: number, j: number) => side * HALF + i * ROW + j;
  const faces: number[] = [];
  for (let s = 0; s < 2; s++) for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const a = at(s, i, j), b = at(s, i + 1, j);
    faces.push(a, b, a + 1, b, b + 1, a + 1);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
  const buffers = ([["p", pos, 3], ["n", normal, 3], ["a", along, 3], ["uv", uv, 2]] as const).map(([name, data, size]) => {
    const buffer = gl.createBuffer()!, place = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, size, gl.FLOAT, false, 0, 0);
    return { buffer, data };
  });
  const size = gl.getUniformLocation(program, "size"), shade = gl.getUniformLocation(program, "shade");
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let w = 0, h = 0, cx = 0, cy = 0, grip = 0, wide = 0;
  const fit = () => {
    const dpr = Math.min(devicePixelRatio, 2), r = knot.getBoundingClientRect();
    w = innerWidth; h = innerHeight; cx = r.left + r.width / 2; cy = r.top + r.height / 2; grip = r.width / 2 - 14; wide = w < 700 ? 66 : 84;
    canvas.width = w * dpr; canvas.height = h * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(size, w, h);
  };

  // The hanging shape: a slow sag, long soft twists, and folds gathered where the button holds it
  const hang = (t: number) => {
    for (let s = 0; s < 2; s++) for (let i = 0; i <= NX; i++) {
      const way = s ? 1 : -1, reach = cx + 40, d = reach * (1 - i / NX), from = Math.max(0, d - grip), g = Math.exp(-from / 95), q = d + s * 731;
      const width = wide * (1 - .54 * g) * (1 + .05 * Math.sin(q * .013)), y = cy - Math.min(46, w * .03) * (d / reach) ** 2 + 3 * Math.sin(q * .012 + t * .5);
      const twist = .62 * Math.sin(q * .0085 + 1 + t * .35) * (1 - g) + .25 * Math.sin(q * .021 - t * .3);
      for (let j = 0; j <= NY; j++) {
        const v = j / NY, k = at(s, i, j), o = (v - .5) * width;
        pos[k * 3] = cx + way * d;
        pos[k * 3 + 1] = y + o * Math.cos(twist * .8) + 2.5 * Math.sin(q * .031 + v * 2);
        pos[k * 3 + 2] = o * Math.sin(twist) + 9 * Math.sin(q * .019 + v * 2.6 + t * .6) * (1 - g * .6) + 4 * Math.sin(q * .047 - v * 3.4 - t * .45)
          + 8.5 * g * Math.cos(v * 8.6 + .5 + from * .006) * (1 + .3 * Math.sin(q * .05));
        uv[k * 2] = d; uv[k * 2 + 1] = v;
      }
    }
  };

  const light = () => {
    for (let s = 0; s < 2; s++) for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) {
      const k = at(s, i, j) * 3, a = at(s, Math.max(0, i - 1), j) * 3, b = at(s, Math.min(NX, i + 1), j) * 3, c = at(s, i, Math.max(0, j - 1)) * 3, e = at(s, i, Math.min(NY, j + 1)) * 3, m = s ? -1 : 1;
      const ux = (pos[b] - pos[a]) * m, uy = (pos[b + 1] - pos[a + 1]) * m, uz = (pos[b + 2] - pos[a + 2]) * m, vx = pos[e] - pos[c], vy = pos[e + 1] - pos[c + 1], vz = pos[e + 2] - pos[c + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1;
      normal[k] = x / l; normal[k + 1] = y / l; normal[k + 2] = z / l;
      along[k] = ux; along[k + 1] = uy; along[k + 2] = uz;
    }
  };
  const draw = () => {
    light();
    for (const { buffer, data } of buffers) { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const pass of [1, 0]) {
      pass ? gl.disable(gl.DEPTH_TEST) : gl.enable(gl.DEPTH_TEST);
      gl.uniform1f(shade, pass);
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
    }
  };

  // The threads that hold the cloth together: neighbours, diagonals, and every second point against sharp bends
  let threads: [number, number, number, number][] = [];
  const weave = () => {
    threads = [];
    const tie = (a: number, b: number, strong: number) => threads.push([a * 3, b * 3, Math.hypot(pos[a * 3] - pos[b * 3], pos[a * 3 + 1] - pos[b * 3 + 1], pos[a * 3 + 2] - pos[b * 3 + 2]), strong * .5]);
    for (let s = 0; s < 2; s++) for (let i = NX; i >= 0; i--) for (let j = 0; j <= NY; j++) {
      const a = at(s, i, j);
      if (i < NX) tie(a, at(s, i + 1, j), 1);
      if (j < NY) tie(a, at(s, i, j + 1), 1);
      if (i < NX && j < NY) { tie(a, at(s, i + 1, j + 1), .6); tie(at(s, i, j + 1), at(s, i + 1, j), .6); }
      if (i < NX - 1) tie(a, at(s, i + 2, j), .1);
      if (j < NY - 1) tie(a, at(s, i, j + 2), .35);
    }
  };
  const STEP = 1 / 120;
  const fall = (t: number) => {
    const held = t < .5;
    for (let k = 0; k < N; k++) {
      if (held && k % HALF < ROW) continue;
      const o = k * 3, vx = pos[o] - old[o], vy = pos[o + 1] - old[o + 1], vz = pos[o + 2] - old[o + 2];
      const push = (vx * normal[o] + vy * normal[o + 1] + vz * normal[o + 2]) * .035; // air against the flat of the cloth
      const wind = Math.sin(pos[o] * .014 + t * 9) * Math.cos(pos[o + 1] * .017 - t * 6) * 1500 * Math.min(1, t * 3);
      old[o] = pos[o]; old[o + 1] = pos[o + 1]; old[o + 2] = pos[o + 2];
      pos[o] += vx * .997 - push * normal[o];
      pos[o + 1] += vy * .997 - push * normal[o + 1] + 2300 * STEP * STEP;
      pos[o + 2] += vz * .985 - push * normal[o + 2] + wind * STEP * STEP;
    }
    for (let n = 0; n < 14; n++) for (const [a, b, rest, strong] of threads) {
      const x = pos[b] - pos[a], y = pos[b + 1] - pos[a + 1], z = pos[b + 2] - pos[a + 2], l = Math.hypot(x, y, z) || 1, m = (l - rest) / l * strong;
      const fa = held && (a / 3) % HALF < ROW ? 0 : 1, fb = held && (b / 3) % HALF < ROW ? 0 : 1;
      pos[a] += x * m * fa; pos[a + 1] += y * m * fa; pos[a + 2] += z * m * fa;
      pos[b] -= x * m * fb; pos[b + 1] -= y * m * fb; pos[b + 2] -= z * m * fb;
    }
  };

  let cut = 0, done = 0, last = 0, frame = 0;
  const tick = (now: number) => {
    if (!cut) hang(now / 1000);
    else {
      let left = Math.min(.034, (now - last) / 1000);
      for (; left > 0; left -= STEP) { done += STEP; fall(done); }
      last = now;
    }
    draw();
    if (done < 3) frame = requestAnimationFrame(tick); else canvas.remove();
  };
  fit();
  addEventListener("resize", () => { if (cut) return; fit(); if (still) { hang(0); draw(); } });
  if (still) { hang(0); draw(); } else frame = requestAnimationFrame(tick);

  return () => {
    if (still) return canvas.remove();
    cancelAnimationFrame(frame);
    cut = 1; last = performance.now();
    hang(last / 1000); weave(); old.set(pos);
    // The cut ends were pulled tight, so they jump back and up a little
    for (let s = 0; s < 2; s++) for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) {
      const k = at(s, i, j) * 3, near = Math.exp(-(NX - i) / 7);
      old[k] -= (s ? 1 : -1) * near * 3.4; old[k + 1] += near * (1.6 + j * .12); old[k + 2] -= near * Math.sin(j) * 2;
    }
    frame = requestAnimationFrame(tick);
  };
}
