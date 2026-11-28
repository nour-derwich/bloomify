import { ArtImage } from "bloomify";

const stage = (extra: React.CSSProperties = {}): React.CSSProperties => ({ background: "#191713", padding: 32, color: "#ede5d6", ...extra });

const picture = { src: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27760%27%20viewBox%3D%270%200%20600%20760%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27s%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23c9dcef%27/%3E%3Cstop%20offset%3D%27.55%27%20stop-color%3D%27%23f6d9a8%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23e9b98f%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27760%27%20fill%3D%27url%28%23s%29%27/%3E%3Cg%20opacity%3D%27.9%27%3E%3Ccircle%20cx%3D%27170%27%20cy%3D%27520%27%20r%3D%2770%27%20fill%3D%27%23d9647a%27/%3E%3Ccircle%20cx%3D%27330%27%20cy%3D%27470%27%20r%3D%2795%27%20fill%3D%27%23f3a08a%27/%3E%3Ccircle%20cx%3D%27450%27%20cy%3D%27560%27%20r%3D%2760%27%20fill%3D%27%23f7e7c9%27/%3E%3Ccircle%20cx%3D%27250%27%20cy%3D%27620%27%20r%3D%2755%27%20fill%3D%27%237f9c6c%27/%3E%3Ccircle%20cx%3D%27120%27%20cy%3D%27640%27%20r%3D%2740%27%20fill%3D%27%239a6fb0%27/%3E%3Ccircle%20cx%3D%27500%27%20cy%3D%27440%27%20r%3D%2734%27%20fill%3D%27%235f89c4%27/%3E%3C/g%3E%3C/svg%3E", srcWebp: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27760%27%20viewBox%3D%270%200%20600%20760%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27s%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23c9dcef%27/%3E%3Cstop%20offset%3D%27.55%27%20stop-color%3D%27%23f6d9a8%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23e9b98f%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27760%27%20fill%3D%27url%28%23s%29%27/%3E%3Cg%20opacity%3D%27.9%27%3E%3Ccircle%20cx%3D%27170%27%20cy%3D%27520%27%20r%3D%2770%27%20fill%3D%27%23d9647a%27/%3E%3Ccircle%20cx%3D%27330%27%20cy%3D%27470%27%20r%3D%2795%27%20fill%3D%27%23f3a08a%27/%3E%3Ccircle%20cx%3D%27450%27%20cy%3D%27560%27%20r%3D%2760%27%20fill%3D%27%23f7e7c9%27/%3E%3Ccircle%20cx%3D%27250%27%20cy%3D%27620%27%20r%3D%2755%27%20fill%3D%27%237f9c6c%27/%3E%3Ccircle%20cx%3D%27120%27%20cy%3D%27640%27%20r%3D%2740%27%20fill%3D%27%239a6fb0%27/%3E%3Ccircle%20cx%3D%27500%27%20cy%3D%27440%27%20r%3D%2734%27%20fill%3D%27%235f89c4%27/%3E%3C/g%3E%3C/svg%3E", width: 600, height: 760, alt: "Sample painting in warm pinks over a pale sky" };

export const Default = () => (
  <div style={stage({ display: "grid", placeItems: "center" })}>
    <div style={{ width: 240 }}>
      <ArtImage picture={picture} eager />
    </div>
  </div>
);

export const Framed = () => (
  <div style={stage({ display: "grid", placeItems: "center" })}>
    <div style={{ width: 260, background: "linear-gradient(135deg,#d2b57c,#8a6d3b 45%,#c4a46a)", padding: 6, boxShadow: "0 24px 40px -22px rgba(0,0,0,0.85)" }}>
      <ArtImage picture={picture} eager />
    </div>
  </div>
);
