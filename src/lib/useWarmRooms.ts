import { useEffect, useState } from "react";

/**
 * Which rooms may fetch their (heavy) backdrop images yet. All rooms are mounted at once so their
 * text is always in the page, which means the browser would otherwise fetch every room's picture at
 * start-up, however far away it is. Instead a room is "warm" when it is the active room or next to
 * it (so the next step is instant), and every remaining room warms once the page has finished
 * loading and a moment has passed. The first screen therefore only pays for the entrance.
 */
export function useWarmRooms(active: number, count: number): (room: number) => boolean {
  const [warm, setWarm] = useState<ReadonlySet<number>>(() => new Set([active, active - 1, active + 1]));
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    setWarm((prev) => {
      const next = new Set(prev);
      for (const r of [active - 1, active, active + 1]) if (r >= 0 && r < count) next.add(r);
      return next.size === prev.size ? prev : next;
    });
  }, [active, count]);

  useEffect(() => {
    // Once the page has finished loading, give the browser a beat, then warm every remaining room.
    let timer: number | undefined;
    const arm = () => {
      timer = window.setTimeout(() => setIdle(true), 1200);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      window.clearTimeout(timer);
    };
  }, []);

  return (room: number) => idle || warm.has(room);
}
