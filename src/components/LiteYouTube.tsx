"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  id: string;
  title: string;
  /** Use the higher-resolution thumbnail for large players. */
  large?: boolean;
  /** Zoom past black bars baked into some recordings' thumbnails. */
  cropLetterbox?: boolean;
  sizes?: string;
  className?: string;
  /** Local poster to show instead of YouTube's thumbnail. */
  poster?: string;
  /** Load the poster eagerly (above the fold). */
  preload?: boolean;
};

// Thumbnail until click, then the real player. Keeps YouTube's ~1MB of JS off first load.
export function LiteYouTube({ id, title, large, cropLetterbox, sizes = "(min-width: 1024px) 33vw, 100vw", className = "", poster, preload }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-3xl bg-ink ${className}`}>
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="focus-inset group absolute inset-0 block h-full w-full text-left"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={poster ?? `https://i.ytimg.com/vi/${id}/${large ? "maxresdefault" : "hqdefault"}.jpg`}
            preload={preload}
            alt=""
            fill
            sizes={sizes}
            className={`zoom-media object-cover ${cropLetterbox ? "scale-[1.36]" : ""}`}
          />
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
