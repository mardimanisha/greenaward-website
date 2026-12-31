import type { IconName } from "@/lib/icons";
import type { ContentPage, FeatureItem } from "@/types/content";

/**
 * Open vacancies on https://greenaward.org/sea-shipping/job-vacancies/ (30 December 2026).
 * Each one gets a card on the careers page and a page of its own. Remove an entry when the position is filled.
 *
 * The page shows the complete text from vacancies-full.json (`npm run vacancies:update`). The role, tasks
 * and profile below are a summary, shown only for a vacancy that has not been imported.
 */
interface Vacancy {
  slug: string;
  title: string;
  field: string;
  icon: IconName;
  /** One sentence for the card and the top of the page */
  summary: string;
  role: string[];
  facts: { label: string; detail: string }[];
  tasks: string[];
  profile: string[];
  /** Where the complete text comes from */
  source: string;
  /** The Dutch version, if Green Award published one */
  sourceNl?: string;
}

const vacancies: Vacancy[] = [
  {
    slug: "data-science-research-officer",
    title: "Data Science & Research Officer",
    field: "Maritime certification",
    icon: "chart",
    summary: "Turn research and data into certification requirements for safer, cleaner shipping.",
    role: ["You combine knowledge of shipping with a strong feel for data. Your research shows where the risks and opportunities are, and helps us decide what certified ships should do beyond the rules."],
    facts: [
      { label: "1 FTE", detail: "Hours" },
      { label: "5 to 7 years", detail: "Experience" },
      { label: "English", detail: "Languages" },
    ],
    tasks: [
      "Set up and carry out our research and data plans",
      "Follow IMO developments and maritime rules such as SOLAS and MARPOL",
      "Analyse data to find patterns, risks and opportunities",
      "Turn your findings into clear certification requirements",
      "Propose digital tools, such as dashboards and data models",
    ],
    profile: [
      "A bachelor's (HBO) or master's degree in sustainability, engineering, data or a similar field",
      "Knowledge of maritime regulations and frameworks",
      "Advanced skills in Power BI and an interest in AI tools",
      "Excellent spoken and written English",
      "You live in the Netherlands, within travelling distance of Rotterdam",
    ],
    source: "https://greenaward.org/sea-shipping/job-vacancy-data-science-research-officer/",
  },
  {
    slug: "data-research-coordinator",
    title: "Data & Research Coordinator",
    field: "European inland shipping and river cruise",
    icon: "clipboard",
    summary: "Help shape our certification programmes for inland vessels and river cruise.",
    role: ["You study developments in European inland shipping and river cruise, and work with operators, ports and authorities. With the facts you collect, our requirements stay useful and go further than the law."],
    facts: [
      { label: "3 to 7 years", detail: "Experience" },
      { label: "Dutch and English", detail: "Languages" },
      { label: "Rotterdam", detail: "Location" },
    ],
    tasks: [
      "Research safety, sustainability and operations in inland shipping and river cruise",
      "Analyse data and build dashboards and reports in Power BI",
      "Follow European legislation and new technology",
      "Draft and update certification requirements",
      "Discuss proposals with operators, authorities and ports",
    ],
    profile: [
      "A bachelor's (HBO) or master's degree in sustainability, data, engineering, logistics or a related field",
      "Knowledge of European rules such as ES-TRIN and ADN",
      "Experience with dashboards and data visualisation",
      "Excellent Dutch and English; German or French is a plus",
      "You live in the Netherlands, within travelling distance of Rotterdam",
    ],
    source: "https://greenaward.org/sea-shipping/job-vacancy-data-research-coordinator/",
    sourceNl: "https://greenaward.org/inland-shipping/nl/job-vacancy-data-research-coordinator/",
  },
  {
    slug: "ship-surveyor",
    title: "Ship Surveyor",
    field: "Seagoing",
    icon: "ship",
    summary: "Survey ships and audit shipping companies all over the world.",
    role: ["You assess ships and their managers against the Green Award requirements. Your independent judgement keeps the certificate reliable, and what you see on board helps us improve the programme."],
    facts: [
      { label: "1 FTE", detail: "Hours" },
      { label: "10 years or more", detail: "Experience" },
      { label: "Worldwide", detail: "Regular travel" },
    ],
    tasks: [
      "Carry out ship surveys and office audits in many countries",
      "Review safety management, procedures and environmental performance on board",
      "Write clear reports with a recommendation on certification",
      "Discuss the results with shipowners and operators",
      "Use your experience on board to help develop the requirements",
    ],
    profile: [
      "A qualified Master Mariner or Chief Engineer",
      "Experience with ship surveys, audits or quality management",
      "Knowledge of international maritime regulations",
      "Excellent spoken and written English",
      "You live in the Netherlands, within travelling distance of Rotterdam",
    ],
    source: "https://greenaward.org/sea-shipping/job-vacancy-ship-surveyor-seagoing-2026/",
  },
];

export const vacancySources = vacancies.map(({ slug, source, sourceNl }) => ({ slug, sources: { en: source, ...(sourceNl && { nl: sourceNl }) } }));

const path = (slug: string) => `/organisation/careers/${slug}`;

export const vacancyCards: FeatureItem[] = vacancies.map(({ slug, title, field, icon, summary }) => ({
  title,
  label: field,
  description: summary,
  icon,
  href: path(slug),
}));

export const vacancyPages: ContentPage[] = vacancies.map((vacancy) => ({
  path: path(vacancy.slug),
  section: "organisation",
  eyebrow: "Vacancy",
  title: vacancy.title,
  summary: vacancy.summary,
  blocks: [
    { type: "rich-text", id: "role", heading: "About the job", paragraphs: vacancy.role },
    { type: "chips", id: "facts", heading: "At a glance", items: vacancy.facts },
    { type: "list", id: "tasks", heading: "What you will do", items: vacancy.tasks },
    { type: "list", id: "profile", heading: "What we ask", items: vacancy.profile },
    {
      type: "list",
      id: "offer",
      heading: "What we offer",
      items: ["Work that makes shipping safer and cleaner", "An informal, international team in Rotterdam", "Room for your own ideas and growth", "Competitive employment conditions"],
    },
    {
      type: "cta",
      id: "apply",
      title: "Is this your job?",
      description: "Send your CV and motivation in English to secretariat@greenaward.org.",
      actions: [{ label: "Apply by email", href: `mailto:secretariat@greenaward.org?subject=${encodeURIComponent(`Vacancy: ${vacancy.title}`)}` }],
    },
  ],
}));
