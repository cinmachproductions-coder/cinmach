export type Landing = {
  slug: string;
  head: string;
  metaTitle: string;
  description: string;
  lead: string;
  rows: { name: string; text: string }[];
  gets: string;
  work: string[];
  questions: { q: string; a: string }[];
  action: string;
};

const photography: Landing = {
  slug: "photography-bahrain",
  head: "Commercial Photography",
  metaTitle: "Commercial photography in Bahrain",
  description: "Commercial photography for products, food, fashion and properties in Bahrain. Explore relevant work and request a tailored shoot brief.",
  lead: "A product page needs detail. A campaign needs a distinctive first image. We plan the lighting, styling and shot list around where your customers will see the work.",
  gets: "An agreed selection of edited photographs, with crops and file formats specified for each channel.",
  work: ["ez-burgers", "real-estate-photography", "birkenstock"],
  action: "Plan a photography shoot",
  rows: [
    { name: "Product and retail", text: "Start with your product list. Mark the colours, textures and fit details shoppers need to compare. Flag any items that need a model or a styled setting." },
    { name: "Food and hospitality", text: "Choose the dishes that lead the menu. We plan the kitchen sequence around the time each dish looks its best and leave room for campaign copy." },
    { name: "Interiors and property", text: "Share a floor plan, access times and which rooms are ready. We plan wide views that show the layout alongside details of materials and finishes." },
    { name: "Before the shoot", text: "Send visual references and sample layouts. Together we agree locations, product delivery, people, permissions and who can approve the setup on the day." },
    { name: "What affects the quote", text: "Shoot time, locations, styling and talent shape production costs. The final selection, retouching, crops and commercial licensing determine the rest." },
  ],
  questions: [
    { q: "Can one shoot cover web, social and ads?", a: "Yes. Send the placements up front so we can frame for wide banners, vertical posts and square crops and check advertising rights." },
    { q: "Can you help with styling?", a: "We can plan the visual direction together. List any props, wardrobe or specialist styling so we can confirm sourcing and costs." },
    { q: "Are raw files included?", a: "The starting point is edited photographs. If you need originals, ask us to confirm availability and terms before booking." },
    { q: "How do selection and revisions work?", a: "Before the shoot we agree the final count, who selects the images, the extent of retouching and the number of feedback rounds." },
    { q: "Can you shoot at our location?", a: "Send the address, access hours and a few phone photos. We’ll check space, lighting and any restrictions with you." },
    { q: "How do we agree usage rights?", a: "Specify channels, territories and duration. We’ll identify any licensing or model releases to confirm in writing before use." },
  ],
};

const events: Landing = {
  slug: "event-photography-bahrain",
  head: "Event Photography",
  metaTitle: "Event photography in Bahrain",
  description: "Photography for exhibitions, launches and brand events in Bahrain. Explore Cinmach’s event work and discuss coverage for your dates.",
  lead: "For exhibitors, organisers and brand teams, the most important moments often happen at once. We map the schedule before the event so the right photographer is in the right place.",
  gets: "A selection of edited photographs for your agreed press, partner and social channels.",
  work: ["benefit", "golf-event-photography"],
  action: "Check event coverage",
  rows: [
    { name: "Exhibitions and launches", text: "Plan a clean view of the stand before doors open. Then prioritise the reveal, speakers, demonstrations and guest interactions." },
    { name: "Sport and live events", text: "Mark the action, sponsor details and presentations on the schedule. Flag simultaneous moments and travel between locations." },
    { name: "Access and privacy", text: "Provide a venue contact, credentials and restricted areas. Agree with the organiser who handles attendee notices, releases and any requests to stay out of frame." },
    { name: "Coverage and quote", text: "Share the date, start and finish times, venue map and priority shot list. Overlapping sessions affect photographer count. Editing volume and press deadlines also affect cost." },
  ],
  questions: [
    { q: "When will we receive the photographs?", a: "We agree the delivery schedule before booking. If press teams need a same-day selection, give us their deadline so we can check editing capacity and cost." },
    { q: "Can sponsors use the photos?", a: "List the partners and intended uses in the brief. Confirm redistribution rights and any attendee restrictions before sharing files." },
    { q: "Does coverage include a highlights film?", a: "Photography covers stills. Ask for video separately so we can check filming access, crew and edit requirements." },
    { q: "Can you also manage the event?", a: "Request a separate event management scope for the concept, suppliers and running order. The photography brief covers image production." },
  ],
};

