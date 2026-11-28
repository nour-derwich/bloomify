import { useEffect, useRef } from "react";
import { ROOMS } from "@/data/rooms";

/**
 * The floor plan: one stop per room, fixed at the bottom. The current room carries aria-current.
 * ←/→ walk between rooms (handled app-wide); when the keyboard is working inside the dock, focus
 * follows the room so the focus ring never gets left behind.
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
      className="fixed bottom-[calc(16px+env(safe-area-inset-bottom,0px))] left-1/2 z-30 flex -translate-x-1/2 gap-0.5 rounded-full border border-gold/40 bg-noir/90 p-1.5 backdrop-blur-[10px]"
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
            className={`flex items-center gap-2 rounded-full px-3.5 py-2.5 font-label text-[11px] leading-[normal] font-normal tracking-[0.18em] uppercase transition-[background-color,color] duration-300 before:size-[7px] before:rounded-full before:border before:content-[''] motion-reduce:transition-none max-[820px]:px-[13px] max-[820px]:py-3 ${
              current
                ? "bg-gold text-noir before:border-noir before:bg-noir"
                : "text-[#cdbf9f] before:border-gold hover:text-ivory"
            }`}
          >
            <span className={current ? "" : "max-[820px]:hidden"}>{room.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
