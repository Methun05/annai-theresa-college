// Small 3D drawing kit for the course pictures. x runs to the lower right, y to the lower left, z goes up.
export type P3 = [number, number, number];
export type P2 = [number, number];

const flat = ([x, y, z]: P3): P2 => [(x - y) * 0.866, (x + y) * 0.5 - z];
const path = (p: P2[], close = true) => "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + (close ? "Z" : "");
const fade = (opacity: number) => (opacity < 1 ? ` opacity="${Math.max(0, opacity).toFixed(2)}"` : "");
export const turn = (n: number) => Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2);

export const shape = (cls: string, p: P3[], opacity = 1) => `<path class="${cls}" d="${path(p.map(flat))}"${fade(opacity)}/>`;
export const line = (cls: string, p: P3[], opacity = 1) => `<path class="${cls}" d="${path(p.map(flat), false)}"${fade(opacity)}/>`;
export const group = (opacity: number, inside: string) => `<g${fade(opacity)}>${inside}</g>`;

// The outline around a set of points
function around(points: P3[]) {
  const p = points.map(flat).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: P2[]) => {
    const h: P2[] = [];
    for (const c of list) {
      while (h.length > 1) {
        const [a, b] = [h[h.length - 2], h[h.length - 1]];
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) break;
        h.pop();
      }
      h.push(c);
    }
    return h.slice(0, -1);
  };
  return path([...half(p), ...half(p.reverse())]);
}
export const hull = (cls: string, points: P3[], opacity = 1) => `<path class="${cls}" d="${around(points)}"${fade(opacity)}/>`;

// A solid: one flat shape pushed along a direction. Pale lines on the faces you can see, a dark line around everything
export function solid(cls: string, face: P3[], push: P3) {
  const far = face.map((p) => p.map((v, k) => v + push[k]) as P3);
  const all = [...face, ...far];
  const mid = [0, 1, 2].map((k) => all.reduce((s, p) => s + p[k], 0) / all.length);
  const faces = [face, far];
  if (face.length < 12) face.forEach((p, i) => { const j = (i + 1) % face.length; faces.push([p, face[j], far[j], far[i]]); });
  const seen = faces.filter((f) => {
    const n = [0, 0, 0]; // which way the face points
    f.forEach((a, i) => { const b = f[(i + 1) % f.length]; for (let k = 0; k < 3; k++) n[k] += a[(k + 1) % 3] * b[(k + 2) % 3] - a[(k + 2) % 3] * b[(k + 1) % 3]; });
    const out = [0, 1, 2].reduce((s, k) => s + n[k] * (f.reduce((m, p) => m + p[k], 0) / f.length - mid[k]), 0);
    return (n[0] + n[1] + n[2]) * Math.sign(out) > 1e-6;
  });
  const d = around(all);
  return `<path class="${cls}" d="${d}"/>${seen.map((f) => shape("soft", f)).join("")}<path class="edge" d="${d}"/>`;
}

export const box = (cls: string, [x0, x1]: P2, [y0, y1]: P2, [z0, z1]: P2) => solid(cls, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, z1 - z0]);
export const ring = (x: number, y: number, z: number, r: number, n = 40): P3[] => turn(n).map((a) => [x + Math.cos(a) * r, y + Math.sin(a) * r, z]);
export const pole = (cls: string, x: number, y: number, r: number, [z0, z1]: P2) => solid(cls, ring(x, y, z0, r), [0, 0, z1 - z0]);
export const rounded = (half: number, round: number): P2[] =>
  turn(64).map((a) => {
    const c = Math.cos(a), s = Math.sin(a), k = half - round;
    return [Math.sign(Math.round(c * 1e6)) * k + c * round, Math.sign(Math.round(s * 1e6)) * k + s * round];
  });
// Dashed lines on the floor around a machine
export const floor = (x: number, y: number, over = 24) =>
  [-y, y].map((v) => line("floor", [[-x - over, v, 0], [x + over, v, 0]])).join("") + [-x, x].map((v) => line("floor", [[v, -y - over, 0], [v, y + over, 0]])).join("");

export const ease = (u: number) => { const c = Math.min(1, Math.max(0, u)); return c * c * (3 - 2 * c); };
// Value at time t in a repeating loop, easing between [second, value] stops. The last stop is the length of the loop
export function at(t: number, stops: P2[]) {
  const now = t % stops[stops.length - 1][0];
  const i = Math.max(1, stops.findIndex(([s]) => s > now));
  const [a, b] = [stops[i - 1], stops[i]];
  return a[1] + (b[1] - a[1]) * ease((now - a[0]) / (b[0] - a[0]));
}
