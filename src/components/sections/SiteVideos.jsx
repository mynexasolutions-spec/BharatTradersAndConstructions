import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import WorkVideosCarousel from "@/components/sections/WorkVideosCarousel";
import { workVideos } from "@/data/videos";

/** Only upright videos fit this row; "View All Videos" opens every one. */
const videos = workVideos.filter((v) => !v.wide);

export default function SiteVideos() {
  return (
    <section id="site-videos" className="bg-white py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Site Videos"
          title="Watch Our Work"
          description="Houses, foundations, slab work and steel sheds. Swipe to see more, tap to play."
        />
      </Container>
      <Reveal delay={120} className="mt-4">
        <WorkVideosCarousel videos={videos} />
      </Reveal>
      <Container className="mt-8 text-center">
        <Button href="/projects#videos" className="px-8 py-3.5">
          View All Videos <ArrowRight className="size-4" aria-hidden />
        </Button>
      </Container>
    </section>
  );
}
