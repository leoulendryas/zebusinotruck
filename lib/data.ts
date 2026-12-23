/**
 * Every word and number on the site lives here, taken from the
 * branding team's Executive Company Profile. Edit this one file
 * to change copy, contacts or part families.
 */

export const site = {
  name: "Zebu Trading PLC",
  short: "Zebu Trading",
  tagline: "Sino truck spare parts",
  url: "https://www.zebutrading.com",
  domain: "www.zebutrading.com",
  phone: { label: "+251 920 293 414", href: "tel:+251920293414" },
  mobile: { label: "+251 96 224 3765", href: "tel:+251962243765" },
  whatsapp: { label: "+251 920 293 414", number: "251920293414" },
  telegram: { label: "+251 920 293 414", handle: "+251920293414" },
  address: ["Gofa Gebreal, in front of Wegagen Bank", "Addis Ababa, Ethiopia"],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Wegagen+Bank+Gofa+Gebreal+Addis+Ababa",
  secondBranch: {
    label: "Address No. 2",
    address: "Gofa Gebreal Adebabay (Roundabout)",
    mapUrl: "https://share.google/JBW5IHRha63vR274Z",
  },
  established: 2021,
  warehouseM2: 900,
  vision:
    "To be the leading and most trusted supplier of Sinotruk and HOWO truck spare parts in Ethiopia and the broader region.",
  mission:
    "To deliver genuine, high-quality and cost-effective truck spare parts with exceptional service, reliable supply and long-term value to our customers.",
};

export const nav = [
  { label: "Parts", href: "/parts" },
  { label: "Why Zebu", href: "/why-zebu" },
  { label: "Warehouse", href: "/warehouse" },
  { label: "Our story", href: "/story" },
  { label: "Contact", href: "/contact" },
];

export const facts = [
  { label: "Established", value: "2021" },
  { label: "Warehouse", value: "900 m²" },
  { label: "Head office", value: "Addis Ababa" },
  { label: "Imported from", value: "China" },
];

export type ProductId =
  | "engine"
  | "filters"
  | "clutch"
  | "transmission"
  | "brakes"
  | "axle"
  | "suspension"
  | "cooling"
  | "electrical"
  | "cabin";

export const truckModels = ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak", "Steyr"] as const;
export type TruckModel = (typeof truckModels)[number];

export type PartItem = {
  name: string;
  note: string;
};

export type ProductFamily = {
  id: ProductId;
  name: string;
  shortName: string;
  blurb: string;
  summary: string;
  models: TruckModel[];
  availability: "In stock" | "Fast dispatch";
  includes: string[];
  items: PartItem[];
  related: ProductId[];
};

