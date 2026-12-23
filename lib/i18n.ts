import type { Lang } from "@/components/LanguageProvider";
import {
  coverage,
  customers,
  facts,
  nav,
  products,
  site,
  timeline,
  values,
  warehousePoints,
  why,
  type ProductFamily,
  type ProductId,
} from "./data";
import { catalogue, type Product, type ProductSlug } from "./products";

/* ------------------------------------------------------------------ */
/* Site, Nav, Facts, Story, Warehouse, Why                            */
/* ------------------------------------------------------------------ */

const siteAm = {
  ...site,
  name: "ዘቡ ትሬዲንግ ኃ.የተ.የግ.ማ",
  short: "ዘቡ ትሬዲንግ",
  tagline: "የሲኖትራክ መለዋወጫዎች",
  established: "2013 ዓ.ም.",
  address: ["ጎፋ ገብርኤል፣ ወጋገን ባንክ ፊት ለፊት", "አዲስ አበባ፣ ኢትዮጵያ"],
  secondBranch: {
    label: "አድራሻ ቁ. 2",
    address: "ጎፋ ገብርኤል አደባባይ",
    mapUrl: "https://share.google/JBW5IHRha63vR274Z",
  },
  vision:
    "በኢትዮጵያና በቀጣናው ግንባር ቀደም እና እጅግ ታማኝ የሲኖትራክ እና የሆዎ የጭነት መኪና መለዋወጫ አቅራቢ መሆን።",
  mission:
    "ኦሪጅናል፣ ከፍተኛ ጥራት ያላቸው እና ወጪ ቆጣቢ የጭነት መኪና መለዋወጫዎችን በላቀ አገልግሎት፣ በአስተማማኝ አቅርቦት እና በዘላቂ ዋጋ ለደንበኞቻችን ማድረስ።",
};

export function getSite(lang: Lang) {
  return lang === "am" ? siteAm : site;
}

const navAm = [
  { label: "መለዋወጫዎች", href: "/parts" },
  { label: "ለምን ዘቡ", href: "/why-zebu" },
  { label: "መጋዘን", href: "/warehouse" },
  { label: "ታሪካችን", href: "/story" },
  { label: "ያግኙን", href: "/contact" },
];

export function getNav(lang: Lang) {
  return lang === "am" ? navAm : nav;
}

const factsAm = [
  { label: "የተመሰረተው", value: "2013 ዓ.ም." },
  { label: "መጋዘን", value: "900 ካ.ሜ" },
  { label: "ዋና ቢሮ", value: "አዲስ አበባ" },
  { label: "የሚመጣበት", value: "ቻይና" },
];

export function getFacts(lang: Lang) {
  return lang === "am" ? factsAm : facts;
}

const whyAm = [
  {
    icon: "shield",
    title: "ኦሪጅናል መለዋወጫ ብቻ",
    text: "ለሲኖትራክ እና ለሆዎ የጭነት መኪኖች ኦሪጅናል፣ አስተማማኝ እና ዘላቂ መለዋወጫዎችን ብቻ እናቀርባለን።",
  },
  {
    icon: "boxes",
    title: "ዝግጁ ስቶክ",
    text: "ትክክለኛው መለዋወጫ በፍጥነት እንዲገኝ በመደርደሪያዎቻችን ላይ በስርዓት የተደራጀ ሰፊ ክምችት አለን።",
  },
  {
    icon: "clock",
    title: "ፈጣን አቅርቦት",
    text: "መለዋወጫ እየጠበቀ የቆመ መኪና ገቢ አያስገኝም፤ ስለዚህ አጭር የማስረከቢያ ጊዜ እና ታማኝ አቅርቦት እንሰጣለን።",
  },
  {
    icon: "handshake",
    title: "የረጅም ጊዜ አጋር",
    text: "ከእያንዳንዱ ደንበኛ ጋር በረጅም ጊዜ ትብብር ላይ የተገነባ ወጥ የሆነ አቅርቦት እና ታማኝ አገልግሎት።",
  },
];

export function getWhy(lang: Lang) {
  return lang === "am" ? whyAm : why;
}

const customersAm = [
  { icon: "truck", label: "የፍሊት ባለቤቶች" },
  { icon: "container", label: "የትራንስፖርት ድርጅቶች" },
  { icon: "hardhat", label: "የኮንስትራክሽን ኩባንያዎች" },
  { icon: "pickaxe", label: "የማዕድን ኦፕሬተሮች" },
  { icon: "landmark", label: "የመንግስት ተቋማት" },
];

export function getCustomers(lang: Lang) {
  return lang === "am" ? customersAm : customers;
}

const warehousePointsAm = [
  "ሰፊ የመለዋወጫ ክምችት",
  "ኦሪጅናል እና ትክክለኛ መለዋወጫዎች",
  "የተደራጀ እና ቀልጣፋ አቀማመጥ",
  "ፈጣን የትዕዛዝ ዝግጅት እና ማስረከብ",
];

export function getWarehousePoints(lang: Lang) {
  return lang === "am" ? warehousePointsAm : warehousePoints;
}

const coverageAm = [
  { ring: "አዲስ አበባ", text: "ዋና ቢሮ እና መጋዘን" },
  { ring: "ኢትዮጵያ", text: "በመላው አገሪቱ ጠንካራ ተደራሽነት" },
  { ring: "ምስራቅ አፍሪካ", text: "በቀጣናው እየተስፋፋ ያለ አቅርቦት" },
  { ring: "ሰፊው ቀጣና", text: "እያደገ ያለ የታማኝ አጋሮች መረብ" },
];

export function getCoverage(lang: Lang) {
  return lang === "am" ? coverageAm : coverage;
}

const timelineAm = [
  {
    year: "2013 ዓ.ም.",
    title: "መመስረት",
    text: "ዘቡ ትሬዲንግ ኃ.የተ.የግ.ማ በሲኖትራክ እና በሆዎ መለዋወጫዎች ላይ በማተኮር በአዲስ አበባ ተመሰረተ።",
  },
  {
    year: "2014 ዓ.ም.",
    title: "የስራ ጅማሬ",
    text: "ዘመናዊ የ900 ካሬ ሜትር መጋዘን ተከፍቶ ከቻይና ጋር ታማኝ የአቅርቦት መረብ ተገነባ።",
  },
  {
    year: "2015–2016 ዓ.ም.",
    title: "እድገት እና መስፋፋት",
    text: "የምርት አይነቶች ሰፉ፣ ተጨማሪ የፍሊት እና የተቋማት ደንበኞች ተስተናገዱ፣ በአገር አቀፍ ደረጃም ተደራሽነት አደገ።",
  },
  {
    year: "2017 ዓ.ም. እና ከዚያ በኋላ",
    title: "ቀጣይ ልማት",
    text: "ተጨማሪ መስፋፋት፣ የላቀ አገልግሎት እና በቀጣናው ግንባር ቀደም የመኪና መለዋወጫ አቅራቢ የመሆን ግብ።",
  },
];

export function getTimeline(lang: Lang) {
  return lang === "am" ? timelineAm : timeline;
}

const valuesAm = [
  { title: "ጥራት", text: "ኦሪጅናል፣ አስተማማኝ እና ዘላቂ መለዋወጫዎችን ብቻ እናቀርባለን።" },
  { title: "ደንበኛ ተኮር", text: "ፈጣን አገልግሎት እና ዘላቂ ዋጋ፤ ደንበኛን በቅድሚያ እናስቀምጣለን።" },
  { title: "ታማኝነት", text: "በእያንዳንዱ ግብይት ቅንነት፣ ግልጽነት እና ሙያዊ ብቃት።" },
  { title: "አስተማማኝነት", text: "ለደንበኞች እና ለአቅራቢዎች ታማኝ እና ወጥ የሆነ አጋር።" },
];

export function getValues(lang: Lang) {
  return lang === "am" ? valuesAm : values;
}

/* ------------------------------------------------------------------ */
/* 10 Part Families & 52 Component Lines                              */
/* ------------------------------------------------------------------ */

const productsAm: Record<
  ProductId,
  Omit<ProductFamily, "id" | "models" | "related" | "availability"> & {
    availabilityLabel: string;
  }
