import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { instagramHandle, instagramUrl } from "@/data/content";
import { galleryPieces } from "@/data/gallery";
import { ROOMS, roomIndex } from "@/data/rooms";
import { useRoom } from "@/lib/useRoom";
import { useWarmRooms } from "@/lib/useWarmRooms";
import { Dock } from "@/components/museum/Dock";
import { Entrance } from "@/components/museum/Entrance";
import { GalleryWalk } from "@/components/museum/GalleryWalk";
import { StoryRoom } from "@/components/museum/StoryRoom";
import { StudioRoom } from "@/components/museum/StudioRoom";
import { CommissionsRoom } from "@/components/museum/CommissionsRoom";
import { ContactRoom } from "@/components/museum/ContactRoom";

const GALLERY = roomIndex("gallery");

/**
 * "The Museum, room by room." One room is on screen at a time; the rest stay in the page, hidden,
 * so all of the text is always there to be read. The room lives in the URL hash.
 */
export default function MuseumApp() {
  const { index, go } = useRoom();
  const warm = useWarmRooms(index, ROOMS.length);
  const [piece, setPiece] = useState(0);
  const [zoom, setZoom] = useState(false);
  const zoomOpen = zoom && index === GALLERY;

  // The museum is a fixed stage: the page itself never scrolls (each room scrolls inside itself).
  useEffect(() => {
    const { documentElement: html, body } = document;
    const prev = [html.style.overflow, body.style.overflow, html.style.overscrollBehaviorX, body.style.overscrollBehaviorX];
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    // A sideways swipe in the gallery must browse paintings, not trigger the browser's back gesture.
    html.style.overscrollBehaviorX = "none";
    body.style.overscrollBehaviorX = "none";
    return () => {
      html.style.overflow = prev[0];
      body.style.overflow = prev[1];
      html.style.overscrollBehaviorX = prev[2];
      body.style.overscrollBehaviorX = prev[3];
    };
  }, []);

  // Leaving the gallery always closes an enlarged painting.
  useEffect(() => {
    setZoom(false);
  }, [index]);

  // Keyboard: Esc closes the enlarged view; ←/→ browse the paintings inside the gallery and walk
  // between rooms everywhere else. At the first or last painting, ←/→ carry on into the next room.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "Escape") {
        setZoom(false);
        return;
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const d = e.key === "ArrowRight" ? 1 : -1;
      if (index === GALLERY) {
        const next = piece + d;
        if (next >= 0 && next < galleryPieces.length) {
          setPiece(next);
          e.preventDefault();
          return;
        }
        if (zoomOpen) return; // enlarged: stop at the ends rather than leaving the room
      }
      const to = index + d;
      if (to >= 0 && to < ROOMS.length) {
        go(to);
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, piece, zoomOpen, go]);

  const at = (id: (typeof ROOMS)[number]["id"]) => index === roomIndex(id);

  return (
    // reducedMotion="user": framer-motion transforms respect prefers-reduced-motion everywhere.
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-noir font-body text-[19px] leading-[1.6] text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-noir focus:px-5 focus:py-3 focus:font-label focus:text-sm focus:tracking-wide focus:text-ivory focus:uppercase"
        >
          Skip to content
        </a>

        <header
          inert={zoomOpen}
          className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-[4vw] pt-[calc(16px+env(safe-area-inset-top,0px))] pb-4 [text-shadow:0_0_14px_#000b,0_1px_3px_#0006] *:pointer-events-auto"
        >
          <a href="#entrance" className="font-body text-[26px] leading-[normal] font-medium text-ivory italic no-underline">
            Bloomify
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram @${instagramHandle} (opens a new tab)`}
            className="border-b border-gold pb-[3px] font-label text-[11px] leading-[normal] font-normal tracking-[0.24em] text-ivory uppercase no-underline"
          >
            @{instagramHandle}
          </a>
        </header>

        <main id="main-content" tabIndex={-1} inert={zoomOpen} className="outline-none">
          <Entrance active={at("entrance")} onEnter={() => go(GALLERY)} />
          <GalleryWalk
            active={at("gallery")}
            warm={warm(roomIndex("gallery"))}
            index={piece}
            onIndex={setPiece}
            zoom={zoomOpen}
            onZoom={setZoom}
          />
          <StoryRoom active={at("story")} warm={warm(roomIndex("story"))} />
          <StudioRoom active={at("studio")} warm={warm(roomIndex("studio"))} />
          <CommissionsRoom active={at("commissions")} warm={warm(roomIndex("commissions"))} />
          <ContactRoom active={at("contact")} warm={warm(roomIndex("contact"))} />
        </main>

        <p
          aria-hidden="true"
          className={`fixed bottom-[calc(32px+env(safe-area-inset-bottom,0px))] left-[4vw] z-30 font-body text-[15px] leading-[normal] text-[#cdbf9f] italic max-[820px]:hidden ${
            index === GALLERY ? "hidden" : ""
          }`}
        >
          Room {index + 1} of {ROOMS.length}
        </p>
        <div inert={zoomOpen}>
          <Dock index={index} onGo={go} />
        </div>

        {/* Announces the room to screen readers when it changes. */}
        <p role="status" aria-live="polite" className="sr-only">
          {ROOMS[index].label}, room {index + 1} of {ROOMS.length}
        </p>
      </div>
    </MotionConfig>
  );
}