export const products: ProductFamily[] = [
  {
    id: "engine",
    name: "Engine components",
    shortName: "Engine",
    blurb: "Engine assemblies and related parts for maintenance and repair.",
    summary:
      "Complete engine assemblies and precision internal components built to restore power, compression and fuel efficiency on heavy-duty Sinotruk and HOWO powerplants.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak"],
    availability: "In stock",
    includes: ["Engine assemblies", "Maintenance parts", "Repair parts"],
    items: [
      { name: "Cylinder liners & piston kits", note: "Matched sets engineered for heavy-load heat resistance." },
      { name: "Cylinder heads & gaskets", note: "Factory-spec sealing for dependable compression." },
      { name: "Crankshafts & camshafts", note: "Hardened steel rotating assemblies for long service life." },
      { name: "Fuel injectors & pumps", note: "Clean metering and spray patterns for optimal fuel economy." },
      { name: "Turbochargers", note: "Direct-fit boost units for high-altitude Ethiopian routes." },
      { name: "Oil pumps & bearings", note: "Reliable lubrication under sustained uphill haulage." },
    ],
    related: ["filters", "cooling", "electrical"],
  },
  {
    id: "filters",
    name: "Filters & service parts",
    shortName: "Filters",
    blurb: "Oil, fuel and air filters, and routine service items.",
    summary:
      "Genuine filtration and scheduled maintenance kits that protect engines, injectors and air systems from dust, moisture and heavy highway wear.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak", "Steyr"],
    availability: "In stock",
    includes: ["Oil filters", "Fuel filters", "Air filters", "Routine service items"],
    items: [
      { name: "Engine oil filters", note: "High-capacity spin-on filtration for extended drain intervals." },
      { name: "Primary & secondary fuel filters", note: "Fine micron protection for common-rail and mechanical pumps." },
      { name: "Fuel-water separators", note: "Guards injectors against contaminated diesel and condensation." },
      { name: "Heavy-duty air filter elements", note: "Dual-stage filtration built for dusty quarry and road sites." },
      { name: "Cabin air filters", note: "Keeps driver cabs clean during long regional hauls." },
      { name: "Belts, seals & service kits", note: "Routine replacement items stocked together for quick turnarounds." },
    ],
    related: ["engine", "cooling", "brakes"],
  },
  {
    id: "clutch",
    name: "Clutch systems",
    shortName: "Clutch",
    blurb: "Clutch and related components for reliable power transmission.",
    summary:
      "Heavy-duty clutch discs, pressure plates and release assemblies engineered to handle high torque starts and steep grades without slipping.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Steyr"],
    availability: "In stock",
    includes: ["Clutch components", "Power transmission parts"],
    items: [
      { name: "Clutch discs (430 mm & standard)", note: "High-friction linings designed for heavy cargo loads." },
      { name: "Pressure plates", note: "Consistent clamping force for smooth engagement." },
      { name: "Release bearings", note: "Sealed heavy-duty bearings for reduced pedal effort." },
      { name: "Clutch boosters & master cylinders", note: "Responsive hydraulic/air-assisted actuation." },
      { name: "Flywheels & ring gears", note: "Balanced surfaces for vibration-free torque transfer." },
    ],
    related: ["transmission", "engine", "axle"],
  },
  {
    id: "transmission",
    name: "Transmission & gearbox",
    shortName: "Gearbox",
    blurb: "Gearbox parts and components for smooth gear operation.",
    summary:
      "Precision gears, synchronizers, shafts and housing components for Sinotruk HW-series and compatible heavy-duty transmissions.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak"],
    availability: "In stock",
    includes: ["Gearbox parts", "Gear operation components"],
    items: [
      { name: "Synchronizer rings & sleeves", note: "Smooth, crunch-free shifting across all ranges." },
      { name: "Main shafts & countershafts", note: "Precision-machined alloy steel for high torque loads." },
      { name: "Gear sets & idler gears", note: "Heat-treated teeth built for long fleet lifecycles." },
      { name: "Shift forks & linkage", note: "Accurate gear selection with minimal play." },
      { name: "Gearbox seals & bearings", note: "Leak-free housing integrity and quiet operation." },
    ],
    related: ["clutch", "axle", "engine"],
  },
  {
    id: "brakes",
    name: "Brake systems",
    shortName: "Brakes",
    blurb: "Brake components for safe and reliable truck operation.",
    summary:
      "Safety-critical air brake valves, drums, shoes and chambers that deliver consistent stopping power on steep descents and heavy loads.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak", "Steyr"],
    availability: "In stock",
    includes: ["Brake components"],
    items: [
      { name: "Brake drums & discs", note: "Thick-wall castings for heat dissipation on long grades." },
      { name: "Brake shoes & linings", note: "High-friction, wear-resistant stopping performance." },
      { name: "Spring brake chambers", note: "Dependable service and parking brake actuation." },
      { name: "Slack adjusters", note: "Automatic and manual adjusters for balanced braking." },
      { name: "Air dryers & brake valves", note: "Clean, moisture-free air supply for the full system." },
    ],
    related: ["suspension", "axle", "filters"],
  },
  {
    id: "axle",
    name: "Axle & differential",
    shortName: "Axle",
    blurb: "Axle, differential and driveline parts for heavy-duty applications.",
    summary:
      "Crown wheels, pinions, hub assemblies and driveline components engineered for extreme axle loads across construction, mining and highway fleets.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Steyr"],
    availability: "In stock",
    includes: ["Axle parts", "Differential parts", "Driveline parts"],
    items: [
      { name: "Crown wheel & pinion sets", note: "Precision-lapped hypoid gears for quiet strength." },
      { name: "Differential spiders & carriers", note: "Heavy-duty torque splitting under full payload." },
      { name: "Axle shafts & planetary gears", note: "Built for hub-reduction axles on rough terrain." },
      { name: "Wheel hubs & oil seals", note: "Keep lubricants in and dust out on unpaved roads." },
      { name: "Universal joints & prop shafts", note: "Balanced drivelines for smooth power delivery." },
    ],
    related: ["transmission", "suspension", "brakes"],
  },
  {
    id: "suspension",
    name: "Suspension & steering",
    shortName: "Suspension",
    blurb: "Steering, suspension and related components for stability and control.",
    summary:
      "Leaf springs, shock absorbers, torque rods and steering linkages that keep heavy trucks stable, aligned and controllable on every road surface.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak", "Steyr"],
    availability: "In stock",
    includes: ["Steering parts", "Suspension parts", "Stability and control components"],
    items: [
      { name: "Leaf springs & U-bolts", note: "Heavy-duty spring packs for dumpers and cargo tractors." },
      { name: "Torque rods & bushings", note: "Maintain axle geometry under braking and acceleration." },
      { name: "Shock absorbers", note: "Controlled damping for cargo protection and driver comfort." },
      { name: "Steering gearboxes & pumps", note: "Responsive steering effort across highway and site speeds." },
      { name: "Tie rod ends & drag links", note: "Tight, accurate wheel alignment and tire life." },
    ],
    related: ["axle", "brakes", "cabin"],
  },
  {
    id: "cooling",
    name: "Cooling systems",
    shortName: "Cooling",
    blurb: "Radiators, water pumps, thermostats and cooling system parts.",
    summary:
      "Complete thermal management components that prevent overheating during long climbs, heavy towing and high ambient temperatures.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak"],
    availability: "In stock",
    includes: ["Radiators", "Water pumps", "Thermostats", "Cooling system parts"],
    items: [
      { name: "Heavy-duty radiators", note: "High-efficiency aluminum and copper-brass cores." },
      { name: "Water pumps", note: "Reliable coolant circulation with durable mechanical seals." },
      { name: "Thermostats & housings", note: "Accurate operating temperature control in all climates." },
      { name: "Cooling fans & viscous clutches", note: "Demand-driven airflow for optimal engine cooling." },
      { name: "Intercoolers & silicone hoses", note: "Boost-air cooling and leak-free pressure connections." },
    ],
    related: ["engine", "filters", "electrical"],
  },
  {
    id: "electrical",
    name: "Electrical components",
    shortName: "Electrical",
    blurb: "Electrical parts and related components for truck systems.",
    summary:
      "24V starting, charging, lighting and sensor components designed for reliable diagnostics and cold-morning starts.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak", "Steyr"],
    availability: "In stock",
    includes: ["Electrical parts", "Related system components"],
    items: [
      { name: "Starter motors", note: "High-torque 24V cranking for dependable cold starts." },
      { name: "Alternators", note: "Stable output to power cab electronics and battery banks." },
      { name: "Sensors & switches", note: "Pressure, temperature and speed sensors for accurate readings." },
      { name: "Relays & wiring harnesses", note: "Factory-spec connectors for clean, safe installations." },
      { name: "Headlamps, tail lights & beacons", note: "High-visibility lighting for night and site driving." },
    ],
    related: ["engine", "cabin", "cooling"],
  },
  {
    id: "cabin",
    name: "Cabin & body parts",
    shortName: "Cabin",
    blurb: "Selected cabin, exterior and body replacement parts.",
    summary:
      "Replacement panels, bumpers, mirrors, glass and cab-suspension parts to keep your fleet safe, presentable and road-ready.",
    models: ["HOWO", "HOWO A7", "HOWO T7H", "Sitrak"],
    availability: "Fast dispatch",
    includes: ["Cabin parts", "Exterior parts", "Body replacement parts"],
    items: [
      { name: "Bumpers & front grilles", note: "Durable exterior assemblies for direct bolt-on fitment." },
      { name: "Side mirrors & brackets", note: "Wide-angle visibility for highway and urban maneuvers." },
      { name: "Door panels, handles & locks", note: "Smooth operation and secure cab access." },
      { name: "Windshields & wiper linkages", note: "Clear visibility in heavy rain and dust." },
      { name: "Cab airbags & mounting bushings", note: "Isolates drivers from rough road vibration." },
    ],
    related: ["electrical", "suspension", "brakes"],
  },
];

