import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui";
import { whenWhere } from "@/data/content";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function WhenWhere() {
  return (
    <section className="bg-atelier py-24 text-parchment sm:py-32">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.12)}
        className="mx-auto max-w-295 px-6 sm:px-8"
      >
        {/* Visually hidden — gives this section its own heading-outline entry above the h3 columns below. */}
        <h2 className="sr-only">The Medium &amp; the Studio</h2>

        <div className="grid grid-cols-1 border-t border-bronze/20 sm:grid-cols-2">
          {whenWhere.map((col, i) => (
            <motion.div
              key={col.eyebrow}
              variants={fadeUp()}
              className={`px-2 py-14 sm:px-10 ${i ? "border-t border-bronze/20 sm:border-t-0 sm:border-l" : ""}`}
            >
              <Eyebrow>{col.eyebrow}</Eyebrow>
              <h3 className="mt-6 font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-medium text-parchment">
                {col.heading}
              </h3>
              <p className="mt-4 font-display text-xl text-bronze italic">{col.big}</p>
              <p className="mt-3 max-w-sm font-body text-lg text-parchment/70">{col.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
