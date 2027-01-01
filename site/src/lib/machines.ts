// The five course pictures. Each one is our own drawing: give it a time in seconds and it returns that moment of its loop.
// place = where it sits in the 400 x 300 picture. start = the first moment, also the still picture for people who turn movement off.
import { at, box, ease, floor, group, hull, line, pole, ring, rounded, shape, solid, turn, type P2, type P3 } from "./solid";

interface Machine { label: string; place: string; start: number; draw: (t: number) => string }

// Lab technician: a centrifuge. The tubes swing out as it speeds up
const HALF = 62, TALL = 50, TUBE = 30, THICK = 5.6, REACH = 24, PIVOT = TALL + TUBE + 2, OPEN = (106 * Math.PI) / 180;
const centrifugeBody = (() => {
  const lid = (u: number, v: number, t = 0): P3 => [-HALF + v * Math.cos(OPEN) - t * Math.sin(OPEN), u, TALL + 3 + v * Math.sin(OPEN) + t * Math.cos(OPEN)];
  const lidFace = (half: number, round: number) => rounded(half, round).map(([u, v]) => lid(u, v + HALF));
  return floor(HALF, HALF) +
    solid("white", lidFace(HALF, 25), [-9 * Math.sin(OPEN), 0, 9 * Math.cos(OPEN)]) +
    shape("soft", lidFace(HALF - 7, 20)) +
    shape("glass", turn(48).map((a) => lid(Math.cos(a) * 27, HALF + Math.sin(a) * 27))) +
    solid("white", rounded(HALF, 25).map(([x, y]): P3 => [x, y, 0]), [0, 0, TALL]) +
    shape("edge", turn(24).map((a): P3 => [HALF, -21 + Math.cos(a) * 7, 26.5 + Math.sin(a) * 7])) +
    line("soft", [[HALF, -21, 26.5], [HALF, -21, 32]]) +
    shape("glass", ring(0, 0, TALL, 49)) + shape("soft", ring(0, 0, TALL, 43));
})();
function centrifuge(t: number) {
  const UP = 2, SLOW = 6.5, STOP = 9, LOOP = 10, now = t % LOOP;
  const speed = ease(now / UP) * (1 - ease((now - SLOW) / (STOP - SLOW)));
  const ramp = (u: number) => u ** 3 - u ** 4 / 2; // how far it has turned while speeding up
  const turned = (s: number) => UP * ramp(Math.min(1, s / UP)) + Math.max(0, Math.min(s, SLOW) - UP) + (STOP - SLOW) * (0.5 - ramp(1 - Math.min(1, Math.max(0, (s - SLOW) / (STOP - SLOW)))));
  const angle = 0.2 + 5 * (Math.floor(t / LOOP) * turned(LOOP) + turned(now)), tilt = Math.min(1, speed * 1.15) * Math.PI * 0.47;
  const parts: { near: number; svg: string }[] = [], arms: string[] = [];
  turn(6).forEach((a, i) => {
    const c = Math.cos(a + angle), s = Math.sin(a + angle);
    const down: P3 = [c * Math.sin(tilt), s * Math.sin(tilt), -Math.cos(tilt)], up: P3 = [c * Math.cos(tilt), s * Math.cos(tilt), Math.sin(tilt)], side: P3 = [-s, c, 0];
    const along = (d: number): P3 => [c * REACH + down[0] * d, s * REACH + down[1] * d, PIVOT + down[2] * d];
    const disc = (d: number, r: number) => turn(20).map((q) => along(d).map((v, k) => v + (side[k] * Math.cos(q) + up[k] * Math.sin(q)) * r) as P3);
    const end = [...disc(TUBE - 3, THICK - 1), ...disc(TUBE, THICK - 3)], cap = [...disc(-2, THICK), ...disc(5, THICK)], mid = along(TUBE / 2);
    parts.push({
      near: mid[0] + mid[1] + mid[2],
      svg: hull("white", [...disc(4, THICK - 1), ...end]) + hull("sample", [...disc(14, THICK - 1), ...end]) + hull("edge", [...disc(4, THICK - 1), ...end]) +
        hull(i ? "white" : "blue", cap) + shape(i ? "soft" : "shine", disc(-2, THICK)) + hull(i ? "edge" : "edge blue-edge", cap),
    });
    arms.push(line("soft", [[0, 0, PIVOT - 4], [c * (REACH - 3), s * (REACH - 3), PIVOT - 4]]));
  });
  parts.push({ near: PIVOT - 14, svg: pole("white", 0, 0, 6, [TALL, PIVOT - 2]) + arms.join("") });
  const lit = [[HALF, 31, 35], [HALF, -3, 35], [HALF, -3, 18], [HALF, 31, 18]] as P3[];
  return centrifugeBody + shape("glass", lit) + shape("blue", lit, speed) + shape("edge", lit) + parts.sort((a, b) => a.near - b.near).map((p) => p.svg).join("");
}

