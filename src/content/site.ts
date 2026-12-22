/**
 * All website copy lives here. Edit text, services, cases and contact details
 * in this one file — the pages read from it.
 */

export const site = {
  name: "Cinmach Productions",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cinmachproductions.com",
  tagline: "Strategy . Creative . Growth",
  description:
    "Cinmach Productions is a creative marketing and production agency in Hidd, Bahrain.",
  /** Home hero line: what we do, where, and the result. Kept specific on purpose. */
  heroLead:
    "We bring strategy, photography, film and campaigns together for brands in Bahrain. Start with a single shoot or plan a season of content.",
  email: "info@cinmachproductions.com",
  phone: "+973 3800 1600",
  phoneE164: "+97338001600",
  whatsapp: "https://wa.me/97338001600",
  /** Registered company that operates the site (as on its commercial documents). */
  address: { street: "Office 2211, Building 2004, Road 1527, Hidd 0115", locality: "Hidd", region: "Muharraq Governorate", country: "Bahrain", countryCode: "BH" },
  /** Short form for sentences ("Based in …"). */
  addressLine: "Hidd, Kingdom of Bahrain",
  /** Full office address for the footer, contact page, legal pages and llms.txt. */
  addressFull: "Office 2211, Building 2004, Road 1527, Hidd 0115, Muharraq Governorate, Kingdom of Bahrain",
  instagram: "https://www.instagram.com/cinmachproductions.inc/",
  linkedin: "https://www.linkedin.com/in/cinmach-productions-05271a453/",
};

/**
 * Claims that must be confirmed before launch.
 * Set a flag to false to hide that block everywhere on the site.
 */
export const claims = {
  /** "100+ projects delivered" and "19+ brands" figures. */
  showStats: false,
  /** The client logo strip and logo wall. Confirm you may display each logo. */
  showClientLogos: false,
  /**
   * The testimonial is unattributed. Keep this off until you have a real,
   * named quote with the client's permission.
   */
  showTestimonial: false,
  testimonial: {
    quote: "Finally, creative marketing that converts into real business.",
    by: "Cinmach Productions client",
  },
  /**
   * The Team page, its nav and footer links and its sitemap entry. Off for now:
   * the page still holds placeholder names. Set to true once real people and
   * photos are in (see `leadership` and `team` below).
   */
  showTeam: false,
};

const allNav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
] as const;

export const nav = allNav.filter((n) => claims.showTeam || n.href !== "/team");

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

/**
 * Work categories: one industry per project, and the single source for the Work filter,
 * the card label and the project page. Order here is the filter order. A category only
 * shows in the filter once a project uses it, so add one here only for real work.
 * Services and deliverables (e.g. "Event photography") are metadata on each project, never categories.
 */
export const categories = {
  food: "Food & beverage",
  fashion: "Fashion & footwear",
  fintech: "Finance & fintech",
  realestate: "Real estate",
  sports: "Sports",
  fragrance: "Beauty & fragrance",
} as const;
export type CategoryKey = keyof typeof categories;

export type CaseStudy = {
  slug: string;
  name: string;
  /** Display label, filled in from `filter` below: don't set it per project. */
  cat: string;
  /** The project's one category (a key of `categories`). */
  filter: CategoryKey;
  short: string;
  desc: string;
  /** Leave out until the client is confirmed: the Client row hides when empty. */
  client?: string;
  services: string[];
  deliverables: string[];
  bands?: { t: string; s: string }[];
  /** Challenge, approach, outcome: the business story behind the work. Section hides when empty. */
  story?: { challenge: string; approach: string; outcome: string };
  /** Verified numbers only (e.g. { v: "2.1M", l: "Views in 30 days" }). Section hides when empty. */
  results?: { v: string; l: string }[];
  /** Images at /img/work/{slug}-1.jpg … -{shots}.jpg, taken from the company profile */
  shots: number;
  /** Interactive 3D bottle, shown on the project page in place of image 1, which is its poster. */
  model?: string;
  /** One alt text per shot, in order. Falls back to `deliverables` when not set. */
  shotAlts?: string[];
  /** Optional visible caption per shot, in order. Only use wording you can stand behind. */
  shotCaptions?: string[];
  landscape?: boolean;
  /**
   * "justified": portrait and landscape frames in rows of equal height, uncropped.
   *   Needs `rows` (shots per row) and `ratios` (width / height of each shot).
   *   The first row is the project's lead visual.
   */
  gallery?: "justified";
  rows?: number[];
  ratios?: number[];
  /** Closing line above the contact button. Falls back to "Want work like {name}’s? Let’s talk." */
  cta?: string;
};

