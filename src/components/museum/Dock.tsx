import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ROOMS, type RoomId } from "@/data/rooms";

/** Line icons, 20×20, drawn with currentColor so they follow the item's text colour. */
const ICONS: Record<RoomId, ReactNode> = {
  // An arched doorway.
  entrance: (
    <>
      <path d="M5 17V9a5 5 0 0 1 10 0v8" />
      <path d="M3 17h14" />
      <path d="M10 17v-4" />
    </>
  ),
  // A framed picture.
  gallery: (
    <>
      <rect x="3.5" y="3.5" width="13" height="13" rx="0.5" />
      <path d="m5.5 13.5 3-3.5 2.5 2.5 1.5-1.5 2 2.5" />
      <circle cx="12.5" cy="7.5" r="1" />
    </>
  ),
  // An open book.
  story: (
    <>
      <path d="M10 5.5C8.5 4.3 6 4 3.5 4.3v10.4c2.5-.3 5 0 6.5 1.3 1.5-1.3 4-1.6 6.5-1.3V4.3C14 4 11.5 4.3 10 5.5Z" />
      <path d="M10 5.5V16" />
    </>
  ),
  // An easel.
  studio: (
    <>
      <path d="M10 2.5v2" />
      <rect x="5" y="4.5" width="10" height="7" rx="0.5" />
      <path d="m7 17 3-5.5 3 5.5" />
      <path d="M4 11.5h12" />
    </>
  ),
  // A paintbrush.
  commissions: (
    <>
      <path d="m13.5 3.5 3 3-6.5 6.5-3-3 6.5-6.5Z" />
      <path d="M7 10c-1.7.2-2.7 1.3-2.8 3-.1 1.5-.7 2.5-1.7 3.5 3 .5 5.5-.3 6.5-2.5" />
    </>
  ),
  // A paper plane (a message on Instagram).
  contact: (
    <>
      <path d="m17 3-14 6 5 2 2 5 7-13Z" />
      <path d="m8 11 4-3" />
    </>
  ),
};

function Icon({ id }: { id: RoomId }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-none transition-transform duration-300 group-hover:-translate-y-px motion-reduce:transition-none"
    >
      {ICONS[id]}
    </svg>
  );
}

/**
 * The floor plan: one stop per room, fixed at the bottom. Each stop has an icon and a label; a gold
 * pill glides to the current room, which carries aria-current. ←/→ walk between rooms (handled
 * app-wide); when the keyboard is working inside the dock, focus follows the room so the focus ring
 * never gets left behind. On phones only the current room shows its label.
 */
export function Dock({ index, onGo }: { index: number; onGo: (i: number) => void }) {
  const nav = useRef<HTMLElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (nav.current?.contains(document.activeElement)) buttons.current[index]?.focus();
  }, [index]);

  return (
    <nav
      ref={nav}
      aria-label="Rooms"
      className="fixed bottom-[calc(16px+env(safe-area-inset-bottom,0px))] left-1/2 z-30 flex -translate-x-1/2 gap-0.5 rounded-full border border-gold/40 bg-noir/90 p-1.5 shadow-[0_18px_40px_-12px_#000c] backdrop-blur-[10px]"
    >
      {ROOMS.map((room, i) => {
        const current = i === index;
        return (
          <button
            key={room.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            aria-label={room.label}
            aria-current={current ? "location" : undefined}
            onClick={() => onGo(i)}
            className={`group relative isolate flex items-center gap-2 rounded-full px-3.5 py-2.5 font-label text-[11px] leading-[normal] font-normal tracking-[0.18em] uppercase transition-colors duration-300 motion-reduce:transition-none max-[820px]:px-[11px] max-[820px]:py-[11px] ${
              current ? "text-noir" : "text-[#cdbf9f] hover:text-ivory"
            }`}
          >
            {current && (
              <motion.span
                layoutId="dock-pill"
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full bg-gold shadow-[0_6px_18px_-6px_#c9a227aa]"
              />
            )}
            <Icon id={room.id} />
            <span className={current ? "" : "max-[820px]:hidden"}>{room.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
