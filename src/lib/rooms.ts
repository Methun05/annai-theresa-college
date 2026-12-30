// Five hospital rooms, one per course, drawn in the same style as the footer people (Walkers.astro).
// Plain SVG text made at build time: no images, no JavaScript in the browser.
const C = { blue: "#1D4DD3", deep: "#163CA8", sky: "#C9D8FF", pale: "#E9EFFF", white: "#FFFFFF", black: "#111111", yellow: "#FFD166", gold: "#E5B343", pink: "#F4A9C0", rose: "#D9829F", hair: "#2B211E", grey: "#8E95A6", shoe: "#2A2E3A" };
type P = [number, number];
const line = (points: P[], width: number, color: string, extra = "") => `<path d="M${points.map((p) => p.join(" ")).join("L")}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const box = (x: number, y: number, w: number, h: number, fill: string, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;

type Person = {
  x: number; y: number; flip?: boolean; size?: number; top: string; shade: string; legs: string; legsFar?: string; skin: string;
  hair?: "bun" | "tail" | "braid" | "short"; hairColor?: string; cap?: string; mask?: string; 
  hem?: number; lean?: number; nod?: number; near?: P[]; far?: P[]; step?: number; seat?: number;
};
const turn = ([x, y]: P, deg: number, [ox, oy]: P): P => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c]; };
const f = (n: number) => Math.round(n * 10) / 10;

/** A person in profile, facing right. The origin is the floor under the hips. Arms are [elbow, hand]. */
function person(o: Person) {
  const { lean = 0, nod = 0, hem = 52, step = 9, seat } = o;
  const hipY = seat ? -seat : -88, hip: P = [0, hipY], shoulder = turn([0, hipY - 52], lean, hip);
  const arm = (pts: P[], sleeve: string, edge = "") => {
    const [e, h] = pts, cuff: P = [e[0] + (h[0] - e[0]) * 0.6, e[1] + (h[1] - e[1]) * 0.6];
    return line([e, h], 8, o.skin) + dot(h[0], h[1], 5, o.skin) + (edge ? line([shoulder, e, cuff], 15, edge) : "") + line([shoulder, e, cuff], 12.4, sleeve);
  };
  const shoe = (x: number, y = 0) => path(`M${x - 8} ${y}v-6q0-4 5-4h6q3 5 12 6q4 1 4 4z`, C.shoe);
  const legs = seat
    ? line([[2, hipY + 4], [40, hipY + 6], [44, -10]], 16, o.legsFar ?? o.legs) + shoe(44) + line([[0, hipY + 4], [34, hipY + 6], [32, -10]], 17, o.legs) + shoe(32)
    : line([[2, hipY], [step + 2, -44], [step, -8]], 16, o.legsFar ?? o.legs) + shoe(step) + line([[-2, hipY], [-step / 2, -44], [-step, -8]], 17, o.legs) + shoe(-step);
  const b = hipY - 58, end = hipY + (seat ? 10 : hem);
  const body = `<g transform="rotate(${lean} 0 ${hipY})">` +
    path(`M-4 ${b}Q-15 ${b + 3} -15 ${b + 18}Q-12 ${b + 40} -14 ${hipY}L-17 ${end}Q0 ${end + 5} 17 ${end - 1}L14 ${hipY - 6}Q18 ${b + 30} 13 ${b + 14}Q10 ${b + 2} 4 ${b}Z`, o.top) +
    `</g>`;
  const hx = 4, hy = b - 20, hair = o.hairColor ?? C.hair;
  const back = o.cap ? "" : { bun: dot(hx - 15, hy, 7.5, hair), tail: line([[hx - 11, hy - 2], [hx - 18, hy + 12], [hx - 17, hy + 32]], 8, hair), braid: line([[hx - 10, hy + 2], [hx - 15, hy + 22], [hx - 13, hy + 52]], 8, hair), short: "" }[o.hair ?? "bun"];
  const q = (d: TemplateStringsArray, ...v: number[]) => d.reduce((s, t, i) => s + t + (i < v.length ? f(v[i]) : ""), "");
  const headUp = `<g transform="rotate(${lean} 0 ${hipY}) rotate(${nod} ${hx} ${hy + 14})">` + back +
    line([[hx - 2, hy + 8], [hx - 5, hy + 23]], 11, o.skin) +
    path(q`M${hx - 8} ${hy - 12}Q${hx + 9} ${hy - 16} ${hx + 10} ${hy - 3}L${hx + 13} ${hy + 2.5}L${hx + 10} ${hy + 4}Q${hx + 11} ${hy + 13} ${hx + 3} ${hy + 13}Q${hx - 6} ${hy + 12} ${hx - 9} ${hy + 4}Z`, o.skin) +
    (o.mask ? path(q`M${hx + 12} ${hy}L${hx + 14} ${hy + 5}Q${hx + 12} ${hy + 14} ${hx + 3} ${hy + 14}L${hx - 3} ${hy + 8}Z`, o.mask) : "") +
    (o.cap
      ? path(q`M${hx + 11} ${hy - 5}Q${hx + 13} ${hy - 21} ${hx - 3} ${hy - 21}Q${hx - 20} ${hy - 20} ${hx - 17} ${hy - 1}Q${hx - 14} ${hy + 6} ${hx - 7} ${hy + 5}Q${hx - 3} ${hy - 6} ${hx + 11} ${hy - 5}Z`, o.cap)
      : path(q`M${hx + 10} ${hy - 6}Q${hx + 10} ${hy - 18} ${hx - 3} ${hy - 18}Q${hx - 16} ${hy - 17} ${hx - 15} ${hy - 2}Q${hx - 14} ${hy + 8} ${hx - 7} ${hy + 9}Q${hx - 5} ${hy + 2} ${hx - 1} ${hy - 2}Q${hx + 2} ${hy - 8} ${hx + 10} ${hy - 6}Z`, hair) + `<ellipse cx="${f(hx - 4)}" cy="${f(hy + 1)}" rx="2.4" ry="3.6" fill="${o.skin}"/>`) + `</g>`;
  const s = o.size ?? 1;
  return `<g transform="translate(${o.x} ${o.y}) scale(${o.flip ? -s : s} ${s})">${o.far ? arm(o.far, o.shade) : ""}${legs}${headUp}${body}${o.near ? arm(o.near, o.top, o.shade) : ""}</g>`;
}

const SKIN = ["#8F5D42", "#A9714F", "#7A4B35", "#B57D5B"];
const F = 330; // floor line. Every room is 520 x 380.

const ward = () => {
  const bed = line([[205, 322], [205, 262]], 5, C.deep) + line([[432, 322], [432, 262]], 5, C.deep) + dot(205, 324, 7, C.black) + dot(432, 324, 7, C.black) +
    box(188, 254, 262, 13, C.deep, 6) + box(440, 180, 10, 90, C.deep, 5) + box(188, 214, 9, 54, C.deep, 4) +
    path("M196 254V236Q196 230 203 230H372L436 196Q442 200 440 212V254Z", C.white);
  const patient = path("M412 176q14 -4 20 8l-6 34l-22 -4z", C.white) + line([[384, 226], [404, 210]], 26, C.sky) + dot(410, 184, 14.5, SKIN[3]) + path("M398 178Q402 166 414 167Q428 170 425 188Q421 197 415 198Q419 184 409 179Z", "#C9CCD6") +
    line([[392, 214], [364, 222], [338, 219]], 9, SKIN[3]) + path("M200 234Q250 212 300 222Q346 214 372 224L392 240Q396 254 386 256H196V240Z", C.yellow) + path("M364 221L394 238L386 256H372Z", C.white);
  const drip = line([[474, F], [474, 96]], 4, C.white) + line([[462, 96], [486, 96]], 4, C.white) + line([[460, F], [488, F]], 5, C.white) + box(478, 102, 19, 32, C.white, 5) + box(478, 116, 19, 18, C.sky, 5) + `<path d="M487 134v30q0 40 -46 44q-30 2 -44 14" fill="none" stroke="${C.white}" stroke-width="2.4"/>`;
  return box(-2000, -2000, 4520, 2400, C.pink) + box(-2000, F, 4520, 600, C.rose) +
    box(60, 62, 104, 104, C.white, 4) + box(66, 68, 43, 92, "#FBD9E4") + box(115, 68, 43, 92, "#FBD9E4") + dot(136, 96, 12, C.yellow) +
    drip + bed + patient +
    person({ x: 282, y: F, top: C.blue, shade: C.deep, legs: C.blue, legsFar: C.deep, skin: SKIN[0], hair: "bun", hem: 30, lean: 12, nod: 8, far: [[30, -112], [52, -106]], near: [[26, -106], [55, -103]], size: 1.18 });
};

const lab = () => {
  const bottle = (x: number, c: string, h = 34) => box(x, 128 - h, 20, h, c, 4) + box(x + 5, 120 - h, 10, 10, C.black, 2);
  const tube = (x: number, c: string) => box(x, 196, 9, 34, C.white, 4.5) + box(x, 211, 9, 19, c, 4.5);
  const scope = box(270, 224, 62, 9, C.black, 4) + line([[318, 226], [326, 196], [312, 168]], 9, C.black) + box(276, 204, 44, 6, C.black, 2) + `<g transform="rotate(-24 296 178)">${box(288, 144, 16, 44, C.blue, 5)}${box(290.5, 130, 11, 17, C.black, 3)}${box(291, 187, 10, 13, C.black, 2)}</g>` + dot(322, 206, 6, C.blue);
  return box(-2000, -2000, 4520, 2400, C.pale) + box(-2000, F, 4520, 600, C.sky) +
    box(300, 128, 176, 7, C.blue, 2) + bottle(312, C.blue) + bottle(340, C.yellow, 24) + bottle(368, C.rose, 40) + bottle(396, C.white, 28) + bottle(424, C.blue, 36) +
    line([[154, F], [168, 256]], 5, C.black) + line([[204, F], [190, 256]], 5, C.black) + box(146, 247, 66, 11, C.black, 5) +
    person({ x: 176, y: F, seat: 72, size: 1.18, top: C.white, shade: "#AFC3F5", legs: C.blue, legsFar: C.deep, skin: SKIN[1], hair: "tail", lean: 27, nod: 14, far: [[52, -94], [86, -94]], near: [[44, -88], [78, -92]] }) +
    box(224, 233, 272, 12, C.blue, 3) + box(236, 245, 10, F - 245, C.blue) + box(396, 245, 90, F - 245, C.blue) + box(404, 254, 74, 30, C.deep, 3) + box(404, 290, 74, 30, C.deep, 3) +
    scope + [358, 374, 390, 406].map((x, i) => tube(x, [C.rose, C.yellow, C.rose, C.blue][i])).join("") + box(350, 214, 74, 8, C.black, 2) + box(350, 228, 74, 6, C.black, 2) +
    path("M448 233L458 208V196H472V208L482 233Z", C.white) + path("M452.500 222H477.500L482 233H448Z", C.yellow);
};

const theatre = () => {
  const lamp = line([[262, -2000], [262, 34], [240, 52]], 7, C.white) + path("M196 74Q240 28 284 74Z", C.white) + box(190, 73, 100, 8, C.yellow, 4) + path("M200 81H280L340 214H140Z", "rgb(255 255 255 / .13)");
  const table = box(232, 262, 26, F - 262, C.white) + box(204, F - 9, 82, 9, C.white, 4) + box(126, 250, 238, 13, C.white, 6) + path("M150 252Q150 224 186 226H318Q336 226 336 252V278H150Z", C.sky) + box(328, 243, 38, 8, C.white, 4) + dot(346, 233, 12.5, SKIN[3]) + path("M335 229Q337 218 349 219Q361 222 359 236L349 230Z", C.white) + box(214, 225, 46, 14, C.white, 3);
  const tray = box(420, 236, 74, 7, C.white, 3) + line([[457, 240], [457, F - 4]], 5, C.white) + line([[434, F - 3], [480, F - 3]], 6, C.white) + line([[432, 231], [452, 231]], 3, C.yellow) + line([[460, 231], [482, 231]], 3, C.sky);
  const monitor = line([[442, -2000], [442, 86]], 6, C.white) + box(396, 84, 92, 66, C.black, 8) + `<path class="pulse" d="M406 122h18l6 -9l8 22l9 -36l8 23h25" fill="none" stroke="${C.yellow}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>`;
  const team = { shade: "#7FA0F2", legs: "#A9C0FA", legsFar: "#7FA0F2", top: "#A9C0FA", cap: C.white, mask: C.white };
  return box(-2000, -2000, 4520, 2400, C.blue) + box(-2000, F, 4520, 600, C.deep) + monitor + tray + lamp +
    person({ ...team, x: 298, y: F, flip: true, skin: SKIN[2], size: 1.18, lean: 9, nod: 10, hem: 40, far: [[28, -112], [48, -92]], near: [[22, -106], [46, -90]] }) + table +
    person({ ...team, top: C.pink, shade: C.rose, legs: C.pink, legsFar: C.rose, x: 146, y: F, skin: SKIN[0], size: 1.18, lean: 10, nod: 8, hem: 40, far: [[34, -118], [66, -94]], near: [[28, -108], [62, -92]] });
};

