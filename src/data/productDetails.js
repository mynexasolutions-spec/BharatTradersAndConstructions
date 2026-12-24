/**
 * Short, easy-English copy for each product page. Keyed by product slug (data/products.js).
 * No sizes, weights or prices are listed on purpose – stock and rates change,
 * so visitors are asked to share their needs on WhatsApp.
 * `brands` = brands we deal in for that item (empty = not shown).
 */
export const productDetails = {
  "ms-pipe": {
    summary: "Mild steel pipes for gates, grills, sheds, railings and frames.",
    description:
      "MS (mild steel) pipe is one of the most used items in fabrication work. It is strong, easy to cut and easy to weld. It comes in round, square and rectangular shapes, so it suits gates, window grills, tin sheds, railings and furniture frames.",
    features: [
      "Round, square and rectangular shapes",
      "Easy to cut, bend and weld",
      "Good for gates, grills and sheds",
      "Known brands to choose from",
    ],
    material: "Mild steel (MS)",
    brands: ["Apollo", "Kamdhenu", "Surya"],
  },
  "tmt-sariya": {
    summary: "Strong TMT bars for slabs, beams, columns and foundations.",
    description:
      "TMT sariya is the steel inside RCC work. The ribs on the bar help it hold the concrete tightly, which gives strength to your foundation, columns, beams and slab. Tell us your building plan or the bar sizes you need and we will share the rate.",
    features: [
      "Ribs that grip the concrete well",
      "For foundation, column, beam and slab",
      "Bends without breaking easily",
      "For homes, shops and big buildings",
    ],
    material: "TMT steel",
    brands: ["Himalaya", "KVS"],
  },
  "ms-angle": {
    summary: "L-shaped steel for frames, supports, trusses and racks.",
    description:
      "MS angle has an L shape, which makes it stiff and good at holding load. Fabricators use it for door and gate frames, roof trusses, stands, racks and all kinds of supports. It can be welded or bolted.",
    features: [
      "L shape gives good stiffness",
      "Can be welded or bolted",
      "For frames, trusses, stands and racks",
      "Tell us the size you need",
    ],
    material: "Mild steel (MS)",
    brands: ["Himalaya", "KVS"],
  },
  "ms-patti": {
    summary: "Flat steel strips for grills, gates, clamps and general fabrication.",
    description:
      "MS patti, also called flat bar, is a long flat strip of steel. It is used to make window grills, gate designs, clamps, brackets and base supports. It is easy to bend, so it is a favourite for design work too.",
    features: [
      "Flat, straight and easy to work with",
      "Good for grills and gate designs",
      "Useful for clamps and brackets",
      "Tell us the width and thickness",
    ],
    material: "Mild steel (MS)",
    brands: ["Himalaya", "KVS"],
  },
  "ms-sheet": {
    summary: "Plain steel sheets for gates, doors, boxes and covers.",
    description:
      "MS sheet is a flat steel sheet used for gate panels, doors, shutters, boxes, tanks and machine covers. It can be cut, bent, drilled and welded to the shape you need, and it takes paint well.",
    features: [
      "Easy to cut, bend and weld",
      "For gates, doors, boxes and covers",
      "Takes primer and paint well",
      "Tell us the thickness you need",
    ],
    material: "Mild steel (MS)",
    brands: [],
  },
  "ss-pipe": {
    summary: "Shiny stainless steel pipes for railings, gates and kitchens.",
    description:
      "SS pipe gives a clean, shiny finish and stands up well to rust. It is a popular choice for stair and balcony railings, main gates, kitchen work and shop fittings. It does not need painting, only simple cleaning.",
    features: [
      "Bright, clean look",
      "Resists rust",
      "No painting needed",
      "For railings, gates and shop fittings",
    ],
    material: "Stainless steel (SS)",
    brands: [],
  },
  "ss-sheet": {
    summary: "Stainless steel sheets in SS 304 and SS 202.",
    description:
      "SS sheet is used for kitchen counters, doors, wall panels and shop fittings. We deal in Jindal SS 304 and SS 202. SS 304 is better where there is water or damp. SS 202 costs less and is good for dry, indoor use. Not sure which one you need? Ask us.",
    features: [
      "SS 304 and SS 202 grades",
      "Smooth surface that is easy to clean",
      "Resists rust and stains",
      "For kitchens, doors and panels",
    ],
    material: "Stainless steel (SS)",
    brands: ["Jindal"],
  },
  "ss-angle": {
    summary: "Stainless steel angles for frames and supports that resist rust.",
    description:
      "SS angle does the same job as MS angle, but it resists rust and needs no paint. Use it for kitchen stands, water tank stands, outdoor frames, brackets and edge protection.",
    features: [
      "Strong L shape",
      "Resists rust",
      "For stands, frames and brackets",
      "Clean finish with no paint",
    ],
    material: "Stainless steel (SS)",
    brands: [],
  },
  hardware: {
    summary: "Handles, hinges, nuts, bolts and other items for your site.",
    description:
      "Small items matter in every job. We deal in hardware for doors, gates, windows and fabrication work, so you can buy it along with your steel. Send us your list on WhatsApp and we will tell you what is available.",
    features: [
      "Door handles and hinges",
      "Nuts, bolts and washers",
      "For doors, gates and fabrication",
      "Send your full list in one message",
    ],
    material: "As per item",
    brands: [],
  },
};

/** Shown on every product page – what we need to give an exact price. */
export const orderChecklist = [
  { title: "Size", text: "Width, length and thickness you need." },
  { title: "Quantity", text: "Weight in kg, or number of pieces." },
  { title: "Brand or Grade", text: "Any brand or grade you prefer." },
  { title: "Your Place", text: "Your city or area, and when you need it." },
];
