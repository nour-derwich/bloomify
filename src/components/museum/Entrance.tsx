import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "framer-motion";
import { heroContent } from "@/data/content";
import { ENTRANCE_HALL, ENTRANCE_PAINTING, ENTRANCE_VISITOR, type EntranceImage } from "@/data/entrance";
import { roomChrome } from "@/data/rooms";
import { useCanHover } from "@/lib/useMedia";
import { IN, PHONE, ROOM_P, Room } from "@/components/museum/Room";
import { Prop } from "@/components/museum/Prop";
import { props } from "@/data/props";

/** The slow, soft ease used for things being hung or walking in. */
const SETTLE = [0.2, 0.7, 0.2, 1] as const;

/** Headline, one entry per line (the 11ch measure always breaks "from emotion." in two). */
const HEADLINE = ["Art that ", "blooms ", "from ", "emotion."];

/** Responsive WebP: phones get the smaller file. */
function EntrancePicture({ image, className }: { image: EntranceImage; className: string }) {
  return (
    <picture>
      <source media={`(max-width: ${PHONE})`} srcSet={image.srcMobile} type="image/webp" />
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className={className}
      />
    </picture>
  );
}

/**
 * Room 1. The sunlit hall fills the screen, anchored to the bottom so the floor shows.
 *
 * Intro (once on load, and again each time you come back to the Entrance): the hall settles as the
 * lights come up, the headline rises line by line out of a mask, the tagline and the button follow
 * (the button's line draws itself), the painting swings in from the top of the wall, and the visitor
 * walks in from the left. After that a slow beam of sunlight drifts across the wall, and on a real
 * mouse the painting and the visitor shift a few pixels with the pointer, like parallax. All of it
 * is off under prefers-reduced-motion: the room simply appears.
 */
