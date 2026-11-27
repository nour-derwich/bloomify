import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { heroContent } from "@/data/content";
import { EASE, fadeUp, staggerContainer } from "@/lib/motion";
import { useCanHover } from "@/lib/useMedia";
import { Arrow, BTN, Eyebrow, H2, LINK } from "@/components/ui";
import { SceneImage } from "@/components/SceneImage";
import { archHall } from "@/data/museum";

/** Faint film-grain, as an inline SVG so it costs no extra request. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** One line of the headline, revealed by sliding up out of a mask — like type being lit. */
function MaskLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className="-mx-[0.06em] -mb-[0.14em] block overflow-hidden px-[0.06em] pb-[0.14em] whitespace-nowrap">
      <motion.span
        variants={{
          hidden: { y: "108%" },
          visible: { y: "0%", transition: { duration: 1, ease: [0.22, 0.8, 0.2, 1] } },
        }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const reduced = useReducedMotion() ?? false;
  const canHover = useCanHover() && !reduced;
  const ref = useRef<HTMLElement>(null);

  // Pointer → a gentle "camera" drift. Springs smooth it; no React state involved.
  const mx = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.8 });
  const archX = useTransform(smx, [-1, 1], [10, -10]);
  
  // Scroll → leaving the room: the wall recedes slower than the paintings, light dims a little.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const d = reduced ? 0 : 1;
  const wallY = useTransform(scrollYProgress, [0, 1], [0, 90 * d]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28 * d]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.55]);

  return (
    <section
      ref={ref}
      id="top"
      onPointerMove={
        canHover
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
            }
          : undefined
      }
      className="relative isolate overflow-hidden bg-atelier text-parchment"
    >
      {/* The entrance hall photograph is the whole hero: darkened only on the left, where the type sits.
          It settles in slowly (scale 1.12 → 1.04, once), then drifts a few px with the pointer. */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: reduced ? 1 : 1.12 }}
        animate={{ opacity: 1, scale: 1.04 }}
        transition={{ opacity: { duration: 2, ease: EASE, delay: 0.1 }, scale: { duration: 9, ease: [0.16, 0.6, 0.3, 1] } }}
        style={{ y: wallY, x: archX }}
        className="pointer-events-none absolute -inset-[3%] -z-20"
      >
        <SceneImage
          scene={archHall}
          eager
          className="h-full w-full object-cover object-[50%_50%] brightness-[0.85]"
        />
      </motion.div>
      {/* Readability: dark from the left where the type sits, plus top and bottom vignettes. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(20,17,13,0.92) 0%, rgba(20,17,13,0.8) 30%, rgba(20,17,13,0.35) 48%, rgba(20,17,13,0.08) 66%, rgba(20,17,13,0.15) 100%), linear-gradient(180deg, rgba(20,17,13,0.5) 0%, transparent 22%, transparent 68%, rgba(20,17,13,0.92) 100%)",
        }}
      />

      {/* Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Entrance: the room starts dark and the lights come up. Never blocks input. */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: EASE, delay: 0.15 }}
        className="pointer-events-none absolute inset-0 z-30 bg-[#0c0a08]"
      />
      {/* Lighting change on scroll: the room dims as you walk out of it. */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: dim }}
        className="pointer-events-none absolute inset-0 z-20 bg-[#0c0a08]"
      />

      <div className="mx-auto grid min-h-svh max-w-295 items-center gap-12 px-6 pt-32 pb-28 sm:px-8 lg:pt-28 lg:pb-24">
        {/* Text */}
        <motion.div style={{ y: textY }} className="relative z-10 max-w-xl">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer(0.14, 0.55)}>
            <Eyebrow>{heroContent.eyebrow}</Eyebrow>

            <motion.h1
              variants={staggerContainer(0.16)}
              className={`mt-7 ${H2}`}
            >
              <MaskLine>{heroContent.headline[0]}</MaskLine>
              <MaskLine className="text-bronze italic">{heroContent.headline[1]}</MaskLine>
            </motion.h1>

            <motion.p
              variants={fadeUp()}
              className="mt-7 max-w-md font-body text-[19px] leading-[1.65] text-parchment/75 sm:text-xl"
            >
              {heroContent.quote}
            </motion.p>

            <motion.p variants={fadeUp()} className="mt-5 font-script text-[28px] leading-none text-bronze/90">
              {heroContent.artist}
            </motion.p>

            <motion.div variants={fadeUp()} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a href="#gallery" className={BTN}>
                Enter the gallery
                <Arrow />
              </a>
              <a href="#commissions" className={`${LINK} self-start sm:self-auto`}>
                Commission a piece
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to the story"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 font-label text-[10px] tracking-[0.3em] text-taupe uppercase transition-colors hover:text-parchment lg:translate-x-0 lg:[left:max(2rem,calc((100vw-73.75rem)/2+2rem))]"
      >
        Scroll
        <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-taupe/25">
          <span className="scroll-cue-line absolute inset-0 bg-bronze" />
        </span>
      </a>
    </section>
  );
}
