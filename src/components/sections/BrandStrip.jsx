import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { brands } from "@/data/content";

/** Brands we deal in. Each logo belongs to its own company; we only show whose material we sell. */
export default function BrandStrip() {
  return (
    <section id="brands" className="py-14 lg:py-16">
      <Container>
        <SectionHeading eyebrow="Brands We Deal In" title="Names You Already Know" />
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {brands.map(({ name, items, logo }, i) => (
            <Reveal as="li" key={name} delay={i * 60}>
              <div className="h-full rounded-2xl border-b-4 border-brand bg-white px-3 py-4 text-center shadow-[0_8px_26px_-10px_rgba(20,24,35,0.22)] ring-1 ring-black/5">
                <div className="grid h-16 place-items-center">
                  <Image
                    src={logo.src}
                    alt={name}
                    width={logo.width}
                    height={logo.height}
                    unoptimized
                    className="h-auto max-w-full"
                    style={{ width: logo.show }}
                  />
                </div>
                <p className="mt-2 text-[13px] text-ink/65">{items}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-5 text-center text-sm text-ink/60">Please ask us for current stock and rates.</p>
      </Container>
    </section>
  );
}
