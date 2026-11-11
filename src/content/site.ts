/**
 * All website copy lives here. Edit text, services, cases and contact details
 * in this one file — the pages read from it.
 */

export const site = {
  name: "Cinmach Productions",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cinmachproductions.com",
  tagline: "Strategy . Storytelling . Production . Growth",
  description:
    "A growth-led creative marketing and cinematic production agency for brands that refuse to blend into the background.",
  email: "info@cinmachproductions.com",
  phone: "+973 3800 1600",
  phoneE164: "+97338001600",
  whatsapp: "https://wa.me/97338001600",
  address: { locality: "Alhidd", region: "Muharraq Governorate", country: "Bahrain", countryCode: "BH" },
  addressLine: "Alhidd, Kingdom of Bahrain",
  bookingBadge: "Now booking 2026 projects",
  instagram: "", // e.g. "https://www.instagram.com/cinmachproductions" once the handle is confirmed
};

/**
 * Claims that must be confirmed before launch.
 * Set a flag to false to hide that block everywhere on the site.
 */
export const claims = {
  /** "100+ projects delivered" and "19+ brands" figures. */
  showStats: true,
  /** The client logo strip and logo wall. Confirm you may display each logo. */
  showClientLogos: true,
  /**
   * The testimonial is unattributed. Keep this off until you have a real,
   * named quote with the client's permission.
   */
  showTestimonial: false,
  testimonial: {
    quote: "Finally, creative marketing that converts into real business.",
    by: "Cinmach Productions client",
  },
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Team page. Placeholder names and roles: replace with real people.
 * Add a photo by setting `photo` to a path in /public, e.g. "/img/team/jane.jpg" (portrait, 4:5).
 */
export type Member = { name: string; role: string; bio?: string; photo?: string };
export const leadership: Member[] = [
  { name: "Founder Name", role: "Founder & Creative Director", bio: "Short bio placeholder. One or two lines on background, focus and what they bring to every project." },
  { name: "Co-founder Name", role: "Co-founder & Head of Strategy", bio: "Short bio placeholder. One or two lines on background, focus and what they bring to every project." },
  { name: "Partner Name", role: "Head of Production", bio: "Short bio placeholder. One or two lines on background, focus and what they bring to every project." },
];
export const team: Member[] = [
  { name: "Team Member", role: "Director of Photography" },
  { name: "Team Member", role: "Video Editor" },
  { name: "Team Member", role: "Graphic Designer" },
  { name: "Team Member", role: "Social Media Manager" },
  { name: "Team Member", role: "Performance Marketer" },
  { name: "Team Member", role: "Content Strategist" },
  { name: "Team Member", role: "Photographer" },
  { name: "Team Member", role: "Account Manager" },
];

export type Client = { slug: string; name: string; tall?: boolean; w: number; h: number };
export const clients: Client[] = [
  { slug: "givenchy", name: "Givenchy", w: 266, h: 200 },
  { slug: "stc", name: "stc", w: 392, h: 200 },
  { slug: "talabat", name: "talabat", w: 406, h: 89 },
  { slug: "benefit", name: "Benefit", tall: true, w: 138, h: 200 },
  { slug: "westin", name: "The Westin City Centre Bahrain", tall: true, w: 359, h: 154 },
  { slug: "apparel-group", name: "Apparel Group", w: 249, h: 120 },
  { slug: "gpic", name: "GPIC", tall: true, w: 269, h: 200 },
  { slug: "asb", name: "American School of Bahrain", w: 517, h: 200 },
  { slug: "bagatelle", name: "Bagatelle Bahrain", tall: true, w: 279, h: 182 },
  { slug: "fuddruckers", name: "Fuddruckers", tall: true, w: 348, h: 184 },
  { slug: "english-home", name: "English Home", w: 337, h: 133 },
  { slug: "cioccolatitaliani", name: "Cioccolatitaliani", w: 669, h: 184 },
  { slug: "flooss", name: "Flooss", w: 699, h: 200 },
  { slug: "amh", name: "amh", tall: true, w: 261, h: 200 },
  { slug: "aroma", name: "Aroma", tall: true, w: 126, h: 200 },
  { slug: "premier-group", name: "Premier Group", tall: true, w: 116, h: 116 },
  { slug: "insomea", name: "Insomea", w: 920, h: 200 },
  { slug: "diwan", name: "Diwan", w: 514, h: 200 },
  { slug: "bitex", name: "Bitex", w: 490, h: 128 },
];

export type CaseStudy = {
  slug: string;
  name: string;
  cat: string;
  filter: "beauty" | "food" | "fashion" | "fintech";
  short: string;
  desc: string;
  client: string;
  services: string[];
  deliverables: string[];
  bands?: { t: string; s: string }[];
};

export const cases: CaseStudy[] = [
  {
    slug: "givenchy",
    name: "Givenchy",
    cat: "Beauty / Fragrance",
    filter: "beauty",
    short: "A cinematic fragrance campaign crafted to capture Givenchy’s distinctive character.",
    desc: "A cinematic fragrance campaign crafted to capture Givenchy’s distinctive character through refined visuals, bold compositions, and sensory storytelling.",
    client: "L'Interdit Elixir",
    services: ["Product photography", "Graphic design", "Creative direction", "Photo retouching"],
    deliverables: ["Fragrance photography", "Product visuals", "Promotional graphics", "Social media designs"],
  },
  {
    slug: "ez-burgers",
    name: "EZ Burgers",
    cat: "Food / Hospitality",
    filter: "food",
    short: "A visual content system built around appetite, energy, and brand recognition.",
    desc: "A visual content system built around appetite, energy, and brand recognition. Real ingredients. Bigger cravings.",
    client: "EZ Burgers",
    services: ["Food photography", "Graphic design", "Creative direction", "Photo editing"],
    deliverables: ["Product photography", "Social media designs", "Promotional graphics", "Product visuals"],
  },
  {
    slug: "birkenstock",
    name: "Birkenstock",
    cat: "Fashion / Footwear",
    filter: "fashion",
    short: "A visual content series showcasing timeless design and everyday comfort.",
    desc: "A visual content series crafted to showcase timeless design, everyday comfort, and a more conscious way of living.",
    client: "Birkenstock",
    services: ["Graphic design", "Creative direction", "Visual composition"],
    deliverables: ["Product visuals", "Promotional graphics", "Social media designs"],
  },
  {
    slug: "benefit",
    name: "Benefit",
    cat: "Fintech / Financial services",
    filter: "fintech",
    short: "Event coverage of Benefit’s exhibition presence — an event worth remembering.",
    desc: "Event photography and visual documentation of Benefit’s exhibition presence — an event worth remembering, from the full stand to the finer details.",
    client: "Benefit",
    services: ["Event photography", "Visual documentation", "Post-production"],
    deliverables: ["Event photographs", "Edited event images", "Event highlights"],
    bands: [
      { t: "Beyond the event.", s: "Showcasing Benefit’s physical presence and digital identity." },
      { t: "The finer details.", s: "A closer look at the design and atmosphere of Benefit’s exhibition space." },
    ],
  },
];

export const workFilters = [
  { key: "all", label: "All work" },
  { key: "beauty", label: "Beauty & fragrance" },
  { key: "food", label: "Food & hospitality" },
  { key: "fashion", label: "Fashion" },
  { key: "fintech", label: "Fintech & events" },
] as const;

export type IconName =
  | "arrow" | "ne" | "plus" | "chart" | "bell" | "laptop" | "trend" | "target" | "globe"
  | "people" | "calendar" | "spark" | "camera" | "code" | "doc";

export type ServiceGroup = {
  g: string;
  k: string;
  intro: string;
  items: { name: string; icon: IconName; text: string }[];
};

export const services: ServiceGroup[] = [
  {
    g: "Strategy & Growth",
    k: "Strategy . Growth",
    intro: "We start with the business goal and build the plan that turns attention into demand.",
    items: [
      { name: "Digital Marketing", icon: "chart", text: "Channel plans, content calendars and always-on campaigns across social, search and display." },
      { name: "Performance Marketing", icon: "target", text: "Paid campaigns built around measurable outcomes — leads, bookings and sales — tuned as the data comes in." },
      { name: "Growth Hacking", icon: "trend", text: "Fast experiments across funnel, offer and creative to find what actually moves the numbers." },
      { name: "Strategy and Content Performance", icon: "doc", text: "Positioning, messaging and content pillars, with reporting on what performs and what to change." },
      { name: "Brand Localisation", icon: "globe", text: "Adapting brands for local audiences — language, culture and tone that feel native, not translated." },
    ],
  },
  {
    g: "Storytelling & Production",
    k: "Storytelling . Production",
    intro: "Cinematic content designed, shot, edited and delivered with intent.",
    items: [
      { name: "Photography and Videography", icon: "camera", text: "Product, food, fragrance, fashion and event shoots — from creative direction to retouching." },
      { name: "Influence Marketing", icon: "people", text: "Creator selection, briefing and content that stays on-brand and on-message." },
      { name: "Activations", icon: "spark", text: "On-ground brand moments designed to be experienced, filmed and shared." },
      { name: "Event Conceptualisation and Management", icon: "calendar", text: "Concept, design and run-of-show for launches and exhibitions, with full visual coverage." },
    ],
  },
  {
    g: "Technology & Consulting",
    k: "Technology . Consulting",
    intro: "The platforms and expertise that let a brand scale beyond the campaign.",
    items: [
      { name: "Web and App Development", icon: "code", text: "Websites and apps that carry the brand and convert the attention your campaigns create." },
      { name: "Tech Consulting", icon: "laptop", text: "Choosing and connecting the tools behind your marketing — CMS, analytics, CRM and automation." },
      { name: "Hospitality Consulting", icon: "bell", text: "Concept, presentation and launch support for restaurants, cafés and hotels." },
    ],
  },
];

export const steps = [
  { n: "01", title: "Understand the brand", text: "We learn what makes your audience connect with you — and what currently gets in the way.", tag: "Discovery" },
  { n: "02", title: "Plan the creative", text: "We build a creative roadmap that gives every piece of work a clear direction and a clear job.", tag: "Strategy" },
  { n: "03", title: "Execute the production", text: "We produce high-conversion content — designed, shot, edited and delivered with intent.", tag: "Production" },
  { n: "04", title: "Deliver & elevate", text: "We hand over polished assets, track results, and keep the momentum moving after launch.", tag: "Growth" },
];

export const faq = [
  {
    q: "What kind of brands do you work with?",
    a: "Brands that want content to bring in customers. Our work spans beauty and fragrance, food and hospitality, fashion, fintech, education, telecom and retail — from Givenchy and Birkenstock to Benefit, stc, talabat and The Westin City Centre Bahrain.",
  },
  {
    q: "Do you only produce content?",
    a: "No. We cover the whole journey: strategy, storytelling, production and growth. We can run a campaign end to end, or plug into your marketing team for the part you need.",
  },
  {
    q: "How does a project start?",
    a: "With a conversation about your brand, your audience and the result you need. From there we plan the creative and share a clear scope, timeline and list of deliverables before anything is shot.",
  },
  {
    q: "Can you handle events and exhibitions?",
    a: "Yes. We conceptualise and manage events and activations, and document them with photography, edited highlights and post-production — as we did for Benefit’s exhibition stand.",
  },
  {
    q: "What do we receive at the end?",
    a: "Polished, ready-to-publish assets in the formats each channel needs — and reporting on how they perform, so the next round is sharper.",
  },
  {
    q: "Where are you based?",
    a: "Our office is in Alhidd, Kingdom of Bahrain, and we work with brands across the region.",
  },
];

export const contactServices = [
  "Strategy",
  "Content & social",
  "Photography & film",
  "Performance marketing",
  "Events & activations",
  "Web & app",
  "Consulting",
];

export const budgets = ["Under BHD 2,000", "BHD 2,000 – 5,000", "BHD 5,000 – 15,000", "BHD 15,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1 – 3 months", "Just exploring"];
