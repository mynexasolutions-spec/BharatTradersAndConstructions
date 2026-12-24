import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutBanner from "@/components/about/AboutBanner";
import StatsStrip from "@/components/about/StatsStrip";
import StorySection from "@/components/about/StorySection";
import WhatWeSell from "@/components/about/WhatWeSell";
import WhyUs from "@/components/about/WhyUs";
import ProcessSteps from "@/components/about/ProcessSteps";
import Promises from "@/components/about/Promises";
import Faq from "@/components/about/Faq";
import OneTeamCompare from "@/components/about/OneTeamCompare";
import CtaBanner from "@/components/sections/CtaBanner";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = pageMeta({
  title: `About Us – ${siteConfig.name}`,
  description:
    "Bharat Traders and Construction, Anandpur, Haldwani. We sell MS and SS steel, sariya and hardware, and do all types of construction work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Header active="/about" />
      <main className="flex-1">
        <AboutBanner />
        <StatsStrip />
        <StorySection />
        <WhatWeSell />
        <WhyUs />
        <OneTeamCompare />
        <ProcessSteps />
        <Promises />
        <Faq />
        <div className="pt-4">
          <CtaBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
