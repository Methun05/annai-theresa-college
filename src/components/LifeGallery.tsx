// Adapted from uselayouts.com "Expandable Gallery": a stack of three photos opens into a grid.
import { LayoutGroup, motion, MotionConfig } from "motion/react";
import { useRef, useState } from "react";

// Grey boxes until real photos arrive. Then add src, and make each caption true to its photo.
const photos: { caption: string; src?: string }[] = [
  { caption: "Classroom" },
  { caption: "Lab practice" },
  { caption: "Medical camp" },
  { caption: "Teachers" },
  { caption: "Hospital training" },
  { caption: "Computer class" },
  { caption: "College event" },
  { caption: "Spoken English class" },
  { caption: "Group photo" },
];
const stack = [
  { x: "-46%", y: 10, rotate: -5, zIndex: 1 },
  { x: "46%", y: 10, rotate: 5, zIndex: 2 },
  { x: "0%", y: -6, rotate: 0, zIndex: 3 },
];
const spring = { type: "spring", stiffness: 170, damping: 26 } as const;

export default function LifeGallery() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = () => {
    setOpen(!open);
    if (open) root.current?.closest("section")?.scrollIntoView({ block: "start" });
  };
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <LayoutGroup>
        <div className="life" data-open={open} ref={root}>
          <ul id="life-photos">
            {(open ? photos : photos.slice(0, 3)).map(({ caption, src }, i) => (
              <li key={caption} style={open ? undefined : { zIndex: stack[i].zIndex }}>
                <motion.div
                  animate={open ? { opacity: 1, x: "0%", y: 0, rotate: 0 } : { opacity: 1, ...stack[i], zIndex: undefined }}
                  className="life-photo"
                  initial={i < 3 ? false : { opacity: 0 }}
                  layout
                  onClick={open ? undefined : toggle}
                  style={{ borderRadius: 16 }}
                >
                  {src ? <img alt={caption} loading="lazy" src={src} /> : <span>Photo: {caption}</span>}
                </motion.div>
                {open && src && <p>{caption}</p>}
              </li>
            ))}
          </ul>
          <motion.button aria-controls="life-photos" aria-expanded={open} className="btn" layout="position" onClick={toggle} type="button">
            {open ? "Show less" : `See all ${photos.length} photos`}
          </motion.button>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
