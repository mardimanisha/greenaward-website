import { siteConfig } from "@/config/site";
import type { IconName } from "@/lib/icons";
import type { Link, NavSection } from "@/types/content";

/**
 * Main navigation, following the simplified sitemap agreed in the feedback review:
 * Seagoing · Inland · Incentive Providers · Organisation · News & Media · Contact.
 */
export const mainNav: NavSection[] = [
  {
    id: "seagoing",
    label: "Seagoing",
    href: "/seagoing",
    intro: {
      eyebrow: "Seagoing",
      title: "Certification for ocean-going ships and their managers",
      description: "Since 1994. Office audits and on-board surveys over a three-year cycle.",
      image: { src: "/images/sea.jpg", alt: "Tanker at sea" },
    },
    groups: [
      {
        title: "Learn",
        items: [
          { label: "Certification Overview", href: "/seagoing", description: "Certificate holders, benefits and eligible ship types." },
          { label: "Certification Process", href: "/seagoing/certification-process", description: "Application, surveys & audits, certification and renewal." },
        ],
      },
      {
        title: "Documents & labels",
        items: [
          { label: "Requirements & Tariffs", href: "/seagoing/requirements-tariffs", description: "Current requirements and applicable tariffs." },
          { label: "GHG Labels", href: "/seagoing/ghg-labels", description: "The CO₂ and CH₄ label programme." },
        ],
      },
      {
        title: "For ports",
        items: [{ label: "Services for Ports", href: "/seagoing/services-for-ports", description: "The Ship Waste Module." }],
      },
    ],
    footer: {
      text: "Looking for discounts for your ship? See Find Incentive Providers.",
      cta: { label: "Apply your ship", href: "/apply/seagoing" },
    },
  },
  {
    id: "inland",
    label: "Inland",
    href: "/inland",
    intro: {
      eyebrow: "Inland",
      title: "Certification for European inland shipping",
      description: "Since 2011. Each programme has its own requirements and tariffs.",
      image: { src: "/images/inland.jpg", alt: "Inland vessel on a canal" },
    },
    groups: [
      {
        title: "Programmes",
        items: [
          { label: "Certification Programmes", href: "/inland", description: "Inland Navigation, River Cruise Vessels and River Cruise Terminals." },
        ],
      },
      {
        title: "Levels & documents",
        items: [
          { label: "Certification Levels", href: "/inland/certification-levels", description: "Bronze, Silver, Gold and the Platinum Labels." },
          { label: "Requirements & Tariffs", href: "/inland/requirements-tariffs", description: "Choose a programme to see its documents." },
        ],
      },
      {
        title: "CO₂ data",
        items: [{ label: "CO₂ Registration Portal", href: "/inland/co2-registration-portal", description: "About the portal, its benefits, registration and access." }],
      },
    ],
    footer: {
      text: "Certified since 2011: more than 1,500 inland vessels across Europe.",
      cta: { label: "Apply your inland vessel", href: "/apply/inland" },
    },
  },
  {
    id: "incentive-providers",
    label: "Incentive Providers",
    href: "/incentive-providers",
    intro: {
      eyebrow: "Incentive Providers",
      title: "Ports and companies that reward quality ships",
      description: "A worldwide network for Seagoing and Inland.",
      image: { src: "/images/yokohama.jpg", alt: "Port of Yokohama from the air" },
    },
    groups: [
      {
        title: "Why join",
        items: [
          { label: "About Incentive Providers", href: "/incentive-providers", description: "Eligibility, benefits, types of incentives and the network." },
          { label: "How to Join", href: "/incentive-providers/how-to-join", description: "The process and conditions for Seagoing and Inland." },
        ],
      },
      {
        title: "Directory",
        items: [{ label: "Find Incentive Providers", href: "/incentive-providers/directory", description: "Map and list, with filters by sector, type, country and criteria." }],
      },
      {
        title: "Stories",
        items: [{ label: "Provider case studies", href: "/news?type=case-study", description: "How providers use Green Award incentives." }],
      },
    ],
    footer: {
      text: "Ports, companies and organisations are welcome.",
      cta: { label: "Join as incentive provider", href: "/apply/incentive-provider" },
    },
  },
  {
    id: "organisation",
    label: "Organisation",
    href: "/organisation",
    intro: {
      eyebrow: "Organisation",
      title: "An independent, non-profit foundation",
      description: "Established in 1994 and headquartered in Rotterdam.",
      image: { src: "/images/boe.jpg", alt: "Board of Experts in session" },
    },
    groups: [
      {
        title: "About",
        items: [{ label: "About Green Award", href: "/organisation", description: "History, mission & vision, responsibility, awards and collaborations." }],
      },
      {
        title: "Governance",
        items: [
          { label: "Governing Boards", href: "/organisation/governing-boards", description: "Our governing bodies." },
          { label: "Our Team", href: "/organisation/team", description: "The people in Rotterdam." },
        ],
      },
      {
        title: "Work with us",
        items: [{ label: "Careers", href: "/organisation/careers", description: "Vacancies and career opportunities." }],
      },
    ],
    footer: { text: "Questions about the foundation?", cta: { label: "Contact us", href: "/contact" } },
  },
];

/** Top-level items without a dropdown. */
export const simpleNav: Link[] = [
  { label: "News & Media", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const applyLinks: Link[] = [
  { label: "Apply your ship", href: "/apply/seagoing", description: "Seagoing" },
  { label: "Apply your inland vessel", href: "/apply/inland", description: "Inland" },
  { label: "Join as incentive provider", href: "/apply/incentive-provider", description: "Ports & service providers" },
];

export const loginLinks: Link[] = [siteConfig.portals.seagoing, siteConfig.portals.inland, siteConfig.portals.co2];

/** A shortcut either links to one page (`href`) or lets the visitor choose a sector first (`choices`). */
export interface QuickLink {
  label: string;
  description: string;
  icon: IconName;
  href?: string;
  choices?: Link[];
}

/** Shortcuts for existing users, shown under the homepage hero. */
export const quickAccess: QuickLink[] = [
  { label: "Certified ships & vessels", description: "Seagoing and inland lists", href: "/certified-ships", icon: "ship" },
  { label: "Find incentive providers", description: "Map and list", href: "/incentive-providers/directory", icon: "pin" },
  {
    label: "Requirements & tariffs",
    description: "Choose Seagoing or Inland",
    icon: "document",
    choices: [
      { label: "Seagoing", description: "Requirements and tariffs for ships", href: "/seagoing/requirements-tariffs" },
      { label: "Inland", description: "Requirements and tariffs by programme", href: "/inland/requirements-tariffs" },
    ],
  },
  { label: "CO₂ Registration Portal", description: "Inland vessels", href: "/inland/co2-registration-portal", icon: "leaf" },
  { label: "Certificate holder login", description: "Seagoing and Inland", icon: "login", choices: [siteConfig.portals.seagoing, siteConfig.portals.inland] },
];

export const footerColumns: { title: string; links: Link[] }[] = [
  ...mainNav.map((section) => ({
    title: section.label,
    links: section.groups.flatMap((group) => group.items).map(({ label, href }) => ({ label, href })),
  })),
];

export const legalLinks: Link[] = [
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Disclaimer", href: "/legal/disclaimer" },
  { label: "Privacy", href: "/legal/privacy" },
];
