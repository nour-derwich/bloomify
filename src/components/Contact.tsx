import { motion, useReducedMotion } from "framer-motion";
import { Arrow, BTN, Eyebrow, H2 } from "@/components/ui";
import { SceneImage } from "@/components/SceneImage";
import { archHall } from "@/data/museum";
import { contactLinks, doilyBadge, instagramHandle, instagramUrl } from "@/data/content";
import { EASE, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

/**
 * The end of the exhibition. The entrance hall returns, unmirrored and much dimmer — you are
 * leaving through the same arch — with a single clear next step: message the artist on
 * Instagram (the site's existing commission/contact route).
 */
export function Contact() {
  const reduced = useReducedMotion() ?? false;
  const reply = contactLinks.find((l) => !l.href)?.label;

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-atelier px-6 py-28 text-center sm:py-40">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: reduced ? 1 : 1.08 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute inset-0 -z-10"
      >
        <SceneImage scene={archHall} className="h-full w-full object-cover object-[55%_55%] brightness-[0.38] saturate-[0.85]" />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(25,23,19,0.5), rgba(25,23,19,0.88) 100%), linear-gradient(180deg, #191713 0%, transparent 25%, transparent 75%, #12100d 100%)",
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.14)}
        className="mx-auto max-w-2xl"
      >
        <Eyebrow center>{doilyBadge.eyebrow}</Eyebrow>

        <motion.h2
          variants={fadeUp()}
          className={`mt-8 ${H2}`}
        >
          Begin <span className="text-bronze italic">here.</span>
        </motion.h2>

        <motion.p variants={fadeUp()} className="mx-auto mt-8 max-w-md font-body text-xl leading-[1.6] text-parchment/80">
          Send your idea to <strong className="font-semibold text-bronze">@{instagramHandle}</strong> on Instagram
          {reply ? `. ${reply}.` : "."}
        </motion.p>

        <motion.div variants={fadeUp()} className="mt-10">
          <a href={instagramUrl} target="_blank" rel="noreferrer" className={BTN}>
            Message the studio
            <Arrow>↗</Arrow>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
