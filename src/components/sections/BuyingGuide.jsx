import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SariyaChart from "@/components/ui/SariyaChart";
import SectionHeading from "@/components/ui/SectionHeading";
import { buyingTips } from "@/data/guide";

export default function BuyingGuide() {
  return (
    <section id="guide" className="py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Good to Know"
            title="Before You Buy Steel"
            description="A few simple points that help you buy the right material and avoid waste."
          />
          <dl className="mt-7">
            {buyingTips.map(({ title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="border-t border-neutral-200 py-4">
                <dt className="font-display text-lg font-bold text-ink">{title}</dt>
                <dd className="mt-1 text-base leading-relaxed text-ink/75">{text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal from="zoom">
          <SariyaChart />
        </Reveal>
      </Container>
    </section>
  );
}
