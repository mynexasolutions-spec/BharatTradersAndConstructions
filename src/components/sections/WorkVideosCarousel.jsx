"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import VideoCard from "@/components/ui/VideoCard";

const AUTOPLAY_MS = 3500;
const arrowCls =
  "grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-[0_10px_28px_-8px_rgba(17,24,39,0.45)] ring-1 ring-black/5 transition-all duration-200 hover:scale-105 hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:size-12";

/** Swipe row of videos. It slides by itself until the visitor touches it, uses the arrows or plays a video. */
export default function WorkVideosCarousel({ videos }) {
  const track = useRef(null);
  const taken = useRef(false); // the visitor is in control now
  const hovered = useRef(false);

  const move = useCallback((dir) => {
    const el = track.current;
    if (!el) return;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + dir * step;
    if (dir > 0 && el.scrollLeft >= max - 4) left = 0;
    if (dir < 0 && el.scrollLeft <= 4) left = max;
    el.scrollTo({ left, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    const io = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), { threshold: 0.4 });
    io.observe(track.current);
    const timer = setInterval(() => {
      if (onScreen && !taken.current && !hovered.current) move(1);
    }, AUTOPLAY_MS);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [move]);

  const take = () => {
    taken.current = true;
  };
  const arrow = (dir) => {
    take();
    move(dir);
  };

  return (
    <div>
      <ul
        ref={track}
        aria-label="Site videos"
        onPointerDown={take}
        onFocus={take}
        onMouseEnter={() => (hovered.current = true)}
        onMouseLeave={() => (hovered.current = false)}
        className="flex snap-x gap-4 overflow-x-auto px-4 pb-8 pt-4 scroll-pl-4 [scrollbar-width:none] sm:gap-6 sm:px-6 sm:scroll-pl-6 min-[1400px]:px-[calc((100%-1400px)/2+1.5rem)] min-[1400px]:scroll-pl-[calc((100%-1400px)/2+1.5rem)] [&::-webkit-scrollbar]:hidden"
      >
        {videos.map(({ id, ...video }) => (
          <li key={id} className="w-[62vw] max-w-68 shrink-0 snap-start sm:w-68">
            <VideoCard {...video} />
          </li>
        ))}
      </ul>
      <div className="flex justify-center gap-3">
        <button type="button" aria-label="Previous video" onClick={() => arrow(-1)} className={arrowCls}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" aria-label="Next video" onClick={() => arrow(1)} className={arrowCls}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
