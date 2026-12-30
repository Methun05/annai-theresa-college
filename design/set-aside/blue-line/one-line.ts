// One picture per course, each a single unbroken line in a 600 x 560 box. Every line comes in from far right,
// so it runs off the edge of the screen, and one picture can melt into the next.
const tube = (x: number, level: number) =>
  `L${x} 520A64 64 0 0 1 ${x - 64} 456L${x - 64} 90L${x - 90} 90L${x + 90} 90L${x + 64} 90L${x + 64} 456A64 64 0 0 1 ${x} 520` +
  `A64 64 0 0 1 ${x - 64} 456L${x - 64} ${level}C${x - 28} ${level - 34} ${x + 22} ${level + 34} ${x + 64} ${level}L${x + 64} 456A64 64 0 0 1 ${x} 520`;

export default {
  // Wheelchair: big wheel, back and handle, arm rest, seat, small wheel, foot rest
  "patient-care":
    "M1500 520L390 520A115 115 0 1 1 505 405A115 115 0 1 1 390 290L470 290L470 110Q470 80 500 80L545 80L500 80Q470 80 470 110L470 190L340 190Q315 190 315 215L315 290L470 290L250 290Q222 290 216 318L190 440A40 40 0 1 1 189.9 440L196 412Q190 440 160 440L95 440",
  "lab-technician": `M1500 520${tube(420, 270)}${tube(180, 370)}`,
  // Theatre light: arm from the wall, dome, three bulbs
  "operation-theatre":
    "M1500 110L330 110Q300 110 300 140L300 220C160 220 80 310 70 430L530 430C520 310 440 220 300 220C160 220 80 310 70 430L120 430A50 50 0 0 0 220 430L250 430A50 50 0 0 0 350 430L380 430A50 50 0 0 0 480 430L530 430",
  // Bed: foot end, mattress, head end, and someone asleep under a sheet
  "general-duty":
    "M1500 520L540 520L540 290L540 430L60 430L60 190L60 520L60 396L142 396A48 48 0 1 0 141.9 396L190 396C225 396 215 322 270 318C340 314 380 346 440 344C470 342 470 296 498 298C526 300 518 372 540 384",
  // X-ray film: the frame, with two bones meeting at a joint
  "x-ray":
    "M1500 520L470 520Q500 520 500 490L500 90Q500 60 470 60L255 60L345 60L345 180C408 176 412 268 352 268C326 268 316 254 300 248C284 254 274 268 248 268C188 268 192 176 255 180L255 60L130 60Q100 60 100 90L100 490Q100 520 130 520L345 520L255 520L255 400C192 404 188 312 248 312C274 312 284 326 300 332C316 326 326 312 352 312C412 312 408 404 345 400L345 520L470 520",
} as Record<string, string>;
