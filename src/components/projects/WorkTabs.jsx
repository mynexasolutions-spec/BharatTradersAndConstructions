"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Images, Play } from "lucide-react";
import Container from "@/components/ui/Container";
import WorkGallery from "@/components/projects/WorkGallery";
import WorkVideos from "@/components/projects/WorkVideos";
import { workItems } from "@/data/projects";
import { workVideos } from "@/data/videos";
import { cn } from "@/lib/cn";

const TAB_EVENT = "worktab";

const subscribe = (onChange) => {
  const events = ["hashchange", "popstate", TAB_EVENT];
  events.forEach((e) => window.addEventListener(e, onChange));
  return () => events.forEach((e) => window.removeEventListener(e, onChange));
};
const videosInUrl = () => window.location.hash === "#videos";

const tabs = [
  { id: "gallery", label: "Photos", icon: Images, count: workItems.length },
  { id: "videos", label: "Videos", icon: Play, count: workVideos.length },
];

/** Photos | Videos switch. The open tab lives in the URL (#videos), so any link can open the videos directly. */
export default function WorkTabs() {
  const ref = useRef(null);
  const active = useSyncExternalStore(subscribe, videosInUrl, () => false) ? "videos" : "gallery";

  // Arriving through a link (#gallery or #videos): the tab may have been hidden a moment ago, so scroll there ourselves.
  useEffect(() => {
    const go = () => {
      if (tabs.some((t) => `#${t.id}` === window.location.hash)) {
        requestAnimationFrame(() => ref.current?.scrollIntoView());
      }
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  useEffect(() => {
    if (active === "gallery") ref.current?.querySelectorAll("dialog[open]").forEach((d) => d.close());
  }, [active]);

  const show = (id) => {
    window.history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new Event(TAB_EVENT));
  };

  return (
    <div ref={ref} className="scroll-mt-16 bg-surface pt-10 lg:scroll-mt-20 lg:pt-12">
      <Container className="relative z-10">
        <div
          role="group"
          aria-label="Show photos or videos"
          className="mx-auto grid max-w-md grid-cols-2 gap-1.5 rounded-2xl bg-white p-1.5 shadow-[0_10px_30px_-12px_rgba(17,24,39,0.3)] ring-1 ring-black/5"
        >
          {tabs.map((t) => {
            const on = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => show(t.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-bold text-ink transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-lg",
                  on ? "bg-brand" : "hover:bg-neutral-100",
                )}
              >
                <t.icon className="size-5" aria-hidden />
                {t.label}
                <span className="text-sm font-bold text-ink/70">{t.count}</span>
              </button>
            );
          })}
        </div>
      </Container>
      <div hidden={active !== "gallery"}>
        <WorkGallery />
      </div>
      <div hidden={active !== "videos"}>
        <WorkVideos />
      </div>
    </div>
  );
}
