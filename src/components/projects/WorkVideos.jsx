import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoCard from "@/components/ui/VideoCard";
import { workVideos } from "@/data/videos";

export default function WorkVideos() {
  return (
    <section id="videos" className="scroll-mt-16 bg-linear-to-b from-surface to-white pb-16 pt-10 lg:scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Site Videos"
          title="Watch Our Work"
          description="Houses, foundations, slab work, steel sheds and gates. Tap a video to play it."
        />
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-4">
          {workVideos.map(({ id, ...video }, i) => (
            <Reveal
              key={id}
              from="zoom"
              delay={(i % 4) * 90}
              className={video.wide ? "col-span-2" : undefined}
            >
              <VideoCard {...video} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
