import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { BRONZE_FRAME } from "@/components/FramedArt";
import { Eyebrow, H2, LINK } from "@/components/ui";
import { Tilt } from "@/components/Tilt";
import { instagramPosts, type InstagramPost } from "@/data/gallery";
import { instagramHandle, instagramUrl } from "@/data/content";
import { EASE, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { useMedia } from "@/lib/useMedia";

type From = "left" | "right" | "top" | "bottom";

/** Each print is "laid into the journal" from a different side, so the page has a rhythm. */
function placeIn(from: From, reduced: boolean): Variants {
  if (reduced) return { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } };
  const clip: Record<From, string> = {
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
    top: "inset(0% 0% 100% 0%)",
    bottom: "inset(100% 0% 0% 0%)",
  };
  return {
    hidden: { clipPath: clip[from], opacity: 0, scale: 0.96 },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      scale: 1,
      transition: { duration: 1.1, ease: EASE },
    },
  };
}

/**
 * The journal spread (large screens). Index matches instagramPosts:
 * 0 tulip · 1 sweetheart set · 2 coastal bloom · 3 palette · 4 eye study.
 * Sizes, offsets, the odd degree of tilt and the parallax depth are all deliberate.
 */
const SPREAD: { place: string; from: From; rotate: number; depth: number; sizes: string }[] = [
  { place: "lg:col-start-1 lg:col-span-5", from: "left", rotate: -0.8, depth: 0, sizes: "(min-width:1024px) 460px, 90vw" },
  { place: "lg:col-start-7 lg:col-span-4 lg:mt-16", from: "top", rotate: 0, depth: 24, sizes: "(min-width:1024px) 360px, 45vw" },
  { place: "lg:col-start-2 lg:col-span-3 lg:-mt-10", from: "bottom", rotate: 1, depth: 14, sizes: "(min-width:1024px) 270px, 45vw" },
  { place: "lg:col-start-5 lg:col-span-3 lg:mt-12", from: "right", rotate: 0, depth: -20, sizes: "(min-width:1024px) 270px, 45vw" },
  { place: "max-lg:col-span-2 max-lg:mx-auto max-lg:w-[72%] lg:col-start-9 lg:col-span-4 lg:mt-24", from: "bottom", rotate: -0.6, depth: 18, sizes: "(min-width:1024px) 360px, 45vw" },
];

/** Headline word that rises out of a mask. */
function Word({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
      <motion.span
        variants={{
          hidden: { y: "110%" },
          visible: { y: "0%", transition: { duration: 1, ease: [0.22, 0.8, 0.2, 1], delay } },
        }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Print({ post, index, n }: { post: InstagramPost; index: number; n: number }) {
  const spread = SPREAD[index];
  const reduced = useReducedMotion() ?? false;
  const wide = useMedia("(min-width: 1024px)");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const amp = reduced || !wide ? 0 : spread.depth;
  const y = useTransform(scrollYProgress, [0, 1], [amp, -amp]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`${spread.place} ${index % 2 ? "max-lg:translate-y-6" : ""}`}
    >
      <motion.figure className="group m-0" style={{ rotate: spread.rotate }}>
        <Tilt max={3} scale={1.015}>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${post.label} — view on Instagram (opens a new tab)`}
            className="block"
          >
            <div
              className="shadow-[0_26px_40px_-22px_rgba(0,0,0,0.85)] transition-shadow duration-500 group-hover:shadow-[0_38px_54px_-24px_rgba(0,0,0,0.9)]"
              style={{ background: BRONZE_FRAME, padding: 4 }}
            >
              <motion.div variants={placeIn(spread.from, reduced)} className="bg-atelier-2">
                <picture>
                  <source srcSet={post.srcWebp} type="image/webp" sizes={spread.sizes} />
                  <img
                    src={post.src}
                    alt={post.alt}
                    width={post.width}
                    height={post.height}
                    sizes={spread.sizes}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </picture>
              </motion.div>
            </div>
          </a>
        </Tilt>
        <motion.figcaption
          variants={fadeUp(0.3, 8)}
          className="mt-3 flex items-baseline gap-3 font-label text-[10px] tracking-[0.18em] text-taupe uppercase transition-colors duration-300 group-hover:text-parchment"
        >
          <span className="text-bronze">{String(n).padStart(2, "0")}</span>
          <span>{post.label}</span>
        </motion.figcaption>
      </motion.figure>
    </motion.div>
  );
}

export function InstagramStrip() {
  return (
    <section className="relative overflow-hidden bg-atelier py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 0%, rgba(182,154,101,0.09), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 85%, rgba(182,154,101,0.05), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-295 px-6 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.12)}
          className="max-w-3xl"
        >
          <Eyebrow>Follow the Studio</Eyebrow>

          <h2 className={`mt-6 ${H2}`}>
            <Word>Work</Word> <Word delay={0.08}>in</Word> <Word delay={0.16}>progress,</Word>{" "}
            <span className="relative inline-block">
              <Word className="text-bronze italic" delay={0.5}>
                first.
              </Word>
              {/* A pencil-line underline that draws itself after the word lands. */}
              <motion.span
                aria-hidden="true"
                variants={{
                  hidden: { scaleX: 0 },
                  visible: { scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: 1.2 } },
                }}
                style={{ transformOrigin: "left" }}
                className="absolute inset-x-0 -bottom-1 h-px bg-bronze/60"
              />
            </span>
          </h2>

          <motion.p variants={fadeUp(0.3)} className="mt-6 max-w-md font-body text-xl leading-[1.6] text-parchment/70 italic">
            Behind every finished piece, there is a little world.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer(0.16, 0.1)}
          className="mt-16 grid grid-cols-2 items-start gap-x-4 gap-y-10 sm:gap-x-8 lg:mt-20 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-16"
        >
          {instagramPosts.map((post, i) => (
            <Print key={post.label} post={post} index={i} n={i + 1} />
          ))}

          {/* The way on: sits in the spread rather than under it. */}
          <motion.div
            variants={fadeUp(0.2)}
            className="col-span-2 mt-4 max-lg:text-center lg:col-start-2 lg:col-span-4 lg:mt-2 lg:self-start"
          >
            <p className="font-body text-lg leading-[1.55] text-parchment/70">
              Continue exploring the artist's world.
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className={`${LINK} mt-4`}
            >
              @{instagramHandle}
              <span
                aria-hidden="true"
                className="text-bronze transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
