import { Eye, Handshake, HardHat, MapPin, ShieldCheck, Store, Target, Wallet, Wrench } from "lucide-react";

export const storyPoints = [
  "MS and stainless steel, sariya and hardware in one shop",
  "Known brands, so you know what you are buying",
  "Construction work by experienced workers",
];

/** Product groups. `slugs` must match slugs in data/products.js; icons are in lib/categoryIcons.js. */
export const categories = [
  {
    title: "MS Steel",
    text: "Mild steel for gates, grills, sheds and frames.",
    image: "/images/products/ms-pipe.jpg",
    slugs: ["ms-pipe", "ms-angle", "ms-patti", "ms-sheet"],
  },
  {
    title: "TMT Sariya",
    text: "Strong bars for foundation, columns and slab.",
    image: "/images/products/tmt-sariya.jpg",
    slugs: ["tmt-sariya"],
  },
  {
    title: "Stainless Steel",
    text: "Shiny, rust-resistant steel for railings and kitchens.",
    image: "/images/products/ss-pipe.jpg",
    slugs: ["ss-pipe", "ss-angle", "ss-sheet"],
  },
  {
    title: "Hardware",
    text: "Handles, hinges, nuts, bolts and more.",
    image: "/images/products/hardware.jpg",
    slugs: ["hardware"],
  },
];

export const whyUs = [
  {
    icon: Store,
    title: "One Stop Shop",
    text: "Buy your steel, sariya and hardware here, and get the construction done by us too.",
  },
  {
    icon: ShieldCheck,
    title: "Known Brands",
    text: "Apollo, Kamdhenu, Surya, Himalaya, KVS and Jindal. Names that people already trust.",
  },
  {
    icon: HardHat,
    title: "Experienced Workers",
    text: "Our team knows site work well, from digging the foundation to the last coat of plaster.",
  },
  {
    icon: Wallet,
    title: "Clear Rates",
    text: "Ask for the rate first. You will know the price before you place the order.",
  },
  {
    icon: Wrench,
    title: "For Every Job",
    text: "Home owner, fabricator or contractor – small list or big list, we will help you.",
  },
  {
    icon: MapPin,
    title: "Close to You",
    text: "We are in Anandpur, Haldwani. Visit the shop, see the material and then decide.",
  },
];

export const steps = [
  {
    title: "Tell Us What You Need",
    text: "Call or message us on WhatsApp. Send your material list or tell us about your building work.",
  },
  {
    title: "Get the Rate",
    text: "We check the size, quantity and brand and share a clear rate with you.",
  },
  {
    title: "Confirm the Order",
    text: "Happy with the rate? Confirm the material, or fix a date to start the site work.",
  },
  {
    title: "Material or Work Begins",
    text: "Collect your material, or our team starts the construction work at your site.",
  },
];

export const promises = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To make it easy for people in and around Haldwani to buy good steel and build with confidence.",
  },
  {
    icon: Handshake,
    title: "Our Promise",
    text: "Strong material, honest talk and service you can count on. If you have a doubt, just ask us.",
  },
  {
    icon: Eye,
    title: "Our Goal",
    text: "To be the first name people think of for steel, hardware and construction in our area.",
  },
];

export const faqs = [
  {
    q: "What do you sell?",
    a: "We deal in MS pipe, angle, patti and sheet, TMT sariya, stainless steel pipe, angle and sheet, and hardware items.",
  },
  {
    q: "Do you also do construction work?",
    a: "Yes. We do all types of construction work: homes, shops, multistorey buildings, industrial sheds, roads, boundary walls, renovation and civil work.",
  },
  {
    q: "How can I get today's rate?",
    a: "Steel rates change often, so we do not list them on the website. Message us on WhatsApp or call us with the item, size and quantity, and we will tell you the current rate.",
  },
  {
    q: "Which brands do you deal in?",
    a: "Apollo, Kamdhenu and Surya for pipes, Himalaya and KVS for angle, patti and sariya, and Jindal for stainless steel (SS 304 and SS 202). Please ask us what is in stock.",
  },
  {
    q: "What is the difference between SS 304 and SS 202?",
    a: "Both are stainless steel. SS 304 resists rust better, so it is good for kitchens, bathrooms and outdoor use. SS 202 costs less and works well for dry, indoor use.",
  },
  {
    q: "Where is your shop?",
    a: "We are at Pempur Losyani, near Chauhan Niwas, Anandpur, Haldwani, Nainital. Call us if you need help finding the place.",
  },
];

/** "One team vs many" table on the About page. */
export const compareRows = [
  { what: "Buying material", us: "Steel, sariya and hardware in one shop", others: "A different shop for each item" },
  { what: "Site work", us: "Our own team can do the work", others: "You find and manage workers yourself" },
  { what: "Who to call", us: "One number for everything", others: "Many people to follow up with" },
  { what: "Getting a rate", us: "One list, one quote", others: "Many quotes to collect and compare" },
];

/** Big frame in "Who We Are". */
export const storyMainImages = [
  { src: "/images/brand/signboard.jpg", alt: "Bharat Traders and Construction signboard with shop details" },
];

/** Small frame: our material. */
export const storySideImages = [
  { src: "/images/products/tmt-sariya.jpg", alt: "TMT sariya" },
  { src: "/images/products/ss-pipe.jpg", alt: "Stainless steel pipes" },
  { src: "/images/services/residential.jpg", alt: "House under construction" },
  { src: "/images/products/hardware.jpg", alt: "Hardware items" },
];
