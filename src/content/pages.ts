import type { Block, ContentPage } from "@/types/content";

const threeYearCycle: Block = {
  type: "steps",
  id: "cycle",
  heading: "The three-year certification cycle",
  cycle: true,
  steps: [
    { title: "Year 1", description: "Full survey & office audit" },
    { title: "Year 2", description: "Partial survey" },
    { title: "Year 3", description: "Partial survey" },
    { title: "Renewal", description: "Next cycle opens" },
  ],
};

const providerBenefits: Block = {
  type: "features",
  id: "benefits",
  heading: "Why become an incentive provider",
  intro: "Socially responsible ports, companies and organisations that help promote safe, clean shipping by offering certified ships real, tangible benefits.",
  columns: 4,
  items: [
    { title: "Port-due reductions", description: "Discounts for certified ships calling at participating ports.", icon: "percent" },
    { title: "CSR visibility", description: "Show your commitment to safety and the environment.", icon: "shield" },
    { title: "Quality network", description: "Attract the best-run ships and operators.", icon: "users" },
    { title: "Shared impact", description: "Contribute to sustainable waterborne transport.", icon: "globe" },
  ],
};

/**
 * Inner pages, keyed by path. Each page is a list of blocks rendered by the shared page template,
 * so editors can add or reorder content without new components.
 */
