import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui";
import { contactLinks, footerLinks, footerCopyright } from "@/data/content";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

/**
 * The colophon: a quiet sign-off in the museum's voice, then the wordmark set very large and
 * cropped by the page edge, like lettering on a gallery wall.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#12100d] pt-24 text-parchment">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.1)}
        className="relative mx-auto max-w-295 px-6 sm:px-8"
      >
        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:gap-10">
          <motion.div variants={fadeUp()}>
            <Eyebrow>The Studio</Eyebrow>
            <p className="mt-6 max-w-md font-display text-[clamp(26px,3.2vw,40px)] leading-[1.15] font-medium">
              Original, hand-painted work by Rania Derouich,{" "}
              <span className="text-bronze italic">made to order.</span>
            </p>
            <p className="mt-4 max-w-sm font-body text-lg text-parchment/65">
              Florals, portrait studies, and commissions composed just for you.
            </p>
          </motion.div>

          <motion.nav variants={fadeUp()} aria-labelledby="footer-explore-heading">
            <h2
              id="footer-explore-heading"
              className="font-label text-[11px] font-normal tracking-[0.32em] text-bronze uppercase"
            >
              Explore
            </h2>
            <ul className="mt-6 divide-y divide-bronze/15 border-y border-bronze/15">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center justify-between py-3 font-body text-lg text-parchment/80 transition-colors hover:text-bronze"
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-bronze opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-1 group-hover:opacity-100 motion-reduce:transition-none">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div variants={fadeUp()}>
            <h2 className="font-label text-[11px] font-normal tracking-[0.32em] text-bronze uppercase">Enquiries</h2>
            <ul className="mt-6 space-y-3">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 border-b border-bronze/40 pb-0.5 font-body text-lg text-parchment transition-colors hover:border-bronze hover:text-bronze"
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-bronze transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <p className="font-body text-lg text-parchment/65">{link.label}</p>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp()}
          className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-bronze/15 pt-6 font-label text-[10.5px] tracking-[0.14em] text-parchment/50 uppercase"
        >
          <span>{footerCopyright[0]}</span>
          <a href="#top" className="inline-flex items-center gap-2 text-parchment/70 transition-colors hover:text-bronze">
            Back to the entrance <span aria-hidden="true">↑</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Wordmark, cropped by the page edge. Decorative: the name is already in the page. */}
      <p
        aria-hidden="true"
        className="pointer-events-none mt-6 -mb-[0.06em] text-center font-display text-[clamp(64px,19vw,300px)] leading-[0.95] font-medium tracking-[0.04em] text-parchment/[0.06] uppercase select-none"
      >
        Bloomify
      </p>
    </footer>
  );
}
