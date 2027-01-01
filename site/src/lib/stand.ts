// The drip stand at the end of every page, our own drawing. liquid(1) = full bag, liquid(0) = empty.
import { box, floor, line, pole, rounded, shape, solid, turn, type P2, type P3 } from "./solid";

const BAG = 36, MID = 150; // the bag hangs here along the arm, and this high
const bag = rounded(1, 0.34).map(([u, v]): P3 => [-2, BAG + u * 19, MID + v * 29]);
// Where the tube leaves the drip chamber, in the drawing's own units
export const tubeStart: P2 = [(0.5 - BAG) * 0.866, (0.5 + BAG) * 0.5 - 93];

export function stand() {
  const legs = turn(5).map((a) => a + 0.35).map((a) => {
    const c = Math.cos(a), s = Math.sin(a), p = (w: number, z: number): P3 => [c * 6 - s * w, s * 6 + c * w, z];
    return { near: c + s, svg: pole("white", c * 54, s * 54, 4.5, [0, 7]) + solid("white", [p(-3, 9), p(3, 9), p(3, 15), p(-3, 15)], [c * 51, s * 51, -3]) };
  }).sort((a, b) => a.near - b.near);
  const hook = (y: number) => line("edge", [[0, y, 194], [0, y, 187], [0, y + 2, 184], [0, y + 5, 184], [0, y + 6, 187]]);
  return floor(40, 40, 34) + legs.filter((l) => l.near < 0).map((l) => l.svg).join("") +
    pole("white", 0, 0, 9, [5, 20]) + legs.filter((l) => l.near >= 0).map((l) => l.svg).join("") +
    pole("white", 0, 0, 7, [15, 24]) + pole("white", 0, 0, 4, [24, 104]) + pole("white", 0, 0, 6.5, [104, 116]) + pole("white", 0, 0, 2.6, [116, 196]) +
    hook(-38) + box("white", [-2.5, 2.5], [-42, 42], [194, 199]) + hook(BAG - 3) +
    pole("white", 0.5, BAG, 1.8, [114, 122]) + pole("white", 0.5, BAG, 4.6, [93, 114]) + solid("white", bag, [5, 0, 0]);
}

export function liquid(full: number) {
  const top = MID - 29 + full * 46, face = bag.map(([, y, z]): P3 => [3, y, z]);
  const marks = [0, 1, 2, 3].map((i) => line("soft", [[3, BAG - 12, MID + 14 - i * 10], [3, BAG - (i % 2 ? 7 : 3), MID + 14 - i * 10]])).join("");
  return shape("sample", face.map(([x, y, z]) => [x, y, Math.min(z, top)])) + marks + shape("blue-edge", face);
}
