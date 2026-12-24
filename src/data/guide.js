/**
 * Helpful information for buyers. General knowledge about steel, not a stock or price list.
 * Weights are the standard nominal weights of TMT bars (kg per metre).
 */
const perMetre = [
  { size: 8, kg: 0.395, use: "Rings and slab" },
  { size: 10, kg: 0.617, use: "Slab" },
  { size: 12, kg: 0.888, use: "Beams and columns" },
  { size: 16, kg: 1.58, use: "Columns and beams" },
  { size: 20, kg: 2.47, use: "Heavy columns" },
  { size: 25, kg: 3.85, use: "Big buildings" },
];

/** A full bar is usually 12 metres (about 40 feet). */
export const BAR_LENGTH = 12;

export const sariyaWeights = perMetre.map((row) => ({ ...row, bar: row.kg * BAR_LENGTH }));

export const buyingTips = [
  {
    title: "Check the weight",
    text: "Steel is mostly sold by weight. Use the chart to check how much your bars should weigh.",
  },
  {
    title: "Pick the right SS grade",
    text: "SS 304 for kitchens, bathrooms and outdoor work. SS 202 for dry, indoor work at a lower cost.",
  },
  {
    title: "Keep steel off the ground",
    text: "Store sariya and pipe on wooden blocks and cover it, so rain and mud do not cause rust.",
  },
  {
    title: "Share the full list at once",
    text: "Send size, quantity and place together. You get one clear rate for everything.",
  },
];

/** "Good to know" points on each product page. Keyed by product slug (data/products.js). */
export const productTips = {
  "ms-pipe": [
    "Check the wall thickness, not only the outer size. A thicker pipe is heavier and stronger.",
    "Use primer and paint after welding, so the joints do not rust.",
    "Close the open ends of pipes used outside, so water does not stay inside.",
  ],
  "tmt-sariya": [
    "Light surface rust is normal. Avoid bars with deep rust or flakes coming off.",
    "Follow your engineer's drawing for the size and number of bars.",
    "Keep the bars covered and off the ground until they are used.",
  ],
  "ms-angle": [
    "Angle size is written as side x side x thickness, all in mm.",
    "For racks and trusses, tell us the load so the right thickness can be discussed.",
    "Apply primer before painting, mainly on the inner corner.",
  ],
  "ms-patti": [
    "Patti size is written as width x thickness, in mm.",
    "Thin patti is easier to bend for designs. Thick patti is better for clamps and supports.",
    "Clean the surface before welding for a stronger joint.",
  ],
  "ms-sheet": [
    "Sheet thickness is given in mm or gauge. A higher gauge number means a thinner sheet.",
    "Store sheets flat and dry, so they do not bend or rust.",
    "Large gate panels need a frame behind them to stay straight.",
  ],
  "ss-pipe": [
    "For open balconies and wet places, ask for SS 304.",
    "Clean with a soft cloth and mild soap. Do not use steel wool, it leaves scratches.",
    "Keep SS away from MS dust while cutting, or small rust marks can appear.",
  ],
  "ss-sheet": [
    "SS 304 suits kitchens and damp places. SS 202 suits dry, indoor use.",
    "Keep the plastic film on until the work is finished, to avoid scratches.",
    "Wipe along the lines of the finish, not across them.",
  ],
  "ss-angle": [
    "Good for tank stands and outdoor frames, where paint would peel off.",
    "Use stainless steel bolts with it. Plain bolts can rust and leave marks.",
    "Tell us both sides and the thickness when you ask for a rate.",
  ],
  hardware: [
    "Match the hinge size to the weight of the door or gate.",
    "For outdoor gates, choose fittings that resist rust.",
    "Carry a sample or send a photo on WhatsApp to get the same item.",
  ],
};
