"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

type Video = { id: string; title: string };

type Props = {
  harper: { id: string; part: number }[];
  training: Video[];
};

const ease = [0.23, 1, 0.32, 1] as const;

// One player on the left; every episode button and list item plays in it instead of leaving for YouTube.
export function VideoHub({ harper, training }: Props) {
  const all: Video[] = [
    ...harper.map((h) => ({ id: h.id, title: `Mike with Steve Harper, part ${h.part}` })),
    ...training,
  ];
  const [active, setActive] = useState<Video>(all[0]);
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  function play(v: Video) {
    setActive(v);
    setPlaying(true);
    // On a phone the list sits below the player: bring the player back into view.
    const el = playerRef.current;
    if (el && el.getBoundingClientRect().top < 80) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const harperActive = harper.find((h) => h.id === active.id);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <div className="h-full rounded-[2rem] bg-white p-3 shadow-[var(--shadow-soft)]">
          <div ref={playerRef} className="relative aspect-video w-full scroll-mt-28 overflow-hidden rounded-[1.6rem] bg-ink">
            <AnimatePresence mode="wait" initial={false}>
              {playing ? (
                <motion.iframe
                  key={`play-${active.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0&modestbranding=1`}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <motion.button
                  key={`poster-${active.id}`}
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setPlaying(true)}
                  className="focus-inset group absolute inset-0 block h-full w-full"
                  aria-label={`Play video: ${active.title}`}
                >
                  <Image
                    src={`https://i.ytimg.com/vi/${active.id}/maxresdefault.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    // The Harper recordings have black bars baked into their thumbnails; zoom past them.
                    className={`zoom-media object-cover ${harperActive ? "scale-[1.36]" : ""}`}
                  />
                  <span className="play-btn absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-teal shadow-xl">
                    <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" aria-hidden="true">
                      <path fill="currentColor" d="M7 4.5v15l12-7.5z" />
                    </svg>
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <div className="p-5 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h3
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease }}
                className="text-2xl font-bold"
                aria-live="polite"
              >
                {harperActive ? "Podcast feature: Mike with Steve Harper" : active.title}
              </motion.h3>
            </AnimatePresence>
            <p className="mt-2 text-slate">
              {harperActive
                ? "A five-part interview series on building a listing business."
                : "A free training from the Friday call and coaching sessions."}
            </p>
            {/* Episode buttons belong to the Harper interview only. */}
            {harperActive ? (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Steve Harper interview episodes">
              {harper.map((ep) => {
                const on = ep.id === active.id;
                return (
                  <li key={ep.id}>
                    <button
                      type="button"
                      onClick={() => play({ id: ep.id, title: `Mike with Steve Harper, part ${ep.part}` })}
                      aria-pressed={on}
                      className={`chip h-11 rounded-full px-5 text-sm font-semibold ${
                        on ? "bg-teal-deep text-white" : "bg-cloud text-ink-soft"
                      }`}
                    >
                      Part {ep.part}
                    </button>
                  </li>
                );
              })}
            </ul>
            ) : null}
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-5">
        <div className="h-full rounded-[2rem] bg-white p-4 shadow-[var(--shadow-soft)] sm:p-6">
          <h3 className="px-2 text-xl font-bold">Podcast and free trainings</h3>
          <ul className="mt-3 space-y-1">
            {/* The interview as one entry; its parts are picked under the player. */}
            <li>
              <button
                type="button"
                onClick={() => play({ id: harper[0].id, title: "Mike with Steve Harper, part 1" })}
                aria-pressed={Boolean(harperActive)}
                className={`list-row group flex w-full items-center gap-4 rounded-2xl p-2 text-left ${harperActive ? "bg-teal-tint" : ""}`}
              >
                <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-cloud">
                  <Image src={`https://i.ytimg.com/vi/${harper[0].id}/mqdefault.jpg`} alt="" fill sizes="112px" className="zoom-media scale-[1.36] object-cover" />
                  {harperActive && playing ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/55 text-xs font-semibold text-white">Playing</span>
                  ) : null}
                </span>
                <span className={`flex-1 leading-snug ${harperActive ? "text-teal-deep" : ""}`}>
                  <span className="block font-medium">Podcast: Mike with Steve Harper</span>
                  <span className="block text-sm text-slate">5-part interview</span>
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${harperActive ? "bg-teal text-white" : "bg-cloud text-teal"}`}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4">
                    <path fill="currentColor" d="M7 4.5v15l12-7.5z" />
                  </svg>
                </span>
              </button>
            </li>
            {training.map((v) => {
              const on = v.id === active.id;
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => play(v)}
                    aria-pressed={on}
                    className={`list-row group flex w-full items-center gap-4 rounded-2xl p-2 text-left ${on ? "bg-teal-tint" : ""}`}
                  >
                    <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-cloud">
                      <Image src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" fill sizes="112px" className="zoom-media object-cover" />
                      {on && playing ? (
                        <span className="absolute inset-0 flex items-center justify-center bg-ink/55 text-xs font-semibold text-white">
                          Playing
                        </span>
                      ) : null}
                    </span>
                    <span className={`flex-1 font-medium leading-snug ${on ? "text-teal-deep" : ""}`}>{v.title}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${on ? "bg-teal text-white" : "bg-cloud text-teal"}`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4">
                        <path fill="currentColor" d="M7 4.5v15l12-7.5z" />
                      </svg>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
