import { useEffect, useState } from "react";
import ParticleAtlas from "@/components/smoothui/particle-atlas";

// Same order as the shapes in public/apparatus.bin (2,600 dots each, from our own 3D models).
const items = [
  ["Patient care", "Stethoscope"],
  ["Lab technician", "Blood sample tubes"],
  ["Operation theatre", "Surgical scissors"],
  ["General duty", "Blood pressure machine"],
  ["X-ray", "Chest X-ray"],
];
const DOTS = 2600;
type Point = [number, number, number];

export default function Apparatus({ courses }: { courses: { slug: string; line: string }[] }) {
  const [index, setIndex] = useState(0);
  const [shapes, setShapes] = useState<Point[][]>();
  useEffect(() => {
    fetch("/apparatus.bin").then((r) => r.arrayBuffer()).then((buffer) => {
      const b = new Int8Array(buffer);
      setShapes(items.map((_, s) => Array.from({ length: DOTS }, (_, i) => {
        const o = (s * DOTS + i) * 3;
        return [b[o] / 127, b[o + 1] / 127, b[o + 2] / 127];
      })));
    });
  }, []);
  return (
    <div className="apparatus">
      <div className="apparatus-list" role="group" aria-label="Courses">
        {items.map(([course], i) => (
          <div className="apparatus-row" data-on={i === index} key={course}>
            <button aria-pressed={i === index} onClick={() => setIndex(i)} type="button">{course}</button>
            <div inert={i !== index}><p>{courses[i].line} <a href={`/courses#${courses[i].slug}`}>See the course</a></p></div>
          </div>
        ))}
      </div>
      <figure>
        <div className="atlas-box">
          {shapes && <ParticleAtlas aria-label={`${items[index][1]}. Show the next one`} index={index} onNext={() => setIndex((index + 1) % items.length)} shapes={shapes} />}
        </div>
        <figcaption aria-live="polite">{items[index][1]}</figcaption>
      </figure>
    </div>
  );
}
