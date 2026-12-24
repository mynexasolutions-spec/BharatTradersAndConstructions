import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoCard from "@/components/ui/VideoCard";
import { siteConfig } from "@/data/site";
import { shopVideos } from "@/data/videos";

export default function ShopVideos() {
  return (
    <section id="videos" className="bg-surface py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Watch and Know"
            title="See What We Do"
            description="Two short videos in Hindi about our steel, hardware and construction work."
          />
          <Reveal from="left" className="mt-7">
            <Image
              src="/images/brand/signboard.jpg"
              alt={`${siteConfig.legalName} signboard with shop details`}
              width={1214}
              height={1214}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="w-full max-w-[34rem] rounded-3xl object-cover shadow-[0_16px_48px_-12px_rgba(17,24,39,0.4)]"
            />
          </Reveal>
        </div>
        {/* Phones: side by side until one is played, then full width so it is easy to watch */}
        <div className="grid grid-cols-2 gap-3 max-sm:has-[video[controls]]:grid-cols-1 max-sm:has-[video[controls]]:gap-6 sm:gap-6">
          {shopVideos.map((video, i) => (
            <Reveal key={video.src} from="zoom" delay={i * 120}>
              <VideoCard {...video} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
