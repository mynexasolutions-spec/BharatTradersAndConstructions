/**
 * Photos of our site work. `width`/`height` are the real image sizes, so the gallery can show
 * every photo uncropped. To add a photo: put it in /public/images/work and add an item here.
 * `service` (optional) = slug from data/services.js, used for the "View service" link.
 */
export const workTags = ["Foundation", "Sariya & Columns", "Site Work"];

export const workItems = [
  {
    id: "footings",
    src: "/images/work/footings.jpg",
    width: 1000,
    height: 1340,
    title: "Column Footings Ready",
    tag: "Foundation",
    caption: "Rows of concrete footings with the column sariya standing in place.",
    service: "civil",
  },
  {
    id: "columns-tall",
    src: "/images/work/columns-tall.jpg",
    width: 1000,
    height: 1340,
    title: "Column Sariya Standing",
    tag: "Sariya & Columns",
    caption: "Tall column cages tied and standing, ready for the next stage.",
    service: "multistorey",
  },
  {
    id: "crane",
    src: "/images/work/crane.jpg",
    width: 1000,
    height: 1152,
    title: "Crane at Work",
    tag: "Site Work",
    caption: "A crane handling bundles of steel at the site.",
    service: "civil",
  },
  {
    id: "site-wide",
    src: "/images/work/site-wide.jpg",
    width: 1000,
    height: 942,
    title: "Building Site in Progress",
    tag: "Sariya & Columns",
    caption: "A wide view of the site with column steel across the full plot.",
    service: "multistorey",
  },
  {
    id: "footings-crew",
    src: "/images/work/footings-crew.jpg",
    width: 1000,
    height: 1529,
    title: "Our Workers on Site",
    tag: "Foundation",
    caption: "Workers checking the footings before the work moves up.",
    service: "civil",
  },
  {
    id: "rebar-unloading",
    src: "/images/work/rebar-unloading.jpg",
    width: 1000,
    height: 1340,
    title: "Sariya Reaching the Site",
    tag: "Site Work",
    caption: "Bundles of sariya being lifted and placed with a crane.",
    service: "civil",
  },
  {
    id: "columns-row",
    src: "/images/work/columns-row.jpg",
    width: 1000,
    height: 1780,
    title: "Row of Columns",
    tag: "Sariya & Columns",
    caption: "Column steel in a straight line along the plinth.",
    service: "multistorey",
  },
];
