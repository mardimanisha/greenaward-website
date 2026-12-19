import type { Block, Programme } from "@/types/content";

const levels: Block = {
  type: "levels",
  heading: "Certification levels",
  intro: "Vessels progress through Bronze, Silver and Gold, with the Platinum Labels recognising zero-emission operation and propulsion.",
  levels: [
    { name: "Bronze", tag: "Level 01 · Entry", description: "Proven compliance plus first steps beyond the regulatory baseline.", tone: "bronze" },
    { name: "Silver", tag: "Level 02 · Advanced", description: "Measurable improvements in safety, crew and environmental practice.", tone: "silver" },
    { name: "Gold", tag: "Level 03 · Leading", description: "Best-in-class vessels setting the pace for European waterways.", tone: "gold" },
    { name: "Platinum Labels", tag: "Operations · Propulsion", description: "For vessels operating with zero emissions: the frontier of clean inland shipping.", tone: "platinum" },
  ],
};

function programmeBlocks(slug: string, name: string, audience: string, applyLabel: string): Block[] {
  return [
    {
      type: "rich-text",
      id: "overview",
      heading: "Overview",
      paragraphs: [
        `${name} is part of Green Award's inland certification. ${audience}`,
        "Certification starts with an on-board survey and a company audit against the programme requirements, followed by a three-year cycle of surveys and renewal.",
      ],
    },
    {
      type: "features",
      id: "benefits",
      heading: "What certification brings",
      columns: 3,
      items: [
        { title: "Discounts", description: "On port dues, products and services from inland incentive providers.", icon: "percent" },
        { title: "Recognition", description: "A green image and recognition across the industry.", icon: "badge" },
        { title: "CO₂ registration", description: "Register and share your CO₂ figures through the Green Award portal.", icon: "leaf" },
      ],
    },
    levels,
    { type: "documents", id: "requirements", heading: "Requirements & tariffs", intro: "Documents come from the central library, so an update shows on every page at once.", sector: "inland", programme: slug },
    {
      type: "steps",
      id: "how-to-apply",
      heading: "How to apply",
      steps: [
        { title: "Apply", description: "Fill in the application form and check the requirements and tariffs." },
        { title: "Survey & audit", description: "An on-board survey and an audit of the company against the requirements." },
        { title: "Get your level", description: "Certified Bronze, Silver or Gold, with a Platinum Label for zero-emission operation." },
        { title: "Redeem benefits", description: "Discounts from inland incentive providers, plus CO₂ registration." },
      ],
    },
    {
      type: "cta",
      id: "apply",
      title: "Ready to certify?",
      description: "Apply online. We will guide you through the process.",
      actions: [
        { label: applyLabel, href: "/contact?subject=apply-inland" },
        { label: "Talk to the inland team", href: "/contact" },
      ],
    },
  ];
}

export const programmes: Programme[] = [
  {
    slug: "inland-navigation",
    name: "Inland Navigation",
    summary: "Tankers, dry cargo vessels, push boats, container barges and bunker vessels on Europe's rivers and canals.",
    audience: "It is for owners of tankers, dry cargo vessels, push boats, container barges and bunker vessels operating on European waterways.",
    image: { src: "/images/inland.jpg", alt: "Inland vessel on a tree-lined canal" },
    blocks: [],
  },
  {
    slug: "river-cruise-vessels",
    name: "River Cruise Vessels",
    summary: "Passenger vessels cruising Europe's rivers, certified on safety, crew and environmental practice.",
    audience: "It is for operators of river cruise ships and passenger vessels on European rivers.",
    image: { src: "/images/river-bow.jpg", alt: "Bow of a vessel" },
    blocks: [],
  },
  {
    slug: "river-cruise-terminals",
    name: "River Cruise Terminals",
    summary: "Terminals serving river cruise vessels, recognised for safe and environmentally responsible operations.",
    audience: "It is for terminal operators serving river cruise vessels.",
    image: { src: "/images/port-aerial.jpg", alt: "Terminal seen from the air" },
    blocks: [],
  },
].map((programme) => ({
  ...programme,
  blocks: programmeBlocks(programme.slug, programme.name, programme.audience, `Apply for ${programme.name}`),
}));
