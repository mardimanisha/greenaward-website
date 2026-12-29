import { siteConfig } from "@/config/site";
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
        heading: "Eight ship types, one standard",
        intro: "Ships and their management companies can be certified in these categories.",
        items: [
          { label: "Bulk carriers", detail: "Dry bulk" },
          { label: "Chemical tankers", detail: "Liquid chemicals" },
          { label: "Container carriers", detail: "Unitised cargo" },
          { label: "LNG carriers", detail: "Liquefied natural gas" },
          { label: "LPG carriers", detail: "Liquefied petroleum gas" },
          { label: "Oil tankers", detail: "Crude & product" },
          { label: "Ro-ro cargo ships", detail: "Vehicles & rolling cargo" },
          { label: "Offshore supply ships", detail: "Offshore support" },
        ],
      },
      { type: "stats", items: [{ value: "200+", label: "certified seagoing ships" }, { value: "200+", label: "incentive providers" }, { value: "8", label: "seagoing ship types" }] },
      { type: "cta", id: "certified-ships", title: "Certified ships", description: "Search the list by ship name, IMO number, ship type or company.", actions: [{ label: "Open the list", href: "/certified-ships" }] },
      {
        type: "faq",
        heading: "Common questions",
        items: [
          { question: "Which seagoing ships can be certified?", answer: "Bulk carriers, chemical tankers, container carriers, LNG carriers, LPG carriers, oil tankers, ro-ro cargo ships and offshore supply ships, together with their management companies." },
          { question: "What do certified ships gain?", answer: "Independent recognition, a listing in the public directories, an optional GHG label, and incentives from more than 200 ports and service providers worldwide." },
          { question: "Where do I find the latest requirements?", answer: "Under Seagoing › Requirements & Tariffs. The current Sea-Going requirements are Version 2025." },
        ],
      },
      { type: "cta", id: "apply", title: "Ready to certify your ship?", description: "Join the ships, ports and service providers raising the standard for clean, safe and responsible shipping.", actions: [{ label: "Start your application", href: "/apply/seagoing" }, { label: "See requirements & tariffs", href: "/seagoing/requirements-tariffs" }] },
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
      { type: "cta", id: "apply", title: "Apply your ship", description: "Send your application online. Our certification team will contact you about the survey and audit.", actions: [{ label: "Apply your ship", href: "/apply/seagoing" }, { label: "Contact the office", href: "/contact" }] },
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
    eyebrow: "Seagoing · EU Regulation 2022/91",
    title: "Services for ports: the Ship Waste Module",
    summary: "Green Award acts as verification body, so European ports can grant waste-fee reductions to ships with proven waste management.",
    heroImage: { src: "/images/container-port.jpg", alt: "Container ship at the quay" },
    blocks: [
      { type: "rich-text", heading: "How the Ship Waste Module works", paragraphs: ["Under EU Directive 2019/883, ports reduce waste fees for ships that produce less waste and manage it well. EU Regulation 2022/91 sets the criteria. Green Award verifies them, so ports can grant the reduction with confidence.", "The ports of Rotterdam and Amsterdam have used the module since 2024."] },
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
      { type: "stats", items: [{ value: "1,500+", label: "certified inland vessels" }, { value: "15", label: "years of Inland Shipping" }, { value: "3", label: "certification levels, plus Platinum Labels" }] },
      { type: "cta", id: "certified-vessels", title: "Certified inland vessels", description: "Search the list by vessel name, ENI number, level or company.", actions: [{ label: "Open the list", href: "/certified-ships?sector=inland" }] },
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
        intro: "Three levels: Bronze, Silver and Gold. The Platinum Labels for operations and propulsion come on top.",
        levels: [
          { name: "Bronze", tag: "Level 01 · Entry", description: "Proven compliance plus first steps beyond the regulatory baseline.", tone: "bronze" },
          { name: "Silver", tag: "Level 02 · Advanced", description: "Measurable improvements in safety, crew and environmental practice.", tone: "silver" },
          { name: "Gold", tag: "Level 03 · Leading", description: "Best-in-class vessels setting the pace for European waterways.", tone: "gold" },
          { name: "Platinum Labels", tag: "Operations · Propulsion", description: "For inland vessels operating with zero emissions.", tone: "platinum" },
        ],
      },
      { type: "faq", heading: "Common questions", items: [{ question: "What are the certification levels?", answer: "There are three levels: Bronze, Silver and Gold. A Platinum Label is not a level. It is added to the certificate of vessels that operate with zero emissions." }] },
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

  {
    path: "/inland/co2-registration-portal",
    section: "inland",
    eyebrow: "Inland · CO₂ data",
    title: "CO₂ Registration Portal",
    summary: "One place for inland vessels to register, manage and share their CO₂ data.",
    heroImage: { src: "/images/inland.jpg", alt: "Inland vessel on a canal" },
    blocks: [
      {
        type: "rich-text",
        id: "about",
        heading: "About the portal",
        paragraphs: [
          "In the portal you register the voyages and fuel consumption of your vessels. Green Award processes the data and shares it only with parties you have given permission.",
          "The portal is open to all inland vessels, including river cruise vessels. You do not need a Green Award certificate.",
        ],
      },
      {
        type: "features",
        id: "benefits",
        heading: "Benefits",
        columns: 2,
        items: [
          { title: "Lower port dues", description: "The Port of Rotterdam gives a 5% sustainability discount on inland port dues to vessels that share their CO₂ data.", icon: "percent" },
          { title: "Points for your certificate", description: "CO₂ registration can earn extra points in your Green Award certification.", icon: "badge" },
          { title: "Control over your data", description: "Share with your ENI number, share anonymously or do not share. You can change this at any time.", icon: "shield" },
          { title: "Less paperwork", description: "Vessels that use Tresco can send their voyage data to the portal automatically.", icon: "document" },
        ],
      },
      {
        type: "steps",
        id: "registration",
        heading: "Registration",
        steps: [
          { title: "Request access", description: "Send us your company name, your name and your email address." },
          { title: "Activate your account", description: "You receive an email once Green Award has set up your account." },
          { title: "Add your vessels", description: "Register your vessels and choose how your data is shared." },
          { title: "Submit each quarter", description: "Enter voyage and fuel data within two weeks after the end of the quarter." },
        ],
      },
      {
        type: "cta",
        id: "access",
        title: "Access the portal",
        description: "Log in with your account, or request access if you are new.",
        actions: [{ label: "Log in to the portal", href: siteConfig.portals.co2.href }, { label: "Request access", href: "/apply/co2-portal" }],
      },
    ],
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
      {
        type: "features",
        id: "eligibility",
        heading: "Who can join",
        intro: "Any organisation that supports safe and clean shipping and offers certified ships a clear benefit.",
        columns: 3,
        items: [
          { title: "Ports", description: "Seaports, inland ports, municipalities and river cruise jetties.", icon: "anchor" },
          { title: "Products and services", description: "Shipyards, agencies, suppliers, software companies and training centres.", icon: "handshake" },
          { title: "Organisations", description: "Shipping companies, charterers, registries and other maritime bodies.", icon: "building" },
        ],
      },
      providerBenefits,
      {
        type: "features",
        id: "incentives",
        heading: "Types of incentives",
        intro: "You decide what you offer and to whom, and you can change or stop your incentive.",
        columns: 3,
        items: [
          { title: "Discount on port dues", description: "Often 3% to 15%, and up to 30% in some inland ports.", icon: "percent" },
          { title: "Discount on products", description: "Such as lubricants, spare parts, software and equipment.", icon: "recycle" },
          { title: "Discount on services", description: "Such as agency services, repairs, training and surveys.", icon: "clipboard" },
          { title: "Certification costs", description: "Charterers and shipping companies that pay back the certification costs of their fleet.", icon: "badge" },
          { title: "Extra service", description: "A service or product that only certified ships receive.", icon: "sparkles" },
          { title: "Promotion", description: "Recognition and publicity for certified ships and companies.", icon: "users" },
        ],
      },
      { type: "stats", id: "figures", heading: "The network in figures", items: [{ value: "200+", label: "incentive providers worldwide" }, { value: "47", label: "ports in 16 countries for Seagoing" }, { value: "80+", label: "providers for Inland" }] },
      { type: "provider-map", heading: "A network in Asia, Europe and beyond" },
      { type: "news-feed", heading: "Provider stories", newsType: "case-study", limit: 3 },
      { type: "cta", id: "join", title: "Join as incentive provider", description: "Ports, shipyards, agencies and other maritime service providers are welcome.", actions: [{ label: "How to join", href: "/incentive-providers/how-to-join" }, { label: "Find incentive providers", href: "/incentive-providers/directory" }] },
    ],
  },
  {
    path: "/incentive-providers/how-to-join",
    section: "incentive-providers",
    eyebrow: "Incentive Providers",
    title: "How to join",
    summary: "From your idea for an incentive to a place in the directory.",
    heroImage: { src: "/images/skaramangas.jpg", alt: "Skaramangas Shipyards receiving their Green Award plaque" },
    blocks: [
      {
        type: "steps",
        id: "process",
        heading: "The process",
        steps: [
          { title: "Choose your incentive", description: "Decide what you want to offer certified ships, companies or other providers." },
          { title: "Apply", description: "Fill in the application form for incentive providers." },
          { title: "Review", description: "We assess your application. In some cases we also carry out a verification audit." },
          { title: "Agree and welcome", description: "We agree the incentive, plan the publicity and welcome you with a plaque and a flag." },
        ],
      },
      {
        type: "features",
        id: "sectors",
        heading: "What differs by sector",
        intro: "The process is the same for everyone. The incentive itself is set up differently.",
        columns: 2,
        items: [
          { title: "Seagoing", description: "Choose the ship types your incentive applies to, such as oil tankers or bulk carriers. Ports usually give a percentage off port dues per call.", icon: "ship" },
          { title: "Inland", description: "Choose the levels your incentive applies to. Many ports give a higher discount for Silver, Gold and the Platinum Labels.", icon: "anchor" },
        ],
      },
      {
        type: "features",
        id: "conditions",
        heading: "Conditions",
        columns: 2,
        items: [
          { title: "A clear benefit", description: "The incentive is clearly defined and useful for certified ships or companies.", icon: "clipboard" },
          { title: "A reputable organisation", description: "You share our aims for safety and the environment. The costs of a verification audit are for the applicant.", icon: "shield" },
          { title: "No binding contract", description: "We work on the basis of mutual agreement.", icon: "handshake" },
          { title: "No exclusive rights", description: "Green Award is independent, so no provider can be the only one in its sector.", icon: "scale" },
        ],
      },
      { type: "cta", id: "apply", title: "Ready to join?", description: "The application form covers Seagoing and Inland.", actions: [{ label: "Join as incentive provider", href: "/apply/incentive-provider" }, { label: "Ask a question", href: "/contact?subject=incentive-provider" }] },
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
      {
        type: "timeline",
        id: "history",
        heading: "Our history",
        intro: "Green Award started in 1994, after avoidable incidents at sea, to work side by side with shipping companies that want to do better.",
        events: [
          { year: "1994", title: "Foundation", description: "Green Award starts certifying seagoing ships from Rotterdam." },
          { year: "2001", title: "Thor Heyerdahl Award", description: "International maritime environmental award for the foundation." },
          { year: "2011", title: "Inland Shipping", description: "A certification programme for inland vessels, later with three levels and Platinum Labels." },
          { year: "2016", title: "Green4Sea Award", description: "Recognition for the initiative." },
          { year: "2022", title: "GHG labels", description: "CO₂ and CH₄ labels for certified seagoing ships. Inland reaches 1,000 certified vessels." },
          { year: "2023", title: "River Cruise Vessels", description: "River cruise vessels get their own requirements." },
          { year: "2025", title: "Terminals and CO₂ data", description: "The first river cruise terminal is certified and the CO₂ Registration Portal opens." },
          { year: "2026", title: "15 years of Inland Shipping", description: "More than 1,500 inland vessels have been certified." },
        ],
      },
      { type: "rich-text", id: "mission", heading: "Mission & vision", paragraphs: ["Our mission: we reward and promote ships that exceed industry standards for safer and cleaner waterborne transport.", "Our vision: safer and cleaner waterborne transport creates a sustainable future."] },
      { type: "features", id: "pillars", heading: "Three pillars", columns: 3, items: [{ title: "Quality", description: "Independent audits of the ship and its management.", icon: "badge" }, { title: "Safety", description: "On-board surveys that go beyond the regulatory minimum.", icon: "shield" }, { title: "Environment", description: "Lower emissions, better waste management and GHG labels.", icon: "leaf" }] },
      { type: "rich-text", id: "responsibility", heading: "Our responsibility", paragraphs: ["We all share responsibility for people and the planet. Our requirements help shipping companies turn that responsibility into daily practice, and help ports and other partners see which ships do more than the rules ask."] },
      {
        type: "features",
        heading: "What this means in practice",
        columns: 2,
        items: [
          { title: "Environmental, social and governance", description: "Our audits look at emissions and waste, at the crew and their working conditions, and at how the company is managed.", icon: "scale" },
          { title: "Sustainable Development Goals", description: "More than 200 items in our requirements support 13 of the 17 goals of the United Nations.", icon: "globe" },
        ],
      },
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
      {
        type: "people",
        id: "management",
        heading: "Management",
        people: [
          { name: "Saurabh Sachdeva", role: "Executive Director", photo: { src: "/images/team/saurabh-sachdeva.jpg" } },
          { name: "Keita Shinohara", role: "Chief Operating Officer", photo: { src: "/images/team/keita-shinohara.jpg" } },
          { name: "Feroz Kadirbaks", role: "Business Manager", photo: { src: "/images/team/feroz-kadirbaks.jpg" } },
          { name: "Peter van Hattum", role: "Survey Manager", photo: { src: "/images/team/peter-van-hattum.jpg" } },
        ],
      },
      {
        type: "people",
        id: "surveys",
        heading: "Surveys & audits",
        people: [
          { name: "Houshmand Asgari", role: "Surveyor", photo: { src: "/images/team/houshmand-asgari.jpg" } },
          { name: "Hamed Bashiri", role: "Surveyor", photo: { src: "/images/team/hamed-bashiri.jpg" } },
          { name: "Mitesh Vijay Gulati", role: "Surveyor", photo: { src: "/images/team/mitesh-vijay-gulati.jpg" } },
          { name: "André den Houter", role: "Inspector Inland Shipping", photo: { src: "/images/team/andre-den-houter.jpg" } },
          { name: "Anne van der Ploeg", role: "Inspector Inland Shipping", photo: { src: "/images/team/anne-van-der-ploeg.jpg" } },
          { name: "Nico Zwiers", role: "Inspector Inland Shipping", photo: { src: "/images/team/nico-zwiers.jpg" } },
        ],
      },
      {
        type: "people",
        id: "certification",
        heading: "Research & certification",
        people: [
          { name: "Azien Amin", role: "Digital & Quality Officer", photo: { src: "/images/team/azien-amin.jpg" } },
          { name: "Cora Bayens-Bosman", role: "Coordinator Inland Shipping" },
          { name: "Renata Grudzien", role: "Certification Administrator", photo: { src: "/images/team/renata-grudzien.jpg" } },
          { name: "Ina Hermans", role: "Certification Officer", photo: { src: "/images/team/ina-hermans.jpg" } },
          { name: "Grace Nyasulu", role: "Certification Administrator", photo: { src: "/images/team/grace-nyasulu.jpg" } },
          { name: "Morgane Querel", role: "Data Science & Research Officer", photo: { src: "/images/team/morgane-querel.jpg" } },
        ],
      },
      {
        type: "people",
        id: "support",
        heading: "Business support",
        people: [
          { name: "Lila Hazel-Jones", role: "Financial Administrator", photo: { src: "/images/team/lila-hazel-jones.jpg" } },
          { name: "Alessandra Villanueva", role: "Communications and Marketing Specialist", photo: { src: "/images/team/alessandra-villanueva.jpg" } },
          { name: "Vasilisa Shashkova", role: "Executive Management Assistant", photo: { src: "/images/team/vasilisa-shashkova.jpg" } },
        ],
      },
    ],
  },
  {
    path: "/organisation/careers",
    section: "organisation",
    eyebrow: "Organisation",
    title: "Careers",
    summary: "Show your talent and join our team in Rotterdam.",
    blocks: [
      {
        type: "features",
        heading: "Current vacancies",
        intro: "Send us your qualifications, experience and motivation. Interviews are in English.",
        columns: 3,
        items: [
          { title: "Data Science & Research Officer", description: "Seagoing and Inland", icon: "chart" },
          { title: "Data & Research Coordinator", description: "European inland shipping and river cruise", icon: "clipboard" },
          { title: "Ship Surveyor", description: "Seagoing", icon: "ship" },
        ],
      },
      { type: "cta", title: "Interested in working with us?", description: "Send an open application to the office in Rotterdam.", actions: [{ label: "Contact us", href: "/contact?subject=careers" }] },
    ],
  },
];
