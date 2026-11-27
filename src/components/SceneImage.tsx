import type { CSSProperties } from "react";
import type { Scene } from "@/data/museum";

/**
 * Decorative museum photograph. Phones get the 900w WebP, everything else the full one.
 * `alt` is empty by default because these are atmosphere, not content.
 */
export function SceneImage({
  scene,
  className = "",
  style,
  eager = false,
  alt = "",
}: {
  scene: Scene;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  alt?: string;
}) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={scene.webpSm} type="image/webp" />
      <source srcSet={scene.webp} type="image/webp" />
      <img
        src={scene.src}
        alt={alt}
        width={scene.width}
        height={scene.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        aria-hidden={alt ? undefined : true}
        className={className}
        style={style}
      />
    </picture>
  );
}
