// Logo ideas, one colour each (currentColor). Never overwrite one: add the next number.
// `cut` is the gap colour: the background the mark sits on.
// Faces stay light on dark backgrounds: the page sets --skin and --ink there.
const mirror = (d: string) => `<path d="${d}"/><path d="${d}" transform="matrix(-1 0 0 1 100 0)"/>`;
const heart = "M50 55C31 42 25 34 25 24.500C25 16 31 10.500 38 10.500C43.500 10.500 48 13.500 50 18C52 13.500 56.500 10.500 62 10.500C69 10.500 75 16 75 24.500C75 34 69 42 50 55Z";
const hand = "M53 95V85C53 75 57.500 70 65 65.500L73.500 60C78.500 57 83 62.500 79 66.500L71.500 73C81 68 85.500 60 86 49L86.500 36C86.800 30.500 95 30.500 95 36.500V54C95 68 89 76 79 82.500C70 88 67 90 67 95Z";
const cut = "var(--cut)";

// Woman in a plain veil, facing left. No striped border: that is a registered trademark.
const head = `<g fill="${cut}"><path d="M43 26C38.500 31 36.500 36 36 41C34 45.500 31 49.500 29 52.800C28.300 54.500 30 55.600 32 56C31.300 57.600 30.800 58.800 31.200 60C32.500 61 32.500 61.800 31.800 63C31.500 64.800 33.200 65.500 33.200 67.200C32.500 71.500 35.500 75 40.500 74.500C45 74 48 72.500 50.500 71L52 86C62 72 60 42 43 26Z"/><path d="M42 19C58 11 77 22 79 45C80 62 88 78 106 90V112H28C47 100 62.500 84 62.500 63C62.500 45 55 31 41.500 22.500Z"/></g><path d="M38 46.500C40 48.300 43 48.300 45.500 46.500" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/>`;

const coin = (inside: string) => `<clipPath id="coin"><circle cx="50" cy="50" r="46"/></clipPath><g clip-path="url(#coin)" style="color:var(--ink,currentColor);--cut:var(--skin)"><circle cx="50" cy="50" r="47" fill="currentColor"/>${inside}</g><circle cx="50" cy="50" r="46.500" fill="none" stroke="currentColor" stroke-width="3"/>`;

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
// Fewer lines, for small sizes
const portraitSimple = `<path fill="var(--skin)" d="M255 88C190 88 150 138 141 215C135 265 114 300 106 365C98 420 45 455 -10 480V640H480V480C440 450 420 385 412 310C406 235 392 88 255 88Z"/>
<path fill="currentColor" d="M151 262C160 196 206 168 258 168C314 168 356 196 369 262C378 330 384 400 372 460L330 560H176C150 500 146 440 156 392C150 350 146 300 151 262Z"/>
<path fill="var(--skin)" d="M160 274C166 232 210 209 262 208C318 207 358 228 366 266C350 235 312 221 262 222C212 223 176 238 160 274Z"/>
<path fill="var(--skin)" d="M206 440C222 462 244 470 262 471C288 470 316 456 334 428L352 470L346 640H176L172 480Z"/>
<path fill="var(--skin)" d="M171 284C176 247 215 233 262 232C310 231 351 243 358 277C365 318 358 362 343 394C322 434 290 455 260 455C230 455 206 434 192 400C177 362 167 322 171 284Z"/>
<g fill="currentColor">
<path d="M172 272C182 249 211 239 243 248C246 252 245 257 241 259C217 252 193 256 172 272Z"/>
<path d="M181 286C194 268 226 266 243 285C237 283 233 283 230 283C231 292 224 298 215 298C206 298 200 292 201 283C194 283 187 284 181 286Z"/>
<path d="M280 247C307 237 338 242 355 265C334 252 307 250 283 258C278 256 277 251 280 247Z"/>
<path d="M280 283C296 265 326 264 341 281C334 280 328 279 322 280C323 289 316 295 307 295C298 295 292 289 293 281C289 281 285 281 280 283Z"/>
<path d="M249 268C254 290 246 312 243 326C240 340 248 346 256 345C262 352 272 352 278 345C287 346 292 338 288 327C296 341 288 352 279 352C271 362 251 362 243 353C229 354 220 341 227 324C236 304 242 288 249 268Z"/>
<path d="M221 334C207 348 200 362 203 382C191 362 200 342 221 334Z"/><path d="M297 331C315 344 325 360 323 381C337 360 322 338 297 331Z"/>
<path d="M210 382C228 389 246 384 260 386C276 383 296 384 317 375C300 392 280 395 260 395C240 396 224 394 210 382Z"/>
</g>`;
const framed = (id: string, shape: string, place: string, face: string) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})" style="color:var(--ink,currentColor)"><rect width="100" height="100" fill="currentColor"/><g transform="${place}">${face}</g></g><g fill="none" stroke="currentColor" stroke-width="3">${shape}</g>`;
const round = `<circle cx="50" cy="50" r="46.500"/>`;
const shield = `<path d="M9.500 4.500H90.500V48C90.500 73 73 87 50 95C27 87 9.500 73 9.500 48Z"/>`;

