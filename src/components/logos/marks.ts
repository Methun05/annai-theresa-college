// Methun's shortlisted logos, one colour each (currentColor). Never overwrite one. New ideas start at 13.
// `cut` is the gap colour: the background the mark sits on.
// Faces stay light on dark backgrounds: the page sets --skin and --ink there.
const mirror = (d: string) => `<path d="${d}"/><path d="${d}" transform="matrix(-1 0 0 1 100 0)"/>`;
const heart = "M50 55C31 42 25 34 25 24.500C25 16 31 10.500 38 10.500C43.500 10.500 48 13.500 50 18C52 13.500 56.500 10.500 62 10.500C69 10.500 75 16 75 24.500C75 34 69 42 50 55Z";
const hand = "M53 95V85C53 75 57.500 70 65 65.500L73.500 60C78.500 57 83 62.500 79 66.500L71.500 73C81 68 85.500 60 86 49L86.500 36C86.800 30.500 95 30.500 95 36.500V54C95 68 89 76 79 82.500C70 88 67 90 67 95Z";
const cut = "var(--cut)";

// Mother Teresa, drawn by hand after studying photos on Wikimedia Commons (mainly
// Staatsarchiv Freiburg W 134 Nr. 111744c, CC BY 4.0). No sari stripes, on purpose: trademark.
const portrait = `<path fill="var(--skin)" d="M255 88C190 88 150 138 141 215C135 265 114 300 106 365C98 420 45 455 -10 480V640H480V480C440 450 420 385 412 310C406 235 392 88 255 88Z"/>
<path fill="currentColor" d="M151 262C160 196 206 168 258 168C314 168 356 196 369 262C378 330 384 400 372 460L330 560H176C150 500 146 440 156 392C150 350 146 300 151 262Z"/>
<path fill="var(--skin)" d="M160 274C166 232 210 209 262 208C318 207 358 228 366 266C350 235 312 221 262 222C212 223 176 238 160 274Z"/>
<path fill="var(--skin)" d="M206 440C222 462 244 470 262 471C288 470 316 456 334 428L352 470L346 640H176L172 480Z"/>
<path fill="var(--skin)" d="M171 284C176 247 215 233 262 232C310 231 351 243 358 277C365 318 358 362 343 394C322 434 290 455 260 455C230 455 206 434 192 400C177 362 167 322 171 284Z"/>
<g fill="currentColor">
<path d="M172 272C182 249 211 239 243 248C246 252 245 257 241 259C217 252 193 256 172 272Z"/>
<path d="M181 286C194 268 226 266 243 285C237 283 233 283 230 283C231 292 224 298 215 298C206 298 200 292 201 283C194 283 187 284 181 286Z"/>
<path d="M192 304C206 311 224 310 237 301C227 316 206 318 192 304Z"/>
<path d="M280 247C307 237 338 242 355 265C334 252 307 250 283 258C278 256 277 251 280 247Z"/>
<path d="M280 283C296 265 326 264 341 281C334 280 328 279 322 280C323 289 316 295 307 295C298 295 292 289 293 281C289 281 285 281 280 283Z"/>
<path d="M286 300C301 307 320 306 334 297C324 313 300 315 286 300Z"/>
<path d="M249 268C254 290 246 312 243 326C240 340 248 346 256 345C262 352 272 352 278 345C287 346 292 338 288 327C296 341 288 352 279 352C271 362 251 362 243 353C229 354 220 341 227 324C236 304 242 288 249 268Z"/>
<path d="M221 334C207 348 200 362 203 382C191 362 200 342 221 334Z"/><path d="M297 331C315 344 325 360 323 381C337 360 322 338 297 331Z"/>
<path d="M210 382C228 389 246 384 260 386C276 383 296 384 317 375C300 392 280 395 260 395C240 396 224 394 210 382Z"/>
<path d="M238 411C253 416 270 416 285 408C273 423 250 424 238 411Z"/>
<path d="M346 322C349 350 336 376 318 398C343 380 357 350 346 322Z"/><path d="M177 328C181 353 190 374 203 394C184 378 172 352 177 328Z"/></g>
<path fill="currentColor" d="M386 172C402 230 400 330 440 440C404 360 392 250 386 172ZM140 312C138 355 122 410 78 452C112 408 128 360 140 312Z"/><path fill="none" stroke="currentColor" stroke-width="5" d="M262 474V600"/>`;
const framed = (id: string, shape: string, place: string, face: string) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})" style="color:var(--ink,currentColor)"><rect width="100" height="100" fill="currentColor"/><g transform="${place}">${face}</g></g><g fill="none" stroke="currentColor" stroke-width="3">${shape}</g>`;
const round = `<circle cx="50" cy="50" r="46.500"/>`;
const shield = `<path d="M9.500 4.500H90.500V48C90.500 73 73 87 50 95C27 87 9.500 73 9.500 48Z"/>`;