> = {
  engine: {
    name: "የሞተር ክፍሎች",
    shortName: "ሞተር",
    blurb: "ለጥገና እና ለእድሳት የሚሆኑ የሞተር ስብስቦች እና ተዛማጅ ክፍሎች።",
    summary:
      "በሲኖትራክ እና በሆዎ ከባድ የጭነት መኪኖች ላይ ጉልበትን፣ ኮምፕሬሽንን እና የነዳጅ ቁጠባን የሚመልሱ ሙሉ የሞተር ስብስቦች እና ትክክለኛ የውስጥ ክፍሎች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የሞተር ስብስቦች", "የጥገና ክፍሎች", "የእድሳት ክፍሎች"],
    items: [
      { name: "ሲሊንደር ላይነር እና ፒስተን ኪት", note: "ለከባድ ጭነት እና ለሙቀት መቋቋም የተመረቱ ጥንድ ክፍሎች።" },
      { name: "ሲሊንደር ሄድ እና ጋስኬቶች", note: "ለአስተማማኝ ኮምፕሬሽን በፋብሪካ ደረጃ የተሰሩ መዝጊያዎች።" },
      { name: "ክራንክሻፍት እና ካምሻፍት", note: "ለረጅም ጊዜ አገልግሎት በጠንካራ ብረት የተሰሩ ተሽከርካሪ ክፍሎች።" },
      { name: "የነዳጅ ኢንጀክተር እና ፓምፖች", note: "ለተሻለ የነዳጅ ቁጠባ ትክክለኛ የነዳጅ መርጫ።" },
      { name: "ተርቦቻርጀሮች", note: "ለኢትዮጵያ ከፍታማ መንገዶች ተስማሚ የአየር መሙያ ክፍሎች።" },
      { name: "የዘይት ፓምፕ እና ቤሪንጎች", note: "በረጅም ዳገት ጉዞ ወቅት አስተማማኝ ቅባት ይሰጣሉ።" },
    ],
  },
  filters: {
    name: "ፊልተሮች እና የሰርቪስ ክፍሎች",
    shortName: "ፊልተሮች",
    blurb: "የዘይት፣ የነዳጅ እና የአየር ፊልተሮች እንዲሁም መደበኛ የሰርቪስ ክፍሎች።",
    summary:
      "ሞተርን፣ ኢንጀክተሮችን እና የአየር ስርዓቶችን ከአቧራ፣ ከእርጥበት እና ከመንገድ መበላት የሚከላከሉ ኦሪጅናል ፊልተሮች እና የጥገና ኪቶች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የዘይት ፊልተሮች", "የነዳጅ ፊልተሮች", "የአየር ፊልተሮች", "መደበኛ የሰርቪስ ክፍሎች"],
    items: [
      { name: "የሞተር ዘይት ፊልተሮች", note: "ለረጅም የዘይት መቀየሪያ ጊዜ ከፍተኛ የማጣራት አቅም ያላቸው።" },
      { name: "ዋና እና ሁለተኛ የነዳጅ ፊልተሮች", note: "ለኮመን-ሬይል እና ለሜካኒካል ፓምፖች ጥልቅ የማጣራት ጥበቃ።" },
      { name: "የነዳጅ-ውሃ መለያዎች", note: "ኢንጀክተሮችን ከተበከለ ናፍጣ እና ከውሃ እርጥበት ይከላከላል።" },
      { name: "ከባድ የአየር ፊልተር ክፍሎች", note: "አቧራማ ለሆኑ የቁፋሮ እና የመንገድ ስራ ቦታዎች የተሰራ።" },
      { name: "የካቢን አየር ፊልተሮች", note: "በረጅም ጉዞ ወቅት የሹፌሩን ጋቢና ንጹህ ያደርጋል።" },
      { name: "ቤልቶች፣ ሲሎች እና የሰርቪስ ኪቶች", note: "ለፈጣን ሰርቪስ በአንድ ላይ የተዘጋጁ መደበኛ ክፍሎች።" },
    ],
  },
  clutch: {
    name: "የፍሪሲዮን (ክላች) ስርዓቶች",
    shortName: "ፍሪሲዮን",
    blurb: "ለአስተማማኝ የጉልበት ማስተላለፊያ የሚሆኑ የፍሪሲዮን ክፍሎች።",
    summary:
      "ያለ መንሸራተት ከፍተኛ ጉልበት እና ዳገታማ መንገዶችን እንዲቋቋሙ የተነደፉ ከባድ የፍሪሲዮን ዲስኮች፣ ፕሬዠር ፕሌቶች እና ቤሪንጎች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የፍሪሲዮን ክፍሎች", "የጉልበት ማስተላለፊያ ክፍሎች"],
    items: [
      { name: "የፍሪሲዮን ዲስኮች (430 ሚ.ሜ እና መደበኛ)", note: "ለከባድ ጭነት ከፍተኛ ሰበቃ ያላቸው ዲስኮች።" },
      { name: "ፕሬዠር ፕሌቶች", note: "ለስላሳ መነሳት ወጥ የሆነ የመጫን አቅም።" },
      { name: "ሪሊዝ ቤሪንጎች", note: "የፔዳል ጫናን የሚቀንሱ የታሸጉ ከባድ ቤሪንጎች።" },
      { name: "ክላች ቡስተሮች እና ማስተር ሲሊንደሮች", note: "ፈጣን ምላሽ የሚሰጡ የሃይድሮሊክ እና የአየር አጋዥ ክፍሎች።" },
      { name: "ፍላይዊሎች እና ሪንግ ጊሮች", note: "ያለ ንዝረት ጉልበት ለማስተላለፍ የተመጣጠኑ ክፍሎች።" },
    ],
  },
  transmission: {
    name: "ትራንስሚሽን እና ጊርቦክስ",
    shortName: "ጊርቦክስ",
    blurb: "ለስላሳ የማርሽ አሰራር የሚሆኑ የጊርቦክስ ክፍሎች።",
    summary:
      "ለሲኖትራክ HW-ተከታታይ እና ለተመሳሳይ ከባድ ትራንስሚሽኖች ትክክለኛ ጥርሶች፣ ሲንክሮናይዘሮች፣ ሻፍቶች እና የውስጥ ክፍሎች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የጊርቦክስ ክፍሎች", "የማርሽ አሰራር ክፍሎች"],
    items: [
      { name: "ሲንክሮናይዘር ሪንጎች እና ስሊቮች", note: "በሁሉም ማርሾች ላይ ያለ ድምፅ ለስላሳ ቅያሬ።" },
      { name: "ዋና ሻፍቶች እና ካውንተርሻፍቶች", note: "ለከፍተኛ ጉልበት በትክክል የተቀረጹ የብረት ዘንጎች።" },
      { name: "ጊር ሴቶች እና አይድለር ጊሮች", note: "ለረጅም የፍሊት አገልግሎት በሙቀት የጠነከሩ ጥርሶች።" },
      { name: "ሺፍት ፎርኮች እና ሊንኬጆች", note: "ትክክለኛ የማርሽ መምረጫ ክፍሎች።" },
      { name: "የጊርቦክስ ሲሎች እና ቤሪንጎች", note: "ዘይት እንዳያፈስ የሚከላከሉ እና ጸጥ ያለ አሰራር የሚሰጡ።" },
    ],
  },
  brakes: {
    name: "የፍሬን ስርዓቶች",
    shortName: "ፍሬን",
    blurb: "ለደህንነቱ የተጠበቀ እና አስተማማኝ የመኪና ጉዞ የፍሬን ክፍሎች።",
    summary:
      "በቁልቁለት እና በከባድ ጭነት ወቅት ወጥ የሆነ የማቆም አቅም የሚሰጡ የአየር ፍሬን ቫልቮች፣ ታምቡሮች፣ ጫማዎች እና ቻምበሮች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የፍሬን ክፍሎች"],
    items: [
      { name: "የፍሬን ታምቡሮች እና ዲስኮች", note: "በረጅም ቁልቁለት ሙቀትን የሚቋቋሙ ወፍራም ክፍሎች።" },
      { name: "የፍሬን ጫማዎች እና ላይኒንጎች", note: "ቶሎ የማያልቁ እና ጠንካራ የማቆም ብቃት ያላቸው።" },
      { name: "ስፕሪንግ ፍሬን ቻምበሮች", note: "አስተማማኝ የመደበኛ እና የእጅ ፍሬን አሰራር።" },
      { name: "ስላክ አድጀስተሮች", note: "ለተመጣጠነ ፍሬን አውቶማቲክ እና ማኑዋል ማስተካከያዎች።" },
      { name: "የአየር ማድረቂያዎች እና የፍሬን ቫልቮች", note: "ለሙሉ ስርዓቱ ንጹህ እና እርጥበት የሌለው አየር ያቀርባል።" },
    ],
  },
  axle: {
    name: "አክስል እና ዲፈረንሻል",
    shortName: "አክስል",
    blurb: "ለከባድ ስራዎች የሚሆኑ የአክስል፣ የዲፈረንሻል እና የድራይቭላይን ክፍሎች።",
    summary:
      "በኮንስትራክሽን፣ በማዕድን እና በሀይዌይ ጭነት ወቅት ከፍተኛ የአክስል ክብደትን ለመሸከም የተሰሩ ክራውን ዊሎች፣ ፒኒየኖች እና ሃቦች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የአክስል ክፍሎች", "የዲፈረንሻል ክፍሎች", "የድራይቭላይን ክፍሎች"],
    items: [
      { name: "ክራውን ዊል እና ፒኒየን ሴቶች", note: "ጸጥ ያለ እና ጠንካራ የሃይፖይድ ጥርሶች።" },
      { name: "የዲፈረንሻል ስፓይደር እና ካሪየሮች", note: "በሙሉ ጭነት ወቅት ከባድ ጉልበት መከፋፈያ።" },
      { name: "አክስል ሻፍቶች እና ፕላኔተሪ ጊሮች", note: "በአስቸጋሪ መንገድ ለሚሰሩ ሃብ-ሪዳክሽን አክስሎች የተሰሩ።" },
      { name: "ዊል ሃቦች እና የዘይት ሲሎች", note: "ባልተጠረጉ መንገዶች ቅባትን ይይዛሉ፣ አቧራን ይከላከላሉ።" },
      { name: "ዩኒቨርሳል ጆይንቶች እና ፕሮፕ ሻፍቶች", note: "ለስላሳ የጉልበት ስርጭት የተመጣጠኑ ድራይቭላይኖች።" },
    ],
  },
  suspension: {
    name: "ሰስፔንሽን እና ስቲሪንግ",
    shortName: "ሰስፔንሽን",
    blurb: "ለመረጋጋት እና ለመሪ ቁጥጥር የሚሆኑ የስቲሪንግ እና የሰስፔንሽን ክፍሎች።",
    summary:
      "ከባድ መኪኖች በማንኛውም መንገድ ላይ የተረጋጉ እና በቀላሉ የሚመሩ እንዲሆኑ የሚያደርጉ ሊፍ ስፕሪንጎች፣ ሾክ አብዞርበሮች እና የመሪ ዘንጎች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የስቲሪንግ ክፍሎች", "የሰስፔንሽን ክፍሎች", "የመረጋጋት እና የቁጥጥር ክፍሎች"],
    items: [
      { name: "ሊፍ ስፕሪንጎች (ሞላ) እና ዩ-ቦልቶች", note: "ለገልባጭ እና ለጭነት መኪኖች ከባድ የሞላ ስብስቦች።" },
      { name: "ቶርክ ሮዶች እና ቡሺንጎች", note: "በፍሬን እና በፍጥነት ወቅት የአክስልን አቀማመጥ ይጠብቃሉ።" },
      { name: "ሾክ አብዞርበሮች", note: "ለጭነት ደህንነት እና ለሹፌር ምቾት የሚቆጣጠሩ ክፍሎች።" },
      { name: "ስቲሪንግ ጊርቦክስ እና ፓምፖች", note: "በሀይዌይ እና በሳይት ፍጥነት ቀላል የመሪ ቁጥጥር።" },
      { name: "ታይ ሮድ ኤንዶች እና ድራግ ሊንኮች", note: "ለትክክለኛ የጎማ አሰላለፍ እና የጎማ እድሜ።" },
    ],
  },
  cooling: {
    name: "የማቀዝቀዣ ስርዓቶች",
    shortName: "ማቀዝቀዣ",
    blurb: "ራዲያተሮች፣ የውሃ ፓምፖች፣ ቴርሞስታቶች እና የማቀዝቀዣ ክፍሎች።",
    summary:
      "በረጅም ዳገት፣ በከባድ ጭነት እና በሞቃት አየር ወቅት ሞተር እንዳይግል የሚከላከሉ ሙሉ የሙቀት መቆጣጠሪያ ክፍሎች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["ራዲያተሮች", "የውሃ ፓምፖች", "ቴርሞስታቶች", "የማቀዝቀዣ ክፍሎች"],
    items: [
      { name: "ከባድ ራዲያተሮች", note: "ከፍተኛ ብቃት ያላቸው የአሉሚኒየም እና የመዳብ ኮሮች።" },
      { name: "የውሃ ፓምፖች", note: "ዘላቂ ሲሎች ያሏቸው አስተማማኝ የማቀዝቀዣ ፈሳሽ አዙሪቶች።" },
      { name: "ቴርሞስታቶች እና ሃውዚንጎች", note: "በሁሉም የአየር ሁኔታ ትክክለኛ የሙቀት መጠን መቆጣጠሪያ።" },
      { name: "የማቀዝቀዣ ፋኖች እና ቪስከስ ክላቾች", note: "ለሞተር ማቀዝቀዣ ተስማሚ የአየር ፍሰት።" },
      { name: "ኢንተርኩለሮች እና ሲሊኮን ሆዞች", note: "ያለ ፍሳሽ ከፍተኛ የአየር ማቀዝቀዣ ግንኙነቶች።" },
    ],
  },
  electrical: {
    name: "የኤሌክትሪክ ክፍሎች",
    shortName: "ኤሌክትሪክ",
    blurb: "ለጭነት መኪና ስርዓቶች የሚሆኑ የኤሌክትሪክ እና ተዛማጅ ክፍሎች።",
    summary:
      "ለአስተማማኝ የጠዋት መነሳት፣ ቻርጂንግ፣ መብራት እና ሴንሰር ምርመራ የተሰሩ የ24 ቮልት የኤሌክትሪክ ክፍሎች።",
    availabilityLabel: "በስቶክ አለ",
    includes: ["የኤሌክትሪክ ክፍሎች", "ተዛማጅ የስርዓት ክፍሎች"],
    items: [
      { name: "ሞተሪኖ (ስታርተር ሞተሮች)", note: "በብርድ ጠዋት በአስተማማኝ ሁኔታ የሚያስነሱ 24V ክፍሎች።" },
      { name: "ዲናሞ (አልተርኔተሮች)", note: "የጋቢና ኤሌክትሮኒክስ እና ባትሪዎችን የሚመግብ ወጥ ሃይል።" },
      { name: "ሴንሰሮች እና ስዊቾች", note: "ለትክክለኛ ንባብ የግፊት፣ የሙቀት እና የፍጥነት ሴንሰሮች።" },
      { name: "ሪሌዮች እና የሽቦ ሃርነሶች", note: "ንጹህ እና ደህንነቱ የተጠበቀ ግንኙነት የሚሰጡ ፋብሪካ-ደረጃ ሽቦዎች።" },
      { name: "የፊት መብራቶች፣ የኋላ መብራቶች እና ቢከኖች", note: "ለሌሊት እና ለሳይት መንዳት ከፍተኛ ብርሃን የሚሰጡ።" },
    ],
  },
  cabin: {
    name: "የጋቢና እና የቦዲ ክፍሎች",
    shortName: "ጋቢና",
    blurb: "የተመረጡ የጋቢና፣ የውጭ እና የቦዲ መለዋወጫ ክፍሎች።",
    summary:
      "ፍሊትዎ ደህንነቱ የተጠበቀ፣ የተስተካከለ እና ለመንገድ ዝግጁ ሆኖ እንዲቆይ የሚያደርጉ የቦዲ ፓነሎች፣ ባምፐሮች፣ መስታወቶች እና የጋቢና ሰስፔንሽን ክፍሎች።",
    availabilityLabel: "ፈጣን አቅርቦት",
    includes: ["የጋቢና ክፍሎች", "የውጭ ክፍሎች", "የቦዲ መለዋወጫዎች"],
    items: [
      { name: "ባምፐሮች እና የፊት ግሪሎች", note: "በቀጥታ የሚገጠሙ ዘላቂ የውጭ ክፍሎች።" },
      { name: "የጎን መስታወቶች እና ብራኬቶች", note: "በሀይዌይ እና በከተማ ለሰፊ እይታ።" },
      { name: "የበር ፓነሎች፣ እጀታዎች እና ቁልፎች", note: "ለስላሳ አከፋፈት እና አስተማማኝ የጋቢና ደህንነት።" },
      { name: "የፊት መስታወት እና የዝናብ መጥረጊያ ክፍሎች", note: "በከባድ ዝናብ እና አቧራ ግልጽ እይታ።" },
      { name: "የጋቢና ኤርባጎች እና ቡሺንጎች", note: "ሹፌሩን ከመንገድ ንዝረት ይከላከላሉ።" },
    ],
  },
};

