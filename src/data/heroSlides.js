import { whatsappLink } from "@/lib/whatsapp";

/**
 * Home hero slides (auto-rotating). To add a slide: drop the photo in /public/images/banners and add an item.
 * Laptop/desktop photos should be 16:6 (e.g. 2048x768) – the hero keeps that shape on wide screens, so the whole photo shows even on 4K.
 * `mobileImage` is optional – a portrait photo used on phones; otherwise `image` is used everywhere
 * (`mobilePosition` then picks which part of the wide photo shows on a phone).
 * `mobileBg` = the colour at the very top of the phone photo, so it blends into the area behind the text.
 * `lines` = heading lines; the last line is shown in gold.
 */
export const heroSlides = [
  {
    id: "all-in-one",
    image: "/images/banners/home-hero-1.jpg",
    mobileImage: "/images/banners/home-hero-1-mobile.jpg",
    mobileBg: "#081834",
    badge: "Anandpur, Haldwani",
    lines: ["Iron, Steel and", "Hardware, All in", "One Place"],
    text: "MS pipe, angle, patti, sheet, sariya and stainless steel for your home, shop or site.",
    primary: { label: "See Products", href: "/products" },
    secondary: { label: "Chat on WhatsApp", href: whatsappLink("Hi, I want the rate for some material."), whatsapp: true },
  },
  {
    id: "construction",
    image: "/images/banners/home-hero-2.jpg",
    mobileImage: "/images/banners/home-hero-2-mobile.jpg",
    mobileBg: "#081834",
    badge: "All Types of Construction",
    lines: ["Your Dream,", "Our Construction"],
    text: "Homes, shops, sheds, roads and boundary walls, built by experienced workers.",
    primary: { label: "Our Services", href: "/services" },
    secondary: { label: "Get a Free Quote", href: "/contact" },
  },
  {
    id: "stainless",
    image: "/images/banners/home-hero-3.jpg",
    mobileImage: "/images/banners/home-hero-3-mobile.jpg",
    mobileBg: "#081834",
    badge: "Stainless Steel",
    lines: ["SS Pipe, Sheet", "and Angle With a", "Clean Finish"],
    text: "Stainless steel for railings, gates and kitchens. Jindal SS 304 and SS 202 sheets.",
    primary: { label: "View SS Range", href: "/products?category=Stainless%20Steel#catalog" },
    secondary: { label: "Get a Free Quote", href: "/contact" },
  },
  {
    id: "fabrication",
    image: "/images/banners/home-hero-4.jpg",
    mobileImage: "/images/banners/home-hero-4-mobile.jpg",
    mobileBg: "#081834",
    badge: "For Fabricators and Builders",
    lines: ["Strong Material,", "Service You", "Can Trust"],
    text: "Angle, patti, sheet and hardware for gates, grills, sheds and frames. Send your list and get the rate.",
    primary: { label: "View Products", href: "/products" },
    secondary: { label: "Send Your List", href: whatsappLink("Hi, here is my material list. Please share the rate."), whatsapp: true },
  },
];
