import type { Locale } from "@/i18n/config";
import type { IconName } from "@/lib/icons";
import type { ContentPage, FeatureItem } from "@/types/content";

/**
 * Open vacancies on https://greenaward.org/sea-shipping/job-vacancies/ (31 December 2026).
 * Each one gets a card on the careers page and a page of its own. Remove an entry when the position is filled.
 *
 * Green Award wants its own wording here: every text is copied literally from greenaward.org and must not be
 * rephrased or translated. The job descriptions are in vacancies-full.json (`npm run vacancies:update`).
 */
interface Vacancy {
  slug: string;
  title: string;
  subtitle: string;
  icon: IconName;
  /** Where the job description comes from: English, and Dutch if Green Award published it */
  sources: { en: string; nl?: string };
}

const vacancies: Vacancy[] = [
  {
    slug: "data-science-research-officer",
    title: "Data Science & Research Officer",
    subtitle: "Maritime Certification (1 FTE)",
    icon: "chart",
    sources: { en: "https://greenaward.org/sea-shipping/job-vacancy-data-science-research-officer/" },
  },
  {
    slug: "data-research-coordinator",
    title: "Data & Research Coordinator",
    subtitle: "European Inland Shipping & River Cruise",
    icon: "clipboard",
    sources: {
      en: "https://greenaward.org/sea-shipping/job-vacancy-data-research-coordinator/",
      nl: "https://greenaward.org/inland-shipping/nl/job-vacancy-data-research-coordinator/",
    },
  },
  {
    slug: "ship-surveyor",
    title: "Ship Surveyor",
    subtitle: "Seagoing (1 FTE)",
    icon: "ship",
    sources: { en: "https://greenaward.org/sea-shipping/job-vacancy-ship-surveyor-seagoing-2026/" },
  },
];

/** The lines around every job description, in the languages Green Award published. */
export const vacancyFrame: Partial<Record<Locale, { slogan: string; interested: string; send: string }>> = {
  en: {
    slogan: "“A certification and incentive program for shipping. Together we contribute globally to sustainable waterborne transport”",
    interested: "Interested? We’d love to hear from you.",
    send: "Send your CV and motivation (in English) to:",
  },
  nl: {
    slogan: "“Een certificerings- en incentiveprogramma voor de scheepvaart. Samen dragen wij wereldwijd bij aan duurzaam vervoer over water.”",
    interested: "Interesse? Wij maken graag kennis met je.",
    send: "Stuur je CV en motivatiebrief naar:",
  },
};

export const vacancySources = vacancies.map(({ slug, sources }) => ({ slug, sources }));

const path = (slug: string) => `/organisation/careers/${slug}`;

export const vacancyCards: FeatureItem[] = vacancies.map(({ slug, title, subtitle, icon }) => ({
  title,
  description: subtitle,
  icon,
  href: path(slug),
}));

/** The data layer (lib/content.ts) adds the job description and the lines above. */
export const vacancyPages: ContentPage[] = vacancies.map(({ slug, title, subtitle }) => ({
  path: path(slug),
  section: "organisation",
  eyebrow: "Job vacancy",
  title,
  summary: subtitle,
  blocks: [
    {
      type: "cta",
      id: "apply",
      title: "",
      description: "",
      apply: { label: "Apply by email", email: "secretariat@greenaward.org", subject: `Job vacancy: ${title}` },
      actions: [],
    },
  ],
}));
