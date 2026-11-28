import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { Tilt } from "@/components/Tilt";
import { instagramPosts, type InstagramPost } from "@/data/gallery";
import { studioWall } from "@/data/museum";
import { instagramHandle, instagramUrl } from "@/data/content";
import { EASE, fadeUp, staggerContainer } from "@/lib/motion";

/**
 * "Follow the Studio" — the artist's studio wall. The photograph is only the room; the five
 * prints are real, separate elements pinned to its wall so they can animate and respond
 * independently. The stage keeps a fixed aspect ratio (16:9 on wide screens, a tall stage on
 * phones) and everything inside is placed in percentages / container units, so each
 * composition is art-directed per breakpoint rather than scaled.
 */

type Kind = "pin" | "rise" | "clip" | "scale";
type Mount = "paper" | "bronze" | "wood";

interface Slot {
  /** Index into instagramPosts. */
  post: number;
  kind: Kind;
  mount: Mount;
  tape?: boolean;
  rotate: number;
  /** Phone placement, % of stage. */
  m: { l: number; t: number; w: number };
  /** ≥900px placement, % of stage. */
  d: { l: number; t: number; w: number };
}

// DOM order is also entrance order: first print "hung" first, link last.
const SLOTS: Slot[] = [
  { post: 0, kind: "pin", mount: "paper", tape: true, rotate: -1.2, m: { l: 6.2, t: 21.5, w: 43.6 }, d: { l: 20.9, t: 35.1, w: 15 } },
  { post: 1, kind: "rise", mount: "bronze", rotate: 0.8, m: { l: 57.4, t: 43.1, w: 32.8 }, d: { l: 38.9, t: 42.5, w: 10.2 } },
  { post: 3, kind: "clip", mount: "bronze", rotate: 0, m: { l: 54.9, t: 19.2, w: 38.5 }, d: { l: 52.6, t: 30.8, w: 15 } },
  { post: 2, kind: "pin", mount: "wood", rotate: 1.4, m: { l: 30.8, t: 62.3, w: 43.6 }, d: { l: 74.8, t: 12.5, w: 12 } },
  { post: 4, kind: "scale", mount: "paper", tape: true, rotate: -0.8, m: { l: 10.3, t: 43.1, w: 41 }, d: { l: 73.6, t: 47.8, w: 13.2 } },
];

const MOUNT: Record<Mount, { style: CSSProperties; shadow: string }> = {
  // Thin cream photographic-paper border.
  paper: { style: { background: "#f3ead8", padding: "0.5cqw" }, shadow: "shadow-[0.5cqw_0.9cqw_1.4cqw_-0.3cqw_rgba(70,38,12,0.45)]" },
  // Fine bronze frame.
  bronze: { style: { background: "linear-gradient(135deg,#d2b57c,#8a6d3b 45%,#c4a46a)", padding: "0.38cqw" }, shadow: "shadow-[0.5cqw_1cqw_1.5cqw_-0.3cqw_rgba(70,38,12,0.5)]" },
  // Warm wood frame.
  wood: { style: { background: "linear-gradient(135deg,#8a6238,#5e4023 50%,#7c5630)", padding: "0.42cqw" }, shadow: "shadow-[0.5cqw_1cqw_1.5cqw_-0.3cqw_rgba(70,38,12,0.5)]" },
};

function placeVariants(kind: Kind, rotate: number, reduced: boolean): Variants {
  if (reduced) return { hidden: { opacity: 0, rotate }, visible: { opacity: 1, rotate, transition: { duration: 0.5 } } };
  switch (kind) {
    case "pin": // swings in slightly off-level and settles, as if just pinned
      return {
        hidden: { opacity: 0, y: 14, rotate: rotate + (rotate < 0 ? -4 : 4), scale: 1.03 },
        visible: { opacity: 1, y: 0, rotate, scale: 1, transition: { duration: 1, ease: EASE } },
      };
    case "rise":
      return {
        hidden: { opacity: 0, y: 30, rotate },
        visible: { opacity: 1, y: 0, rotate, transition: { duration: 1, ease: EASE } },
      };
    case "scale":
      return {
        hidden: { opacity: 0, scale: 0.94, rotate },
        visible: { opacity: 1, scale: 1, rotate, transition: { duration: 0.9, ease: EASE } },
      };
    case "clip":
    default:
      return {
        hidden: { opacity: 0, rotate },
        visible: { opacity: 1, rotate, transition: { duration: 0.6, ease: EASE } },
      };
  }
}

const shadowFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, delay: 0.25 } },
};

function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute z-10 h-[1.4cqw] w-[4.2cqw] max-[899px]:h-[4cqw] max-[899px]:w-[12cqw] bg-[#ecdfb9]/75 shadow-[0_1px_2px_rgba(60,35,10,0.25)] ${className}`}
    />
  );
}

