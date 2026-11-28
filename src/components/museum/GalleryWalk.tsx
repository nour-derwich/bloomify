import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { galleryPieces } from "@/data/gallery";
import { walkRooms } from "@/data/walk";
import { Lightbox } from "@/components/museum/Lightbox";
import { Room } from "@/components/museum/Room";
import "@/components/museum/gallery-walk.css";

const N = galleryPieces.length;
const LABEL = "font-label text-[11px] leading-[1.4] font-normal tracking-[0.3em] uppercase";

/** Spring (critically damped): stiffness k, damping c = 2·√k. Units are rooms and seconds. */
const K = 110;
const C = 2 * Math.sqrt(K);
/** A flick faster than this (rooms/second), or a drag past this fraction of a room, turns the page. */
const FLICK = 0.35;
const DRAG_FRACTION = 0.12;
/** Pull past either end feels this much heavier (rubber band). */
const RUBBER = 0.35;

interface Physics {
  pos: number; // where the track is, in rooms (0 … N-1), fractional while moving
  tgt: number; // where the spring is pulling it
  vel: number; // rooms per second
  raf: number;
  lt: number; // timestamp of the previous frame
  drag: number | null; // clientX at pointer-down, or null when not dragging
  pointer: number;
  pi: number; // the room nearest the camera when the pointer went down
  start: number; // where the camera was when the pointer went down (fractional if it was mid-slide)
  moved: boolean;
  wasMoving: boolean;
  samples: [number, number][]; // [clientX, time] over the last ~120ms, for the flick velocity
  lastMove: number;
  down: number; // painting index under the pointer-down, or -1
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

interface GalleryWalkProps {
  active: boolean;
  /** May the room's pictures be fetched yet? (see useWarmRooms) */
  warm: boolean;
  index: number;
  onIndex: (i: number) => void;
  zoom: boolean;
  onZoom: (open: boolean) => void;
}

/**
 * Room 2: a horizontal walk through seven rooms, one painting each, hung on the wall of a sunlit hall.
 *
 * Motion is driven by a single number, `pos` (in rooms). Dragging sets it 1:1 from the pointer, with
 * a rubber band past the ends; on release a time-based critically damped spring settles it on the
 * nearest room (at most one room per swipe), inheriting the flick velocity. Each frame only the
 * rooms within two of the camera are touched, and they are updated through CSS custom properties
 * (--a: how far a room is from you, drives dimming/glow/plaque; --c: the parallax offset), never
 * through React state. Touching the screen mid-slide stops it. Under prefers-reduced-motion the walk
 * is instant and the dust, dimming animation and hint motion are removed.
 */
export function GalleryWalk({ active, warm, index, onIndex, zoom, onZoom }: GalleryWalkProps) {
  const reduced = useReducedMotion() ?? false;

  const track = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const stages = useRef<(HTMLDivElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const indexRef = useRef(index);
  const seen = useRef(false);
  const timers = useRef<number[]>([]);
  const phys = useRef<Physics>({
    pos: index,
    tgt: index,
    vel: 0,
    raf: 0,
    lt: 0,
    drag: null,
    pointer: -1,
    pi: index,
    start: index,
    moved: false,
    wasMoving: false,
    samples: [],
    lastMove: 0,
    down: -1,
  });

  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const [hintOff, setHintOff] = useState(false);
  const [motes] = useState(() =>
    Array.from({ length: 16 }, () => ({
      left: Math.random() * 100,
      size: 2 + Math.random() * 3,
      dur: 14 + Math.random() * 16,
      delay: Math.random() * 20,
      drift: Math.random() * 80 - 40,
    })),
  );

  /** Writes the camera: the track's transform, plus --a/--c on the rooms near the screen. */
  const render = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const { pos } = phys.current;
    t.style.transform = `translate3d(${-pos * 100}vw,0,0)`;
    slides.current.forEach((el, i) => {
      if (!el) return;
      const o = i - pos;
      if (Math.abs(o) > 2) return;
      el.style.setProperty("--a", Math.min(Math.abs(o), 1).toFixed(3));
      stages.current[i]?.style.setProperty("--c", clamp(o, -1.2, 1.2).toFixed(3));
    });
  }, []);

