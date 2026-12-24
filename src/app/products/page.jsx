import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductsBanner from "@/components/products/ProductsBanner";
import ProductCatalog from "@/components/products/ProductCatalog";
import CtaBanner from "@/components/sections/CtaBanner";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = pageMeta({
  title: `Products – ${siteConfig.name}`,
  description:
    "MS pipe, angle, patti and sheet, TMT sariya, stainless steel pipe, angle and sheet, and hardware items in Haldwani. Ask for today's rate on WhatsApp.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <Header active="/products" />
      <main className="flex-1">
        <ProductsBanner />
        <Suspense fallback={null}>
          <ProductCatalog />
        </Suspense>
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
