import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Phones and small tablets: the breakpoint the whole museum layout switches at. */
export const PHONE = "820px";

/** Shared class for a room's content column: fills the room and centres its content. */
export const IN = "flex min-h-full flex-col justify-center";

/** Body copy inside a room. */
export const ROOM_P = "mt-4 max-w-[46ch] text-[#e8dfc9]";

/** Small uppercase label above a heading. */
export const LABEL = "font-label text-[11px] leading-[1.4] font-normal tracking-[0.3em] text-gold-soft uppercase";

export interface BackdropProps {
  /** Default (desktop) WebP. */
  src: string;
  /** JPEG fallback for the default source, if the room has one. */
  fallback?: string;
  /** Phone-sized WebP. */
  srcMobile?: string;
  width: number;
  height: number;
  /** CSS object-position for ≥821px and for phones. */
  position?: string;
  positionMobile?: string;
  /** Eager + high priority: only for the first screen. */
  eager?: boolean;
  /** Plays a slow "lights come up" settle once on load (skipped under prefers-reduced-motion). */
  intro?: boolean;
}

/** Decorative full-bleed room photograph (empty alt: the room's own text carries the meaning). */
function Backdrop({ src, fallback, srcMobile, width, height, position = "50% 50%", positionMobile, eager = false, intro = false }: BackdropProps) {
  const reduced = useReducedMotion() ?? false;
  const style = { "--pos": position, "--pos-m": positionMobile ?? position } as CSSProperties;
  return (
    <picture>
      {srcMobile && <source media={`(max-width: ${PHONE})`} srcSet={srcMobile} type="image/webp" />}
      <source srcSet={src} type="image/webp" />
      <motion.img
        initial={intro && !reduced ? { scale: 1.08, filter: "brightness(0.62)" } : false}
        animate={{ scale: 1, filter: "brightness(1)" }}
        transition={{ duration: 2.6, ease: [0.16, 0.6, 0.3, 1] }}
        src={fallback ?? src}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : undefined}
        style={{ ...style, transformOrigin: "50% 100%" }}
        className="absolute inset-0 h-full w-full [object-position:var(--pos)] object-cover max-[820px]:[object-position:var(--pos-m)]"
      />
    </picture>
  );
}

interface RoomProps {
  id: string;
  /** id of the heading that names this room (landmark label). Omit when the content brings its own landmark. */
  labelledBy?: string;
  active: boolean;
  /** Extra reason to make the room unreachable (e.g. an enlarged painting is open over the gallery). */
  blocked?: boolean;
  /** May the backdrop be fetched yet? See useWarmRooms. */
  warm: boolean;
  backdrop?: BackdropProps;
  /** Any CSS `background` laid over the photograph. */
  shade?: string;
  /** Props standing in the room (see Prop). Drawn above the photograph, below the text. */
  scenery?: ReactNode;
  /** Background colour under everything (visible when there is no photograph). */
  base?: string;
  /** Remove the padding around the content (the content lays itself out edge to edge). */
  flush?: boolean;
  children: ReactNode;
}

/**
 * One room. Every room is always mounted: inactive rooms are hidden with opacity + visibility (never
 * removed), so their headings and paragraphs stay in the page for search engines and assistive
 * tech that read the DOM, while `inert` keeps them out of the tab order and away from the pointer.
 * Rooms crossfade; under prefers-reduced-motion the swap is instant.
 */
export function Room({ id, labelledBy, active, blocked = false, warm, backdrop, shade, scenery, base = "#12140f", flush = false, children }: RoomProps) {
  const scroller = useRef<HTMLDivElement>(null);

  // Arriving in a room always starts at its top.
  useEffect(() => {
    if (active) scroller.current?.scrollTo({ top: 0 });
  }, [active]);

  const Tag = labelledBy ? "section" : "div";
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      inert={!active || blocked}
      style={{ background: base }}
      className={`fixed inset-0 transition-[opacity,visibility] duration-[900ms] motion-reduce:transition-none ${
        active ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {backdrop && warm && <Backdrop {...backdrop} />}
        {shade && <div className="absolute inset-0" style={{ background: shade }} />}
      </div>
      {scenery && warm && <div className="pointer-events-none absolute inset-0 overflow-hidden">{scenery}</div>}
      <div
        ref={scroller}
        className={`relative h-full overflow-y-auto overscroll-contain ${
          flush ? "" : "px-[5vw] pt-[84px] pb-[calc(110px+env(safe-area-inset-bottom,0px))] max-[820px]:pt-[70px]"
        }`}
      >
        {children}
      </div>
    </Tag>
  );
}