const caseData: Omit<CaseStudy, "cat">[] = [
  {
    slug: "benefit",
    name: "Benefit",
    filter: "fintech",
    short: "Event coverage of Benefit’s exhibition presence — an event worth remembering.",
    desc: "Three views of Benefit’s exhibition stand take you from the illuminated entrance to the reception counter and visitor seating.",
    client: "Benefit",
    services: ["Event photography", "Visual documentation", "Post-production"],
    deliverables: ["Event photographs", "Edited event images", "Event highlights"],
    story: {
      challenge: "An exhibition stand lives for a few days. Benefit needed its presence captured properly, so the work kept paying off long after the event closed.",
      approach: "We used a wide view to show how the arches frame the entrance. Closer angles pick up the same curves in the counter and the red wall panels.",
      outcome: "A finished library of event photographs and highlights, ready to use across Benefit’s channels well after the doors closed.",
    },
    shotCaptions: [
      "Exhibition entrance and illuminated arches",
      "Reception counter and display screen",
      "Visitor seating and curved wall panels"
    ],
    shotAlts: [
      "Illuminated red arches at the entrance to the stand",
      "White reception counter and screen beside a seating area",
      "Side view of the curved red panels and café tables"
    ],
    shots: 3,
    landscape: true,
    bands: [
      { t: "Beyond the event.", s: "Showcasing Benefit’s physical presence and digital identity." },
      { t: "The finer details.", s: "A closer look at the design and atmosphere of Benefit’s exhibition space." },
    ],
  },
  {
    // Add `story` or `results` once the client's brief is confirmed.
    slug: "qayrum",
    name: "QAYRUM",
    filter: "fragrance",
    short: "A perfume bottle designed in glass and brushed metal, then built as an interactive 3D model.",
    desc: "We designed the QAYRUM bottle, from the engraved metal wrap to the thick glass base. Then we built it in 3D, so you can turn it and lift the cap.",
    client: "QAYRUM",
    services: ["Bottle design", "3D product visualisation"],
    deliverables: ["Bottle design", "Design sheets", "Interactive 3D bottle"],
    model: "/img/work/qayrum_bottle.glb",
    gallery: "justified",
    // The live bottle on its own, then the two design sheets side by side.
    rows: [1, 2],
    ratios: [16 / 9, 1536 / 1024, 1230 / 1278],
    shotCaptions: [
      "The bottle in 3D. Move your cursor across it, or drag it on a phone.",
      "Design sheet: details, parts, dimensions and colours",
      "The bottle from six angles"
    ],
    shotAlts: [
      "QAYRUM eau de parfum bottle with amber perfume, a brushed metal wrap and a round metal cap, on a warm grey background",
      "Design sheet for the QAYRUM bottle with close-ups of the engraved pattern and sprayer, labelled parts, a dimension drawing and three colour variants",
      "Six views of the QAYRUM bottle: front, back, left, right, rear three-quarter and front three-quarter"
    ],
    shots: 3,
    cta: "Want your product designed and shown in 3D? Let’s talk.",
  },
  {
    // Client, organiser, location, date and results are not confirmed, so none are stated.
    // The tee markers and signage in the photos are described in the alt text only.
    slug: "golf-event-photography",
    name: "Golf Event Photography",
    filter: "sports",
    short: "A photo series from a golf event, from the course to the tee markers and players.",
    desc: "Eight photographs pair players mid-swing with the details around the course, from branded tee markers to a coffee truck beside the fairway.",
    services: ["Event photography"],
    deliverables: ["Event photography series"],
    shots: 8,
    gallery: "justified",
    // Rows of two, each pairing a portrait with a landscape: [1,2] [3,4] [5,6] [7,8].
    // Shot 1 is the card thumbnail and the project's lead image.
    rows: [2, 2, 2, 2],
    ratios: [2 / 3, 3 / 2, 2 / 3, 3 / 2, 2 / 3, 3 / 2, 3 / 2, 2 / 3],
    cta: "Want event coverage like this? Let’s talk.",
    // Order matches /img/work/golf-event-photography-1 … -8
    shotCaptions: [
      "Follow-through against the mountains",
      "The coffee stop",
      "At the top of the backswing",
      "Carts on the course",
      "Tee marker at ground level",
      "Tee marker from above",
      "Equipment and transport",
      "The path to the next hole"
    ],
    shotAlts: [
      "A golfer in a white polo seen from behind in the follow-through of a swing, with misty mountains and a golf cart in the background",
      "A wood-clad coffee truck with a lit green screen reading Complex Doppio Artisanal Coffee, people queuing beside it and a golf cart in the foreground",
      "A golfer in a pink shirt and wide-brimmed hat at the top of a swing, with branded tee markers on the grass and mountains behind",
      "Two golf carts crossing the course in late light, one carrying three passengers, with trees and a mountain ridge behind",
      "A white tee marker cube printed with a WHS Sports Hub Golf Cup logo, standing on the grass with trees blurred behind",
      "A high-angle view of a white tee marker cube with the WHS Sports Hub Golf Cup logo on three faces, on short grass",
      "A beige golf cart in side profile, with a bag of clubs, on a cart path with hazy mountains behind",
      "A tee marker cube on the fairway with a winding cart path and a wooded hillside behind",
    ],
  },
  {
    // Client, location and results are not confirmed, so none are stated. Add `client`,
    // `story` or `results` here once you have them and the page will pick them up.
    slug: "real-estate-photography",
    name: "Real Estate Photography",
    filter: "realestate",
    short: "A cinematic interior series on materials, natural light and living spaces.",
    desc: "Seven photographs move from two wide views of the living area through three bedrooms to a close study of the bathroom vanity.",
    services: ["Property photography"],
    deliverables: ["Interior photography series"],
    shots: 7,
    // Full-width frame, then a pair, alternating: a spacious, varied rhythm with no cropping.
    gallery: "justified",
    rows: [1, 2, 1, 2, 1],
    ratios: [3 / 2, 3 / 2, 3 / 2, 3 / 2, 3 / 2, 3 / 2, 3 / 2],
    // Plain room descriptions taken from what each frame shows; no property or location claims.
    shotCaptions: [
      "Living area and outlook",
      "Living area, second view",
      "Bedroom with carved headboard",
      "Bedroom with cane bed",
      "Bedroom with walnut bed",
      "Bathroom",
      "Bathroom vanity detail",
    ],
    cta: "Want an interior series like this? Let’s talk.",
    // Order matches /img/work/real-estate-photography-1 … -7
    shotAlts: [
      "Living area with floor-to-ceiling glass, a patterned wing chair, a walnut writing desk and a teal sofa, looking out over a wooded hillside",
      "Living area from a higher angle: a round carved-wood coffee table on a patterned rug, with wide glazing opening onto green hills",
      "Bedroom with a carved cream headboard, an upholstered bench at the foot of the bed and tall windows onto a wooded view",
      "Second bedroom with a cane-backed bed head, a rose-patterned quilt, cane armchairs and a lit tray ceiling with a bronze chandelier",
      "Bedroom with a walnut-framed bed, a striped navy bedspread, teal curtains and a built-in wardrobe, with a red armchair in the foreground",
      "Bathroom seen through a panelled wooden door: a walnut vanity wall, a vessel basin, a backlit mirror and stone-effect tile",
      "Bathroom vanity detail: a white vessel basin on a walnut cabinet with a cream stone top, a backlit mirror, a lit niche and chrome fittings",
    ],
  },
  {
    slug: "ez-burgers",
    name: "EZ Burgers",
    filter: "food",
    short: "A visual content system built around appetite, energy, and brand recognition.",
    desc: "A six-piece series brings the menu, the customer and the takeaway bag into one red and white campaign for EZ Burgers.",
    client: "EZ Burgers",
    services: ["Food photography", "Graphic design", "Creative direction", "Photo editing"],
    deliverables: ["Product photography", "Social media designs", "Promotional graphics", "Product visuals"],
    story: {
      challenge: "In a crowded food market, a burger has to be wanted before it’s tasted. EZ Burgers needed visuals that sell the craving and look unmistakably theirs.",
      approach: "We photographed the ingredients and used an exploded view to show each layer. Overhead shots and close crops share the same bold lettering and red palette.",
      outcome: "A ready-to-post content system: product photography, social designs and promotional graphics that read as one brand.",
    },
    shotCaptions: [
      "An exploded view of the burger layers",
      "Real ingredients. Bigger cravings.",
      "Built to Bite",
      "Come hungry. Leave satisfied.",
      "Overhead product composition",
      "Grab Yours"
    ],
    shotAlts: [
      "Exploded layers of a cheeseburger on a deep red background",
      "Two burgers suspended above a stack of ingredients",
      "Cutaway burger with the words Built to Bite",
      "A man in a red and white headscarf taking a bite",
      "Overhead burger on a repeating pink word pattern",
      "Hand holding a red takeaway bag under Grab Yours"
    ],
    shots: 6,
  },
  {
    slug: "birkenstock",
    name: "Birkenstock",
    filter: "fashion",
    short: "A visual content series showcasing timeless design and everyday comfort.",
    desc: "Three footwear designs pair neutral backgrounds with distinct views of the product, from an oversized clog to sandals resting on driftwood.",
    client: "Birkenstock",
    services: ["Graphic design", "Creative direction", "Visual composition"],
    deliverables: ["Product visuals", "Promotional graphics", "Social media designs"],
    story: {
      challenge: "Birkenstock’s design is timeless. The content around it has to feel the same, while staying fresh enough to stop a scrolling feed.",
      approach: "We used a change of scale to draw attention to the buckle and sole. A second layout pairs two views of the navy clog so the shape is clear from above and in profile.",
      outcome: "A series of product visuals, promotional graphics and social designs that carry Birkenstock’s values in a consistent look.",
    },
    shotCaptions: [
      "A change of scale",
      "Two views of the navy clog",
      "Sandals on driftwood"
    ],
    shotAlts: [
      "Model leaning against an oversized beige clog",
      "Navy suede clogs shown on foot and in profile",
      "Black sandals arranged around a piece of driftwood"
    ],
    shots: 3,
  },
];

