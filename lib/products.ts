import type { ProductId } from "./data";

/**
 * The individual products Zebu stocks, backed by real product posters
 * and studio photos in public/images/.
 */
export type ProductSlug =
  | "hollow-shaft"
  | "automatic-pulley"
  | "ball-joint"
  | "oil-filter"
  | "fuel-filter"
  | "air-filter"
  | "oil-pump"
  | "fuel-pump"
  | "shock-absorber"
  | "differential-assembly"
  | "truck-bearing"
  | "transmission-gears"
  | "differential-gears"
  | "cab-tilt-pump"
  | "engine-spare-parts"
  | "front-bumper-grille"
  | "suspension-bracket"
  | "ac-compressor"
  | "brake-chamber"
  | "gear-shift-lever"
  | "connecting-rod"
  | "hydraulic-control-valve";

export type Product = {
  slug: ProductSlug;
  name: string;
  family: ProductId;
  /** Primary product image path under /images/. */
  image: string;
  /** Optional multi-angle gallery paths under /images/. */
  gallery?: string[];
  /** Brand printed on the product or its box. */
  brand?: string;
  /** Part numbers visible on the product or box. */
  partNumbers?: string[];
  tagline: string;
  description: string;
  highlights: string[];
};

export const heroIntroImage = "/images/company-intro.png";

export const familyFallbackImage: Record<ProductId, string> = {
  engine: "/images/engine-spare-parts.png",
  filters: "/images/oil-filter.png",
  clutch: "/images/hydraulic-control-valve-1.png",
  transmission: "/images/transmission-gears.png",
  brakes: "/images/brake-chamber.png",
  axle: "/images/differential-assembly.png",
  suspension: "/images/shock-absorber.png",
  cooling: "/images/ac-compressor.png",
  electrical: "/images/engine-spare-parts.png",
  cabin: "/images/front-bumper-grille.png",
};

