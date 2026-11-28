import { Eyebrow } from "bloomify";

const stage = (extra: React.CSSProperties = {}): React.CSSProperties => ({ background: "#191713", padding: 32, color: "#ede5d6", ...extra });

export const Default = () => (
  <div style={stage()}>
    <Eyebrow>Follow the Studio</Eyebrow>
  </div>
);

export const Centered = () => (
  <div style={stage()}>
    <Eyebrow center>Enquire</Eyebrow>
  </div>
);

export const AboveAHeadline = () => (
  <div style={stage({ maxWidth: 560 })}>
    <Eyebrow>The Collection</Eyebrow>
    <h2 className="font-display" style={{ margin: "24px 0 0", fontSize: 48, lineHeight: 1.05, fontWeight: 500 }}>
      Step into <span style={{ color: "#b69a65", fontStyle: "italic" }}>the collection.</span>
    </h2>
  </div>
);
