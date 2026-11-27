import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

/**
 * Shared type + control styles so every section speaks the same language.
 * Change a value here and the whole page follows.
 */

/** Section headline: plain ivory with one italic bronze phrase. */
export const H2 = "font-display text-[clamp(36px,5vw,72px)] leading-[1.04] font-medium text-parchment";

/** Vertical rhythm between sections. */
export const SECTION_Y = "py-24 sm:py-32";

/** Primary action: solid bronze. */
export const BTN =
  "group inline-flex items-center justify-center gap-3 bg-bronze px-7 py-4 font-label text-[11.5px] tracking-[0.2em] text-atelier uppercase transition-[background-color,transform] duration-300 hover:bg-parchment active:scale-[0.98]";

/** Secondary action / editorial link: hairline underline. */
export const LINK =
  "group inline-flex items-center gap-3 bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat py-1.5 font-label text-[11.5px] tracking-[0.2em] text-parchment uppercase transition-[color] duration-300 hover:text-bronze";

/** Small label that sits above a headline. Must live inside a stagger container. */
export function Eyebrow({ children, center = false, className = "" }: { children: ReactNode; center?: boolean; className?: string }) {
  return (
    <motion.span
      variants={fadeUp(0, 12)}
      className={`flex items-center gap-4 font-label text-[11px] tracking-[0.32em] text-bronze uppercase ${center ? "justify-center" : ""} ${className}`}
    >
      <span aria-hidden="true" className="h-px w-10 bg-bronze/70" />
      {children}
      {center && <span aria-hidden="true" className="h-px w-10 bg-bronze/70" />}
    </motion.span>
  );
}

/** Arrow glyph that nudges on hover of the enclosing `group`. */
export function Arrow({ children = "→" }: { children?: string }) {
  return (
    <span
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
    >
      {children}
    </span>
  );
}
