import { heroContent, storyContent } from "@/data/content";
import { storyPhoto } from "@/data/gallery";
import { moodyRoom } from "@/data/museum";
import { roomChrome } from "@/data/rooms";
import { IN, LABEL, ROOM_P, Room } from "@/components/museum/Room";
import { Prop } from "@/components/museum/Prop";
import { props } from "@/data/props";

/** Room 3. The artist: her words on a wall card, and the photograph of her hand at work. */
export function StoryRoom({ active, warm }: { active: boolean; warm: boolean }) {
  return (
    <Room
      id="story"
      labelledBy="story-title"
      active={active}
      warm={warm}
      backdrop={{
        src: moodyRoom.webp,
        fallback: moodyRoom.src,
        srcMobile: moodyRoom.webpSm,
        width: moodyRoom.width,
        height: moodyRoom.height,
      }}
      shade="linear-gradient(90deg,#12140fd0,#12140f66)"
      scenery={<Prop image={props.gardenStillLife} active={active} className="right-[1vw] bottom-[8svh] w-[21vw] max-[820px]:hidden" />}
    >
      <div className={`${IN} flex-row flex-wrap items-center gap-[6vw] max-[820px]:flex-col max-[820px]:gap-7`}>
        <div className="max-w-[500px] border border-gold/35 bg-noir/85 p-10 backdrop-blur-[6px] max-[820px]:p-[26px]">
          <p className={LABEL}>{roomChrome.storyLabel}</p>
          <h2
            id="story-title"
            className="mt-2 font-body text-[clamp(36px,5.4vw,78px)] leading-[0.95] font-normal tracking-[-0.02em]"
          >
            {heroContent.artist}
          </h2>
          {storyContent.paragraphs.map((text) => (
            <p key={text} className={ROOM_P}>
              {text}
            </p>
          ))}
        </div>

        {/* The photograph, framed in flat gold and hung very slightly off true. */}
        <div className="w-[min(300px,60vw)] rotate-[1.5deg] bg-gold p-2.5 shadow-[0_40px_70px_-10px_#000]">
          {warm && (
            <picture>
              <source srcSet={storyPhoto.srcWebp} type="image/webp" />
              <img
                src={storyPhoto.src}
                alt={storyPhoto.alt}
                width={storyPhoto.width}
                height={storyPhoto.height}
                loading="lazy"
                decoding="async"
                className="block aspect-[736/920] w-full object-cover"
              />
            </picture>
          )}
          {!warm && <div aria-hidden="true" className="aspect-[736/920] w-full" />}
        </div>
      </div>
    </Room>
  );
}
