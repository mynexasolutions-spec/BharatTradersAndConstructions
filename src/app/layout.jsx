import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import FloatingActions from "@/components/ui/FloatingActions";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { siteConfig } from "@/data/site";
import { businessJsonLd, siteUrl } from "@/lib/seo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteConfig.legalName} – Steel, Hardware & Construction in Haldwani`,
  description: siteConfig.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <SmoothScroll />
        <div aria-hidden className="scroll-progress" />
        {children}
        <FloatingActions />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: businessJsonLd() }} />
      </body>
    </html>
  );
}