export function Entrance({ active, onEnter }: { active: boolean; onEnter: () => void }) {
  const reduced = useReducedMotion() ?? false;
  const canHover = useCanHover();
  const parallax = canHover && !reduced;

  // Replay the intro on every return to the Entrance (not on first load, which already plays it).
  const [plays, setPlays] = useState(0);
  const wasActive = useRef(active);
  useEffect(() => {
    if (active && !wasActive.current) setPlays((n) => n + 1);
    wasActive.current = active;
  }, [active]);

  // Pointer → a few px of depth: the visitor (nearest) moves most, the painting (on the wall) least.
  const px = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 20, mass: 0.8 });
  const visitorX = useTransform(sx, [-1, 1], [14, -14]);
  const paintingX = useTransform(sx, [-1, 1], [5, -5]);

  const rise: Variants = {
    hidden: reduced ? {} : { y: "108%" },
    show: { y: "0%", transition: { duration: 1.1, ease: [0.22, 0.8, 0.2, 1] } },
  };
  const fade: Variants = {
    hidden: reduced ? {} : { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SETTLE } },
  };
  const draw: Variants = {
    hidden: reduced ? {} : { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 1.1, delay: 0.25, ease: SETTLE } },
  };

  return (
    <Room
      id="entrance"
      labelledBy="entrance-title"
      active={active}
      warm
      backdrop={{
        src: ENTRANCE_HALL.src,
        srcMobile: ENTRANCE_HALL.srcMobile,
        width: ENTRANCE_HALL.width,
        height: ENTRANCE_HALL.height,
        position: "50% 100%",
        positionMobile: "82% 100%",
        eager: true,
        intro: true,
      }}
      shade="linear-gradient(90deg,#2a1608d9 0,#2a160899 32%,#2a160822 62%,#2a160833),linear-gradient(#0000 65%,#2a160888)"
      scenery={
        // Baby's-breath on the floor under the painting, arriving last.
        <Prop
          image={props.vase}
          active={active}
          delay={1.7}
          lowPriority
          className="right-[5vw] bottom-[9svh] w-[9vw] max-[820px]:right-[3vw] max-[820px]:bottom-[58px] max-[820px]:w-[14vw]"
        />
      }
    >
      <div
        key={plays}
        onPointerMove={
          parallax
            ? (e) => {
                const r = e.currentTarget.getBoundingClientRect();
                px.set(((e.clientX - r.left) / r.width) * 2 - 1);
              }
            : undefined
        }
        className={`${IN} relative max-[820px]:justify-start max-[820px]:pt-[2svh]`}
      >
        {/* A slow beam of sunlight drifting across the wall. */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: [0, 0.55, 0.3, 0.55], x: [-40, 30, 70, 30] }}
            transition={{ duration: 14, delay: 2.2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
            className="pointer-events-none absolute -top-[84px] right-[-5vw] h-[calc(100%+84px)] w-[38vw] -skew-x-12 [background:linear-gradient(115deg,#ffe9b044,#ffe9b000_65%)] mix-blend-screen"
          />
        )}

        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.13, delayChildren: 0.4 }}
          className="relative z-[3] max-w-[44%] max-[820px]:max-w-full"
        >
          <h1
            id="entrance-title"
            className="max-w-[11ch] font-body text-[clamp(50px,7.4vw,118px)] leading-[0.93] font-normal tracking-[-0.02em] [text-shadow:0_2px_30px_#2a160899] max-[820px]:text-[clamp(44px,13vw,70px)]"
          >
            {HEADLINE.map((line) => (
              <span key={line} className="-mx-[0.06em] -mb-[0.12em] block overflow-hidden px-[0.06em] pb-[0.12em]">
                <motion.span variants={rise} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fade} className={`${ROOM_P} [text-shadow:0_1px_12px_#2a1608]`}>
            {heroContent.quote}
          </motion.p>

          <motion.button
            variants={fade}
            type="button"
            onClick={onEnter}
            aria-label={roomChrome.enterLabel}
            className="group mt-[34px] flex w-full max-w-[520px] items-center gap-4 text-left"
          >
            <span
              aria-hidden="true"
              className="grid size-[54px] flex-none place-items-center rounded-full border border-ivory text-[22px] transition-colors duration-300 group-hover:bg-ivory/20 motion-reduce:transition-none"
            >
              →
            </span>
            <motion.i
              aria-hidden="true"
              variants={draw}
              style={{ transformOrigin: "left" }}
              className="h-px flex-1 bg-ivory/65 max-[820px]:hidden"
            />
            <span className="font-label text-[11px] leading-[normal] font-normal tracking-[0.24em] uppercase max-[820px]:hidden">
              {roomChrome.enterLabel}
            </span>
          </motion.button>
        </motion.div>

        {/* The painting on the right wall: parallax wrapper outside, swing-in inside. */}
        <motion.div
          style={{ x: parallax ? paintingX : 0, aspectRatio: `${ENTRANCE_PAINTING.width}/${ENTRANCE_PAINTING.height}` }}
          className="absolute top-[6svh] right-[4vw] h-[52svh] max-[820px]:top-auto max-[820px]:bottom-[140px] max-[820px]:h-[25svh]"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -40, rotate: 1.6 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.9, delay: 0.5, ease: SETTLE }}
            style={{ transformOrigin: "50% 0%" }}
            className="h-full w-full [filter:drop-shadow(-14px_24px_30px_#0007)]"
          >
            <EntrancePicture image={ENTRANCE_PAINTING} className="h-full w-full" />
          </motion.div>
        </motion.div>

        {/* The visitor walks in and stops on the floor, with a soft shadow under her feet. */}
        <motion.div
          style={{ x: parallax ? visitorX : 0, aspectRatio: `${ENTRANCE_VISITOR.width}/${ENTRANCE_VISITOR.height}` }}
          className="absolute bottom-[66px] left-[49%] isolate z-[2] h-[min(67svh,660px)] max-[820px]:bottom-[44px] max-[820px]:left-[8%] max-[820px]:h-[41svh]"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              opacity: { duration: 1.2, delay: 0.9, ease: "easeOut" },
              x: { duration: 2.6, delay: 0.9, ease: [0.16, 0.7, 0.25, 1] },
            }}
            className="h-full w-full [filter:drop-shadow(0_8px_14px_#0006)]"
          >
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { opacity: 0, scaleX: 0.5 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 2.2, delay: 1.2, ease: SETTLE }}
              className="absolute -right-[10%] -bottom-[2%] -left-[10%] -z-10 h-[5%] [background:radial-gradient(#0007,#0000_70%)]"
            />
            <EntrancePicture image={ENTRANCE_VISITOR} className="h-full w-full object-contain" />
          </motion.div>
        </motion.div>
      </div>
    </Room>
  );
}
