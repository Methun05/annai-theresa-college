// Desktop WhatsApp button. Adapted from uselayouts.com "Get In Touch": on hover the label
// lifts away, the WhatsApp logo and YOU come together, then the second line appears.
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const text = { duration: 0.24, ease: [0.2, 0, 0, 1] } as const;
const slide = { type: "spring", stiffness: 360, damping: 30 } as const;
const MERGE_DELAY = 460;

export default function WhatsAppPill({ href, children }: { href: string; children?: ReactNode }) {
  const [phase, setPhase] = useState<"idle" | "start" | "end">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const still = useReducedMotion();
  const enter = () => {
    clearTimeout(timer.current);
    setPhase(still ? "end" : "start");
    if (!still) timer.current = setTimeout(() => setPhase("end"), MERGE_DELAY);
  };
  const leave = () => {
    clearTimeout(timer.current);
    setPhase("idle");
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const active = phase !== "idle";
  const end = phase === "end";
  const t = <T extends object>(value: T) => (still ? { duration: 0 } : value);

  return (
    <a className="wa-pill" href={href} target="_blank" rel="noopener" aria-label="Ask on WhatsApp"
      onMouseEnter={enter} onMouseLeave={leave} onFocus={enter} onBlur={leave}>
      <motion.span className="wa-label" aria-hidden="true" initial={false} transition={t(text)}
        animate={{ opacity: active ? 0 : 1, y: active ? -24 : 0 }}>Ask on WhatsApp</motion.span>
      <motion.span className="wa-logo" aria-hidden="true" initial={false} transition={t(slide)}
        animate={{ x: phase === "start" ? 48 : 0 }}>{children}</motion.span>
      <motion.span className="wa-plus" aria-hidden="true" initial={false} transition={t(text)}
        animate={{ opacity: phase === "start" ? 1 : 0 }}>+</motion.span>
      <motion.span className="wa-you" aria-hidden="true" initial={false} transition={t(slide)}
        animate={{ opacity: active ? 1 : 0, x: phase === "start" ? 122 : end ? 28 : 150 }}>YOU</motion.span>
      <motion.span className="wa-end" aria-hidden="true" initial={false}
        transition={t({ ...text, delay: end ? 0.16 : 0 })}
        animate={{ opacity: end ? 1 : 0, x: end ? 0 : -8 }}>Let’s talk</motion.span>
    </a>
  );
}
