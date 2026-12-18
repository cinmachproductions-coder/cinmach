/**
 * Search-focused service pages (/services/{slug}). Every line is drawn from copy and projects
 * already on the site: add a claim here only once it is true. A video page is not here yet
 * because no video project is on the site: add one once there is a real film to show.
 */
export type Landing = {
  slug: string;
  /** Page heading: `head` then the red `em` word. Also the breadcrumb and schema name. */
  head: string;
  em: string;
  /** <title> before the site-name suffix */
  metaTitle: string;
  description: string;
  lead: string;
  rows: { name: string; text: string }[];
  gets: string;
  /** Project slugs (see cases) that show this work */
  work: string[];
};

export const landings: Landing[] = [
  {
    slug: "photography-bahrain",
    head: "Commercial photography in",
    em: "Bahrain.",
    metaTitle: "Commercial photography in Bahrain",
    description: "Commercial photography in Bahrain from Cinmach Productions: product, food, fashion, event and property shoots, from creative direction to retouching.",
    lead: "Product, food, fragrance, fashion, event and property photography for brands in Bahrain, directed by a creative team and delivered ready to publish.",
    rows: [
      { name: "Product, food, fragrance and fashion", text: "Shoots from creative direction to retouching, built around what the brand needs to sell. See the EZ Burgers food series." },
      { name: "Event photography", text: "Exhibitions, launches and brand events documented in full, from the whole stand to the finer details, with edited highlights." },
      { name: "Property photography", text: "Interior series that show a property’s materials, natural light and living spaces, as in our real estate work." },
    ],
    gets: "Ready-to-publish assets in the formats each channel needs.",
    work: ["ez-burgers", "real-estate-photography", "golf-event-photography", "benefit"],
  },
  {
    slug: "event-photography-bahrain",
    head: "Event photography and management in",
    em: "Bahrain.",
    metaTitle: "Event photography in Bahrain",
    description: "Event photography in Bahrain from Cinmach Productions: exhibitions, launches and activations, planned, run and documented with edited highlights.",
    lead: "Concept, run-of-show and full visual coverage for launches, exhibitions and brand activations in Bahrain, so the event keeps working after the doors close.",
    rows: [
      { name: "Event photography and highlights", text: "We documented Benefit’s exhibition stand in full and edited one consistent set of photographs and highlights for its channels." },
      { name: "Event conceptualisation and management", text: "Concept, design and run-of-show for launches and exhibitions, with full visual coverage." },
      { name: "Activations", text: "On-ground brand moments designed to be experienced, filmed and shared." },
    ],
    gets: "Edited event photographs and highlights, ready to publish.",
    work: ["benefit", "golf-event-photography"],
  },
  {
    slug: "social-media-content-bahrain",
    head: "Social media content and marketing in",
    em: "Bahrain.",
    metaTitle: "Social media content in Bahrain",
    description: "Social media content and marketing in Bahrain from Cinmach Productions: strategy, photography and design, creator content and monthly reporting.",
    lead: "Strategy, photography, design and creator content for brands in Bahrain, with a monthly report that puts leads first.",
    rows: [
      { name: "Strategy and content performance", text: "Positioning, messaging and content pillars, with reporting on what performs and what to change." },
      { name: "Social and promotional design", text: "Social media designs, promotional graphics and product visuals, as built for EZ Burgers and Birkenstock." },
      { name: "Influence marketing", text: "Creator selection, briefing and content that stays on-brand and on-message." },
      { name: "Digital marketing", text: "Channel plans, content calendars and always-on campaigns across social, search and display." },
    ],
    gets: "A monthly one-page report with leads at the top: messages, calls, WhatsApp taps and cost per inquiry.",
    work: ["ez-burgers", "birkenstock"],
  },
];
