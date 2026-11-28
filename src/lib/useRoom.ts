import { useCallback, useEffect, useRef, useState } from "react";
import { ROOMS, ROOM_ALIASES } from "@/data/rooms";

/** Resolves a URL hash to a room index. Unknown hashes keep `fallback`; an empty hash is the Entrance. */
function fromHash(hash: string, fallback: number): number {
  const key = hash.replace(/^#/, "");
  if (!key) return 0;
  const id = ROOM_ALIASES[key] ?? key;
  const i = ROOMS.findIndex((r) => r.id === id);
  return i === -1 ? fallback : i;
}

/**
 * The active room, kept in the URL hash (#entrance, #gallery, …). Every move pushes a history
 * entry, so the browser's back/forward buttons walk through the rooms you visited, and a hand-typed
 * or linked hash opens that room. Hashes that aren't rooms (e.g. the skip link's #main-content)
 * leave the current room alone.
 */
export function useRoom(): { index: number; go: (to: number) => void } {
  const [index, setIndex] = useState(() => fromHash(window.location.hash, 0));
  const indexRef = useRef(index);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    // Rewrite an alias such as #about to the canonical #story, without adding a history entry.
    const canonicalise = () => {
      const i = fromHash(window.location.hash, -1);
      if (i !== -1 && window.location.hash !== "" && window.location.hash !== `#${ROOMS[i].id}`) {
        window.history.replaceState(null, "", `#${ROOMS[i].id}`);
      }
    };
    canonicalise();
    const sync = () => {
      canonicalise();
      setIndex((prev) => fromHash(window.location.hash, prev));
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const go = useCallback((to: number) => {
    const next = Math.max(0, Math.min(ROOMS.length - 1, to));
    if (next === indexRef.current) return;
    indexRef.current = next;
    setIndex(next);
    window.history.pushState(null, "", `#${ROOMS[next].id}`);
  }, []);

  return { index, go };
}
