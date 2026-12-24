import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProjectsBanner from "@/components/projects/ProjectsBanner";
import ProjectStats from "@/components/projects/ProjectStats";
import WorkTabs from "@/components/projects/WorkTabs";
import FeaturedWork from "@/components/projects/FeaturedWork";
import ProcessSteps from "@/components/about/ProcessSteps";
import CtaBanner from "@/components/sections/CtaBanner";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = pageMeta({
  title: `Projects – ${siteConfig.name}`,
  description:
    "Photos and videos from Bharat Traders and Construction sites: houses, foundations, column sariya, steel sheds and more.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <Header active="/projects" />
      <main className="flex-1">
        <ProjectsBanner />
        <ProjectStats />
        <WorkTabs />
        <FeaturedWork />
        <ProcessSteps />
        <div className="pt-12">
          <CtaBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
