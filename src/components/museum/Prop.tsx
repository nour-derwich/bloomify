import { motion, useReducedMotion } from "framer-motion";
import type { PropImage } from "@/data/props";

/**
 * A studio prop standing in a room: a transparent cut-out with a soft contact shadow that settles
 * into place each time its room is entered. `className` positions and sizes it (absolute, bottom /
 * left|right, width); the height follows the picture's own aspect ratio. Decorative, so the empty
 * alt keeps it out of the reading order. Under prefers-reduced-motion it simply is there.
 */
export function Prop({
  image,
  active,
  className,
  delay = 0.35,
  lowPriority = false,
}: {
  image: PropImage;
  active: boolean;
  className: string;
  delay?: number;
  lowPriority?: boolean;
}) {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.div
      initial={false}
      animate={active || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={active && !reduced ? { duration: 1.3, delay, ease: [0.2, 0.7, 0.2, 1] } : { duration: 0 }}
      style={{ aspectRatio: `${image.width}/${image.height}` }}
      className={`absolute isolate ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -right-[4%] -bottom-[1.5%] -left-[4%] -z-10 h-[7%] [background:radial-gradient(#000a,#0000_70%)]"
      />
      <img
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        fetchPriority={lowPriority ? "low" : undefined}
        draggable={false}
        className="h-full w-full [filter:drop-shadow(0_10px_14px_#0006)]"
      />
    </motion.div>
  );
}
