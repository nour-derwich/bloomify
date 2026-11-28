import { useEffect, useState } from "react";
import { InstagramStrip } from "@/components/InstagramStrip";
import { Room } from "@/components/museum/Room";

/**
 * Room 4, the work-in-progress room. It is the existing "Follow the Studio" wall, unchanged: the
 * five prints pinned to the studio wall, the heading, and the Instagram link.
 *
 * The wall plays an entrance sequence the first time it is scrolled into view. Because every room
 * is mounted from the start, that sequence would otherwise finish while the room is still hidden,
 * so the wall is mounted a second time, once, when the room is first entered. Both copies hold the
 * same text; only the entered one is ever visible.
 */
export function StudioRoom({ active, warm }: { active: boolean; warm: boolean }) {
  const [entered, setEntered] = useState(active);
  useEffect(() => {
    if (active) setEntered(true);
  }, [active]);

  return (
    <Room id="studio" active={active} warm base="#191713" flush>
      {/* content-visibility keeps the text in the page but stops the wall's photographs being fetched
          until the room is next to the visitor (see useWarmRooms). */}
      <div
        style={{ contentVisibility: warm || active ? "visible" : "hidden" }}
        className="flex min-h-full flex-col justify-center pt-16 pb-[calc(84px+env(safe-area-inset-bottom,0px))]"
      >
        <InstagramStrip key={entered ? "entered" : "waiting"} />
      </div>
    </Room>
  );
}
