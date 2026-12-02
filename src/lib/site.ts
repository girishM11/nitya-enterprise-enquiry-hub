import { SITE_IMAGES, type ImageAsset } from "./images";

const {
  boomLift,
  crane,
  duckLift,
  manLift,
  scaffolding,
  scissorLift,
  spiderLift,
  verticalMast,
} = SITE_IMAGES;

export const COMPANY = {
  name: "NITYA ENTERPRISES",
  phone: "+91 9137873236",
  phoneHref: "tel:+919137873236",
  altPhone: "+91 8208865417",
  altPhoneHref: "tel:+918208865417",
  whatsappNumber: "919137873236",
  email: "nityaenterprises012@gmail.com",
  location: "Kalyan, Maharashtra, India",
  mapEmbed: "https://www.google.com/maps?q=Kalyan,+Maharashtra,+India&z=12&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Kalyan%2C+Maharashtra%2C+India",
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/rental-services", label: "Rental Services" },
  { to: "/sales", label: "Sales" },
  { to: "/other-services", label: "Other Services" },
  { to: "/contact", label: "Contact Us" },
] as const;

/** Shown wherever the real figure has not been supplied by the company yet. */
export const ON_REQUEST = "On request";

export type Product = {
  slug: string;
  name: string;
  image: ImageAsset;
  description: string;
  /** Offered on the Rental Services page. */
  rental: boolean;
  specs: { label: string; value: string }[];
};

const liftSpecs = [
  { label: "Working height", value: ON_REQUEST },
  { label: "Platform capacity", value: ON_REQUEST },
  { label: "Power source", value: ON_REQUEST },
  { label: "Model / make", value: ON_REQUEST },
];

export const PRODUCTS: Product[] = [
  {
    slug: "man-lift",
    name: "Man Lift",
    image: manLift,
    description:
      "A compact personnel lift that takes one operator straight up to the work area — suited to indoor maintenance and installation tasks.",
    rental: true,
    specs: liftSpecs,
  },
  {
    slug: "boom-lift",
    name: "Boom Lift",
    image: boomLift,
    description:
      "An extendable boom with a work platform, giving both height and outreach for work on facades, structures and hard-to-reach areas.",
    rental: true,
    specs: [...liftSpecs.slice(0, 1), { label: "Horizontal outreach", value: ON_REQUEST }, ...liftSpecs.slice(1)],
  },
  {
    slug: "scissor-lift",
    name: "Scissor Lift",
    image: scissorLift,
    description:
      "A vertical lift with a wide, stable platform for people, tools and materials — a practical choice for warehouses, plants and fit-out work.",
    rental: true,
    specs: [...liftSpecs.slice(0, 2), { label: "Platform size", value: ON_REQUEST }, ...liftSpecs.slice(2)],
  },
  {
    slug: "spider-lift",
    name: "Spider Lift",
    image: spiderLift,
    description:
      "A compact lift on outrigger legs that passes through narrow access points and sets up on sensitive or uneven floors.",
    rental: true,
    specs: [...liftSpecs.slice(0, 1), { label: "Horizontal outreach", value: ON_REQUEST }, ...liftSpecs.slice(1)],
  },
  {
    slug: "duck-lift",
    name: "Duck Lift",
    image: duckLift,
    description:
      "A portable lift for raising and positioning materials at height during installation and fit-out work.",
    rental: true,
    specs: [
      { label: "Lifting height", value: ON_REQUEST },
      { label: "Load capacity", value: ON_REQUEST },
      { label: "Operation", value: ON_REQUEST },
      { label: "Model / make", value: ON_REQUEST },
    ],
  },
  {
    slug: "crane",
    name: "Crane",
    image: crane,
    description:
      "Lifting equipment for moving heavy loads on construction, infrastructure and industrial sites.",
    rental: true,
    specs: [
      { label: "Lifting capacity", value: ON_REQUEST },
      { label: "Boom length", value: ON_REQUEST },
      { label: "Crane type", value: ON_REQUEST },
      { label: "Model / make", value: ON_REQUEST },
    ],
  },
  {
    slug: "vertical-mast-boom-lift",
    name: "Vertical Mast Boom Lift",
    image: verticalMast,
    description:
      "A vertical mast with a short jib that reaches up and over obstacles while keeping a small footprint in tight indoor spaces.",
    rental: false,
    specs: liftSpecs,
  },
  {
    slug: "aluminium-scaffolding",
    name: "Aluminium Scaffolding",
    image: scaffolding,
    description:
      "Lightweight mobile scaffolding towers that are quick to assemble, move and dismantle for work at height.",
    rental: true,
    specs: [
      { label: "Tower height", value: ON_REQUEST },
      { label: "Platform size", value: ON_REQUEST },
      { label: "Load capacity", value: ON_REQUEST },
      { label: "Configuration", value: ON_REQUEST },
    ],
  },
];