export const pages: ContentPage[] = [
  /* ---------------- Seagoing ---------------- */
  {
    path: "/seagoing",
    section: "seagoing",
    eyebrow: "Seagoing · since 1994",
    title: "Identify and recognise clean and safe high-quality ships",
    summary: "Certification for ocean-going ships and their management companies: audited in the office, surveyed on board and rewarded by ports worldwide.",
    heroImage: { src: "/images/sea.jpg", alt: "Tanker under way at sea" },
    blocks: [
      {
        type: "features",
        id: "certificate-holders",
        heading: "About certificate holders",
        intro: "Get recognition for your efforts and improve even further with Green Award.",
        columns: 3,
        items: [
          { title: "Independent surveys and audits", description: "Of your ships and your office, against versioned requirements.", icon: "clipboard" },
          { title: "Public listing", description: "In the public directories of certified ships and companies.", icon: "badge" },
          { title: "Incentives worldwide", description: "From more than 200 ports and service providers.", icon: "percent" },
        ],
      },
      {
        type: "chips",
        id: "ship-types",
        heading: "Six ship types, one standard",
        intro: "Ships and their management companies can be certified in these categories.",
        items: [
          { label: "Bulk carriers", detail: "Dry bulk" },
          { label: "Chemical tankers", detail: "Liquid chemicals" },
          { label: "Container carriers", detail: "Unitised cargo" },
          { label: "LNG carriers", detail: "Liquefied natural gas" },
          { label: "LPG carriers", detail: "Liquefied petroleum gas" },
          { label: "Oil tankers", detail: "Crude & product" },
        ],
      },
      { type: "stats", items: [{ value: "1,500+", label: "certified ships" }, { value: "200+", label: "incentive providers" }, { value: "6", label: "seagoing ship types" }] },
      {
        type: "rich-text",
        id: "certified-ships",
        heading: "Certified ships and companies",
        paragraphs: [
          "The public lists of certified ships and certified companies will be published here from the directory data managed in the CMS, with search by ship name and IMO number.",
        ],
      },
      {
        type: "faq",
        heading: "Common questions",
        items: [
          { question: "Which seagoing ships can be certified?", answer: "Bulk carriers, chemical tankers, container carriers, LNG carriers, LPG carriers and oil tankers, together with their management companies." },
          { question: "What do certified ships gain?", answer: "Independent recognition, a listing in the public directories, an optional GHG label, and incentives from more than 200 ports and service providers worldwide." },
          { question: "Where do I find the latest requirements?", answer: "Under Seagoing › Requirements & Tariffs. The current Sea-Going requirements are Version 2025." },
        ],
      },
      { type: "cta", id: "apply", title: "Ready to certify your ship?", description: "Join the ships, ports and service providers raising the standard for clean, safe and responsible shipping.", actions: [{ label: "Start your application", href: "/seagoing/certification-process#apply" }, { label: "See requirements & tariffs", href: "/seagoing/requirements-tariffs" }] },
    ],
  },
  {
    path: "/seagoing/certification-process",
    section: "seagoing",
    eyebrow: "Seagoing",
    title: "Certification process",
    summary: "What a ship manager goes through to become a certificate holder, and how the certificate stays current.",
    heroImage: { src: "/images/officer.jpg", alt: "Officer on the bridge wing" },
    blocks: [
      {
        type: "steps",
        id: "how-it-works",
        heading: "From application to incentives",
        steps: [
          { title: "Apply", description: "Register your company and ships with type and eligibility. Check the requirements and tariffs, then send your application online.", owner: "Ship owner · manager" },
          { title: "Survey & audit", description: "An office audit of the management company and an on-board survey of each ship, scored against Green Award's versioned requirements.", owner: "Green Award surveyors" },
          { title: "Get certified", description: "Ships and companies join the public directories, receive a certificate and can add a CO₂ or CH₄ GHG label.", owner: "Certification team" },
          { title: "Redeem benefits", description: "Ports and service providers around the world offer incentives, from port-due reductions to supplier discounts.", owner: "Certificate holder" },
        ],
      },
      threeYearCycle,
      { type: "documents", id: "documents", heading: "Documents you need", sector: "seagoing" },
      { type: "faq", heading: "Common questions", items: [{ question: "How does certification work?", answer: "After applying, the management company is audited in the office and each ship is surveyed on board. Certified ships then follow a three-year cycle: a full survey, two partial surveys and renewal." }] },
      { type: "cta", id: "apply", title: "Apply your ship", description: "Send your application online. Our certification team will contact you about the survey and audit.", actions: [{ label: "Apply your ship", href: "/contact?subject=apply-seagoing" }, { label: "Contact the office", href: "/contact" }] },
    ],
  },
  {
    path: "/seagoing/requirements-tariffs",
    section: "seagoing",
    eyebrow: "Seagoing",
    title: "Requirements & tariffs",
    summary: "The current Sea-Going requirements and the applicable tariffs.",
    blocks: [
      { type: "documents", id: "documents", heading: "Current documents", intro: "Requirements and tariffs are published as downloadable documents. The current Sea-Going requirements are Version 2025.", sector: "seagoing" },
      { type: "news-feed", heading: "Requirement updates", sector: "seagoing", newsType: "press-release", limit: 3 },
    ],
  },
  {
    path: "/seagoing/ghg-labels",
    section: "seagoing",
    eyebrow: "Seagoing · GHG emissions labelling",
    title: "A label that shows what a ship emits",
    summary: "CO₂ and CH₄ labels make a certified ship’s climate performance visible to charterers, ports and incentive providers.",
    heroImage: { src: "/images/plan-container.jpg", alt: "Container ship from above" },
    blocks: [
      { type: "rich-text", heading: "About the GHG labels", paragraphs: ["Since December 2022 certified ships can carry a CO₂ or CH₄ label that makes their greenhouse-gas performance visible.", "The label is optional and is added to the Green Award certificate."] },
      { type: "features", heading: "Two labels", columns: 2, items: [{ title: "CO₂ label", description: "Shows the ship's carbon-dioxide performance.", icon: "leaf" }, { title: "CH₄ label", description: "Shows the ship's methane performance, relevant for LNG-fuelled ships.", icon: "waves" }] },
      { type: "news-feed", heading: "Insights", sector: "seagoing", newsType: "insight", limit: 3 },
    ],
  },
  {
    path: "/seagoing/services-for-ports",
    section: "seagoing",
    eyebrow: "Seagoing · EU Regulation 2019/883",
    title: "Services for ports: the Ship Waste Module",
    summary: "Green Award acts as verification body, so European ports can grant waste-fee reductions to ships with proven waste management.",
    heroImage: { src: "/images/container-port.jpg", alt: "Container ship at the quay" },
    blocks: [
      { type: "rich-text", heading: "How the Ship Waste Module works", paragraphs: ["Under EU Regulation 2019/883, ports may reduce waste fees for ships that show good waste management. Green Award verifies this, so ports can grant the reduction with confidence."] },
      { type: "features", heading: "For ports", columns: 3, items: [{ title: "Independent verification", description: "Green Award acts as verification body.", icon: "shield" }, { title: "Fee reductions", description: "Grant reductions to ships with proven waste management.", icon: "percent" }, { title: "Less waste at sea", description: "Encourage better waste handling on board.", icon: "recycle" }] },
      { type: "cta", title: "Interested in the Ship Waste Module?", description: "Talk to us about using it in your port.", actions: [{ label: "Contact us", href: "/contact?subject=ship-waste" }] },
    ],
  },

  /* ---------------- Inland ---------------- */
  {
    path: "/inland",
    section: "inland",
    eyebrow: "Inland · Binnenvaart · since 2011",
    title: "A quality mark for safe, environmentally conscious inland shipping",
    summary: "The Green Award certificate gives inland vessels and terminals access to benefits, including discounts on port dues, products and services.",
    heroImage: { src: "/images/inland.jpg", alt: "Inland vessel on a canal" },
    blocks: [
      { type: "programme-cards", id: "programmes", heading: "Certification programmes", intro: "Each programme has its own requirements, tariffs and audience. Choose one to read more." },
      { type: "stats", items: [{ value: "1,500+", label: "certified inland vessels" }, { value: "15", label: "years of Inland Shipping" }, { value: "4", label: "certification levels" }] },
      { type: "news-feed", heading: "Inland news", sector: "inland", limit: 3 },
    ],
  },
  {
    path: "/inland/certification-levels",
    section: "inland",
    eyebrow: "Inland",
    title: "Certification levels",
    summary: "Every level, visibly earned: Bronze, Silver and Gold, plus the Platinum Labels for operations and propulsion.",
    blocks: [
      {
        type: "levels",
        heading: "Every level, visibly earned",
        intro: "Inland vessels progress through Bronze, Silver and Gold, with the Platinum Labels recognising zero-emission operation.",
        levels: [
          { name: "Bronze", tag: "Level 01 · Entry", description: "Proven compliance plus first steps beyond the regulatory baseline.", tone: "bronze" },
          { name: "Silver", tag: "Level 02 · Advanced", description: "Measurable improvements in safety, crew and environmental practice.", tone: "silver" },
          { name: "Gold", tag: "Level 03 · Leading", description: "Best-in-class vessels setting the pace for European waterways.", tone: "gold" },
          { name: "Platinum Labels", tag: "Operations · Propulsion", description: "For inland vessels operating with zero emissions.", tone: "platinum" },
        ],
      },
      { type: "faq", heading: "Common questions", items: [{ question: "What are the certification levels?", answer: "Vessels are certified Bronze, Silver or Gold. The Platinum label is added for vessels operating with zero emissions, for example on propulsion." }] },
    ],
  },
  {
    path: "/inland/requirements-tariffs",
    section: "inland",
    eyebrow: "Inland",
    title: "Requirements & tariffs",
    summary: "Choose a certification programme to see its requirements, tariffs and application form.",
    blocks: [{ type: "documents", id: "documents", heading: "Documents by programme", sector: "inland", selector: true }],
  },

  /* ---------------- Incentive providers ---------------- */
  {
    path: "/incentive-providers",
    section: "incentive-providers",
    eyebrow: "Incentive Providers · Seagoing & Inland",
    title: "Ports that reward better ships",
    summary: "Join the voluntary programme to promote and support quality, safety and environmentally responsible practices.",
    heroImage: { src: "/images/yokohama.jpg", alt: "Port of Yokohama from the air" },
    blocks: [
      providerBenefits,
      { type: "provider-map", heading: "A network in Asia, Europe and beyond", intro: "The map reads the Incentive Provider Directory, so it never needs separate updates." },
      { type: "steps", id: "how-to-join", heading: "How to join", steps: [{ title: "Get in touch", description: "Tell us about your port or organisation and the incentive you would like to offer." }, { title: "Agree the incentive", description: "Together we define the benefit for certified ships, for Seagoing, Inland or both." }, { title: "Join the directory", description: "You appear in the Incentive Provider Directory and on the network map." }] },
      { type: "news-feed", heading: "Provider stories", newsType: "case-study", limit: 3 },
      { type: "cta", id: "join", title: "Join as incentive provider", description: "Ports, shipyards, agencies and other maritime service providers are welcome.", actions: [{ label: "Join as incentive provider", href: "/contact?subject=incentive-provider" }, { label: "Open the directory", href: "/incentive-providers/directory" }] },
    ],
  },

  /* ---------------- Organisation ---------------- */
  {
    path: "/organisation",
    section: "organisation",
    eyebrow: "Organisation",
    title: "About Green Award",
    summary: "An independent, non-profit foundation established in 1994 and headquartered in Rotterdam.",
    heroImage: { src: "/images/event.jpg", alt: "Green Award event" },
    blocks: [
      { type: "rich-text", id: "mission", heading: "Mission & vision", paragraphs: ["Green Award helps to identify and recognise clean and safe high-quality ships. It is a simple yet reliable tool to promote safety, high environmental standards and corporate social responsibility in shipping."] },
      { type: "features", id: "pillars", heading: "Three pillars", columns: 3, items: [{ title: "Quality", description: "Independent audits of the ship and its management.", icon: "badge" }, { title: "Safety", description: "On-board surveys that go beyond the regulatory minimum.", icon: "shield" }, { title: "Environment", description: "Lower emissions, better waste management and GHG labels.", icon: "leaf" }] },
      { type: "rich-text", id: "responsibility", heading: "Our responsibility", paragraphs: ["Text to be supplied by Green Award."] },
      { type: "features", id: "awards", heading: "Awards & recognition", columns: 2, items: [{ title: "2001 · Thor Heyerdahl Award", description: "Recognition for Green Award's contribution to clean shipping.", icon: "sparkles" }, { title: "2016 · Green4Sea Award", description: "Recognition for Green Award's work on sustainable shipping.", icon: "sparkles" }] },
      { type: "rich-text", id: "collaborations", heading: "Institutional collaborations", paragraphs: ["Including administering the Environmental Ship Index (ESI) for the International Association of Ports and Harbors (IAPH)."] },
    ],
  },
  {
    path: "/organisation/governing-boards",
    section: "organisation",
    eyebrow: "Organisation",
    title: "Governing boards",
    summary: "Independent governance for an independent standard.",
    blocks: [
      { type: "features", heading: "Our governing bodies", columns: 3, items: [{ title: "Green Award Board", description: "Sets strategy and direction.", icon: "building" }, { title: "Board of Experts", description: "Maritime and technical expertise.", icon: "users" }, { title: "Board of Appeal", description: "Independent review of decisions.", icon: "scale" }] },
      { type: "news-feed", heading: "Governance news", sector: "general", limit: 3 },
    ],
  },
  {
    path: "/organisation/team",
    section: "organisation",
    eyebrow: "Organisation",
    title: "Our team",
    summary: "The people behind Green Award in Rotterdam.",
    blocks: [
      { type: "people", heading: "Management", intro: "The full team list is maintained in the CMS by Green Award.", people: [{ name: "Saurabh Sachdeva", role: "Executive Director" }] },
    ],
  },
  {
    path: "/organisation/careers",
    section: "organisation",
    eyebrow: "Organisation",
    title: "Careers",
    summary: "Show your talent and join our team in Rotterdam.",
    blocks: [
      { type: "rich-text", heading: "Working at Green Award", paragraphs: ["Current vacancies are published here. There are no open vacancies listed at the moment."] },
      { type: "cta", title: "Interested in working with us?", description: "Send an open application to the office in Rotterdam.", actions: [{ label: "Contact us", href: "/contact?subject=careers" }] },
    ],
  },
];
