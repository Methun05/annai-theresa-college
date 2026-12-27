"use client";
// SmoothUI particle-atlas (MIT, Eduardo Calvo), changed for this site: the dots form shapes
// passed in as points, the parent picks the shape, there is no glow, and phones can scroll past it.
import { cn } from "@/lib/utils";
import { useReducedMotion } from "motion/react";
import { type ComponentPropsWithRef, useEffect, useRef } from "react";

type Point = [number, number, number];
export type ParticleAtlasProps = Omit<
  ComponentPropsWithRef<"button">,
  "children"
> & { shapes: Point[][]; index: number; onNext: () => void };
function targets(shapes: Point[][], count: number) {
  return Array.from({ length: count }, (_, i) => {
    const seed = (i * 0.569_840_3) % 1,
      a = i * 2.4,
      y = 1 - (2 * i) / count,
      r = Math.sqrt(1 - y * y);
    return {
      delay: ((i * 0.618_033_99) % 1) * 0.24,
      // Starts as a loose ball, then gathers into the first shape.
      point: [r * Math.cos(a), y, r * Math.sin(a)] as Point,
      positions: shapes.map((shape) => shape[i]),
      seed,
    };
  });
}
function setup(
  el: HTMLCanvasElement,
  shapes: Point[][],
  count: number,
  reduced: boolean,
  initial: number,
) {
  const ctx = el.getContext("2d");
  if (!ctx) {
    return;
  }
  const dots = targets(shapes, count);
  let angle = 0,
    tilt = 0,
    clock = 0,
    frame = 0,
    last = 0,
    shape = initial,
    burst = 0,
    turn = 0;
  let px = -3,
    py = -3;
  const size = el.width / 2;
  ctx.setTransform(size, 0, 0, size, size, size);
  function draw(now: number) {
    if (!ctx) {
      return;
    }
    frame = 0;
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now;
    clock += dt;
    angle += turn * dt;
    turn *= Math.exp(-5 * dt);
    burst *= Math.exp(-4 * dt);
    const ca = Math.cos(angle),
      sa = Math.sin(angle),
      ct = Math.cos(tilt),
      st = Math.sin(tilt);
    ctx.clearRect(-1, -1, 2, 2);
    const ink = getComputedStyle(el).color;
    ctx.fillStyle = ink;
    let moving = Math.abs(turn) > 0.01 || burst > 0.001;
    for (const dot of dots) {
      const target = dot.positions[shape];
      const amount = reduced
        ? 1
        : 1 - Math.exp(-7 * Math.max(0, Math.min(dt, clock - dot.delay)));
      for (let j = 0; j < 3; j++) {
        const error = target[j] - dot.point[j];
        if (Math.abs(error) > 0.001 && !reduced) {
          moving = true;
        }
        dot.point[j] += error * amount;
      }
      const [x, y, z] = dot.point;
      const depth = z * ca - x * sa;
      const k = 1 / (1 - (depth * ct + y * st) * 0.26);
      let dx = (x * ca + z * sa) * k * 0.92 + burst * Math.sin(dot.seed * 317);
      let dy =
        (y * ct - depth * st) * k * 0.92 + burst * Math.cos(dot.seed * 823);
      const dist = Math.hypot(dx - px, dy - py);
      if (dist < 0.24) {
        const push = (0.24 - dist) * 2.8;
        dx += (dx - px) * push;
        dy += (dy - py) * push;
      }
      const radius = (0.0036 + dot.seed * 0.003) * k;
      ctx.globalAlpha = Math.min(0.95, (0.5 + 0.45 * dot.seed) * k);
      ctx.beginPath();
      ctx.arc(dx, dy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    if (moving && !reduced) {
      frame = requestAnimationFrame(draw);
    }
  }
  function wake() {
    if (!frame) {
      frame = requestAnimationFrame(draw);
    }
  }
  last = performance.now();
  // The idle canvas retains pixels, not the inherited CSS color.
  const theme = new MutationObserver(wake);
  for (let node = el.parentElement; node; node = node.parentElement) {
    theme.observe(node, { attributeFilter: ["class", "data-theme"] });
  }
  wake();
  return {
    change(next: number) {
      shape = next;
      clock = 0;
      turn = reduced ? 0 : 1.2;
      angle = 0;
      tilt = 0;
      wake();
    },
    dispose() {
      theme.disconnect();
      cancelAnimationFrame(frame);
    },
    drag(x: number, y: number) {
      angle += x;
      tilt = Math.min(1, Math.max(-1, tilt - y));
      turn = 0;
      wake();
    },
    push(x: number, y: number) {
      if (reduced) {
        return;
      }
      px = x;
      py = y;
      wake();
    },
    scatter() {
      if (!reduced) {
        burst = 1.5;
        wake();
      }
    },
  };
}
export default function ParticleAtlas({
  shapes,
  index,
  onNext,
  className,
  onClick,
  onDoubleClick,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  onKeyDown,
  ...props
}: ParticleAtlasProps) {
  const reduced = useReducedMotion(),
    canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof setup>>(undefined);
  const current = useRef(index),
    pointer = useRef({ moved: false, x: 0, y: 0 });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    if (!canvas.current) {
      return;
    }
    const sim = setup(
      canvas.current,
      shapes,
      canvas.current.clientWidth < 420 ? 1700 : 2600,
      Boolean(reduced),
      current.current,
    );
    engine.current = sim;
    return () => {
      sim?.dispose();
      clearTimeout(timer.current);
    };
  }, [shapes, reduced]);
  useEffect(() => {
    if (current.current !== index) {
      current.current = index;
      engine.current?.change(index);
    }
  }, [index]);
  return (
    <button
      {...props}
      type="button"
      className={cn("atlas", className)}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (e.currentTarget.disabled) {
          return;
        }
        if (!e.isPrimary || e.button !== 0 || e.defaultPrevented) {
          return;
        }
        e.currentTarget.setPointerCapture(e.pointerId);
        pointer.current = { moved: false, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (e.currentTarget.disabled || e.defaultPrevented) {
          return;
        }
        const b = e.currentTarget.getBoundingClientRect();
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          const p = pointer.current,
            x = e.clientX - p.x,
            y = e.clientY - p.y;
          if (!p.moved && Math.hypot(x, y) < 4) {
            return;
          }
          p.moved = true;
          p.x = e.clientX;
          p.y = e.clientY;
          engine.current?.push(-3, -3);
          engine.current?.drag((x * 4) / b.width, (y * 4) / b.height);
        } else if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
          engine.current?.push(
            (2 * (e.clientX - b.left)) / b.width - 1,
            (2 * (e.clientY - b.top)) / b.height - 1,
          );
        }
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        engine.current?.push(-3, -3);
      }}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || (e.detail && pointer.current.moved)) {
          return;
        }
        clearTimeout(timer.current);
        if (!e.detail || reduced) {
          onNext();
          return;
        }
        if (e.detail === 1) {
          timer.current = setTimeout(onNext, 220);
        }
      }}
      onDoubleClick={(e) => {
        onDoubleClick?.(e);
        clearTimeout(timer.current);
        if (!e.defaultPrevented) {
          engine.current?.scatter();
        }
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) {
          return;
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          engine.current?.drag(e.key === "ArrowRight" ? 0.4 : -0.4, 0);
        }
        if (e.key.toLowerCase() === "s") {
          engine.current?.scatter();
        }
      }}
    >
      <span aria-hidden="true">
        <canvas
          ref={canvas}
          width="900"
          height="900"
        />
      </span>
    </button>
  );
}