const duty = () => {
  const door = box(384, 88, 92, F - 88, C.white) + box(394, 98, 72, F - 98, C.pale) + box(410, 118, 40, 56, C.sky, 3) + dot(402, 224, 5, C.black) + box(404, 54, 52, 22, C.blue, 4) + path("M426 58h8v5h5v7h-5v5h-8v-5h-5v-7h5z", C.white);
  const chair = `<g fill="none" stroke="${C.black}" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="5" d="M218 196h20l8 72h58l12 48h18M247 240h44v28"/><circle cx="254" cy="293" r="36" stroke-width="5"/><path stroke-width="1.6" d="M254 257v72M218 293h72M228.500 267.500l51 51M279.500 267.500l-51 51"/><circle cx="306" cy="320" r="9" stroke-width="4.500"/></g>`;
  const patient = line([[260, 258], [304, 260], [310, 304]], 20, C.blue) + path("M303 314v-7q0 -4 5 -4h7q4 5 14 7q4 1 4 4z", C.shoe) + path("M246 262Q240 208 256 200Q276 198 277 224L275 266Z", C.white) + line([[262, 214], [276, 242], [298, 246]], 11, C.pale) + dot(299, 246, 5.5, SKIN[3]) + line([[262, 190], [260, 204]], 12, SKIN[3]) +
    path("M255 163Q275 159 276 175L279 181L276 183Q276 194 266 194Q256 192 253 182Z", SKIN[3]) + path("M276 172Q275 157 260 158Q245 160 246 176Q248 188 255 189Q257 180 262 176Q267 169 276 172Z", "#E9EAEE") + dot(246, 180, 8, "#E9EAEE");
  return box(-2000, -2000, 4520, 2400, C.yellow) + box(-2000, F, 4520, 600, C.gold) + box(-2000, 224, 4520, 7, C.gold) + door + box(40, 82, 74, 92, C.white, 3) + line([[54, 104], [100, 104]], 5, C.blue) + line([[54, 122], [100, 122]], 4, C.grey) + line([[54, 138], [100, 138]], 4, C.grey) + line([[54, 154], [84, 154]], 4, C.grey) +
    patient + chair + person({ x: 156, y: F, top: C.blue, shade: C.deep, legs: C.blue, legsFar: C.deep, skin: SKIN[0], hair: "braid", hem: 34, lean: 6, step: 17, size: 1.18, far: [[26, -120], [56, -116]], near: [[20, -114], [54, -113]] });
};