  const tick = useCallback(
    (ts: number) => {
      const s = phys.current;
      // Time-based: the step is the real elapsed time (capped), never "one frame".
      const dt = Math.min((ts - (s.lt || ts)) / 1000, 0.032);
      s.lt = ts;
      s.vel += (-K * (s.pos - s.tgt) - C * s.vel) * dt;
      s.pos += s.vel * dt;
      if (Math.abs(s.pos - s.tgt) < 0.0004 && Math.abs(s.vel) < 0.004) {
        s.pos = s.tgt;
        s.vel = 0;
        s.raf = 0;
        s.lt = 0;
      } else {
        s.raf = requestAnimationFrame(tick);
      }
      render();
    },
    [render],
  );

  /** Start moving toward `tgt`: spring normally, instant under reduced motion. */
  const go = useCallback(() => {
    const s = phys.current;
    if (reduced) {
      s.pos = s.tgt;
      s.vel = 0;
      render();
    } else if (!s.raf) {
      s.raf = requestAnimationFrame(tick);
    }
  }, [reduced, render, tick]);

  const hideHint = useCallback(() => {
    seen.current = true;
    setHintOff(true);
  }, []);

  // First paint of the camera, and cleanup.
  useLayoutEffect(() => {
    render();
    const s = phys.current;
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [render]);

  // The room asked for by buttons, keys, dots or the dock follows `index`.
  useEffect(() => {
    indexRef.current = index;
    const s = phys.current;
    if (s.drag === null && s.tgt !== index) {
      s.tgt = index;
      s.pi = index;
      go();
    }
  }, [index, go]);

  // Only the rooms within two of the one you are in hold their pictures. Rooms further away let go of
  // them (they come straight back from the browser cache), which keeps decoded-image memory bounded,
  // an iPhone's limit, however long the walk gets.
  useEffect(() => {
    if (!warm) return;
    const next = new Set<number>();
    for (let i = index - 2; i <= index + 2; i++) if (i >= 0 && i < N) next.add(i);
    setLoaded(next);
  }, [warm, index]);

  // The hint fades after a while even if never used.
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setHintOff(true), 13000);
    return () => window.clearTimeout(t);
  }, [active]);

  // A small "peek" toward the next room every few seconds until the visitor first interacts.
  useEffect(() => {
    if (!active || reduced) return;
    const s = phys.current;
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.current.push(id);
    };
    const peek = () => {
      if (seen.current) return;
      if (s.drag === null && indexRef.current === 0 && s.tgt === 0) {
        s.tgt = 0.11;
        go();
        later(() => {
          if (s.drag === null && indexRef.current === 0 && !seen.current) {
            s.tgt = 0;
            go();
          }
        }, 750);
      }
      later(peek, 3800);
    };
    later(peek, 1400);
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
      if (s.drag === null && s.tgt !== indexRef.current) {
        s.tgt = indexRef.current;
        go();
      }
    };
  }, [active, reduced, go]);

  const open = (i: number) => {
    buttons.current[i]?.focus({ preventScroll: true });
    onIndex(i);
    onZoom(true);
  };

  // ---- pointer: 1:1 drag, rubber band, flick release ----------------------------------------
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const s = phys.current;
    if (zoom || s.drag !== null || (e.pointerType === "mouse" && e.button !== 0)) return;
    hideHint();
    const now = performance.now();
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-painting]");
    s.wasMoving = s.raf !== 0 || Math.abs(s.pos - Math.round(s.pos)) > 0.01;
    // Touching the screen mid-slide stops the animation right where it is.
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    s.lt = 0;
    s.vel = 0;
    s.tgt = s.pos;
    s.pi = Math.round(s.pos);
    s.start = s.pos;
    s.drag = e.clientX;
    s.pointer = e.pointerId;
    s.moved = false;
    s.samples = [[e.clientX, now]];
    s.lastMove = now;
    s.down = target ? Number(target.dataset.painting) : -1;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.cursor = "grabbing";
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = phys.current;
    if (s.drag === null || e.pointerId !== s.pointer) return;
    const now = performance.now();
    const dx = e.clientX - s.drag;
    if (Math.abs(dx) > 6) s.moved = true;
    s.samples.push([e.clientX, now]);
    while (s.samples.length > 2 && now - s.samples[0][1] > 120) s.samples.shift();
    s.lastMove = now;
    // 1:1 from wherever the camera was when the finger landed (no jump if that was mid-slide).
    let r = s.start - dx / window.innerWidth;
    const max = N - 1;
    if (r < 0) r *= RUBBER;
    else if (r > max) r = max + (r - max) * RUBBER;
    s.pos = s.tgt = r;
    render();
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const s = phys.current;
    if (s.drag === null || e.pointerId !== s.pointer) return;
    s.drag = null;
    e.currentTarget.style.cursor = "";
    const tap = e.type === "pointerup" && !s.moved && !s.wasMoving && s.down >= 0;

    const first = s.samples[0];
    const last = s.samples[s.samples.length - 1];
    const elapsed = Math.max(last[1] - first[1], 16);
    const vx = (-(last[0] - first[0]) / window.innerWidth / elapsed) * 1000; // rooms/second
    const off = s.pos - s.pi;
    let next = s.pi;
    // A touch that never moved just settles on the nearest room (e.g. stopping a slide mid-way).
    if (s.moved) {
      if (vx > FLICK || off > DRAG_FRACTION) next = s.pi + 1;
      else if (vx < -FLICK || off < -DRAG_FRACTION) next = s.pi - 1;
    }
    next = clamp(next, 0, N - 1); // a swipe moves at most one room, and never past the ends

    // Inherit the flick only if the finger was still moving when it lifted.
    s.vel = performance.now() - s.lastMove > 120 ? 0 : vx;
    s.tgt = next;
    s.pi = next;
    go();
    if (next !== indexRef.current) onIndex(next);
    if (tap) open(s.down);
  };

  const piece = galleryPieces[index];

  return (
    <Room id="gallery" labelledBy="gallery-title" active={active} blocked={zoom} warm={warm} base="#2a1608" flush>
      <h2 id="gallery-title" className="sr-only">
        Gallery
      </h2>

      <div className="gw">
        {/* The track: seven rooms side by side. */}
        <div
          ref={track}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onScroll={(e) => {
            // Never let focus scroll the clipped track sideways.
            e.currentTarget.scrollLeft = 0;
          }}
          style={{ width: `${N * 100}vw` }}
          className="gw-trk fixed inset-y-0 left-0 z-0 flex"
        >
          {galleryPieces.map((p, i) => {
            const room = walkRooms[i];
            const bg = room.background;
            const near = loaded.has(i);
            return (
              <div
                key={p.plateNo}
                ref={(el) => {
                  slides.current[i] = el;
                }}
                role="group"
                aria-label={`${p.title}, work ${i + 1} of ${N}`}
                inert={i !== index}
                className="gw-sl relative h-full flex-none basis-[100vw] overflow-hidden"
              >
                <div
                  ref={(el) => {
                    stages.current[i] = el;
                  }}
                  className="gw-st"
                  style={{ "--ar": bg.width / bg.height, "--ax": room.ax, "--ay": room.ay, "--pw": room.pw } as CSSProperties}
                >
                  {near && (
                    <picture>
                      <img
                        src={bg.src}
                        alt={bg.label}
                        width={bg.width}
                        height={bg.height}
                        draggable={false}
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </picture>
                  )}
                  <div className="gw-hang">
                    <i className="gw-glow" aria-hidden="true" />
                    <button
                      ref={(el) => {
                        buttons.current[i] = el;
                      }}
                      type="button"
                      data-painting={i}
                      aria-label={`View ${p.title} larger`}
                      aria-haspopup="dialog"
                      // Pointer taps are handled on pointer-up (the track captures the pointer);
                      // this handles keyboard activation (detail 0).
                      onClick={(e) => {
                        if (e.detail === 0) open(i);
                      }}
                      className="gw-pt"
                      style={{ "--r": p.width / p.height } as CSSProperties}
                    >
                      <span>
                        {near ? (
                          <picture>
                            <source srcSet={p.srcWebp} type="image/webp" />
                            <img src={p.src} alt={p.alt} width={p.width} height={p.height} draggable={false} decoding="async" className="block h-full w-full object-cover" />
                          </picture>
                        ) : (
                          <img alt={p.alt} width={p.width} height={p.height} className="block h-full w-full" />
                        )}
                      </span>
                    </button>
                    <div className="gw-wl">
                      <b>{p.plateNo}</b>
                      <h3>{p.title}</h3>
                      {p.medium && <em>{p.medium}</em>}
                    </div>
                  </div>
                </div>
                <div className="gw-dim" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        {/* Dust specks in the light. Decorative. */}
        {!reduced && (
          <div aria-hidden="true" className="gw-motes pointer-events-none fixed inset-0 z-[2] overflow-hidden">
            {motes.map((m, i) => (
              <i
                key={i}
                style={
                  {
                    left: `${m.left}%`,
                    width: m.size,
                    height: m.size,
                    "--d": `${m.dur}s`,
                    "--l": `-${m.delay}s`,
                    "--x": `${m.drift}px`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}

        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] [background:linear-gradient(#2a1608b0,#2a160800_22%,#2a160800_72%,#2a1608b8)]" />

        <div aria-hidden="true" className={`gw-hint ${hintOff ? "gw-off" : ""}`}>
          <b />
          <span className="gw-hd">Drag or press ← → to walk</span>
          <span className="gw-hm">Swipe to walk</span>
        </div>

        <button
          type="button"
          aria-label="Previous room"
          disabled={index === 0}
          onClick={() => {
            hideHint();
            onIndex(index - 1);
          }}
          className="gw-sa gw-sp"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          aria-label="Next room"
          disabled={index === N - 1}
          onClick={() => {
            hideHint();
            onIndex(index + 1);
          }}
          className="gw-sa gw-sn"
        >
          <span aria-hidden="true">→</span>
        </button>

        {/* The wall card: plate, title, medium and a 7-step progress bar. */}
        <div
          aria-live="polite"
          className="fixed bottom-[calc(96px+env(safe-area-inset-bottom,0px))] left-[4vw] z-[6] min-w-[230px] bg-[#f5f0e3] px-[22px] pt-4 pb-3.5 text-[#231f1a] shadow-[0_14px_34px_#0007] max-[820px]:right-[4vw] max-[820px]:bottom-[calc(84px+env(safe-area-inset-bottom,0px))] max-[820px]:min-w-0 max-[820px]:px-4 max-[820px]:pt-3 max-[820px]:pb-2.5"
        >
          <p className={`${LABEL} text-[#7a4f1f]`}>
            {piece.plateNo} · {index + 1} / {N}
          </p>
          <p key={`t${index}`} className="gw-fin mt-1 font-body text-[28px] leading-[1.1] text-[#231f1a] max-[820px]:text-2xl">
            {piece.title}
          </p>
          {piece.medium && (
            <p key={`m${index}`} className="gw-fin font-body text-base leading-[normal] text-[#5a4a36] italic">
              {piece.medium}
            </p>
          )}
          <ul aria-label="Progress" className="mt-2 flex list-none gap-[3px] p-0">
            {galleryPieces.map((p, i) => (
              <li key={p.plateNo} className="gw-step" data-current={i === index ? "true" : undefined}>
                <button
                  type="button"
                  aria-label={`${p.plateNo}, ${p.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => {
                    hideHint();
                    onIndex(i);
                  }}
                  className="gw-dot block"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {zoom && active && <Lightbox piece={piece} onClose={() => onZoom(false)} />}
    </Room>
  );
}
