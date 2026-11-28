import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Eyebrow, H2 } from "@/components/ui";
import { BRONZE_FRAME } from "@/components/FramedArt";
import { Deco } from "@/components/Deco";
import { SceneImage } from "@/components/SceneImage";
import { storyDetail, storyPhoto } from "@/data/gallery";
import { deco, studio } from "@/data/museum";
import { storyContent } from "@/data/content";
import { fadeUp, revealVariants, staggerContainer } from "@/lib/motion";

/**
 * The studio. A wide photograph of the atelier opens the section with the title set into it;
 * the artist's own photo and a palette detail then overlap its lower edge, so the page feels
 * like stepping from the room into the work. Layers move at three speeds (all off under
 * reduced motion).
 */
export function About() {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const k = reduced ? 0 : 1;
  const studioY = useTransform(scrollYProgress, [0, 1], [`${-6 * k}%`, `${6 * k}%`]);
  const photoY = useTransform(scrollYProgress, [0, 1], [`${-6 * k}%`, `${6 * k}%`]);
  const detailY = useTransform(scrollYProgress, [0, 1], [50 * k, -50 * k]);
  const textY = useTransform(scrollYProgress, [0, 1], [16 * k, -16 * k]);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-atelier-2 pt-6 pb-72 sm:pt-10 sm:pb-80 lg:pb-96">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer(0.14)}
        className="mx-auto max-w-[1480px] px-4 sm:px-8"
      >
        {/* The studio */}
        <motion.div
          variants={revealVariants("wipeRight", reduced)}
          className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[16/7.5]"
        >
          <motion.div style={{ y: studioY }} className="absolute -inset-y-[8%] inset-x-0">
            <SceneImage scene={studio} className="h-full w-full object-cover object-[62%_50%]" />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,15,10,0.15) 0%, transparent 35%, rgba(20,15,10,0.78) 100%), linear-gradient(90deg, rgba(20,15,10,0.45), transparent 55%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
            <Eyebrow>The Studio</Eyebrow>
            <motion.h2
              variants={fadeUp()}
              className={`mt-4 ${H2} text-ivory`}
            >
              Our <span className="text-bronze italic">story.</span>
            </motion.h2>
          </div>
        </motion.div>

        {/* The artist's hand + words */}
        <div className="relative mx-auto grid max-w-295 grid-cols-1 gap-14 px-2 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pt-0">
          <motion.div style={{ y: textY }} className="lg:self-center lg:pt-24">
            {storyContent.paragraphs.map((paragraph, i) => (
              <motion.p
                key={paragraph}
                variants={fadeUp()}
                className={`max-w-130 font-body text-parchment/70 ${
                  i === 0 ? "text-[22px] leading-[1.55] text-parchment sm:text-2xl" : "mt-6 text-lg"
                }`}
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          <div className="relative mx-auto w-full max-w-sm pb-16 lg:-mt-44 lg:ml-auto lg:max-w-md">
            <motion.div
              variants={revealVariants("wipeUp", reduced)}
              className="shadow-[0_30px_56px_-24px_rgba(0,0,0,0.8)]"
              style={{ background: BRONZE_FRAME, padding: 6 }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
              <motion.picture style={{ y: photoY }} className="absolute inset-[-8%] block">
                <source srcSet={storyPhoto.srcWebp} type="image/webp" />
                <img
                  src={storyPhoto.src}
                  alt={storyPhoto.alt}
                  width={storyPhoto.width}
                  height={storyPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.picture>
              </div>
            </motion.div>

            <motion.div style={{ y: detailY }} className="absolute bottom-0 -left-6 w-[36%] sm:-left-12">
              <motion.div
                variants={revealVariants("wipeLeft", reduced)}
                className="shadow-[0_24px_40px_-18px_rgba(0,0,0,0.8)]"
                style={{ background: BRONZE_FRAME, padding: 5 }}
              >
                <picture>
                  <source srcSet={storyDetail.srcWebp} type="image/webp" />
                  <img
                    src={storyDetail.src}
                    alt={storyDetail.alt}
                    width={storyDetail.width}
                    height={storyDetail.height}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[4/5] w-full object-cover"
                  />
                </picture>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      {/* Props standing on the studio floor, bottom-left: clear of the text and the photos. */}
      <Deco asset={deco.bust} drift={14} className="bottom-0 left-[3%] w-[26%] max-w-[260px] min-w-[110px] lg:left-[8%] lg:w-[15%]" />
      <Deco asset={deco.vase} drift={20} className="bottom-0 left-[26%] w-[20%] max-w-[190px] min-w-[84px] lg:left-[22%] lg:w-[11%]" shadow="drop-shadow(0 18px 16px rgba(0,0,0,0.4))" />
    </section>
  );
}