// Calmer faces: replaces single shapes in `portrait`, found by how their path starts.
const swap = (changes: Record<string, string>) => Object.entries(changes).reduce((art, [start, d]) => art.replace(new RegExp(`<path d="${start}[^"]*"/>`), d && `<path d="${d}"/>`), portrait);
const softBrows = {
  "M172 272": "M177 274C188 255 215 246 241 249C244 252 243 256 239 257C217 255 195 260 177 274Z",
  "M280 247": "M282 249C306 245 334 254 350 273C332 260 308 255 285 257C281 256 280 251 282 249Z",
};
const softFolds = {
  "M221 334": "M220 338C209 350 203 362 204 378C197 362 204 346 220 338Z",
  "M297 331": "M299 336C313 347 321 361 320 377C328 360 317 343 299 336Z",
};
const openEyes = {
  "M181 286": "M183 290C194 270 227 269 242 289C226 279 199 280 183 290ZM203 289A10 10 0 1 0 223 289A10 10 0 1 0 203 289Z",
  "M280 283": "M282 288C297 269 330 269 341 288C325 279 298 278 282 288ZM301 288A10 10 0 1 0 321 288A10 10 0 1 0 301 288Z",
  "M192 304": "M193 304C205 310 222 309 234 302C224 313 204 314 193 304Z",
  "M286 300": "M290 302C302 309 319 309 331 303C321 313 300 313 290 302Z",
};
const neutral = { "M210 382": "M222 386C236 383 250 381 261 384C272 381 286 383 300 385C288 391 274 392 261 392C248 392 234 391 222 386Z" };
const gentle = { "M210 382": "M218 380C232 388 248 387 261 389C274 387 290 387 304 380C293 394 277 398 261 398C245 398 229 394 218 380Z" };
const smooth = { "M346 322": "", "M177 328": "" };

export const marks = [
  { n: 1, group: "Mother Teresa", name: "Small smile, strong eyes, soft brows", svg: framed("m1", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...gentle })) },
  { n: 2, group: "Mother Teresa", name: "Small smile, strong eyes, heavier brows", svg: framed("m2", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap(gentle)) },
  { n: 3, group: "Mother Teresa", name: "Neutral mouth, strong eyes", svg: framed("m3", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...neutral })) },
  { n: 4, group: "Mother Teresa", name: "Small smile, open eyes", svg: framed("m4", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...openEyes, ...gentle })) },
  { n: 5, group: "Mother Teresa", name: "Neutral mouth, open eyes", svg: framed("m5", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...openEyes, ...neutral })) },
  { n: 6, group: "Mother Teresa", name: "Neutral mouth, open eyes, fewer lines", svg: framed("m6", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...openEyes, ...neutral, ...smooth })) },
  { n: 7, group: "Mother Teresa", name: "First smile, in a shield", svg: framed("m7", shield, "translate(50 48) scale(.205) translate(-262 -300)", portrait) },
  { n: 8, group: "Mother Teresa", name: "First smile, in a coin", svg: framed("m8", round, "translate(50 52) scale(.215) translate(-262 -300)", portrait) },
  { n: 10, group: "Symbols", name: "Stethoscope heart", svg: `<path fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" d="M50 30C46 18 37 12 28 12C16 12 8 21 8 33C8 53 28 68 50 88C62 77 73 68 81 57M50 30C54 18 63 12 72 12C82 12 89 18 91.500 27"/><circle cx="84" cy="46" r="13"/><circle cx="84" cy="46" r="4.500" fill="${cut}"/>` },
  { n: 11, group: "Symbols", name: "Hands holding a heart", svg: `<path d="${heart}"/>${mirror(hand)}` },
  { n: 12, group: "Symbols", name: "Hands and heart in a shield", svg: `<path d="M8 5H92V48C92 74 74 89 50 97C26 89 8 74 8 48Z"/><g fill="${cut}" transform="translate(13 9) scale(.74)"><path d="${heart}"/>${mirror(hand)}</g>` },
];
