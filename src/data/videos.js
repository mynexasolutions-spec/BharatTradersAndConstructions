/** Shop videos (upright phone shape). Files are in /public/videos; `poster` is the picture shown before playing. */
export const shopVideos = [
  {
    src: "/videos/steel-and-construction.mp4",
    poster: "/videos/steel-and-construction.jpg",
    title: "Iron, Steel, Hardware and Construction",
  },
  {
    src: "/videos/everything-for-your-home.mp4",
    poster: "/videos/everything-for-your-home.jpg",
    title: "Material and Building Work for Your Home",
  },
];

/**
 * Videos from our sites (no sound). Files are in /public/videos/work: `<id>.mp4` and `<id>.jpg` (picture shown before playing).
 * `wide: true` = the phone was held sideways.
 */
export const workVideos = [
  { id: "house-balconies", title: "House With Balconies" },
  { id: "house-terrace", title: "House With Terrace Railing" },
  { id: "house-being-built", title: "House Being Built" },
  { id: "foundation", title: "Foundation and Footings" },
  { id: "slab-concrete", title: "Concrete Work on the Slab" },
  { id: "columns-site", title: "Columns Standing at the Site" },
  { id: "shed-railing", title: "Shed and Railing" },
  { id: "glass-roof", title: "Glass Roof on a Steel Frame" },
  { id: "steel-gate", title: "Steel Gate and Glass Shed", wide: true },
  { id: "night-welding", title: "Welding Work at Night", wide: true },
].map((v) => ({ ...v, src: `/videos/work/${v.id}.mp4`, poster: `/videos/work/${v.id}.jpg` }));
