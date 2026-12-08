"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  poster: string;
  title: string;
  sizes?: string;
  className?: string;
  /** Phone-shaped (9:16) video, such as a reel. */
  vertical?: boolean;
};

/**
 * A self-hosted video (Cloudinary) that behaves like the YouTube players on the site: a poster and a play button
 * until clicked, then the real <video> with sound and controls. Nothing of the ~19 MB file loads before the click.
 */
export function HeroVideo({ src, poster, title, sizes = "(min-width: 1024px) 520px, 100vw", className = "", vertical = false }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative ${vertical ? "aspect-[9/16]" : "aspect-video"} w-full overflow-hidden rounded-3xl bg-ink ${className}`}>
      {playing ? (
        <video
          className="absolute inset-0 h-full w-full bg-ink object-contain"
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          aria-label={title}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="focus-inset group absolute inset-0 block h-full w-full text-left"
          aria-label={`Play video: ${title}`}
        >
          <Image src={poster} preload alt="" fill sizes={sizes} className="zoom-media object-cover" />
          <span className="play-btn absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-teal shadow-xl">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" aria-hidden="true">
              <path fill="currentColor" d="M7 4.5v15l12-7.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