// A flat cushion that lifts from one end. from = the end that stays, long < 0 runs towards the head
const cushion = (cls: string, from: number, z: number, long: number, angle: number, half: number, thick: number) => {
  const c = Math.cos(angle), s = Math.sin(angle), d = Math.sign(long), l = Math.abs(long);
  const p = (a: number, b: number): P3 => [from + d * (a * c - b * s), -half, z + a * s + b * c];
  return solid(cls, [p(0, 0), p(l, 0), p(l, thick), p(0, thick)], [0, half * 2, 0]);
};

// Patient care: a ward bed. The back rest lifts the patient up to sit
function bed(t: number) {
  const back = at(t, [[0, 0], [1, 0], [4, 0.85], [6, 0.85], [9, 0], [9.5, 0]]), H = 34;
  const wheel = (x: number, y: number) => pole("white", x, y, 5, [0, 8]) + pole("white", x, y, 2.5, [8, 20]);
  const c = Math.cos(back), s = Math.sin(back);
  const pillow = (a: number, b: number): P3 => [-14 - (a * c - b * s), -22, 42 + a * s + b * c];
  const drop = (t * 0.9) % 1;
  return floor(88, H + 4) +
    pole("white", -58, -58, 9, [0, 4]) + pole("white", -58, -58, 1.6, [4, 128]) + line("edge", [[-58, -68, 126], [-58, -48, 126]]) +
    box("white", [-62, -54], [-54, -42], [92, 120]) + box("sample", [-62, -54], [-54, -42], [92, 110]) +
    line("blue-edge", [[-58, -48, 92], [-58, -48, 78], [-52, -44, 62], [-44, -40, 52]]) + shape("blue", ring(-58, -48, 90 - drop * 12, 1.8, 12), 1 - drop) +
    wheel(-80, -H + 4) + wheel(80, -H + 4) + wheel(-80, H - 4) +
    box("white", [-90, -84], [-H, H], [16, 76]) +
    box("white", [-84, 84], [-H + 2, H - 2], [20, 30]) +
    cushion("white", -14, 30, -66, back, H - 3, 12) +
    solid("white", [pillow(36, 0), pillow(60, 0), pillow(60, 7), pillow(36, 7)], [0, 44, 0]) +
    box("white", [-14, 82], [-H + 3, H - 3], [30, 42]) +
    box("pale", [4, 83], [-H + 1, H - 1], [34, 45]) + box("blue", [4, 14], [-H + 1, H - 1], [45, 47]) +
    wheel(80, H - 4) +
    box("white", [84, 90], [-H, H], [16, 58]) +
    line("edge", [[-8, H, 30], [-8, H, 60], [44, H, 60], [44, H, 30]]) + line("edge", [[-8, H, 46], [44, H, 46]]);
}

