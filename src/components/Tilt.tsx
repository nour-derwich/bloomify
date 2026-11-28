import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useCanHover } from "@/lib/useMedia";

/**
 * Restrained 3D response to the cursor: a few degrees of perspective rotation, a hair of
 * scale, a deepening shadow and a soft sheen that follows the pointer (like light moving
 * across paint). Inert on touch devices and under reduced motion — it just renders children.
 * Pointer position goes straight into motion values, so there are no React re-renders per move.
 */
export function Tilt({
  children,
  max = 5,
  scale = 1.02,
  className = "",
  shadow = "shadow-[0_46px_70px_-24px_rgba(0,0,0,0.85)]",
}: {
  children: ReactNode;
  max?: number;
  scale?: number;
  className?: string;
  /** Tailwind shadow utility for the deeper hover shadow (tune to the surface it sits on). */
  shadow?: string;
}) {
  const canHover = useCanHover();
  const reduced = useReducedMotion();
  const enabled = canHover && !reduced;

  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useSpring(useMotionValue(0), { stiffness: 140, damping: 20 });
  const sx = useSpring(px, { stiffness: 140, damping: 18 });
  const sy = useSpring(py, { stiffness: 140, damping: 18 });

  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const s = useTransform(hover, [0, 1], [1, scale]);
  const lift = useTransform(hover, [0, 1], [0, -6]);
  const shadowOpacity = useTransform(hover, [0, 1], [0, 1]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,244,220,0.16), transparent 55%)`;

  if (!enabled) return <div className={className}>{children}</div>;

  return (
    <div className={className} style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          const r = ref.current?.getBoundingClientRect();
          if (!r) return;
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerEnter={() => hover.set(1)}
        onPointerLeave={() => {
          hover.set(0);
          px.set(0.5);
          py.set(0.5);
        }}
        style={{ rotateX, rotateY, scale: s, y: lift, transformStyle: "preserve-3d" }}
        className="relative will-change-transform"
      >
        {/* Deeper contact shadow fades in on hover (opacity only — cheap to animate). */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: shadowOpacity }}
          className={`pointer-events-none absolute inset-0 -z-10 ${shadow}`}
        />
        {children}
        <motion.div
          aria-hidden="true"
          style={{ opacity: hover, backgroundImage: sheen }}
          className="pointer-events-none absolute inset-0 z-10"
        />
      </motion.div>
    </div>
  );
}
