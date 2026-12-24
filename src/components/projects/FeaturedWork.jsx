import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { workItems } from "@/data/projects";
import { whatsappLink } from "@/lib/whatsapp";

const photo = workItems.find((w) => w.id === "footings-crew");

const points = [
  "The ground is dug and levelled first",
  "Sariya is tied and set for every column",
  "Concrete footings are made to carry the load",
  "Then the columns and floors go up",
];

export default function FeaturedWork() {
  return (
    <section className="py-16">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left" className="relative">
          <span aria-hidden className="absolute -bottom-4 -left-4 size-28 rounded-3xl bg-brand" />
          <div className="relative overflow-hidden rounded-3xl shadow-[0_16px_48px_-12px_rgba(17,24,39,0.4)] ring-1 ring-black/5">
            <Image
              src={photo.src}
              alt={photo.title}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="max-h-[34rem] w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-4 py-1.5 text-sm font-bold text-white backdrop-blur-sm">
              Featured Work
            </span>
          </div>
        </Reveal>

        <Reveal from="right">
          <SectionHeading
            align="left"
            eyebrow="How a Building Starts"
            title="A Strong Building Starts With a Strong Base"
          />
          <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            This photo shows column footings at a site. This part is hidden once the building is ready,
            but it holds up everything above it.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base font-medium text-ink">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-ink">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services#civil"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-bold text-ink shadow-[0_8px_20px_-6px_rgba(190,133,40,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              See Civil Work <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={whatsappLink("Hi, I want to start construction on my plot. Please share details and price.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,211,102,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1fb957]"
            >
              <WhatsAppIcon className="size-5" /> Get a Quote
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
