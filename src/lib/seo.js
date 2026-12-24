import { siteConfig } from "@/data/site";

/**
 * Full address of the live site. Set `url` in data/site.js once the domain is ready.
 * Until then the address Vercel gives the project is used, and localhost on this computer.
 */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (siteConfig.url || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/+$/, "");

/** Photo shown when a link is shared on WhatsApp, Facebook etc. */
const shareImage = {
  url: "/images/brand/share.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.legalName}, Haldwani`,
};

/** Title, description, canonical link and share preview for one page. */
export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.legalName,
      title,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}

/** Business details in the format Google reads (schema.org). Only facts that are on the site. */
export function businessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["HardwareStore", "GeneralContractor"],
    "@id": `${siteUrl}/#business`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    url: siteUrl,
    telephone: siteConfig.phone2 ? [siteConfig.phone, siteConfig.phone2] : siteConfig.phone,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    taxID: siteConfig.gstin,
    logo: `${siteUrl}/images/brand/logo-round.png`,
    image: `${siteUrl}${shareImage.url}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pempur Losyani, near Chauhan Niwas, Anandpur",
      addressLocality: "Haldwani",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
    areaServed: { "@type": "City", name: "Haldwani" },
  };
  // "<" is escaped so the text can never close the script tag
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
