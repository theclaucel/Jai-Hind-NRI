import React from "react";
import { pageUrl } from "../links";

interface PhotoProps {
  // Path under public/ without the width or the extension, for example "images/tamil-nadu/madurai-meenakshi-temple"
  src: string;
  // The widths that exist for this photo (made by `npm run images` from source-images/)
  widths: number[];
  // How wide the photo is shown, so the browser can pick the smallest file that still looks sharp
  sizes?: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  imgRef?: (element: HTMLImageElement | null) => void;
}

// One photo in three formats: AVIF for most browsers, WebP for older ones, and the same WebP as the plain fallback.
// The picture tag takes no space of its own, so the classes go on the img as if it stood alone.
export default function Photo({ src, widths, sizes = "100vw", alt, className, loading = "lazy", fetchPriority, imgRef }: PhotoProps) {
  const candidates = (extension: string) =>
    widths.map((width) => `${pageUrl(`${src}-${width}.${extension}`)} ${width}w`).join(", ");
  const largest = Math.max(...widths);

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={candidates("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={candidates("webp")} sizes={sizes} />
      <img
        ref={imgRef}
        src={pageUrl(`${src}-${largest}.webp`)}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
}