export const RENTAL_PRODUCTS = PRODUCTS.filter((p) => p.rental);

export const OTHER_SERVICES = [
  {
    slug: "amc",
    name: "Annual Maintenance Contract (AMC)",
    short: "AMC",
    description:
      "A yearly maintenance agreement for your access and material handling equipment, so upkeep is planned rather than reactive.",
  },
  {
    slug: "machine-maintenance",
    name: "Machine Maintenance",
    short: "Maintenance",
    description:
      "Servicing and repair support for access equipment and material handling machines to keep them in dependable working condition.",
  },
  {
    slug: "paid-technical-visits",
    name: "Paid Technical Visits",
    short: "Technical Visits",
    description:
      "An on-site visit by a technician to assess a machine, diagnose a problem or advise on the next step — charged per visit.",
  },
  {
    slug: "equipment-inspection",
    name: "Equipment Inspection",
    short: "Inspection",
    description:
      "A structured check of your equipment's condition and safe working order before it goes to work or back into service.",
  },
  {
    slug: "aluminium-scaffolding",
    name: "Aluminium Scaffolding Sales & Rental",
    short: "Scaffolding",
    description:
      "Aluminium scaffolding towers available to buy outright or to rent for the duration of your project.",
  },
] as const;

export const INDUSTRIES = [
  { name: "Construction", text: "Access and lifting equipment for building sites." },
  { name: "Manufacturing", text: "Work-at-height support inside plants and factories." },
  { name: "Warehousing", text: "Lifts for racking, lighting and facility upkeep." },
  { name: "Infrastructure", text: "Equipment for large civil and public works." },
  { name: "Industrial Maintenance", text: "Safe access for shutdowns and routine repairs." },
  { name: "Commercial Buildings", text: "Compact machines for facades, atriums and interiors." },
] as const;

export const SERVICE_OPTIONS = [
  "Equipment Rental",
  "Equipment Sales",
  ...OTHER_SERVICES.map((s) => s.name),
] as const;

export const EQUIPMENT_OPTIONS = [...PRODUCTS.map((p) => p.name), "Other / Not sure"] as const;

/** Illustrations are never presented as evidence of completed company work. */
export const PROJECT_GALLERY = [
  { id: "boom", title: "Boom Lift", category: "machines", image: boomLift, alt: "Boom Lift", illustrative: true },
  { id: "yard", title: "Equipment Yard", category: "sites", image: SITE_IMAGES.yard, alt: "Rows of scissor lifts and boom lifts in an equipment yard", illustrative: true },
  { id: "scissor", title: "Scissor Lift", category: "machines", image: scissorLift, alt: "Scissor Lift", illustrative: true },
  { id: "crane", title: "Crane", category: "machines", image: crane, alt: "Crane", illustrative: true },
  { id: "industrial", title: "Industrial Site", category: "sites", image: SITE_IMAGES.industries, alt: "Industrial Site", illustrative: true },
  { id: "spider", title: "Spider Lift", category: "machines", image: spiderLift, alt: "Spider Lift", illustrative: true },
] satisfies { id: string; title: string; category: "machines" | "sites" | "completed"; image: ImageAsset; alt: string; illustrative: boolean }[];
