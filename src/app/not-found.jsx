import Link from "next/link";
import { ArrowRight, HardHat, Home, Package, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = {
  title: `Page not found – ${siteConfig.name}`,
  robots: { index: false },
};

const links = [
  { icon: Package, label: "Steel & Hardware", href: "/products" },
  { icon: HardHat, label: "Construction Services", href: "/services" },
  { icon: Phone, label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <>
      <Header active="" />
      <main className="relative isolate flex flex-1 items-center overflow-hidden bg-linear-to-br from-[#071a35] via-[#0d2447] to-[#17376b] py-16 text-white sm:py-24">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
        />
        {/* hazard tape, like on a building site */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-3 [background:repeating-linear-gradient(-45deg,#d9a241_0_18px,#071a35_18px_36px)]"
        />

        <Container className="text-center">
          <p aria-hidden className="fade-up font-display text-[7rem] font-bold leading-none tracking-tight text-brand sm:text-[12rem]">
            404
          </p>
          <h1 className="fade-up mt-2 font-display text-3xl font-bold sm:text-5xl" style={{ "--d": "100ms" }}>
            This page is not built yet
          </h1>
          <p className="fade-up mx-auto mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg" style={{ "--d": "200ms" }}>
            The link may be old or typed wrong. Go back home, or message us and we will help you find it.
          </p>

          <div className="fade-up mt-8 flex flex-wrap justify-center gap-3" style={{ "--d": "300ms" }}>
            <Button href="/">
              <Home className="size-5" aria-hidden /> Go to Home
            </Button>
            <Button href={whatsappLink("Hi, I could not find a page on your website. Please help.")} variant="ghost">
              <WhatsAppIcon className="size-5" /> Ask on WhatsApp
            </Button>
          </div>

          <ul className="fade-up mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3" style={{ "--d": "400ms" }}>
            {links.map(({ icon: Icon, label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 text-left text-[15px] font-bold ring-1 ring-white/15 transition-colors hover:bg-white/10 hover:ring-brand/60"
                >
                  <Icon className="size-6 shrink-0 text-brand" strokeWidth={1.7} aria-hidden />
                  <span className="flex-1">{label}</span>
                  <ArrowRight className="size-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Footer />
    </>
  );
}
