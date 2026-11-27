import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { navLinks, instagramUrl } from "@/data/content";
import { useScrolled } from "@/lib/useScrolled";
import { useActiveSection } from "@/lib/useActiveSection";
import { EASE } from "@/lib/motion";

/** Nav swaps from light-over-hero to solid-cream once you've scrolled past ~85% of the hero. */
const SECTION_IDS = ["top", "about", "gallery", "commissions", "contact"];

const heroThreshold = () => window.innerHeight * 0.85;

export function Nav() {
  const pastHero = useScrolled(heroThreshold);
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // Escape closes the mobile menu from anywhere, matching native disclosure-widget behaviour.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const textTone = "text-parchment";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 motion-reduce:transition-none ${
        pastHero ? "border-b border-bronze/15 bg-atelier/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className={`mx-auto flex h-19 max-w-295 items-center justify-between px-8 ${textTone}`}>
        <a href="#top" className="font-display text-[17px] font-medium tracking-[0.34em] uppercase">
          Bloomify
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href.slice(1) ? "location" : undefined}
              className={`bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_100%] bg-no-repeat py-1 font-label text-[11px] tracking-[0.22em] uppercase transition-[opacity,background-size] duration-300 hover:bg-[length:100%_1px] hover:opacity-100 ${
                active === link.href.slice(1) ? "bg-[length:100%_1px] opacity-100" : "bg-[length:0%_1px] opacity-75"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden font-label text-[11px] tracking-[0.22em] whitespace-nowrap uppercase opacity-60 transition-opacity duration-200 hover:opacity-100 lg:inline-block"
        >
          Instagram <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-[5px] p-1.5 lg:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="h-px w-[22px] bg-current"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="h-px w-[22px] bg-current"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="h-px w-[22px] bg-current"
          />
        </button>
      </div>

      {/* Reading-progress hairline: how far through the exhibition you are. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress, transformOrigin: "left" }}
        className="absolute inset-x-0 bottom-0 h-px bg-bronze"
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden border-t border-bronze/15 bg-atelier lg:hidden"
          >
            <div className="flex flex-col gap-1 px-8 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 font-label text-sm tracking-[2px] text-parchment uppercase transition-colors hover:text-bronze"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 border border-bronze/40 px-5 py-3 text-center font-label text-xs tracking-[2px] text-parchment uppercase"
              >
                Instagram
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