const xray = () => {
  const ribs = [0, 1, 2, 3, 4].map((i) => { const w = [23, 29, 32, 32, 28][i], y = 104 + i * 17; return `<path d="M${95 - 5} ${y}q${-w} -5 ${-w} 13M${95 + 5} ${y}q${w} -5 ${w} 13"/>`; }).join("");
  const film = `<g transform="translate(-14 -22) scale(.94)">` + box(38, 66, 114, 142, C.white, 5) + box(45, 73, 100, 128, "#2A55CF", 2) + `<g fill="none" stroke="#DDE7FF" stroke-width="5" stroke-linecap="round"><path d="M95 84v106" stroke-width="8" stroke-dasharray="7 9" stroke-linecap="butt"/>${ribs}<path d="M92 92q-22 -7 -36 5M98 92q22 -7 36 5"/></g></g>`;
  const machine = line([[322, -2000], [322, 106]], 9, C.grey) + box(296, 104, 52, 40, C.white, 6) + box(346, 112, 15, 24, C.blue, 3) + path("M361 118L452 92V214L361 130Z", "rgb(255 209 102 / .28)");
  const plate = box(468, 98, 14, 124, C.white, 4) + box(480, 60, 9, F - 60, C.grey, 3);
  const screen = box(262, 128, 10, F - 128, C.grey, 4) + box(262, 142, 10, 74, C.sky, 3);
  const desk = box(156, 246, 98, 10, C.white, 3) + box(166, 256, 9, F - 256, C.white) + box(236, 256, 9, F - 256, C.white) + box(204, 200, 46, 36, C.blue, 4) + line([[227, 236], [227, 246]], 6, C.white);
  return box(-2000, -2000, 4520, 2400, C.black) + box(-2000, F, 4520, 600, "#262A35") + film + machine + plate +
    person({ x: 436, y: F, top: C.sky, shade: "#9DB6F5", legs: C.sky, legsFar: "#9DB6F5", skin: SKIN[3], hair: "short", hem: 62, size: 1.14, near: [[-4, -112], [6, -84]] }) + desk +
    person({ x: 134, y: F, top: C.pink, shade: C.rose, legs: C.white, legsFar: C.sky, skin: SKIN[1], hair: "bun", hem: 50, size: 1.18, lean: 5, nod: 4, far: [[30, -106], [60, -80]], near: [[24, -102], [56, -77]] }) + screen;
};

export const rooms = { "patient-care": ward(), "lab-technician": lab(), "operation-theatre": theatre(), "general-duty": duty(), "x-ray": xray() };
export type Room = keyof typeof rooms;