const social: Landing = {
  slug: "social-media-content-bahrain",
  head: "Social Media Content Creation",
  metaTitle: "Social media content in Bahrain",
  description: "Photography, design and creator content for Bahrain brands. Build a consistent content plan with Cinmach and discuss your monthly needs.",
  lead: "Give your team a month of photography, design and creator content built around the products, people and stories your audience cares about.",
  gets: "A set of edited assets for agreed channels. Decide who will write, approve, publish and respond before the month begins.",
  work: ["ez-burgers", "birkenstock"],
  action: "Plan your monthly content",
  rows: [
    { name: "Content planning", text: "Send your calendar, audience priorities and launches. We agree recurring themes, a shot list and a monthly approval deadline with one named reviewer." },
    { name: "Production and editing", text: "Set the number of shoot days, designs, edits and channel versions. Confirm captions, language versions and revision rounds in the quote." },
    { name: "Creator partnerships", text: "Specify who sources and briefs creators. Check their fees, posting commitments, reuse period and paid advertising rights before approval." },
    { name: "Monthly review", text: "Count assets delivered separately from reactions and comments. To connect enquiries with sales, agree how your team will record leads and confirm purchases." },
  ],
  questions: [
    { q: "Can our team publish the posts?", a: "Yes. Share the channels, required sizes and handover dates. Assign publishing and comment replies to a named team member." },
    { q: "What changes the monthly cost?", a: "Volume, shoot days, locations, creator fees and edit complexity drive production costs. Ask for management, reporting and advertising spend as separate lines." },
    { q: "Can we reuse a creator post in an ad?", a: "Check the creator agreement for paid use, markets and duration before scheduling any promotion." },
  ],
};

// Enable only after the studio confirms formats and clears the example for publication.
const video: Landing = {
  slug: "video-production-bahrain",
  head: "Video Production",
  metaTitle: "Video production in Bahrain",
  description: "Plan a video brief in Bahrain with Cinmach. Discuss creative direction, filming, editing and versions for each channel.",
  lead: "Where will your film play, and what should viewers do next? We use those answers to plan the story, the shoot and the final edits.",
  gets: "Agree a master duration and a list of versions, including aspect ratios, cutdowns, subtitles, voice and audio.",
  work: [],
  action: "Discuss your video brief",
  rows: [
    { name: "Choose the format", text: "Tell us whether you need a commercial, brand or corporate film, a product or hospitality feature, event highlights or a social short. We’ll confirm the right crew and approach." },
    { name: "Pre-production", text: "Send your audience, references, launch date and budget. Approve the concept, script, shot list and schedule before filming." },
    { name: "Production", text: "Agree location access, talent, permits and releases. Shoot days, equipment, crew size and travel shape the quote." },
    { name: "Post-production", text: "Review the first edit and give consolidated feedback. Confirm colour, sound, music licences, captions and export sizes before final delivery." },
  ],
  questions: [
    { q: "Do we need separate edits for social?", a: "A vertical 9:16 cut can need different framing and pacing from a 16:9 website film. List both formats and their durations in the brief." },
    { q: "What changes the edit budget?", a: "Extra versions, graphics, revisions, subtitles, voice recordings and music rights affect the cost. Confirm intended channels and usage periods first." },
  ],
};

export const landings = [photography, events, social];
if (process.env.NEXT_PUBLIC_VIDEO_APPROVED === "true") landings.push(video);
