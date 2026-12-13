import type { ProductId } from "./data";

/**
 * The individual products Zebu stocks, taken from the branding team's product
 * posters. Each slug has a matching hand-built 3D model in
 * components/three/products.tsx.
 *
 * To add a product: add it here, then add a model with the same slug there.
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
  | "engine-spare-parts";

export type Product = {
  slug: ProductSlug;
  name: string;
  family: ProductId;
  /** Brand printed on the product or its box in the poster. */
  brand?: string;
  /** Part numbers visible in the poster. */
  partNumbers?: string[];
  tagline: string;
  description: string;
  highlights: string[];
};

export const catalogue: Product[] = [
  {
    slug: "oil-filter",
    name: "Oil filters",
    family: "filters",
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
    brand: "Primal",
    tagline: "Clean air. Stronger engine.",
    description: "High-quality air filters for Sinotruk trucks.",
    highlights: ["Enhanced airflow", "Engine protection", "Long service life"],
  },
  {
    slug: "automatic-pulley",
    name: "Automatic pulley",
    family: "engine",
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
    tagline: "Reliable components for optimal truck performance.",
    description: "Reliable components for optimal truck performance and longer service life.",
    highlights: ["High quality", "Reliable performance", "Longer service life"],
  },
  {
    slug: "fuel-pump",
    name: "Fuel pump (injection pump)",
    family: "engine",
    tagline: "Smooth fuel supply, optimal engine performance.",
    description: "Ensure smooth fuel supply and optimal engine performance.",
    highlights: ["Durable and reliable", "Perfect fit for Sinotruk", "Boosts engine performance"],
  },
  {
    slug: "engine-spare-parts",
    name: "Engine spare parts",
    family: "engine",
    tagline: "Power your performance.",
    description:
      "Quality engine components for dependable performance and durability: pistons, camshafts, rings, pins and more.",
    highlights: ["Dependable performance", "Durable components"],
  },
  {
    slug: "hollow-shaft",
    name: "Hollow shaft with nut",
    family: "transmission",
    brand: "Primal",
    tagline: "Precision and durability for reliable performance.",
    description: "A splined hollow shaft supplied with its nut.",
    highlights: ["Precision", "Durability", "Reliable performance"],
  },
  {
    slug: "transmission-gears",
    name: "Transmission gears",
    family: "transmission",
    tagline: "Precision. Strength. Long service life.",
    description: "Precision-machined helical gears for the gearbox.",
    highlights: ["High durability", "Precision machining", "Reliable performance"],
  },
  {
    slug: "differential-assembly",
    name: "Differential assembly",
    family: "axle",
    brand: "Primal",
    tagline: "Precision-engineered for smooth power transmission.",
    description: "Precision-engineered for smooth power transmission, reliability and long service life.",
    highlights: ["High durability", "Reliable performance", "Long service life"],
  },
  {
    slug: "differential-gears",
    name: "Differential gears",
    family: "axle",
    tagline: "Strength. Precision. Long service life.",
    description: "Bevel gears for the differential.",
    highlights: ["High durability", "Precision manufacturing", "Reliable performance"],
  },
  {
    slug: "truck-bearing",
    name: "Truck bearing",
    family: "axle",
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
    brand: "Primal",
    tagline: "Reliable connection for smoother performance.",
    description: "A ball joint for dependable steering and suspension connections.",
    highlights: ["Reliable connection", "Smoother performance"],
  },
  {
    slug: "shock-absorber",
    name: "Shock absorber",
    family: "suspension",
    brand: "Primal",
    partNumbers: ["WG164211021"],
    tagline: "High-quality suspension part.",
    description: "A high-quality suspension part, ideal for Sinotruk.",
    highlights: ["Smooth ride", "Durable and reliable", "Ideal for Sinotruk"],
  },
  {
    slug: "cab-tilt-pump",
    name: "Cab tilt pump",
    family: "cabin",
    brand: "East Strength",
    partNumbers: ["971982001"],
    tagline: "Reliable lifting. Safe operation.",
    description: "A hand-operated hydraulic pump for lifting the cab.",
    highlights: ["Durable construction", "Smooth lifting", "Safe and reliable"],
  },
];

export const productsByFamily = (family: ProductId) => catalogue.filter((p) => p.family === family);