const plus = (x: number, y: number, r: number, w: number) => `<path d="M${x - w} ${y - r}H${x + w}V${y - w}H${x + r}V${y + w}H${x + w}V${y + r}H${x - w}V${y + w}H${x - r}V${y - w}H${x - w}Z"/>`;

// Gentler portrait: eyes lowered, even smile. Same features, no smirk.
const both = (d: string) => `<path d="${d}"/><path d="${d}" transform="matrix(-1 0 0 1 524 0)"/>`;
const line = (w: number, s: string) => `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}">${s}</g>`;
const base = `<path fill="var(--skin)" d="M262 84C192 84 146 136 138 214C132 268 112 306 100 372C90 430 40 468 -10 490V700H534V490C484 468 434 430 424 372C412 306 392 268 386 214C378 136 332 84 262 84Z"/>
<path fill="currentColor" d="M262 166C204 166 158 198 150 262C144 320 148 380 160 430C168 480 160 540 150 700H374C364 540 356 480 364 430C376 380 380 320 374 262C366 198 320 166 262 166Z"/>
<path fill="var(--skin)" d="M158 282C162 236 208 209 262 209C316 209 362 236 366 282C352 242 312 223 262 223C212 223 172 242 158 282Z"/>
<path fill="var(--skin)" d="M196 440C216 466 240 477 262 477C284 477 308 466 328 440L347 480V700H177V480Z"/>
<path fill="var(--skin)" d="M262 235C212 235 176 251 171 291C167 331 173 371 191 405C208 437 236 457 262 457C288 457 316 437 333 405C351 371 357 331 353 291C348 251 312 235 262 235Z"/>`;
const feat = line(6.5, both("M190 282C202 269 222 264 241 268"))+line(8, both("M191 304C203 317 226 317 239 304"))+line(5.5, both("M250 312C250 330 243 341 239 352C236 363 243 371 252 368")+`<path d="M253 374C258 378 266 378 271 374"/>`)+line(4.5, both("M221 360C208 371 201 384 201 397"))+line(7.5, `<path d="M229 399C245 412 279 412 295 399"/>`);
const fine = line(3.5, both("M199 327C209 333 222 333 232 327")+both("M181 309L174 305M182 316L176 317")+`<path d="M248 426C257 430 267 430 276 426"/>`);
const hands = `<g fill="var(--skin)" stroke="currentColor" stroke-width="8" stroke-linejoin="round"><path d="M260 432C250 434 246 446 243 462L226 520L186 590L200 700H262V432Z"/><path d="M264 432C274 434 278 446 281 462L298 520L338 590L324 700H262V432Z"/></g>`;
const calm = base + feat + fine;
const prayer = calm + hands;

