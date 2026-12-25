export type Project = {
  id: string;
  name: string;
  location: string;
  region: string;
  sizes?: [number, number];
  coordinates?: [number, number];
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
    id: "blackbuck-residency", name: "Blackbuck Residency", location: "Dholera", region: "Dholera SIR, Gujarat",
    coordinates: [22.0343901, 71.9491776], budget: "bespoke", type: "Ultra luxury plotted development", image: "/images/landscape.webp",
    description: "Blackbuck Residency is presented as an ultra luxury plotted development on a 55-metre-wide road, at the Dholera SIR boundary. The brochure highlights its strategic location, premium positioning and distinctive concept and design.",
    tagline: "Redefining luxury. Redefining living.", status: "Ultra luxury development",
    highlights: [
      { title: "Prime road connectivity", description: "Strategically located on a 55-metre-wide road for convenient access and future connectivity.", icon: "road" },
      { title: "At the Dholera SIR boundary", description: "The brochure places the project at zero kilometres from the Dholera SIR boundary.", icon: "pin" },
      { title: "A premium development", description: "Presented in the brochure as one of the region’s largest and most premium luxury projects.", icon: "crown" },
      { title: "A distinctive concept and design", description: "A design concept intended to stand apart from other offerings in the market.", icon: "gem" },
    ],
    advantages: [
      { title: "ABCD Building", image: "/images/dholera-abcd-building-hd.webp", distance: "Dholera" },
      { title: "Dholera SIR", image: "/images/dholera-sir-map-hd.webp", distance: "At the boundary" },
      { title: "Dholera International Airport", image: "/images/dholera-international-airport-hd.webp", distance: "Regional infrastructure" },
      { title: "Sea Link", image: "/images/dholera-sea-link-hd.webp", distance: "Kalpasar vision" },
      { title: "Ahmedabad–Dholera Expressway", image: "/images/ahmedabad-dholera-expressway-hd.webp", distance: "Regional connectivity" },
      { title: "Blackbuck Sanctuary", image: "/images/blackbuck-sanctuary-hd.webp", distance: "Natural landmark" },
    ],
    infrastructure: { name: "The Kalpasar Project", eyebrow: "GUJARAT’S MEGA WATER PLAN", title: "Gujarat’s mega water plan", description: "The Kalpasar Project, also known as the Gulf of Khambhat Development Project, is described in the brochure as a mega-infrastructure initiative in Gujarat. The proposal is for a roughly 60–64 km dam across the Gulf of Khambhat, creating a large freshwater reservoir.", image: "/images/kalpasar-dam-hd.webp", mapImage: "/images/kalpasar-project-map-hd.webp", facts: [{ label: "Country", value: "India" }, { label: "Location", value: "Gulf of Khambhat, Gujarat" }, { label: "Proposed dam length", value: "Approximately 60–64 km" }, { label: "Construction start", value: "May 2028 (projected)" }, { label: "Opening target", value: "2035 (projected)" }, { label: "Construction cost", value: "₹1,33,246 crore" }, { label: "Owner", value: "Government of Gujarat" }, { label: "Operators", value: "Narmada, Water Resources, Water Supply and Kalpasar Department" }, { label: "Water storage capacity", value: "30–35 BCM" }, { label: "Coastal protection", value: "Approximately 250 km" }], benefits: ["Freshwater storage", "Irrigation support for over 10 lakh hectares", "Drinking and industrial water", "Salinity control", "Shorter highway travel distances", "Clean energy generation"] },
  },
];