export const why = [
  {
    icon: "shield",
    title: "Genuine parts only",
    text: "We supply only genuine, reliable and durable spare parts for Sinotruk and HOWO trucks.",
  },
  {
    icon: "boxes",
    title: "Ready stock",
    text: "A wide range of spare parts on the shelf, organised so the right part is found fast.",
  },
  {
    icon: "clock",
    title: "Quick supply",
    text: "Short lead times and reliable delivery, because a truck that waits for a part earns nothing.",
  },
  {
    icon: "handshake",
    title: "A partner for the long run",
    text: "Consistent supply and honest service, built around long-term cooperation with every customer.",
  },
];

export const customers = [
  { icon: "truck", label: "Fleet operators" },
  { icon: "container", label: "Transport companies" },
  { icon: "hardhat", label: "Construction firms" },
  { icon: "pickaxe", label: "Mining operators" },
  { icon: "landmark", label: "Government organizations" },
];

export const warehousePoints = [
  "Large stock inventory",
  "Original and genuine parts",
  "Organised, efficient storage",
  "Fast order processing and dispatch",
];

export const coverage = [
  { ring: "Addis Ababa", text: "Head office and warehouse" },
  { ring: "Ethiopia", text: "A strong presence nationwide" },
  { ring: "East Africa", text: "Expanding across the region" },
  { ring: "The wider region", text: "A growing network of trusted partners" },
];

export const timeline = [
  {
    year: "2021",
    title: "Establishment",
    text: "Zebu Trading PLC is founded in Addis Ababa, focusing on Sinotruk and HOWO spare parts.",
  },
  {
    year: "2022",
    title: "Operations set up",
    text: "A modern 900 m² warehouse opens and a reliable supply network from China is built.",
  },
  {
    year: "2023–2024",
    title: "Growth and expansion",
    text: "The product portfolio widens, more fleet and institutional customers are served, and the market presence grows nationwide.",
  },
  {
    year: "2025 and beyond",
    title: "Continued development",
    text: "Further expansion, service excellence, and the goal of becoming a leading truck spare parts supplier in the region.",
  },
];

export const values = [
  { title: "Quality", text: "We supply only genuine, reliable and durable spare parts." },
  { title: "Customer focus", text: "Responsive service and lasting value, customers first." },
  { title: "Integrity", text: "Honesty, transparency and professionalism in every deal." },
  { title: "Reliability", text: "A trusted and consistent partner to customers and suppliers." },
];
