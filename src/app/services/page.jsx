import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServicesBanner from "@/components/services/ServicesBanner";
import ServiceSection from "@/components/services/ServiceSection";
import QuickGuide from "@/components/services/QuickGuide";
import CtaBanner from "@/components/sections/CtaBanner";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = pageMeta({
  title: `Construction Services – ${siteConfig.name}`,
  description:
    "All types of construction work in Haldwani: homes, shops, multistorey buildings, industrial sheds, roads, boundary walls, renovation and civil work.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Header active="/services" />
      <main className="flex-1">
        <ServicesBanner />
        {services.map((service, i) => (
          <ServiceSection key={service.slug} service={service} index={i} />
        ))}
        <QuickGuide />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