export const catalogue: Product[] = [
  {
    slug: "oil-filter",
    name: "Oil filters",
    family: "filters",
    image: "/images/oil-filter.png",
    brand: "Weichai",
    partNumbers: ["1000428205", "612630010239", "612600070299"],
    tagline: "Clean oil. Stronger engine.",
    description: "Protect your engine with quality oil filtration solutions.",
    highlights: ["Engine protection", "High filtration", "Longer engine life"],
  },
  {
    slug: "fuel-filter",
    name: "Fuel filters",
    family: "filters",
    image: "/images/fuel-filter.png",
    brand: "Weichai",
    partNumbers: ["612630080205", "612600081334"],
    tagline: "Clean fuel. Better performance.",
    description: "Help protect your engine from fuel contaminants with reliable fuel filters.",
    highlights: ["Clean fuel supply", "Engine protection", "Longer service life"],
  },
  {
    slug: "air-filter",
    name: "Air filters",
    family: "filters",
    image: "/images/air-filter.png",
    brand: "Primal",
    tagline: "Clean air. Stronger engine.",
    description: "High-quality air filters for Sinotruk trucks.",
    highlights: ["Enhanced airflow", "Engine protection", "Long service life"],
  },
  {
    slug: "automatic-pulley",
    name: "Automatic pulley",
    family: "engine",
    image: "/images/automatic-pulley.png",
    brand: "Primal",
    partNumbers: ["PR1025"],
    tagline: "Reliable belt tension for superior performance.",
    description: "An automatic belt tensioner pulley that keeps the drive belt at the right tension.",
    highlights: ["Reliable belt tension", "Superior performance"],
  },
  {
    slug: "oil-pump",
    name: "Oil pump",
    family: "engine",
    image: "/images/oil-pump.png",
    tagline: "Reliable components for optimal truck performance.",
    description: "Reliable components for optimal truck performance and longer service life.",
    highlights: ["High quality", "Reliable performance", "Longer service life"],
  },
  {
    slug: "fuel-pump",
    name: "Fuel pump (injection pump)",
    family: "engine",
    image: "/images/fuel-pump.png",
    brand: "WABCO",
    tagline: "Smooth fuel supply, optimal engine performance.",
    description: "Ensure smooth fuel supply and optimal engine performance.",
    highlights: ["Durable and reliable", "Perfect fit for Sinotruk", "Boosts engine performance"],
  },
  {
    slug: "engine-spare-parts",
    name: "Engine spare parts",
    family: "engine",
    image: "/images/engine-spare-parts.png",
    tagline: "Power your performance.",
    description:
      "Quality engine components for dependable performance and durability: pistons, camshafts, rings, pins and more.",
    highlights: ["Dependable performance", "Durable components"],
  },
  {
    slug: "connecting-rod",
    name: "Connecting rod",
    family: "engine",
    image: "/images/connecting-rod-1.png",
    gallery: ["/images/connecting-rod-1.png", "/images/connecting-rod-2.png"],
    partNumbers: ["D991"],
    tagline: "Forged strength for heavy-duty compression.",
    description: "Precision-machined forged steel connecting rod with bronze wrist-pin bushing.",
    highlights: ["Forged alloy steel", "Precision bearing bore", "Heavy-load durability"],
  },
  {
    slug: "hollow-shaft",
    name: "Hollow shaft with nut",
    family: "transmission",
    image: "/images/hollow-shaft.png",
    brand: "Primal",
    tagline: "Precision and durability for reliable performance.",
    description: "A splined hollow shaft supplied with its nut.",
    highlights: ["Precision", "Durability", "Reliable performance"],
  },
  {
    slug: "transmission-gears",
    name: "Transmission gears",
    family: "transmission",
    image: "/images/transmission-gears.png",
    tagline: "Precision. Strength. Long service life.",
    description: "Precision-machined helical gears for the gearbox.",
    highlights: ["High durability", "Precision machining", "Reliable performance"],
  },
  {
    slug: "gear-shift-lever",
    name: "Gear shift lever assembly",
    family: "transmission",
    image: "/images/gear-shift-lever.png",
    tagline: "Crisp, positive gear selection.",
    description: "Complete cab gear shift control tower with dust boot and range selector.",
    highlights: ["Smooth shifting", "Sealed dust boot", "Direct cabin fitment"],
  },
  {
    slug: "hydraulic-control-valve",
    name: "PTO & hydraulic control valve",
    family: "clutch",
    image: "/images/hydraulic-control-valve-1.png",
    gallery: [
      "/images/hydraulic-control-valve-1.png",
      "/images/hydraulic-control-valve-2.png",
      "/images/hydraulic-control-valve-3.png",
    ],
    brand: "FUBIK",
    tagline: "Reliable hydraulic and PTO engagement.",
    description: "Heavy-duty cast control valve assembly for power take-off and hydraulic actuation.",
    highlights: ["High-pressure cast body", "Precision valve spool", "Leak-free ports"],
  },
  {
    slug: "brake-chamber",
    name: "Air brake chamber & valve",
    family: "brakes",
    image: "/images/brake-chamber.png",
    tagline: "Dependable stopping power under full load.",
    description: "Heavy-duty air brake actuator and relay valve assembly with brass fittings.",
    highlights: ["Consistent braking pressure", "Corrosion-resistant housing", "Direct Sinotruk fit"],
  },
  {
    slug: "differential-assembly",
    name: "Differential assembly",
    family: "axle",
    image: "/images/differential-assembly.png",
    brand: "Primal",
    tagline: "Precision-engineered for smooth power transmission.",
    description: "Precision-engineered for smooth power transmission, reliability and long service life.",
    highlights: ["High durability", "Reliable performance", "Long service life"],
  },
  {
    slug: "differential-gears",
    name: "Differential gears",
    family: "axle",
    image: "/images/differential-gears.png",
    tagline: "Strength. Precision. Long service life.",
    description: "Bevel gears for the differential.",
    highlights: ["High durability", "Precision manufacturing", "Reliable performance"],
  },
  {
    slug: "truck-bearing",
    name: "Truck bearing",
    family: "axle",
    image: "/images/truck-bearing.png",
    brand: "ZWZ",
    partNumbers: ["350212X2"],
    tagline: "Reliable rotation. Longer service life.",
    description: "A tapered roller bearing for smooth, stable rotation.",
    highlights: ["Smooth and stable performance", "High durability", "Precision fit"],
  },
  {
    slug: "ball-joint",
    name: "Ball joint",
    family: "suspension",
    image: "/images/ball-joint.png",
    brand: "Primal",
    tagline: "Reliable connection for smoother performance.",
    description: "A ball joint for dependable steering and suspension connections.",
    highlights: ["Reliable connection", "Smoother performance"],
  },
  {
    slug: "shock-absorber",
    name: "Shock absorber",
    family: "suspension",
    image: "/images/shock-absorber.png",
    brand: "Primal",
    partNumbers: ["WG164211021"],
    tagline: "High-quality suspension part.",
    description: "A high-quality suspension part, ideal for Sinotruk.",
    highlights: ["Smooth ride", "Durable and reliable", "Ideal for Sinotruk"],
  },
  {
    slug: "suspension-bracket",
    name: "Suspension mounting bracket",
    family: "suspension",
    image: "/images/suspension-bracket.png",
    tagline: "Heavy-duty cast chassis support.",
    description: "Reinforced cast steel suspension and axle mounting bracket for rough terrain.",
    highlights: ["High-strength casting", "Precision machined bores", "Built for heavy loads"],
  },
  {
    slug: "ac-compressor",
    name: "A/C compressor",
    family: "cooling",
    image: "/images/ac-compressor.png",
    brand: "Sinotruk",
    partNumbers: ["WG40053601"],
    tagline: "Genuine cabin cooling performance.",
    description: "Sinotruk genuine A/C compressor assembly for reliable cab climate control.",
    highlights: ["Sinotruk genuine part", "Multi-groove clutch pulley", "Long service life"],
  },
  {
    slug: "cab-tilt-pump",
    name: "Cab tilt pump",
    family: "cabin",
    image: "/images/cab-tilt-pump.png",
    brand: "East Strength",
    partNumbers: ["971982001"],
    tagline: "Reliable lifting. Safe operation.",
    description: "A hand-operated hydraulic pump for lifting the cab.",
    highlights: ["Durable construction", "Smooth lifting", "Safe and reliable"],
  },
  {
    slug: "front-bumper-grille",
    name: "Front bumper & headlamp kit",
    family: "cabin",
    image: "/images/front-bumper-grille.png",
    tagline: "Complete front-end cabin restoration.",
    description: "Bumper, headlamp assemblies, fog lamp surrounds and mounting brackets.",
    highlights: ["Direct bolt-on fitment", "Impact-resistant molding", "Complete front kit"],
  },
];

export const productsByFamily = (family: ProductId) => catalogue.filter((p) => p.family === family);
