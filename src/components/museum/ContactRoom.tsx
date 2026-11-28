import { contactLinks, doilyBadge, footerCopyright, instagramHandle, instagramUrl } from "@/data/content";
import { galleryHall } from "@/data/museum";
import { roomChrome } from "@/data/rooms";
import { IN, LABEL, ROOM_P, Room } from "@/components/museum/Room";
import { Prop } from "@/components/museum/Prop";
import { props } from "@/data/props";

/** Room 6, the last room: one clear next step, a message to the artist on Instagram. */
export function ContactRoom({ active, warm }: { active: boolean; warm: boolean }) {
  const reply = contactLinks.find((l) => !l.href)?.label;

  return (
    <Room
      id="contact"
      labelledBy="contact-title"
      active={active}
      warm={warm}
      backdrop={{
        src: galleryHall.desktop.webp,
        fallback: galleryHall.desktop.jpg,
        srcMobile: galleryHall.mobile.webp,
        width: 1672,
        height: 941,
      }}
      shade="linear-gradient(#12140f99,#12140f33 50%,#12140f99)"
      scenery={
        <>
          <Prop image={props.artStudioStillLife} active={active} className="bottom-[6svh] left-[7vw] w-[17vw] max-[820px]:hidden" />
          <Prop
            image={props.compositionStillLife}
            active={active}
            delay={0.6}
            className="right-[3vw] bottom-[7svh] w-[27vw] max-[820px]:right-[3vw] max-[820px]:bottom-[96px] max-[820px]:w-[56vw]"
          />
        </>
      }
    >
      <div className={`${IN} [text-shadow:0_1px_16px_#000c,0_0_3px_#0006]`}>
        <p className={LABEL}>{doilyBadge.eyebrow}</p>
        <h2
          id="contact-title"
          className="mt-2 font-body text-[clamp(36px,5.4vw,78px)] leading-[0.95] font-normal tracking-[-0.02em]"
        >
          {roomChrome.contactHeading}
        </h2>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block w-max max-w-full border-b-2 border-gold pb-1.5 font-body text-[clamp(30px,6.5vw,86px)] leading-none font-medium text-white italic [text-shadow:0_2px_30px_#000a]"
        >
          @{instagramHandle}
          <span className="sr-only"> on Instagram (opens a new tab)</span>
        </a>
        <p className={ROOM_P}>Send your idea on Instagram{reply ? ` · ${reply}` : ""}</p>
        <p className="mt-10 max-w-[46ch] text-[15px] text-[#e8dfc9]">{footerCopyright[0]}</p>
      </div>
    </Room>
  );
}
