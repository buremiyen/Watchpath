"use client";

const fallback = "/poster-fallback.svg";

export default function PosterImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={(event) => {
        const image = event.currentTarget;
        if (image.getAttribute("src") !== fallback) image.src = fallback;
      }}
    />
  );
}
