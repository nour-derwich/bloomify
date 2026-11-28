import { Nav } from "bloomify";

const stage = (extra: React.CSSProperties = {}): React.CSSProperties => ({ background: "#191713", padding: 32, color: "#ede5d6", ...extra });

export const OverHero = () => (
  <div style={{ background: "linear-gradient(90deg,#2a251d,#191713)", height: 150 }}>
    <Nav />
  </div>
);
