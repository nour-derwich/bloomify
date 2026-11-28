import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE } from "@/lib/motion";

type Asset = { src: string; width: number; height: number };

/**
 * A decorative object (transparent cut-out) placed like a prop in the scene. Purely visual:
 * empty alt, never focusable, pointer-events off. It fades/settles in once and drifts a few
 * px against the scroll (`drift`, 0 disables); reduced motion keeps it still.
 */
export function Deco({
  asset,
  className,
  drift = 24,
  shadow = "drop-shadow(0 22px 22px rgba(0,0,0,0.45))",
  flip = false,
}: {
  asset: Asset;
  /** Positioning + size classes (absolute, widths, breakpoints). */
  className: string;
  drift?: number;
  shadow?: string;
  flip?: boolean;
}) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const d = reduced ? 0 : drift;
  const y = useTransform(scrollYProgress, [0, 1], [d, -d]);
  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={{ opacity: 0, y: reduced ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: EASE }}
      className={`pointer-events-none absolute ${className}`}
    >
      <motion.img
        src={asset.src}
        alt=""
        width={asset.width}
        height={asset.height}
        loading="lazy"
        decoding="async"
        style={{ y, filter: shadow, transform: flip ? "scaleX(-1)" : undefined }}
        className="block h-auto w-full select-none"
      />
    </motion.div>
  );
}