// Logo 9 with a calmer face: replaces single shapes in `portrait`, found by how their path starts.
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
  { n: 1, name: "Hands holding a heart", svg: `<path d="${heart}"/>${mirror(hand)}` },
  { n: 2, name: "The same idea in a college shield",
    svg: `<path d="M8 5H92V48C92 74 74 89 50 97C26 89 8 74 8 48Z"/><g fill="${cut}" transform="translate(13 9) scale(.74)"><path d="${heart}"/>${mirror(hand)}</g>` },
  { n: 3, name: "Open book, open hands",
    svg: `<path d="${heart}" transform="translate(9 0) scale(.82)"/>${mirror("M52 95C52 78 62 69 79 65C87 63 92 58 95 50C99 72 82 91 52 95Z")}${mirror("M52 74C53 63 62 58 73 55C82 52.500 87 47 90 38C94 56 78 65 68 67C60 69 55 70 52 74Z")}` },
  { n: 4, name: "A heart that is also an open book",
    svg: `${mirror("M52.500 25C56 15 64 10 74 10C86 10 95 19 95 31C95 47 78 60 52.500 76Z")}<path fill="none" stroke="currentColor" stroke-width="6.500" stroke-linejoin="miter" d="M6 55C14 68 30 78 50 90C70 78 86 68 94 55"/>` },
  { n: 5, name: "Her face in profile, like a coin",
    svg: coin(head) },
  { n: 6, name: "In prayer, from the side",
    svg: coin(`<g transform="translate(17 -1) scale(.86)">${head}</g><path fill="${cut}" d="M26.500 57C27.500 53.800 31.500 53.800 32.500 57L36.500 73C38 79 43 83 54 86L80 104H20C18 94 21 84 23 74Z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M29.500 60L30.500 82"/>`) },
  { n: 7, name: "In prayer, from the front",
    svg: `<path d="M50 3C33 3 25 15 25 32C25 44 22 52 16 60L4 97H96L84 60C78 52 75 44 75 32C75 15 67 3 50 3Z"/><path fill="none" stroke="${cut}" stroke-width="2.600" d="M33 46C32 62 26 78 17 98M67 46C68 62 74 78 83 98"/><path fill="var(--skin)" stroke="${cut}" stroke-width="3" d="M50 14C40 18 35 25 35 35C35 47 42 57 50 57C58 57 65 47 65 35C65 25 60 18 50 14Z"/><g fill="none" stroke="var(--ink,currentColor)" stroke-width="2.400" stroke-linecap="round"><path d="M39.500 35C41.500 37 44.500 37 46.500 35M53.500 35C55.500 37 58.500 37 60.500 35M45 48C48 50 52 50 55 48M50 36V42.500"/></g><path fill="var(--skin)" stroke="${cut}" stroke-width="2.400" d="M49 62C45.500 63 44.500 67 43.500 72L40 84L28 97H49ZM51 62C54.500 63 55.500 67 56.500 72L60 84L72 97H51Z"/><path stroke="var(--ink,currentColor)" stroke-width="2.200" d="M50 63V97"/>` },
  { n: 8, name: "Her portrait in a coin", svg: framed("m8", round, "translate(50 52) scale(.215) translate(-262 -300)", portrait) },
  { n: 9, name: "Her portrait in a college shield", svg: framed("m9", shield, "translate(50 48) scale(.205) translate(-262 -300)", portrait) },
  { n: 10, name: "Closer, with fewer lines", svg: framed("m10", round, "translate(50 51) scale(.25) translate(-262 -305)", portraitSimple) },
  { n: 11, name: "Silhouette with a heart (after St. Jude, USA)",
    svg: `<path d="M35 23C32 28 31 30 30.500 33L25.500 41C25 42.500 26.500 43.200 28 43.500L27.500 46.500L29 48L28.500 50C28.500 54 33 55 38.500 53.500C41 58 42 64 38 70L23 77.500C16 80 9 78 5 73C3 82 8 90 18 90.500L30 90L28 96H94C95 78 88 66 81 56C75 47 76 38 73 27C69 11 53 3 41 11C37 14 35 18 35 23Z"/><path d="${heart}" transform="translate(1 52) scale(.36)"/><path fill="none" stroke="${cut}" stroke-width="2.600" d="M38 13C50 21 55 38 47 56C45 63 42 70 36 75"/>` },
  { n: 12, name: "Clay lamp with a heart in the flame (after the International Council of Nurses)",
    svg: `<path d="M50 2C54 15 71 24 71 40C71 51 62 58 50 58C38 58 29 51 29 40C29 24 46 15 50 2Z"/><path fill="${cut}" d="${heart}" transform="translate(28.500 28) scale(.43)"/><path d="M4 60C20 66 34 67 50 67C66 67 80 66 96 60C94 78 80 88 64 90L68 97H32L36 90C20 88 6 78 4 60Z"/>` },
  { n: 13, name: "Letter A, a veil and a heart (one solid shape, like St John)",
    svg: `<path d="M50 4C34 4 28 15 25 30L7 96H31L36 77H64L69 96H93L75 30C72 15 66 4 50 4Z"/><path fill="${cut}" d="${heart}" transform="translate(23 23) scale(.54)"/>` },
  { n: 14, name: "Shield with a book and a flame (after the American Nurses Association flame)",
    svg: `<path d="M8 5H92V48C92 74 74 89 50 97C26 89 8 74 8 48Z"/><g fill="${cut}"><path d="M50 12C52 21 63 27 63 37C63 45 57 49 50 49C43 49 37 45 37 37C37 27 48 21 50 12Z"/>${mirror("M52 81V59C60 52 70 50 81 51V65C71 66 60 71 52 81Z")}</g><path d="M50 29C51 34 56 36 56 41C56 45 53 46.500 50 46.500C47 46.500 44 45 44 41C44 36 49 34 50 29Z"/>` },
  { n: 15, name: "Logo 9 with a simpler face, for small sizes", svg: framed("m15", shield, "translate(50 47) scale(.225) translate(-262 -300)", portraitSimple) },
  { n: 16, name: "Nurse's cap",
    svg: `<path d="M21 43L16 18C38 8 62 8 84 18L79 43C60 36 40 36 21 43Z"/><path d="M4 55C32 41 68 41 96 55L86 90C62 81 38 81 14 90Z"/><g fill="${cut}">${plus(50, 65, 12, 4)}</g>` },
  { n: 17, name: "Letter A with a medical cross",
    svg: `<path d="M35 6H65L97 94H3Z"/><g fill="${cut}">${plus(50, 49, 17, 6)}<path d="M33 97L40.500 76H59.500L67 97Z"/></g>` },
  { n: 18, name: "Medical cross with a heart",
    svg: `<path d="M35 5H65V35H95V65H65V95H35V65H5V35H35Z"/><path fill="${cut}" d="${heart}" transform="translate(24 32.500) scale(.52)"/>` },
  { n: 19, name: "Nurse in a veil",
    svg: `<path d="M50 4C32 4 22 17 22 34C22 49 17 57 11 65C7 71 5 80 5 96H95C95 80 93 71 89 65C83 57 78 49 78 34C78 17 68 4 50 4Z"/><g fill="${cut}"><circle cx="50" cy="34" r="16"/>${plus(50, 75, 12.500, 4.400)}</g>` },
  { n: 20, name: "Stethoscope heart",
    svg: `<path fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" d="M50 30C46 18 37 12 28 12C16 12 8 21 8 33C8 53 28 68 50 88C62 77 73 68 81 57M50 30C54 18 63 12 72 12C82 12 89 18 91.500 27"/><circle cx="84" cy="46" r="13"/><circle cx="84" cy="46" r="4.500" fill="${cut}"/>` },
  { n: 21, name: "Hands around a medical cross",
    svg: `${plus(50, 28, 23, 8)}<path d="M5 47C30 47 46 63 46 95C21 95 5 77 5 47Z"/><path d="M95 47C70 47 54 63 54 95C79 95 95 77 95 47Z"/>` },
  { n: 22, name: "Mother Teresa, eyes lowered", svg: framed("m22", round, "translate(50 52) scale(.215) translate(-262 -300)", calm) },
  { n: 23, name: "Mother Teresa, praying", svg: framed("m23", round, "translate(50 50) scale(.18) translate(-262 -335)", prayer) },
  { n: 24, name: "Logo 9 with a neutral mouth", svg: framed("m24", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...neutral })) },
  { n: 25, name: "Logo 9 with a small, even smile and open eyes", svg: framed("m25", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...openEyes, ...gentle })) },
  { n: 26, name: "Logo 9, neutral mouth, open eyes and fewer lines", svg: framed("m26", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...openEyes, ...neutral, ...smooth })) },
  { n: 27, name: "Logo 9's face with Logo 25's smile", svg: framed("m27", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap(gentle)) },
  { n: 28, name: "Logo 25's face with a neutral mouth", svg: framed("m28", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...openEyes, ...neutral })) },
  { n: 29, name: "Logo 27 with softer brows, and Logo 25's smile", svg: framed("m29", shield, "translate(50 48) scale(.205) translate(-262 -300)", swap({ ...softBrows, ...softFolds, ...gentle })) },
];