export const cases: CaseStudy[] = caseData.map((c) => ({ ...c, cat: categories[c.filter] }));

/** "All work" plus every category that has at least one project, in `categories` order. */
export const workFilters: { key: "all" | CategoryKey; label: string }[] = [
  { key: "all", label: "All work" },
  ...(Object.keys(categories) as CategoryKey[])
    .filter((key) => cases.some((c) => c.filter === key))
    .map((key) => ({ key, label: categories[key] })),
];

export type IconName =
  | "arrow" | "home" | "ne" | "plus" | "chart" | "bell" | "laptop" | "trend" | "target" | "globe"
  | "people" | "calendar" | "spark" | "camera" | "cube" | "code" | "doc";

/**
 * Services, grouped by the three acts every project runs through: Strategy, Creative, Growth.
 * `intro` says what the group helps a client accomplish; `gets` is what the client receives
 * (both taken from existing copy and the FAQ). `work` lists real projects that show the group:
 * leave it empty until there is a case study for it.
 */
export type ServiceGroup = {
  g: string;
  k: string;
  intro: string;
  gets: string;
  work: string[];
  items: { name: string; shortName?: string; icon: IconName; text: string }[];
};

export const services: ServiceGroup[] = [
  {
    g: "Strategy",
    k: "Plan before you create",
    intro: "Know what to say, where to say it and what’s already working, before anything is made.",
    gets: "A one-page written scope and a clear quote. Nothing starts until you say yes.",
    work: [],
    items: [
      { name: "Strategy and Content Performance", shortName: "Content Strategy", icon: "doc", text: "Positioning, messaging and content pillars, with reporting on what performs and what to change." },
      { name: "Brand Localisation", icon: "globe", text: "Adapting brands for local audiences — language, culture and tone that feel native, not translated." },
      { name: "Tech Consulting", icon: "laptop", text: "Choosing and connecting the tools behind your marketing — CMS, analytics, CRM and automation." },
      { name: "Hospitality Consulting", icon: "bell", text: "Concept, presentation and launch support for restaurants, cafés and hotels." },
    ],
  },
  {
    g: "Creative",
    k: "Make people stop and remember",
    intro: "We bring products and brands to life through photography, film, 3D modelling, creator campaigns and live events.",
    gets: "Finished visuals, 3D models or campaign content in the formats agreed in your brief.",
    work: ["qayrum", "ez-burgers", "golf-event-photography", "real-estate-photography"],
    items: [
      { name: "Photography and Videography", shortName: "Photography & Film", icon: "camera", text: "Product, food, fragrance, fashion and event shoots — from creative direction to retouching." },
      { name: "3D Product Visualisation", icon: "cube", text: "We model products in Blender, from the shape of a bottle to the finish on its cap. Use the renders in launch campaigns or let customers rotate the model on your website." },
      { name: "Influencer Marketing", icon: "people", text: "Creator selection, briefing and content that stays on-brand and on-message." },
      { name: "Events & Activations", icon: "calendar", text: "We plan and manage launches, exhibitions and brand activations, from the initial concept to live coordination and photo and video coverage." },
    ],
  },
  {
    g: "Growth",
    k: "Turn views into sales",
    intro: "Turn attention into enquiries: campaigns, channels and a website that convert, tracked and sharpened every month.",
    gets: "A monthly one-page report with leads at the top: messages, calls, WhatsApp taps and cost per inquiry.",
    work: [],
    items: [
      { name: "Digital Marketing", icon: "chart", text: "Channel plans, content calendars and always-on campaigns across social, search and display." },
      { name: "Performance Marketing", icon: "target", text: "Paid campaigns built around measurable outcomes — leads, bookings and sales — tuned as the data comes in." },
      { name: "Growth Hacking", icon: "trend", text: "Fast experiments across funnel, offer and creative to find what actually moves the numbers." },
      { name: "Web and App Development", shortName: "Websites & Apps", icon: "code", text: "Websites and apps that carry the brand and convert the attention your campaigns create." },
    ],
  },
];

