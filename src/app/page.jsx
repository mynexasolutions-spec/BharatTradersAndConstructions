import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Products from "@/components/sections/Products";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import BrandStrip from "@/components/sections/BrandStrip";
import BuyingGuide from "@/components/sections/BuyingGuide";
import Projects from "@/components/sections/Projects";
import SiteVideos from "@/components/sections/SiteVideos";
import ShopVideos from "@/components/sections/ShopVideos";
import About from "@/components/sections/About";
import CtaBanner from "@/components/sections/CtaBanner";
import { siteConfig } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `${siteConfig.legalName} – Steel, Hardware & Construction in Haldwani`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Products />
        <BrandStrip />
        <WhyChooseUs />
        <Services />
        <BuyingGuide />
        <Projects />
        <SiteVideos />
        <ShopVideos />
        <About />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
