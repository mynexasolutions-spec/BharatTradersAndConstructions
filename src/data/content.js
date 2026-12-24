import { HardHat, Layers, MapPin, ShieldCheck, Store } from "lucide-react";
import CoinStackIcon from "@/components/ui/CoinStackIcon";

export const trustItems = [
  { icon: Layers, lines: ["Iron, Steel", "& Hardware"] },
  { icon: ShieldCheck, lines: ["Trusted", "Brands"] },
  { icon: HardHat, lines: ["Experienced", "Workers"] },
  { icon: MapPin, lines: ["Based in", "Haldwani"] },
];

/**
 * Brands we deal in. Logos come from each company's own website and belong to that company.
 * `width`/`height` = real file size, `show` = width on screen in px (keeps the logos looking equally big).
 */
export const brands = [
  { name: "Apollo", items: "Pipe", logo: { src: "/images/partners/apollo.png", width: 480, height: 192, show: 140 } },
  { name: "Kamdhenu", items: "Pipe", logo: { src: "/images/partners/kamdhenu.png", width: 201, height: 78, show: 140 } },
  { name: "Surya", items: "Pipe", logo: { src: "/images/partners/surya.png", width: 193, height: 41, show: 124 } },
  { name: "Himalaya", items: "Angle, patti, sariya", logo: { src: "/images/partners/himalaya.png", width: 212, height: 102, show: 122 } },
  { name: "KVS", items: "Angle, patti, sariya", logo: { src: "/images/partners/kvs.png", width: 134, height: 81, show: 98 } },
  { name: "Jindal", items: "SS 304 & SS 202", logo: { src: "/images/partners/jindal.png", width: 184, height: 46, show: 136 } },
];

export const whyItems = [
  {
    icon: Store,
    lines: ["Everything in", "One Place"],
    text: "Pipe, angle, patti, sheet, sariya and hardware from one shop. No running around.",
  },
  {
    icon: ShieldCheck,
    lines: ["Strong", "Material"],
    text: "We deal in known names like Apollo, Kamdhenu, Surya, Himalaya, KVS and Jindal.",
  },
  {
    icon: HardHat,
    lines: ["Experienced", "Workers"],
    text: "Our construction work is done by workers who know the job, from footing to finish.",
  },
  {
    icon: CoinStackIcon,
    lines: ["Clear", "Rates"],
    text: "Send your list or plan on WhatsApp and get the rate before you decide.",
  },
];

/** Home page carousel – ids from data/projects.js. */
export const homeProjectIds = ["footings", "columns-tall", "crane", "site-wide", "rebar-unloading", "footings-crew"];

export const aboutPoints = [
  "MS and SS steel under one roof",
  "Hardware for every site",
  "All types of construction work",
  "Direct help on call and WhatsApp",
];

