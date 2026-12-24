"use client";

import { useEffect } from "react";

/** Higher = the page catches up with the wheel faster. */
const SPEED = 9;
/** Touchpads send many tiny steps and already glide on their own; only real mouse-wheel steps are softened. */
const MIN_WHEEL_STEP = 40;

/** True when something under the pointer (a text box, a list, a table) can scroll by itself in this direction. */
function scrollsItself(target, delta) {
  for (let el = target; el instanceof Element && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1) continue;
    if (!/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    const atEnd = delta > 0 ? el.scrollTop + el.clientHeight >= el.scrollHeight - 1 : el.scrollTop <= 0;
    if (!atEnd) return true;
  }
  return false;
}

/**
 * Soft mouse-wheel scrolling on laptops and desktops. Phones and tablets keep their own native scrolling,
 * and it stays off for people who ask their device for less motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let target = 0;
    let position = 0;
    let lastTime = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (time) => {
      // Something else moved the page (a link, the scrollbar, a new page): let it win.
      if (Math.abs(window.scrollY - position) > 2) return stop();

      const seconds = Math.min(Math.max(time - lastTime, 0) / 1000, 0.05);
      lastTime = time;
      position += (target - position) * (1 - Math.exp(-SPEED * seconds));
      const done = Math.abs(target - position) < 0.5;
      if (done) position = target;
      window.scrollTo({ top: position, behavior: "instant" });
      frame = done ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (event) => {
      const { deltaX, deltaY, deltaMode } = event;
      const lines = deltaMode === WheelEvent.DOM_DELTA_LINE;
      const delta = lines ? deltaY * 32 : deltaY;

      if (
        !allowed.matches ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.shiftKey ||
        deltaMode === WheelEvent.DOM_DELTA_PAGE ||
        Math.abs(deltaX) > Math.abs(deltaY) ||
        Math.abs(delta) < MIN_WHEEL_STEP ||
        document.body.style.overflow === "hidden" || // menu, search or photo viewer is open
        scrollsItself(event.target, delta)
      ) {
        stop();
        return;
      }

      event.preventDefault();
      if (!frame) {
        position = target = window.scrollY;
        lastTime = performance.now();
        frame = requestAnimationFrame(step);
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.min(Math.max(target + delta, 0), max);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    // A click or a key press takes over at once, so the glide never fights with a link or the arrow keys.
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      stop();
    };
  }, []);

  return null;
}