export function getProducts(lang: Lang) {
  if (lang === "en") {
    return products.map((p) => ({ ...p, availabilityLabel: p.availability }));
  }
  return products.map((p) => {
    const tr = productsAm[p.id];
    return {
      ...p,
      name: tr.name,
      shortName: tr.shortName,
      blurb: tr.blurb,
      summary: tr.summary,
      includes: tr.includes,
      items: tr.items,
      availabilityLabel: tr.availabilityLabel,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Stocked Showcase Products                                          */
/* ------------------------------------------------------------------ */

const catalogueAm: Record<
  ProductSlug,
  { name: string; tagline: string; description: string; highlights: string[] }
> = {
  "oil-filter": {
    name: "የዘይት ፊልተሮች",
    tagline: "ንጹህ ዘይት። ጠንካራ ሞተር።",
    description: "ሞተርዎን በጥራት የዘይት ማጣሪያ መፍትሄዎች ይጠብቁ።",
    highlights: ["የሞተር ጥበቃ", "ከፍተኛ ማጣራት", "ረጅም የሞተር እድሜ"],
  },
  "fuel-filter": {
    name: "የነዳጅ ፊልተሮች",
    tagline: "ንጹህ ነዳጅ። የተሻለ አፈጻጸም።",
    description: "ሞተርዎን ከነዳጅ ብክለት በአስተማማኝ የነዳጅ ፊልተሮች ይጠብቁ።",
    highlights: ["ንጹህ የነዳጅ አቅርቦት", "የሞተር ጥበቃ", "ረጅም የአገልግሎት እድሜ"],
  },
  "air-filter": {
    name: "የአየር ፊልተሮች",
    tagline: "ንጹህ አየር። ጠንካራ ሞተር።",
    description: "ለሲኖትራክ የጭነት መኪኖች ከፍተኛ ጥራት ያላቸው የአየር ፊልተሮች።",
    highlights: ["የተሻሻለ የአየር ፍሰት", "የሞተር ጥበቃ", "ረጅም የአገልግሎት እድሜ"],
  },
  "automatic-pulley": {
    name: "አውቶማቲክ ፑሊ",
    tagline: "ለላቀ አፈጻጸም አስተማማኝ የቤልት ውጥረት።",
    description: "የድራይቭ ቤልቱን በትክክለኛ ውጥረት ላይ የሚያቆይ አውቶማቲክ ፑሊ።",
    highlights: ["አስተማማኝ የቤልት ውጥረት", "ላቀ አፈጻጸም"],
  },
  "oil-pump": {
    name: "የዘይት ፓምፕ",
    tagline: "ለተሻለ የመኪና አፈጻጸም አስተማማኝ ክፍሎች።",
    description: "ለተሻለ የጭነት መኪና አፈጻጸም እና ለረጅም አገልግሎት አስተማማኝ ክፍሎች።",
    highlights: ["ከፍተኛ ጥራት", "አስተማማኝ አፈጻጸም", "ረጅም የአገልግሎት እድሜ"],
  },
  "fuel-pump": {
    name: "የነዳጅ ፓምፕ (ኢንጀክሽን ፓምፕ)",
    tagline: "ለስላሳ የነዳጅ አቅርቦት፣ ከፍተኛ የሞተር ብቃት።",
    description: "ለስላሳ የነዳጅ አቅርቦት እና ከፍተኛ የሞተር አፈጻጸምን ያረጋግጡ።",
    highlights: ["ዘላቂ እና አስተማማኝ", "ለሲኖትራክ ትክክለኛ ልኬት", "የሞተር ጉልበትን ያሳድጋል"],
  },
  "engine-spare-parts": {
    name: "የሞተር መለዋወጫዎች",
    tagline: "አፈጻጸምዎን ያጠናክሩ።",
    description: "ለአስተማማኝ አፈጻጸም እና ዘላቂነት ጥራት ያላቸው የሞተር ክፍሎች፡ ፒስተኖች፣ ካምሻፍቶች፣ ሪንጎች፣ ፒኖች እና ሌሎችም።",
    highlights: ["አስተማማኝ አፈጻጸም", "ዘላቂ ክፍሎች"],
  },
  "hollow-shaft": {
    name: "ሆሎው ሻፍት ከነነቱ",
    tagline: "ለአስተማማኝ አፈጻጸም ትክክለኛነት እና ዘላቂነት።",
    description: "ከነነቱ ጋር የሚቀርብ ትክክለኛ የስፕላይን ሆሎው ሻፍት።",
    highlights: ["ትክክለኛነት", "ዘላቂነት", "አስተማማኝ አፈጻጸም"],
  },
  "transmission-gears": {
    name: "የትራንስሚሽን ጥርሶች",
    tagline: "ትክክለኛነት። ጥንካሬ። ረጅም እድሜ።",
    description: "ለጊርቦክስ በትክክል የተቀረጹ ሄሊካል ጥርሶች።",
    highlights: ["ከፍተኛ ዘላቂነት", "ትክክለኛ አቀራረጽ", "አስተማማኝ አፈጻጸም"],
  },
  "differential-assembly": {
    name: "የዲፈረንሻል ስብስብ",
    tagline: "ለስላሳ የጉልበት ማስተላለፊያ በትክክል የተሰራ።",
    description: "ለስላሳ የጉልበት ማስተላለፊያ፣ አስተማማኝነት እና ረጅም አገልግሎት በትክክል የተሰራ።",
    highlights: ["ከፍተኛ ዘላቂነት", "አስተማማኝ አፈጻጸም", "ረጅም የአገልግሎት እድሜ"],
  },
  "differential-gears": {
    name: "የዲፈረንሻል ጥርሶች",
    tagline: "ጥንካሬ። ትክክለኛነት። ረጅም እድሜ።",
    description: "ለዲፈረንሻል የሚሆኑ የቤቬል ጥርሶች።",
    highlights: ["ከፍተኛ ዘላቂነት", "ትክክለኛ ምርት", "አስተማማኝ አፈጻጸም"],
  },
  "truck-bearing": {
    name: "የጭነት መኪና ቤሪንግ",
    tagline: "አስተማማኝ ሽክርክሪት። ረጅም የአገልግሎት እድሜ።",
    description: "ለስላሳ እና የተረጋጋ ሽክርክሪት የሚሰጥ ቴፐርድ ሮለር ቤሪንግ።",
    highlights: ["ለስላሳ እና የተረጋጋ አፈጻጸም", "ከፍተኛ ዘላቂነት", "ትክክለኛ መግጠሚያ"],
  },
  "ball-joint": {
    name: "ቦል ጆይንት",
    tagline: "ለስላሳ መንዳት አስተማማኝ ግንኙነት።",
    description: "ለአስተማማኝ የስቲሪንግ እና የሰስፔንሽን ግንኙነት የሚሆን ቦል ጆይንት።",
    highlights: ["አስተማማኝ ግንኙነት", "ለስላሳ አፈጻጸም"],
  },
  "shock-absorber": {
    name: "ሾክ አብዞርበር",
    tagline: "ከፍተኛ ጥራት ያለው የሰስፔንሽን ክፍል።",
    description: "ለሲኖትራክ ተስማሚ የሆነ ከፍተኛ ጥራት ያለው የሰስፔንሽን ክፍል።",
    highlights: ["ለስላሳ ጉዞ", "ዘላቂ እና አስተማማኝ", "ለሲኖትራክ ተስማሚ"],
  },
  "cab-tilt-pump": {
    name: "የጋቢና ማንሻ ፓምፕ",
    tagline: "አስተማማኝ ማንሳት። ደህንነቱ የተጠበቀ አሰራር።",
    description: "ጋቢናውን ለማንሳት በእጅ የሚሰራ የሃይድሮሊክ ፓምፕ።",
    highlights: ["ዘላቂ ግንባታ", "ለስላሳ ማንሳት", "ደህንነቱ የተጠበቀ እና አስተማማኝ"],
  },
  "front-bumper-grille": {
    name: "የፊት ባምፐር እና የመብራት ስብስብ",
    tagline: "ሙሉ የፊት ጋቢና እድሳት።",
    description: "ባምፐር፣ የፊት መብራቶች፣ የጭጋግ መብራት ክፈፎች እና መገጣጠሚያዎች።",
    highlights: ["በቀጥታ የሚገጥም", "ጠንካራ መዋቅር", "ሙሉ የፊት ስብስብ"],
  },
  "suspension-bracket": {
    name: "የሰስፔንሽን መገጣጠሚያ ብራኬት",
    tagline: "ለከባድ ጭነት የተሰራ ጠንካራ ብረት።",
    description: "ለአስቸጋሪ መንገዶች የተሰራ የሰስፔንሽን እና የአክሰል መደገፊያ ብራኬት።",
    highlights: ["ከፍተኛ ጥንካሬ", "ትክክለኛ መግጠሚያ", "ለከባድ ጭነት የተገነባ"],
  },
  "ac-compressor": {
    name: "የኤሲ ኮምፕሬሰር",
    tagline: "ኦሪጅናል የጋቢና ማቀዝቀዣ አፈጻጸም።",
    description: "ለአስተማማኝ የጋቢና አየር ማቀዝቀዣ ኦሪጅናል የሲኖትራክ ኤሲ ኮምፕሬሰር።",
    highlights: ["ኦሪጅናል የሲኖትራክ ምርት", "ባለብዙ ግሩቭ ፑሊ", "ረጅም የአገልግሎት እድሜ"],
  },
  "brake-chamber": {
    name: "የአየር ፍሬን ቻምበር እና ቫልቭ",
    tagline: "በሙሉ ጭነት ላይ አስተማማኝ የማቆም ጉልበት።",
    description: "ከባድ የአየር ፍሬን አክቱዌተር እና ሪሌይ ቫልቭ ከነመገጣጠሚያው።",
    highlights: ["ወጥ የፍሬን ግፊት", "ዝገትን የሚቋቋም", "ለሲኖትራክ ትክክለኛ ልኬት"],
  },
  "gear-shift-lever": {
    name: "የማርሽ መቀየሪያ ሊቨር ስብስብ",
    tagline: "ለስላሳ እና ትክክለኛ የማርሽ አመራረጥ።",
    description: "ሙሉ የጋቢና ማርሽ መቀየሪያ ከነመሸፈኛ ጎማው።",
    highlights: ["ለስላሳ ሽግግር", "አቧራ የማያስገባ ሽፋን", "በቀጥታ የሚገጥም"],
  },
  "connecting-rod": {
    name: "ኮኔክቲንግ ሮድ",
    tagline: "ለከባድ የሞተር ግፊት የተሰራ ጥንካሬ።",
    description: "በትክክል የተቀረጸ የብረት ኮኔክቲንግ ሮድ ከነብሮንዝ ቡሺንጉ።",
    highlights: ["ጠንካራ አሎይ ብረት", "ትክክለኛ ቦር", "ለከባድ ጭነት ዘላቂ"],
  },
  "hydraulic-control-valve": {
    name: "PTO እና የሃይድሮሊክ መቆጣጠሪያ ቫልቭ",
    tagline: "አስተማማኝ የሃይድሮሊክ እና PTO አሰራር።",
    description: "ለፓወር ቴክ-ኦፍ እና ለሃይድሮሊክ አገልግሎት የሚሆን ጠንካራ የመቆጣጠሪያ ቫልቭ።",
    highlights: ["ከፍተኛ ግፊት የሚቋቋም", "ትክክለኛ ቫልቭ", "የማያፈስ መገጣጠሚያ"],
  },
};

export function getCatalogue(lang: Lang): Product[] {
  if (lang === "en") return catalogue;
  return catalogue.map((p) => {
    const tr = catalogueAm[p.slug];
    return {
      ...p,
      name: tr.name,
      tagline: tr.tagline,
      description: tr.description,
      highlights: tr.highlights,
    };
  });
}

/* ------------------------------------------------------------------ */
/* UI Copy Dictionary                                                 */
/* ------------------------------------------------------------------ */

export const ui = {
  en: {
    common: {
      home: "Home",
      requestQuote: "Request a quote",
      whatsapp: "WhatsApp",
      call: "Call",
      allRightsReserved: "All rights reserved.",
      view: "View",
      previousPart: "Previous part",
      nextPart: "Next part",
    },
    header: {
      brandAria: "Zebu Trading, home",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      callPrefix: "Call",
      switchLangAria: "Switch language to Amharic",
      switchLabel: "አማ",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
    },
    hero: {
      title: "Genuine Sinotruk and HOWO parts, in stock in Addis Ababa.",
      subtitle:
        "Zebu Trading imports and supplies original heavy-duty truck parts to fleets, contractors and mines across Ethiopia. Tell us what your truck needs and we will confirm what is on our shelves.",
      searchPlaceholder: "Part name or number, e.g. oil filter",
      searchLabel: "Part name or number",
      findParts: "Find parts",
      whatsappAction: "Message us on WhatsApp",
    },
    home: {
      catalogEyebrow: "Parts Catalog",
      catalogTitle: "Ten families of genuine Sinotruk & HOWO parts",
      openFullCatalog: "Open full catalog",
      viewParts: "View parts",
      hubPages: [
        {
          eyebrow: "Why Zebu",
          title: "Genuine parts, zero shortcuts",
          text: "Why fleets, contractors, mining operators and government organizations trust Zebu Trading.",
          href: "/why-zebu",
          cta: "Why choose Zebu",
        },
        {
          eyebrow: "Warehouse",
          title: "900 m² in Gofa Gebreal",
          text: "Organised by part family for fast counter pickup in Addis Ababa and dispatch across Ethiopia.",
          href: "/warehouse",
          cta: "See warehouse & reach",
        },
        {
          eyebrow: "Our story",
          title: "Built since 2021",
          text: "How we grew from a focused Sinotruk importer into a trusted regional wholesale supplier.",
          href: "/story",
          cta: "Read our story",
        },
      ],
      bannerTitle: "Need a part number checked today?",
      bannerBody:
        "Tell us your truck model and the part you need. We will confirm stock in Addis Ababa and send a quote quickly.",
    },
    partsPage: {
      eyebrow: "Spare Parts Catalog",
      title: "Genuine Sinotruk & HOWO parts, organised by system",
      description:
        "Search by component name, filter by truck series, or open any family to inspect what we stock in our Addis Ababa warehouse.",
      crumb: "Parts",
      whatsappDesk: "WhatsApp parts desk",
      showroomEyebrow: "Product Showroom",
      showroomTitle: "Inspect stocked products in detail",
      showroomDesc:
        "Pick any product below to view real part photos, check printed brands and part numbers, and request a quote straight from our Addis Ababa counter.",
      oemTitle: "Have a Sinotruk OEM part number?",
      oemBody:
        "Send the part number, truck model, or a clear photo on WhatsApp or via our quote form and our team will confirm stock and pricing.",
      openQuoteForm: "Open quote form",
    },
    showroom: {
      dragToRotate: "Genuine stocked part",
      chooseProduct: "Choose a product",
      brand: "Brand",
      partNumbers: "Part numbers",
      requestThisPart: "Request this part",
      moreInFamily: "More in this family",
    },
    catalog: {
      searchLabel: "Search spare parts",
      searchPlaceholder: "Search part name or family, e.g. turbo, oil filter, radiator...",
      clearSearch: "Clear search",
      truckLabel: "Truck:",
      allTrucks: "All",
      allFamilies: "All families",
      showing: "Showing",
      of: "of",
      partFamilies: "part families",
      coreLinesStocked: "core component lines stocked",
      clearAllFilters: "Clear all filters",
      directMatches: "Direct component matches",
      viewFamily: "View family",
      requestQuote: "Request quote",
      moreInsidePrefix: "+",
      moreInsideSuffix: "more component lines inside",
      exploreFamily: "Explore family",
      quote: "Quote",
      noMatchTitle: "No matching part family found",
      noMatchBody:
        "We stock many specific Sinotruk and HOWO part numbers that are not listed online. Send us “{query}” and our counter team will check the shelves right away.",
      yourPart: "your part",
      askAboutPart: "Ask about this part",
      resetFilters: "Reset filters",
    },
    partDetail: {
      allSpareParts: "All spare parts",
      inAddis: "in Addis Ababa",
      compatibleWith: "Compatible with",
      needFastTitle: "Need this part fast?",
      needFastBody:
        "Request pricing and stock confirmation directly from our counter team in Gofa Gebreal.",
      askWhatsApp: "Ask on WhatsApp",
      viewerEyebrow: "Product Gallery",
      inspectIn3D: "Inspect {name} in stock",
      viewerDesc:
        "Browse real photos of each stocked part, confirm part numbers, and send a direct quote request.",
      systemEyebrow: "System Showcase",
      assemblyPreview: "{name} assembly preview",
      systemDesc:
        "Explore genuine stocked components for this system family. Ask our parts desk with your truck model or OEM part number for exact stock availability.",
      stockHeading: "What we stock in this family",
      stockSub: "Select any component below to start a pre-filled quote request for your truck.",
      coreLinesCount: "{count} core component lines",
      requestThisPart: "Request this part",
      qualityTitle: "Genuine Sinotruk & HOWO quality",
      qualityBody:
        "Every component is sourced directly from trusted Chinese suppliers and inspected before shelving in Addis Ababa.",
      dispatchTitle: "Ready for fast fleet dispatch",
      dispatchBody:
        "Stocked in our 900 m² Gofa Gebreal warehouse for quick counter pickup or dispatch across Ethiopia.",
      relatedTitle: "Related part families",
      browseAll: "Browse all 10 families",
      exploreFamily: "Explore family",
      whatsappPrefill: "Hello Zebu Trading, I would like a quote for {name}.",
    },
    whyPage: {
      eyebrow: "Why Zebu Trading",
      title: "Genuine parts, ready stock and honest service",
      description:
        "We built Zebu around short lead times and durable Sinotruk & HOWO spare parts — so your repair takes hours, not weeks.",
      crumb: "Why Zebu",
      browseCatalog: "Browse parts catalog",
      sectionTitle: "A parts supplier that keeps your trucks moving",
      sectionBody:
        "Downtime is the most expensive part of owning a heavy truck. We built Zebu around short lead times, genuine parts and plain, honest service, so a repair is a few hours of work and not a few weeks of waiting.",
      whoWeSupply: "Who we supply",
      coreValuesTitle: "Our core values",
      coreValuesSub:
        "Every order, wholesale contract and counter pickup is guided by four commitments.",
      ourVision: "Our vision",
      ourMission: "Our mission",
    },
    warehousePage: {
      eyebrow: "Addis Ababa Facility",
      title: "900 m² organised for fast dispatch",
      description:
        "Located in Gofa Gebreal, in front of Wegagen Bank, our warehouse holds genuine Sinotruk and HOWO spare parts sorted by system for rapid counter pickup and regional delivery.",
      crumb: "Warehouse",
      openMaps: "Open in Google Maps",
      browseStocked: "Browse stocked parts",
      sectionTitle: "A 900 m² warehouse built for fast dispatch",
      sectionBody:
        "Our stock is organised by part family and kept in original packaging, so orders are picked quickly and leave the gate on time. From Addis Ababa we supply customers across Ethiopia and a growing network across the region.",
      servingSince: "Serving since",
      warehouseSpace: "Warehouse space",
      partFamilies: "Part families",
      unitSqM: " m²",
      visitTitle: "Visit our counter in Addis Ababa",
      arrangeCta: "Arrange pickup or delivery",
    },
    storyPage: {
      eyebrow: "Our Story",
      title: "Founded in 2021 to keep Ethiopia's fleets moving",
      description:
        "From day one, Zebu Trading PLC focused on one mission: making genuine Sinotruk and HOWO spare parts reliable, accessible and cost-effective across Ethiopia.",
      crumb: "Our story",
      seeWarehouse: "See our warehouse",
      exploreCatalog: "Explore parts catalog",
      timelineTitle: "Built to meet Ethiopia’s demand for genuine truck parts",
      timelineBody:
        "Zebu Trading was founded to answer a simple need: trucks that run on Ethiopian roads should be repaired with parts they can trust. Each year since, we have widened the range, strengthened the supply chain and earned more trust.",
      vision: "Vision",
      mission: "Mission",
    },
    contactPage: {
      eyebrow: "Contact & Quotes",
      title: "Ask our parts desk for availability & pricing",
      description:
        "Fill in the truck model and part you need, then send your request directly via WhatsApp, Telegram or phone.",
      crumb: "Contact",
    },
    quote: {
      heading: "Tell us the part you need",
      intro:
        "Send the part name or number and your truck model. We reply with availability and a price quote. Calling is just as welcome.",
      phone: "Phone",
      or: " or ",
      whatsappTelegram: "WhatsApp and Telegram",
      visitUs: "Visit us",
      openMaps: "Open in Google Maps",
      website: "Website",
      yourName: "Your name",
      phoneNumber: "Phone number",
      company: "Company",
      optional: "optional",
      truckBrand: "Truck brand",
      truckOther: "Other or not sure",
      partFamily: "Part family",
      notSureYet: "Not sure yet",
      quantity: "Quantity",
      partNameOrNumber: "Part name or number",
      partPlaceholder: "e.g. oil filter, water pump, brake chamber",
      notesLabel: "Anything else we should know",
      notesPlaceholder: "Truck model and year, chassis number, delivery location",
      sendWhatsApp: "Send on WhatsApp",
      sendTelegram: "Send on Telegram",
      errName: "Enter your name.",
      errPhone: "Enter a phone number we can call, like 0911 000 000.",
      errPart: "Tell us the part name or number.",
      errStatus: "Please fix the highlighted fields.",
      statusWhatsApp: "Your message is ready in WhatsApp. Press send there to reach us.",
      statusTelegramCopied: "Message copied. Paste it into the Telegram chat and press send.",
      statusTelegramFallback: "Telegram is opening. Please type your request in the chat.",
      msgGreeting: "Hello Zebu Trading, I would like a quote.",
      msgName: "Name",
      msgPhone: "Phone",
      msgCompany: "Company",
      msgTruck: "Truck",
      msgFamily: "Part family",
      msgPart: "Part",
      msgQuantity: "Quantity",
      msgNotes: "Notes",
    },
    footer: {
      explore: "Explore",
      reachUs: "Reach us",
      whatsappTelegram: "WhatsApp and Telegram",
      tagline: "Importer and wholesale supplier of Sinotruk and HOWO truck spare parts.",
    },
    whatsappBtn: {
      aria: "Chat with Zebu Trading on WhatsApp",
      label: "Chat with us",
    },
    notFound: {
      title: "Page not found",
      body: "The page you are looking for does not exist or has moved. The parts catalogue and our contact details are on the home page.",
      backHome: "Back to home",
    },
  },
  am: {
    common: {
      home: "መነሻ",
      requestQuote: "ዋጋ ይጠይቁ",
      whatsapp: "ዋትስአፕ",
      call: "ይደውሉ",
      allRightsReserved: "መብቱ በህግ የተጠበቀ ነው።",
      view: "ይመልከቱ",
      previousPart: "ቀዳሚ መለዋወጫ",
      nextPart: "ቀጣይ መለዋወጫ",
    },
    header: {
      brandAria: "ዘቡ ትሬዲንግ፣ መነሻ",
      openMenu: "ሜኑ ክፈት",
      closeMenu: "ሜኑ ዝጋ",
      callPrefix: "ይደውሉ",
      switchLangAria: "ቋንቋ ወደ እንግሊዝኛ ቀይር",
      switchLabel: "EN",
      switchToDark: "ወደ ጨለማ ገጽታ ቀይር",
      switchToLight: "ወደ ብርሃን ገጽታ ቀይር",
    },
    hero: {
      title: "ኦሪጅናል የሲኖትራክ እና የሆዎ መለዋወጫዎች፣ አዲስ አበባ ውስጥ በስቶክ ይገኛሉ።",
      subtitle:
        "ዘቡ ትሬዲንግ በመላው ኢትዮጵያ ለሚገኙ ፍሊቶች፣ ኮንትራክተሮች እና የማዕድን ድርጅቶች ኦሪጅናል የከባድ መኪና መለዋወጫዎችን ያስመጣል፣ ያቀርባል። መኪናዎ የሚፈልገውን ይንገሩን፤ በመደርደሪያችን ያለውን እናረጋግጥልዎታለን።",
      searchPlaceholder: "የመለዋወጫ ስም ወይም ቁጥር፣ ለምሳሌ የዘይት ፊልተር",
      searchLabel: "የመለዋወጫ ስም ወይም ቁጥር",
      findParts: "መለዋወጫ ይፈልጉ",
      whatsappAction: "በዋትስአፕ መልዕክት ይላኩልን",
    },
    home: {
      catalogEyebrow: "የመለዋወጫ ካታሎግ",
      catalogTitle: "አስር የኦሪጅናል ሲኖትራክ እና ሆዎ መለዋወጫ ምድቦች",
      openFullCatalog: "ሙሉ ካታሎግ ክፈት",
      viewParts: "መለዋወጫዎችን ይመልከቱ",
      hubPages: [
        {
          eyebrow: "ለምን ዘቡ",
          title: "ኦሪጅናል መለዋወጫ፣ ያለ አቋራጭ",
          text: "ፍሊቶች፣ ኮንትራክተሮች፣ የማዕድን ኦፕሬተሮች እና የመንግስት ተቋማት ዘቡ ትሬዲንግን ለምን እንደሚያምኑ።",
          href: "/why-zebu",
          cta: "ለምን ዘቡን ይምረጡ",
        },
        {
          eyebrow: "መጋዘን",
          title: "900 ካ.ሜ በጎፋ ገብርኤል",
          text: "በአዲስ አበባ ፈጣን አገልግሎት እና በመላው ኢትዮጵያ ለማድረስ በምድብ የተደራጀ መጋዘን።",
          href: "/warehouse",
          cta: "መጋዘን እና ተደራሽነት ይመልከቱ",
        },
        {
          eyebrow: "ታሪካችን",
          title: "ከ2013 ዓ.ም. ጀምሮ የተገነባ",
          text: "ከሲኖትራክ መለዋወጫ አስመጪነት ወደ ታማኝ የቀጣና የጅምላ አቅራቢነት እንዴት እንዳደግን።",
          href: "/story",
          cta: "ታሪካችንን ያንብቡ",
        },
      ],
      bannerTitle: "ዛሬውኑ የመለዋወጫ ቁጥር ማረጋገጥ ይፈልጋሉ?",
      bannerBody:
        "የመኪናዎን ሞዴል እና የሚፈልጉትን መለዋወጫ ይንገሩን። አዲስ አበባ ያለውን ክምችት አረጋግጠን በፍጥነት ዋጋ እንልክልዎታለን።",
    },
    partsPage: {
      eyebrow: "የመለዋወጫ ካታሎግ",
      title: "ኦሪጅናል የሲኖትራክ እና የሆዎ መለዋወጫዎች፣ በስርዓት የተደራጁ",
      description:
        "በክፍል ስም ይፈልጉ፣ በመኪና ሞዴል ያጣሩ፣ ወይም በአዲስ አበባ መጋዘናችን ያለውን ክምችት ለማየት ማንኛውንም ምድብ ይክፈቱ።",
      crumb: "መለዋወጫዎች",
      whatsappDesk: "የዋትስአፕ መለዋወጫ ክፍል",
      showroomEyebrow: "የምርት ማሳያ",
      showroomTitle: "በስቶክ ያሉ ምርቶችን በዝርዝር ይመልከቱ",
      showroomDesc:
        "ትክክለኛ የምርት ፎቶዎችን ለማየት፣ የምርት ስሞችን እና ቁጥሮችን ለማረጋገጥ ከታች ያሉትን ምርቶች ይምረጡ እና በቀጥታ ዋጋ ይጠይቁ።",
      oemTitle: "የሲኖትራክ OEM መለዋወጫ ቁጥር አለዎት?",
      oemBody:
        "የመለዋወጫ ቁጥሩን፣ የመኪናውን ሞዴል ወይም ግልጽ ፎቶ በዋትስአፕ ወይም በዋጋ መጠየቂያ ቅጻችን ይላኩ፤ ቡድናችን ክምችቱን እና ዋጋውን ያረጋግጣል።",
      openQuoteForm: "የዋጋ መጠየቂያ ቅጽ ክፈት",
    },
    showroom: {
      dragToRotate: "ኦሪጅናል የስቶክ መለዋወጫ",
      chooseProduct: "ምርት ይምረጡ",
      brand: "ብራንድ",
      partNumbers: "የመለዋወጫ ቁጥሮች",
      requestThisPart: "ይህን መለዋወጫ ይጠይቁ",
      moreInFamily: "በዚህ ምድብ ተጨማሪ",
    },
    catalog: {
      searchLabel: "መለዋወጫዎችን ይፈልጉ",
      searchPlaceholder: "የመለዋወጫ ስም ወይም ምድብ ይፈልጉ፣ ለምሳሌ ተርቦ፣ የዘይት ፊልተር...",
      clearSearch: "ፍለጋውን አጽዳ",
      truckLabel: "መኪና:",
      allTrucks: "ሁሉም",
      allFamilies: "ሁሉም ምድቦች",
      showing: "እየታዩ ያሉት",
      of: "ከ",
      partFamilies: "የመለዋወጫ ምድቦች",
      coreLinesStocked: "ዋና የመለዋወጫ አይነቶች በስቶክ አሉ",
      clearAllFilters: "ሁሉንም ማጣሪያዎች አጽዳ",
      directMatches: "ቀጥታ የተገኙ መለዋወጫዎች",
      viewFamily: "ምድቡን ይመልከቱ",
      requestQuote: "ዋጋ ይጠይቁ",
      moreInsidePrefix: "+",
      moreInsideSuffix: "ተጨማሪ ክፍሎች በውስጡ አሉ",
      exploreFamily: "ምድቡን ያስሱ",
      quote: "ዋጋ",
      noMatchTitle: "ተመሳሳይ የመለዋወጫ ምድብ አልተገኘም",
      noMatchBody:
        "ኦንላይን ያልተዘረዘሩ ብዙ የሲኖትራክ እና የሆዎ መለዋወጫ ቁጥሮች በስቶክ አሉን። “{query}”ን ይላኩልንና ቡድናችን መደርደሪያውን ወዲያውኑ ያያል።",
      yourPart: "የሚፈልጉትን መለዋወጫ",
      askAboutPart: "ስለዚህ መለዋወጫ ይጠይቁ",
      resetFilters: "ማጣሪያዎችን ዳግም አስጀምር",
    },
    partDetail: {
      allSpareParts: "ሁሉም መለዋወጫዎች",
      inAddis: "አዲስ አበባ",
      compatibleWith: "ተስማሚ የሆነው ለ",
      needFastTitle: "ይህን መለዋወጫ በፍጥነት ይፈልጋሉ?",
      needFastBody: "ጎፋ ገብርኤል ከሚገኘው ቢሯችን በቀጥታ የዋጋ እና የስቶክ ማረጋገጫ ይጠይቁ።",
      askWhatsApp: "በዋትስአፕ ይጠይቁ",
      viewerEyebrow: "የምርት እይታ",
      inspectIn3D: "{name}ን በዝርዝር ይመልከቱ",
      viewerDesc: "የእያንዳንዱን ምርት ትክክለኛ ፎቶ ይመልከቱ፣ ቁጥሮችን ያረጋግጡ እና በቀጥታ ዋጋ ይጠይቁ።",
      systemEyebrow: "የስርዓት እይታ",
      assemblyPreview: "የ{name} ቅድመ እይታ",
      systemDesc:
        "በዚህ ምድብ ያሉ ኦሪጅናል መለዋወጫዎችን ይመልከቱ። ትክክለኛውን ስቶክ ለማረጋገጥ የመኪናዎን ሞዴል ወይም OEM ቁጥር ይላኩልን።",
      stockHeading: "በዚህ ምድብ በስቶክ ያሉን",
      stockSub: "ለመኪናዎ ቀድሞ የተሞላ የዋጋ ጥያቄ ለመጀመር ከታች ያለውን ማንኛውንም ክፍል ይምረጡ።",
      coreLinesCount: "{count} ዋና የመለዋወጫ አይነቶች",
      requestThisPart: "ይህን መለዋወጫ ይጠይቁ",
      qualityTitle: "ኦሪጅናል የሲኖትራክ እና የሆዎ ጥራት",
      qualityBody:
        "እያንዳንዱ መለዋወጫ ከታመኑ የቻይና አቅራቢዎች በቀጥታ የሚመጣ እና አዲስ አበባ ከመደርደሩ በፊት የሚፈተሽ ነው።",
      dispatchTitle: "ለፈጣን የፍሊት አቅርቦት ዝግጁ",
      dispatchBody:
        "በጎፋ ገብርኤል ባለው 900 ካ.ሜ መጋዘናችን ለፈጣን አገልግሎት እና በመላው ኢትዮጵያ ለመላክ ተዘጋጅቷል።",
      relatedTitle: "ተዛማጅ የመለዋወጫ ምድቦች",
      browseAll: "ሁሉንም 10 ምድቦች ይመልከቱ",
      exploreFamily: "ምድቡን ያስሱ",
      whatsappPrefill: "ሰላም ዘቡ ትሬዲንግ፣ ለ{name} የዋጋ ግምት እፈልጋለሁ።",
    },
    whyPage: {
      eyebrow: "ለምን ዘቡ ትሬዲንግ",
      title: "ኦሪጅናል መለዋወጫዎች፣ ዝግጁ ስቶክ እና ታማኝ አገልግሎት",
      description:
        "ዘቡን የገነባነው በአጭር የማስረከቢያ ጊዜ እና በጠንካራ የሲኖትራክ እና የሆዎ መለዋወጫዎች ዙሪያ ነው — ጥገናዎ ሳምንታት ሳይሆን ሰዓታት ብቻ እንዲወስድ።",
      crumb: "ለምን ዘቡ",
      browseCatalog: "የመለዋወጫ ካታሎግ ይመልከቱ",
      sectionTitle: "መኪኖችዎን በእንቅስቃሴ ላይ የሚያቆይ የመለዋወጫ አቅራቢ",
      sectionBody:
        "ከባድ መኪና ሲቆም የሚያስከትለው ኪሳራ ከፍተኛ ነው። ዘቡን የገነባነው በአጭር ጊዜ፣ በኦሪጅናል መለዋወጫ እና በቅን አገልግሎት ላይ ነው፤ ስለዚህ ጥገና ጥቂት ሰዓታት እንጂ ሳምንታት አይፈጅም።",
      whoWeSupply: "የምናቀርብላቸው ደንበኞች",
      coreValuesTitle: "ዋና እሴቶቻችን",
      coreValuesSub: "እያንዳንዱ ትዕዛዝ፣ የጅምላ ውል እና አገልግሎት በአራት መርሆዎች ይመራል።",
      ourVision: "ራዕያችን",
      ourMission: "ተልዕኳችን",
    },
    warehousePage: {
      eyebrow: "የአዲስ አበባ መጋዘን",
      title: "ለፈጣን አቅርቦት የተደራጀ 900 ካሬ ሜትር መጋዘን",
      description:
        "ጎፋ ገብርኤል፣ ወጋገን ባንክ ፊት ለፊት የሚገኘው መጋዘናችን ለፈጣን አገልግሎት እና ለክልል ስርጭት በስርዓት የተደራጁ ኦሪጅናል የሲኖትራክ እና የሆዎ መለዋወጫዎችን ይዟል።",
      crumb: "መጋዘን",
      openMaps: "በGoogle Maps ክፈት",
      browseStocked: "በስቶክ ያሉ መለዋወጫዎችን ይመልከቱ",
      sectionTitle: "ለፈጣን አቅርቦት የተገነባ 900 ካሬ ሜትር መጋዘን",
      sectionBody:
        "ክምችታችን በምድብ ተደራጅቶ በኦሪጅናል ማሸጊያው ይቀመጣል፤ ስለዚህ ትዕዛዞች በፍጥነት ተዘጋጅተው በሰዓቱ ይወጣሉ። ከአዲስ አበባ በመላው ኢትዮጵያ እና በቀጣናው ላሉ ደንበኞች እናቀርባለን።",
      servingSince: "አገልግሎት ከጀመርን",
      warehouseSpace: "የመጋዘን ስፋት",
      partFamilies: "የመለዋወጫ ምድቦች",
      unitSqM: " ካ.ሜ",
      visitTitle: "አዲስ አበባ የሚገኘውን ቢሯችንን ይጎብኙ",
      arrangeCta: "መረከቢያ ወይም መላኪያ ያመቻቹ",
    },
    storyPage: {
      eyebrow: "ታሪካችን",
      title: "የኢትዮጵያን ፍሊቶች ለማንቀሳቀስ በ2013 ዓ.ም. ተመሰረተ",
      description:
        "ከመጀመሪያው ቀን ጀምሮ ዘቡ ትሬዲንግ በአንድ ተልዕኮ ላይ አተኩሯል፡ ኦሪጅናል የሲኖትራክ እና የሆዎ መለዋወጫዎችን በመላው ኢትዮጵያ ተደራሽ እና ወጪ ቆጣቢ ማድረግ።",
      crumb: "ታሪካችን",
      seeWarehouse: "መጋዘናችንን ይመልከቱ",
      exploreCatalog: "የመለዋወጫ ካታሎግ ያስሱ",
      timelineTitle: "የኢትዮጵያን የኦሪጅናል መኪና መለዋወጫ ፍላጎት ለማሟላት የተገነባ",
      timelineBody:
        "ዘቡ ትሬዲንግ የተመሰረተው ለአንድ ቀላል ፍላጎት ምላሽ ለመስጠት ነው፡ በኢትዮጵያ መንገዶች የሚሮጡ መኪኖች በሚታመኑ መለዋወጫዎች መጠገን አለባቸው። ከዚያ ጊዜ ጀምሮ አቅርቦታችንን እያሰፋን ታማኝነትን አትርፈናል።",
      vision: "ራዕይ",
      mission: "ተልዕኮ",
    },
    contactPage: {
      eyebrow: "መገናኛ እና የዋጋ ጥያቄ",
      title: "ስለ ክምችት እና ዋጋ የመለዋወጫ ክፍላችንን ይጠይቁ",
      description:
        "የመኪናውን ሞዴል እና የሚፈልጉትን መለዋወጫ ይሙሉ፣ ከዚያም ጥያቄዎን በዋትስአፕ፣ በቴሌግራም ወይም በስልክ ይላኩ።",
      crumb: "ያግኙን",
    },
    quote: {
      heading: "የሚፈልጉትን መለዋወጫ ይንገሩን",
      intro:
        "የመለዋወጫውን ስም ወይም ቁጥር እና የመኪናውን ሞዴል ይላኩ። ስለ ክምችቱ እና ዋጋው ምላሽ እንሰጣለን። መደወልም ይችላሉ።",
      phone: "ስልክ",
      or: " ወይም ",
      whatsappTelegram: "ዋትስአፕ እና ቴሌግራም",
      visitUs: "ይጎብኙን",
      openMaps: "በGoogle Maps ክፈት",
      website: "ድህረ ገጽ",
      yourName: "ስምዎ",
      phoneNumber: "ስልክ ቁጥር",
      company: "ድርጅት",
      optional: "አማራጭ",
      truckBrand: "የመኪናው አይነት",
      truckOther: "ሌላ ወይም እርግጠኛ አይደለሁም",
      partFamily: "የመለዋወጫ ምድብ",
      notSureYet: "ገና እርግጠኛ አይደለሁም",
      quantity: "ብዛት",
      partNameOrNumber: "የመለዋወጫ ስም ወይም ቁጥር",
      partPlaceholder: "ለምሳሌ የዘይት ፊልተር፣ የውሃ ፓምፕ፣ ፍሬን ቻምበር",
      notesLabel: "ማወቅ ያለብን ተጨማሪ ነገር",
      notesPlaceholder: "የመኪናው ሞዴል እና ዓ.ም፣ የሻሲ ቁጥር፣ የመላኪያ ቦታ",
      sendWhatsApp: "በዋትስአፕ ይላኩ",
      sendTelegram: "በቴሌግራም ይላኩ",
      errName: "እባክዎ ስምዎን ያስገቡ።",
      errPhone: "ልንደውልልዎ የምንችለውን ስልክ ቁጥር ያስገቡ (ለምሳሌ 0911 000 000)።",
      errPart: "እባክዎ የመለዋወጫውን ስም ወይም ቁጥር ይግለጹ።",
      errStatus: "እባክዎ የቀዩትን ሳጥኖች ያስተካክሉ።",
      statusWhatsApp: "መልዕክትዎ በዋትስአፕ ተዘጋጅቷል። እዚያው መላክን ይጫኑ።",
      statusTelegramCopied: "መልዕክቱ ተቀድቷል። በቴሌግራም ቻቱ ላይ ለጥፈው ይላኩ።",
      statusTelegramFallback: "ቴሌግራም እየተከፈተ ነው። እባክዎ ጥያቄዎን በቻቱ ውስጥ ይጻፉ።",
      msgGreeting: "ሰላም ዘቡ ትሬዲንግ፣ የዋጋ ግምት እፈልጋለሁ።",
      msgName: "ስም",
      msgPhone: "ስልክ",
      msgCompany: "ድርጅት",
      msgTruck: "መኪና",
      msgFamily: "ምድብ",
      msgPart: "መለዋወጫ",
      msgQuantity: "ብዛት",
      msgNotes: "ማስታወሻ",
    },
    footer: {
      explore: "ገጾች",
      reachUs: "ያግኙን",
      whatsappTelegram: "ዋትስአፕ እና ቴሌግራም",
      tagline: "የሲኖትራክ እና የሆዎ የጭነት መኪና መለዋወጫዎች አስመጪ እና የጅምላ አቅራቢ።",
    },
    whatsappBtn: {
      aria: "ከዘቡ ትሬዲንግ ጋር በዋትስአፕ ያውሩ",
      label: "ያውሩን",
    },
    notFound: {
      title: "ገጹ አልተገኘም",
      body: "የሚፈልጉት ገጽ የለም ወይም ተዛውሯል። የመለዋወጫ ካታሎጉ እና አድራሻችን በመነሻ ገጹ ላይ ይገኛሉ።",
      backHome: "ወደ መነሻ ተመለስ",
    },
  },
} as const;