function Print({ slot, post, reduced }: { slot: Slot; post: InstagramPost; reduced: boolean }) {
  const mount = MOUNT[slot.mount];
  const style = {
    "--ml": `${slot.m.l}%`,
    "--mt": `${slot.m.t}%`,
    "--mw": `${slot.m.w}%`,
    "--dl": `${slot.d.l}%`,
    "--dt": `${slot.d.t}%`,
    "--dw": `${slot.d.w}%`,
  } as CSSProperties;
  const sizes = "(min-width:900px) 17vw, 45vw";

  return (
    <motion.figure
      variants={placeVariants(slot.kind, slot.rotate, reduced)}
      style={style}
      className="group absolute top-[var(--mt)] left-[var(--ml)] m-0 w-[var(--mw)] min-[900px]:top-[var(--dt)] min-[900px]:left-[var(--dl)] min-[900px]:w-[var(--dw)]"
    >
      <Tilt max={2.5} scale={1.02} shadow="shadow-[1cqw_2cqw_2.6cqw_-0.6cqw_rgba(70,38,12,0.55)]">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${post.label} — view on Instagram (opens a new tab)`}
          className="relative block"
        >
          {slot.tape && (
            <>
              <Tape className="-top-[0.7cqw] left-[18%] -rotate-[8deg] max-[899px]:-top-[2cqw]" />
              <Tape className="-top-[0.7cqw] right-[18%] rotate-[6deg] max-[899px]:-top-[2cqw]" />
            </>
          )}
          {/* The print's shadow fades in on its own, after the print lands. */}
          <motion.span aria-hidden="true" variants={shadowFade} className={`absolute inset-0 ${mount.shadow}`} />
          <span className="relative block" style={mount.style}>
            <motion.span
              variants={
                slot.kind === "clip" && !reduced
                  ? {
                      hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                      visible: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease: EASE } },
                    }
                  : undefined
              }
              className="block"
            >
              <picture>
                <source srcSet={post.srcWebp} type="image/webp" sizes={sizes} />
                <img
                  src={post.src}
                  alt={post.alt}
                  width={post.width}
                  height={post.height}
                  sizes={sizes}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </picture>
            </motion.span>
          </span>
        </a>
      </Tilt>
      <figcaption className="mt-[0.7cqw] font-label text-[max(9px,0.62cqw)] tracking-[0.16em] text-studio-ink/75 uppercase transition-colors duration-300 group-hover:text-studio-ink max-[899px]:mt-[1.8cqw] max-[899px]:text-[max(9px,2.3cqw)]">
        {post.label}
      </figcaption>
    </motion.figure>
  );
}

export function InstagramStrip() {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The room barely moves relative to the prints: ±1.5% of the stage, no more.
  const wallY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-1.5%", "1.5%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#d9a273]" aria-labelledby="studio-heading">
      <div className="relative mx-auto aspect-[390/1300] w-full max-w-[1920px] [container-type:inline-size] min-[900px]:aspect-[1672/941]">
        {/* The room */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.6, ease: EASE }}
          style={{ y: wallY }}
          className="absolute -inset-[2%]"
        >
          <picture>
            <source media="(min-width: 900px)" srcSet={studioWall.desktop.webp} type="image/webp" />
            <source media="(min-width: 900px)" srcSet={studioWall.desktop.jpg} type="image/jpeg" />
            <source srcSet={studioWall.mobile.webp} type="image/webp" />
            <img
              src={studioWall.mobile.jpg}
              alt=""
              width={studioWall.mobile.width}
              height={studioWall.mobile.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[62%_50%] min-[900px]:object-center"
            />
          </picture>
        </motion.div>

        {/* Seams into the dark sections above and below */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[7%] bg-gradient-to-b from-atelier to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[8%] bg-gradient-to-b from-transparent to-[#12100d]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer(0.32, 0.45)}
          className="absolute inset-0"
        >
          {/* Heading */}
          <motion.div
            variants={fadeUp(0, 16)}
            className="absolute top-[3.2%] left-[6%] w-[88%] min-[900px]:top-[7%] min-[900px]:left-[20.3%] min-[900px]:w-[27%]"
          >
            <span className="flex items-center gap-4 font-label text-[11px] tracking-[0.32em] text-studio-accent uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-studio-accent/70" />
              Follow the Studio
            </span>
            <h2
              id="studio-heading"
              className="mt-[2cqw] font-display text-[9.5cqw] leading-[1.04] font-medium text-studio-ink min-[900px]:mt-[1cqw] min-[900px]:text-[3cqw]"
            >
              Work in progress, <span className="text-studio-accent italic">first.</span>
            </h2>
            <p className="mt-[2.5cqw] max-w-[28ch] font-body text-[4.4cqw] leading-[1.45] text-studio-ink/80 italic min-[900px]:mt-[0.9cqw] min-[900px]:text-[max(15px,1.15cqw)]">
              Behind every finished piece, there is a little world.
            </p>
          </motion.div>

          {SLOTS.map((slot) => (
            <Print key={slot.post} slot={slot} post={instagramPosts[slot.post]} reduced={reduced} />
          ))}

          {/* Instagram: last in the sequence */}
          <motion.div
            variants={fadeUp(0, 12)}
            className="absolute top-[85%] left-[6.2%] w-[87%] min-[900px]:top-[77%] min-[900px]:left-[20.9%] min-[900px]:w-[25%]"
          >
            <p className="font-body text-lg leading-[1.5] text-studio-ink/85 min-[900px]:text-[max(16px,1.2cqw)]">
              Continue exploring the artist's world.
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group mt-3 inline-flex items-center gap-3 border-b border-studio-ink/50 py-1.5 font-label text-[12px] tracking-[0.2em] text-studio-ink uppercase transition-colors duration-300 hover:border-studio-accent hover:text-studio-accent"
            >
              @{instagramHandle}
              <span aria-hidden="true" className="text-studio-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                ↗
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