export const steps = [
  { n: "01", title: "Scope", text: "We agree on goals, budget and timing." },
  { n: "02", title: "Production", text: "We refine the work with your feedback." },
  { n: "03", title: "Delivery", text: "You get files ready to publish." },
];

/** Sectors we have real client work in (see clients and cases) */
export const industries = ["Beauty & fragrance", "Food & hospitality", "Fashion & retail", "Financial services", "Telecom", "Education", "Energy & industry", "Hotels & leisure"];

export const faq = [
  {
    q: "What kind of brands do you work with?",
    a: "Our portfolio includes food campaigns, footwear design work, financial services exhibitions, sport and interiors.",
  },
  {
    homepage: true,
    q: "Do you only produce content?",
    a: "No. We cover the whole journey: strategy, creative and growth. We can run a campaign end to end, or plug into your marketing team for the part you need.",
  },
  {
    homepage: true,
    q: "How does a project start?",
    a: "Five steps. You send a message — a rough idea is enough. A 20-minute call covers four questions: the goal, who it’s for, the dates, and a budget range. You get a one-page written scope, then a clear quote. Nothing starts until you say yes.",
  },
  {
    q: "Can you handle events and exhibitions?",
    a: "Yes. See our photography of Benefit’s exhibition stand. Ask separately about event planning, management or video coverage.",
  },
  {
    q: "What do we receive at the end?",
    a: "For a shoot, we agree the number of edited images or cuts and the formats you need. For managed campaigns, we also agree what to measure and when to report it.",
  },
  {
    homepage: true,
    q: "How much does a project cost?",
    a: "It depends on scope: a single product shoot and a full campaign are very different jobs. Share your goals, deliverables and timing in the brief and we’ll come back with a clear, itemised quote.",
  },
  {
    homepage: true,
    q: "How long does a project take?",
    a: "Smaller shoots can move in days; campaigns with strategy, production and rollout take a few weeks. We agree the timeline with you before work starts, and plan backwards from your launch date.",
  },
  {
    q: "Do you work on monthly retainers?",
    a: "Yes. Alongside one-off projects, we run ongoing content and growth retainers for brands that need a steady flow of assets and someone watching performance.",
  },
  {
    q: "How do revisions work?",
    a: "Rounds of feedback are agreed in the scope up front, so everyone knows what to expect. Clear briefs and early alignment mean revisions sharpen the work rather than restart it.",
  },
  {
    q: "Where are you based?",
    a: "Our office is in Hidd, Kingdom of Bahrain, and we work with brands across the region.",
  },
];

export const contactServices = [
  "Strategy",
  "Content & social",
  "Photography & film",
  "3D Product Visualisation",
  "Performance marketing",
  "Events & Activations",
  "Web & app",
  "Consulting",
];

export const budgets = ["Under BHD 2,000", "BHD 2,000 – 5,000", "BHD 5,000 – 15,000", "BHD 15,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1 – 3 months", "Just exploring"];
