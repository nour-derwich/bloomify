import { useEffect, useState } from "react";

/** Subscribes to a CSS media query. Returns `fallback` until mounted. */
export function useMedia(query: string, fallback = false): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? fallback : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/** True only for a real hover-capable mouse/trackpad — never touch. */
export const useCanHover = () => useMedia("(hover: hover) and (pointer: fine)");
