import { products } from "@/data/products";
import { siteUrl } from "@/lib/seo";

const pages = ["", "/products", "/services", "/projects", "/about", "/contact"];

export default function sitemap() {
  return [...pages, ...products.map(({ slug }) => `/products/${slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
