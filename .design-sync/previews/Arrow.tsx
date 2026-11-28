import { Arrow } from "bloomify";

const stage = (extra: React.CSSProperties = {}): React.CSSProperties => ({ background: "#191713", padding: 32, color: "#ede5d6", ...extra });

const link =
  "group inline-flex items-center gap-3 font-label text-[11.5px] uppercase text-parchment";
const spaced = { letterSpacing: "0.2em" } as const;

export const Forward = () => (
  <div style={stage()}>
    <a href="#gallery" className={link} style={spaced}>
      Enter the gallery <Arrow />
    </a>
  </div>
);

export const External = () => (
  <div style={stage()}>
    <a href="#instagram" className={link} style={spaced}>
      @bloomify688 <Arrow>↗</Arrow>
    </a>
  </div>
);
