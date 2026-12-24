"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Video card (`wide` = sideways video). A tap opens the video over the whole screen; the cross, Esc,
 * the phone's back button or a tap beside the video closes it. Nothing downloads until the visitor taps play.
 */
export default function VideoCard({ src, poster, title, wide = false }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const ratio = wide ? "848 / 478" : "478 / 850";

  const open = () => {
    setOpened(true);
    dialogRef.current.showModal();
    document.body.style.overflow = "hidden";
    // Browsers may refuse to start by themselves; the player controls are there in that case.
    videoRef.current.play().catch(() => {});
  };

  const onClose = () => {
    document.body.style.overflow = "";
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  // Leaving the page while a video is open must not leave the next page unable to scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) document.body.style.overflow = "";
    };
  }, []);

  return (
    <figure>
      <button
        type="button"
        onClick={open}
        aria-label={`Play video: ${title}`}
        className={cn(
          "group relative grid w-full cursor-pointer place-items-center overflow-hidden rounded-3xl bg-ink shadow-[0_16px_48px_-12px_rgba(17,24,39,0.45)] ring-1 ring-black/5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand",
          wide ? "aspect-[848/478]" : "aspect-[478/850]",
        )}
      >
        <Image
          src={poster}
          alt=""
          fill
          sizes={wide ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 340px, 62vw"}
          className="object-cover"
        />
        <span className="relative grid size-14 place-items-center rounded-full bg-brand text-ink shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 sm:size-18">
          <Play className="size-6 translate-x-0.5 fill-current sm:size-8" aria-hidden />
        </span>
      </button>
      <figcaption className="mt-3 text-center text-[15px] font-bold leading-snug text-ink">{title}</figcaption>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="fixed inset-0 h-dvh max-h-none w-screen max-w-none place-items-center overflow-hidden bg-black open:grid"
      >
        <button
          type="button"
          aria-label="Close video"
          onClick={() => dialogRef.current.close()}
          className="absolute right-3 top-3 z-10 grid size-12 cursor-pointer place-items-center rounded-full bg-black/70 text-white ring-2 ring-white/80 transition hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-6 sm:top-6 sm:size-14"
        >
          <X className="size-7" strokeWidth={2.5} aria-hidden />
        </button>
        {/* As big as the screen allows, never cropped */}
        <video
          ref={videoRef}
          src={src}
          poster={opened ? poster : undefined}
          preload="none"
          playsInline
          controls
          aria-label={title}
          style={{ aspectRatio: ratio, width: `min(100vw, calc(100dvh * ${ratio}))` }}
        />
      </dialog>
    </figure>
  );
}