// Operation theatre: the lamp comes on, the table lifts into place. Tools wait on the tray
function theatre(t: number) {
  const light = at(t, [[0, 0], [0.6, 0], [1.6, 1], [7.2, 1], [8.2, 0], [9, 0]]);
  const lift = at(t, [[0, 0], [1.4, 0], [3.6, 1], [6, 1], [8, 0], [9, 0]]);
  const Z = 50 + lift * 10, back = lift * 0.42, LX = -14, LZ = 142;
  const tool = (y: number, cls: string, l = 20): string => line(cls, [[-26, y, 61], [-26 + l, y, 61]]);
  return floor(80, 34) +
    box("white", [-26, 30], [-24, 24], [0, 9]) + box("white", [-9, 13], [-11, 11], [9, Z - 6]) + box("white", [-24, 28], [-18, 18], [Z - 6, Z]) +
    cushion("white", -18 - 42 * Math.cos(back), Z + 42 * Math.sin(back), -20, back * 0.4, 15, 9) +
    cushion("white", -18, Z, -42, back, 24, 9) +
    box("pale", [-18, 24], [-24, 24], [Z, Z + 9]) + box("white", [24, 76], [-24, 24], [Z, Z + 9]) +
    hull("beam", [...ring(LX, 0, LZ, 25), ...ring(LX, 0, Z + 12, 34)], light) +
    solid("white", ring(LX, 0, LZ, 31), [0, 0, 8]) + pole("white", LX, 0, 13, [LZ + 8, LZ + 17]) + pole("white", LX, 0, 2.5, [LZ + 17, LZ + 40]) +
    shape("blue", ring(LX, 0, LZ + 17, 5, 20), light) +
    pole("white", -10, 82, 13, [0, 4]) + pole("white", -10, 82, 2, [4, 56]) + box("white", [-34, 14], [64, 100], [56, 60]) +
    tool(71, "edge", 28) + tool(78, "blue-edge", 32) + tool(85, "edge", 24) + tool(92, "edge", 30);
}

// General duty: a wheelchair that keeps rolling while the floor passes under it
function wheelchair(t: number) {
  const go = t * 20, R = 32, W = 27, C: P2 = [-10, R];
  const round = (x: number, y: number, z: number, r: number, n = 48): P3[] => turn(n).map((a) => [x + Math.cos(a) * r, y, z + Math.sin(a) * r]);
  const wheel = (y: number) => {
    const spokes = turn(10).map((a) => line("soft", [[C[0], y, C[1]], [C[0] + Math.cos(a + go / R) * (R - 4), y, C[1] - Math.sin(a + go / R) * (R - 4)]])).join("");
    return shape("edge", round(C[0], y - 4, C[1], R)) + shape("tyre", round(C[0], y, C[1], R - 2)) + shape("edge", round(C[0], y, C[1], R)) + shape("edge", round(C[0], y, C[1], R - 4)) + spokes +
      shape("soft", round(C[0], y + 3, C[1], R - 8)) + solid("blue", round(C[0], y, C[1], 4, 16), [0, 4, 0]);
  };
  const caster = (y: number) => line("edge", [[36, y, 36], [36, y, 18], [33, y, 8]]) + solid("white", round(33, y - 2, 8, 8, 24), [0, 4, 0]) + shape("soft", round(33, y + 2, 8, 3, 12));
  const arm = (y: number) => line("edge", [[-20, y, 40], [-20, y, 60]]) + line("edge", [[24, y, 40], [24, y, 60]]) + box("white", [-22, 26], [y - 3, y + 3], [60, 64]);
  const handle = (y: number) => line("edge", [[-24, y, 86], [-27, y, 94], [-40, y, 95]]) + line("grip", [[-32, y, 94.500], [-42, y, 95]]);
  const foot = (y: number) => line("edge", [[32, y, 40], [46, y, 10]]) + box("white", [42, 58], [y - 7, y + 7], [7, 10]);
  const gap = 40, tiles = [-2, -1, 0, 1, 2, 3].map((i) => i * gap - (go % gap)).map((x) => line("floor", [[x, -56, 0], [x, 56, 0]], ease((100 - Math.abs(x)) / 40))).join("");
  return tiles + line("floor", [[-96, -42, 0], [96, -42, 0]]) + line("floor", [[-96, 42, 0], [96, 42, 0]]) +
    wheel(-W) + caster(-20) + handle(-20) + handle(20) +
    solid("white", [[-26, -22, 44], [-21, -22, 44], [-23, -22, 90], [-28, -22, 90]], [0, 44, 0]) +
    arm(-24) + box("white", [-24, 34], [-23, 23], [36, 40]) + box("pale", [-20, 34], [-21, 21], [40, 47]) +
    foot(-11) + foot(11) + caster(21) + arm(24) + wheel(W + 4);
}

