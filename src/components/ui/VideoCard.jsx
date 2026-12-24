"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

/** Upright video. Nothing downloads until the visitor taps play, and only one video plays at a time. */
export default function VideoCard({ src, poster, title }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  // On phones the pair switches to one big video each (see ShopVideos), so bring the tapped one back into view.
  useEffect(() => {
    if (started && window.innerWidth < 640) ref.current?.scrollIntoView({ block: "center" });
  }, [started]);

  const start = () => {
    setStarted(true);
    // Browsers may refuse to start by themselves; the normal player controls are there in that case.
    ref.current?.play().catch(() => {});
    ref.current?.focus({ preventScroll: true });
  };

  const pauseOthers = () => {
    setStarted(true);
    document.querySelectorAll("video").forEach((v) => v !== ref.current && v.pause());
  };

  return (
    <figure>
      <div className="relative aspect-[478/850] overflow-hidden rounded-3xl bg-ink shadow-[0_16px_48px_-12px_rgba(17,24,39,0.45)] ring-1 ring-black/5">
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          playsInline
          controls={started}
          aria-label={title}
          onPlay={pauseOthers}
          className="size-full"
        />
        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 grid cursor-pointer place-items-center rounded-3xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand"
          >
            <span className="grid size-14 place-items-center rounded-full bg-brand text-ink shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 sm:size-18">
              <Play className="size-6 translate-x-0.5 fill-current sm:size-8" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-center text-[15px] font-bold leading-snug text-ink">{title}</figcaption>
    </figure>
  );
}
