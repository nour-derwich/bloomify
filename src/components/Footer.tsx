import { motion } from "framer-motion";
import { contactLinks, footerLinks, footerCopyright } from "@/data/content";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function Footer() {
  return (
    <footer className="bg-[#12100d] pt-24 pb-10 text-parchment">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.1)}
        className="mx-auto max-w-295 px-8"
      >
        <div className="grid grid-cols-1 gap-12 border-b border-bronze/20 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <motion.div variants={fadeUp()} className="sm:col-span-2 lg:col-span-1">
            <a href="#top" className="font-display text-[17px] font-medium tracking-[0.34em] text-parchment uppercase">
              Bloomify
            </a>
            <p className="mt-4 max-w-75 font-body text-lg text-parchment/72">
              Original, hand-painted work by Rania Derouich. Florals, portrait studies, and
              commissions made to order.
            </p>
          </motion.div>

          <motion.nav variants={fadeUp()} aria-labelledby="footer-explore-heading">
            <h2
              id="footer-explore-heading"
              className="mb-5 block font-label text-[11px] font-normal tracking-[0.32em] text-bronze uppercase"
            >
              Explore
            </h2>
            <ul className="space-y-2.75">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-base text-parchment/72 transition-colors hover:text-bronze"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div variants={fadeUp()}>
            <h2 className="mb-5 block font-label text-[11px] font-normal tracking-[0.32em] text-bronze uppercase">
              Enquiries
            </h2>
            <ul className="space-y-2.75">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base text-parchment/72 transition-colors hover:text-bronze"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <p className="text-base text-parchment/72">{link.label}</p>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp()}
          className="flex flex-wrap items-center justify-between gap-3 pt-6.5"
        >
          <span className="font-label text-[11px] tracking-wide text-parchment/40 uppercase">
            {footerCopyright[0]}
          </span>
          <span className="font-label text-[11px] tracking-wide text-parchment/40 uppercase">
            {footerCopyright[1]}
          </span>
        </motion.div>

      </motion.div>
    </footer>
  );
}
