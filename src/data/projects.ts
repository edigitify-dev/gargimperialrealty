export type Project = {
  id: string;
  name: string;
  location: string;
  region: string;
  sizes: [number, number];
  budget: "essential" | "signature" | "bespoke";
  type: string;
  image: string;
  description: string;
  tagline: string;
  status: string;
  highlights: { title: string; description: string; icon: "road" | "pin" | "crown" | "gem" }[];
  advantages: { title: string; image: string; distance: string }[];
  infrastructure: { name: string; eyebrow: string; title: string; description: string; image: string; mapImage: string; facts: { label: string; value: string }[]; benefits: string[] };
};

// Illustrative, editable sample data. Replace with approved inventory before launch.
// Budget bands demonstrate filtering only and do not represent verified prices.
export const projects: Project[] = [
  {
    id: "imperial-greens", name: "Imperial Greens", location: "New Chandigarh", region: "Chandigarh region",
    sizes: [150, 250], budget: "essential", type: "Garden-side residential plots", image: "/images/landscape.webp",
    description: "A concept for a quieter everyday. Generous green edges and thoughtfully connected residential plots offer room to imagine a home of your own.",
    tagline: "A considered address, with room to grow.", status: "A considered vision",
    highlights: [
      { title: "A connected address", description: "Thoughtful access keeps everyday destinations within easy reach.", icon: "road" },
      { title: "A greener edge", description: "Landscape led planning creates a softer arrival and a calmer pace.", icon: "pin" },
      { title: "Room to make it yours", description: "Generous plot concepts leave space for a home shaped around you.", icon: "crown" },
      { title: "Designed with intention", description: "A cohesive vision brings streets, open space and homes together.", icon: "gem" },
    ],
    advantages: [
      { title: "Neighbourhood centre", image: "/images/hero.webp", distance: "A short drive" },
      { title: "Regional connection", image: "/images/aerial.webp", distance: "Convenient access" },
      { title: "Open green landscapes", image: "/images/landscape.webp", distance: "Close to home" },
      { title: "Everyday essentials", image: "/images/about-community.webp", distance: "Within the district" },
    ],
    infrastructure: { name: "The regional vision", eyebrow: "A PLACE IN MOTION", title: "A wider vision for what comes next", description: "A growing regional story can shape the way a place connects, creates opportunity and welcomes new ideas. Explore the context around this illustrative development concept.", image: "/images/masterplan.webp", mapImage: "/images/aerial.webp", facts: [{ label: "Setting", value: "New Chandigarh" }, { label: "Character", value: "Landscape led" }, { label: "Planning", value: "Illustrative concept" }, { label: "Outlook", value: "Made for possibility" }], benefits: ["A connected regional setting", "A landscape first point of view", "Space for a considered way of living"] },
  },
  {
    id: "the-imperial-enclave", name: "The Imperial Enclave", location: "Mohali", region: "Mohali region",
    sizes: [250, 500], budget: "signature", type: "Gated plotted community", image: "/images/hero.webp",
    description: "An illustrative gated community bringing considered architecture, open landscapes and well-planned residential streets into one cohesive vision.",
    tagline: "A private world, thoughtfully connected.", status: "A considered vision",
    highlights: [
      { title: "A connected address", description: "A considered setting brings regional routes and local life closer.", icon: "road" },
      { title: "A sense of arrival", description: "An imagined threshold sets the tone for a more personal place.", icon: "pin" },
      { title: "Space for a finer life", description: "A generous residential vision gives everyday moments room to unfold.", icon: "crown" },
      { title: "Distinctive by design", description: "Landscape and architecture come together in a cohesive story.", icon: "gem" },
    ],
    advantages: [
      { title: "Mohali city centre", image: "/images/hero.webp", distance: "A short drive" },
      { title: "Regional road network", image: "/images/aerial.webp", distance: "Connected with ease" },
      { title: "Green open spaces", image: "/images/landscape.webp", distance: "A natural retreat" },
      { title: "Community landmarks", image: "/images/about-community.webp", distance: "Close to home" },
    ],
    infrastructure: { name: "The connected region", eyebrow: "A PLACE IN MOTION", title: "Closer to a world of possibility", description: "The region around Mohali continues to evolve as a place to live, work and connect. This concept considers how a thoughtfully planned address can belong to that larger story.", image: "/images/masterplan.webp", mapImage: "/images/aerial.webp", facts: [{ label: "Setting", value: "Mohali" }, { label: "Character", value: "Gated community" }, { label: "Planning", value: "Illustrative concept" }, { label: "Outlook", value: "Made for possibility" }], benefits: ["A well connected regional setting", "A cohesive neighbourhood vision", "Space for a considered way of living"] },
  },
  {
    id: "imperial-meadows", name: "Imperial Meadows", location: "Panchkula", region: "Panchkula region",
    sizes: [350, 1000], budget: "bespoke", type: "Expansive residential plots", image: "/images/aerial.webp",
    description: "An expansive land concept with a landscape-first approach, generous plot proportions and the freedom to plan for what comes next.",
    tagline: "A more expansive idea of home.", status: "A considered vision",
    highlights: [
      { title: "Connected by design", description: "A forward looking location brings the wider region into view.", icon: "road" },
      { title: "A landscape first vision", description: "Green edges and open horizons shape a softer sense of place.", icon: "pin" },
      { title: "More room to imagine", description: "Expansive plot concepts make space for your own point of view.", icon: "crown" },
      { title: "A distinctive setting", description: "A thoughtful design language gives the neighbourhood its character.", icon: "gem" },
    ],
    advantages: [
      { title: "Panchkula landmarks", image: "/images/hero.webp", distance: "A short drive" },
      { title: "Regional expressway", image: "/images/aerial.webp", distance: "Connected with ease" },
      { title: "Natural landscapes", image: "/images/landscape.webp", distance: "At your doorstep" },
      { title: "Everyday conveniences", image: "/images/about-community.webp", distance: "Close to home" },
    ],
    infrastructure: { name: "The regional vision", eyebrow: "A PLACE IN MOTION", title: "A region with room to grow", description: "Panchkula offers a distinctive setting at the edge of the hills and the city. This illustrative concept takes inspiration from its open landscapes and evolving regional connections.", image: "/images/masterplan.webp", mapImage: "/images/aerial.webp", facts: [{ label: "Setting", value: "Panchkula" }, { label: "Character", value: "Expansive plots" }, { label: "Planning", value: "Illustrative concept" }, { label: "Outlook", value: "Made for possibility" }], benefits: ["A distinctive regional setting", "Landscape led planning", "A more expansive idea of home"] },
  },
];
