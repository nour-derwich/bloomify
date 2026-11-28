import { doilyBadge, instagramHandle, instagramUrl, processSteps } from "@/data/content";
import { studioWall } from "@/data/museum";
import { roomChrome } from "@/data/rooms";
import { IN, Room } from "@/components/museum/Room";
import { Prop } from "@/components/museum/Prop";
import { props } from "@/data/props";

/** Room 5. How a commission works, in three steps, on the light studio wall. */
export function CommissionsRoom({ active, warm }: { active: boolean; warm: boolean }) {
  return (
    <Room
      id="commissions"
      labelledBy="commissions-title"
      active={active}
      warm={warm}
      backdrop={{
        src: studioWall.desktop.webp,
        fallback: studioWall.desktop.jpg,
        srcMobile: studioWall.mobile.webp,
        width: studioWall.desktop.width,
        height: studioWall.desktop.height,
      }}
      shade="linear-gradient(#f2ecdd44,#f2ecddaa)"
      base="#d9a273"
      scenery={
        <>
          <Prop image={props.stool} active={active} className="bottom-[5svh] left-[7vw] w-[12vw] max-[820px]:hidden" />
          <Prop image={props.deskStillLife} active={active} delay={0.6} className="right-[2vw] bottom-[6svh] w-[26vw] max-[820px]:hidden" />
        </>
      }
    >
      <div className={`${IN} text-studio-ink`}>
        <p className="font-label text-[11px] leading-[1.4] font-normal tracking-[0.3em] text-studio-accent uppercase">
          {roomChrome.commissionsLabel}
        </p>
        <h2
          id="commissions-title"
          className="mt-2 font-body text-[clamp(36px,5.4vw,78px)] leading-[0.95] font-normal tracking-[-0.02em] text-studio-ink"
        >
          {roomChrome.commissionsHeading}
        </h2>

        <ol className="mt-[34px] grid list-none grid-cols-3 gap-[2vw] p-0 max-[820px]:grid-cols-1">
          {processSteps.map((step) => (
            <li key={step.no} className="border-t border-gold pt-3.5">
              <span aria-hidden="true" className="block font-body text-[44px] leading-none text-studio-accent italic">
                {step.no}
              </span>
              <h3 className="my-1.5 font-label text-[13px] leading-[normal] font-medium tracking-[0.2em] uppercase">{step.title}</h3>
              <p className="max-w-[46ch] text-lg">{step.body}</p>
            </li>
          ))}
        </ol>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="group mt-[30px] flex w-max max-w-full items-center gap-3.5 font-label text-xs leading-[normal] font-normal tracking-[0.26em] uppercase before:h-px before:w-12 before:bg-gold before:transition-[width] before:duration-500 before:content-[''] hover:before:w-[90px] motion-reduce:before:transition-none"
        >
          <span>
            {doilyBadge.label} — message @{instagramHandle}
            <span className="sr-only"> (opens Instagram in a new tab)</span>
          </span>
        </a>
      </div>
    </Room>
  );
}
