import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArtImage, BRONZE_FRAME } from "@/components/FramedArt";
import { Arrow, BTN, Eyebrow, H2 } from "@/components/ui";
import { Deco } from "@/components/Deco";
import { Tilt } from "@/components/Tilt";
import { galleryPieces } from "@/data/gallery";
import { deco } from "@/data/museum";
import { processSteps } from "@/data/content";
import { fadeUp, revealVariants, staggerContainer, viewportOnce } from "@/lib/motion";

const commissionPiece = galleryPieces[5];

export function Commissions() {
  const reduced = useReducedMotion() ?? false;
  const stepsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 85%", "end 55%"] });
  // The rule above the steps draws itself as you read down, tying enquiry → proposal → delivery.
  const line = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);

  return (
    <section id="commissions" className="relative overflow-hidden bg-atelier-2 pt-10 pb-80 sm:pb-96">
      <div className="mx-auto max-w-295 px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer(0.1)}
            className="max-w-xl"
          >
            <Eyebrow>Commissions</Eyebrow>
            <motion.h2 variants={fadeUp()} className={`mt-6 ${H2}`}>
              A painting made <span className="text-bronze italic">for you.</span>
            </motion.h2>
            <motion.p variants={fadeUp()} className="mt-5 font-body text-lg text-parchment/70">
              A simple, considered process — from first enquiry to finished canvas.
            </motion.p>
            <motion.div variants={fadeUp()} className="mt-9">
              <a href="#contact" className={BTN}>
                Begin a commission
                <Arrow />
              </a>
            </motion.div>
          </motion.div>

          <motion.figure
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer(0.15)}
            className="mx-auto w-full max-w-xs lg:max-w-sm"
          >
            <Tilt max={5}>
              <motion.div
                variants={revealVariants("wipeUp", reduced)}
                className="shadow-[0_34px_50px_-24px_rgba(0,0,0,0.8)]"
                style={{ background: BRONZE_FRAME, padding: 6 }}
              >
                <ArtImage picture={commissionPiece} sizes="(min-width:1024px) 384px, 320px" />
              </motion.div>
            </Tilt>
            <motion.figcaption variants={fadeUp(0.2, 10)} className="mt-4 font-label text-[10.5px] tracking-[0.18em] text-taupe uppercase">
              <span className="text-bronze">{commissionPiece.plateNo}</span> · A private commission
            </motion.figcaption>
          </motion.figure>
        </div>

        <div ref={stepsRef} className="relative mt-24 sm:mt-28">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-bronze/25" />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: line, transformOrigin: "left" }}
            className="absolute inset-x-0 top-0 h-px bg-bronze"
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer(0.18)}
            className="grid grid-cols-1 sm:grid-cols-3"
          >
            {processSteps.map((step, i) => (
              <motion.div
                key={step.no}
                variants={fadeUp()}
                className={`group border-bronze/20 px-8 py-10 text-center transition-colors duration-500 hover:bg-parchment/[0.04] ${
                  i === 0 ? "sm:border-l-0" : "border-t sm:border-t-0 sm:border-l"
                }`}
              >
                <span className="inline-block font-display text-[28px] text-bronze italic transition-transform duration-500 group-hover:-translate-y-0.5">
                  {step.no}
                </span>
                <h3 className="mt-3.5 mb-2.5 font-display text-xl font-semibold text-parchment">{step.title}</h3>
                <p className="font-body text-base text-parchment/70">{step.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      {/* A corner of the studio: stool with palette and brushes, easel beside it. */}
      <Deco asset={deco.stool} drift={16} className="bottom-0 left-[4%] w-[40%] max-w-[230px] sm:left-[8%] lg:left-[14%] lg:w-[16%]" />
      <Deco asset={deco.easel} drift={12} className="right-[2%] bottom-0 hidden w-[11%] max-w-[165px] sm:block lg:right-[10%]" />
    </section>
  );
}
