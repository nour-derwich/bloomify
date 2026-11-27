import { useCallback, type ComponentPropsWithoutRef } from "react";
import type { Picture } from "@/data/gallery";

export const BRONZE_FRAME = "linear-gradient(135deg,#d2b57c,#8a6d3b 45%,#c4a46a)";

/**
 * Painting image with a soft fade-in once decoded, so artwork settles in instead of popping.
 * Handles images already cached (load event fired before React attached the handler).
 */
export function ArtImage({
  picture,
  sizes,
  eager = false,
  className = "",
  ...rest
}: { picture: Picture; sizes?: string; eager?: boolean } & Omit<ComponentPropsWithoutRef<"img">, "src" | "alt">) {
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (!img) return;
    if (img.complete) img.dataset.loaded = "true";
  }, []);
  return (
    <picture>
      <source srcSet={picture.srcWebp} type="image/webp" sizes={sizes} />
      <img
        ref={ref}
        src={picture.src}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={(e) => (e.currentTarget.dataset.loaded = "true")}
        className={`block h-auto w-full opacity-0 transition-opacity duration-700 data-[loaded=true]:opacity-100 motion-reduce:transition-none ${className}`}
        {...rest}
      />
    </picture>
  );
}