// X-ray: the camera moves over the table, takes the picture, and it comes up on the screen
function xray(t: number) {
  const LOOP = 10, stops = (a: number, b: number, c: number, d: number): P2[] => [[0, 0], [a, 0], [b, 1], [c, 1], [d, 0], [LOOP, 0]];
  const X = -58 + at(t, stops(0.4, 2.6, 6.8, 9.4)) * 52, beam = at(t, stops(2.6, 3, 4.2, 4.6)), shown = at(t, stops(3.4, 5, 9, 9.8));
  const S = (u: number, v: number): P3 => [70 + u, -46, 104 + v]; // the screen, seen from its middle
  const ribs = [0, 1, 2, 3, 4].flatMap((i) => [-1, 1].map((d) => {
    const w = [12, 16, 18, 19, 17][i], top = 16 - i * 7.5;
    return line("bone", [0, 0.2, 0.4, 0.6, 0.8, 1].map((k) => S(d * (2 + w * Math.sin(k * 2.1)), top + 3 * Math.sin(k * 3) - k * 9)), ease(shown * 2.4 - i * 0.28));
  })).join("");
  return floor(84, 34) +
    line("edge", [[-84, -46, 0], [30, -46, 0]]) + line("edge", [[-84, -52, 0], [30, -52, 0]]) +
    pole("white", 70, -50, 12, [0, 4]) + pole("white", 70, -50, 2.5, [4, 74]) +
    box("white", [36, 104], [-52, -48], [74, 134]) + shape("blue", [S(-30, -26), S(30, -26), S(30, 26), S(-30, 26)]) +
    group(1, line("bone", [S(0, 21), S(0, -22)], ease(shown * 2.4)) + ribs) +
    box("white", [X - 9, X + 9], [-56, -42], [0, 138]) +
    box("white", [-44, 44], [-18, 18], [0, 34]) + box("white", [-84, 84], [-28, 28], [34, 42]) + box("pale", [-78, 78], [-24, 24], [42, 47]) +
    hull("beam", [...box4(X, 0, 92, 7), ...box4(X, 0, 47, 20)], beam) + shape("blue-edge", box4(X, 0, 47, 20), beam) +
    box("white", [X - 5, X + 5], [-42, -12], [110, 120]) + box("white", [X - 9, X + 9], [-9, 9], [92, 100]) + box("white", [X - 14, X + 14], [-14, 14], [100, 124]) +
    shape("blue", ring(X, 0, 124, 4, 20), 0.25 + beam * 0.75);
}
const box4 = (x: number, y: number, z: number, h: number): P3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]];

export const machines: Record<string, Machine> = {
  "lab-technician": { label: "A lab machine spinning tubes of blood", place: "translate(204 216) scale(.8)", start: 0, draw: centrifuge },
  "patient-care": { label: "A hospital bed with its back rest lifting", place: "translate(200 200) scale(.9)", start: 3, draw: bed },
  "operation-theatre": { label: "An operating table under a lamp, with tools on a tray", place: "translate(200 200) scale(.9)", start: 3, draw: theatre },
  "general-duty": { label: "A wheelchair rolling along", place: "translate(200 200) scale(1.2)", start: 0, draw: wheelchair },
  "x-ray": { label: "An X-ray machine taking a picture of a chest", place: "translate(200 200) scale(.9)", start: 5.5, draw: xray },
};
