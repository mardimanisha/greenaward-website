import { siteConfig } from "@/config/site";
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
      text: "Incentive providers for seagoing ships are now under Incentive Providers.",
      cta: { label: "Apply your ship", href: "/seagoing/certification-process#apply" },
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
        title: "Levels",
        items: [{ label: "Certification Levels", href: "/inland/certification-levels", description: "Bronze, Silver, Gold and the Platinum Labels." }],
      },
      {
        title: "Documents",
        items: [{ label: "Requirements & Tariffs", href: "/inland/requirements-tariffs", description: "Choose a programme to see its documents." }],
      },
    ],
    footer: {
      text: "Every programme page uses the same reusable template.",
      cta: { label: "Apply your inland vessel", href: "/inland/programmes/inland-navigation#apply" },
    },
  },
  {
    id: "incentive-providers",
    label: "Incentive Providers",
    href: "/incentive-providers",
    intro: {
      eyebrow: "Incentive Providers",
      title: "One section for Seagoing and Inland",
      description: "Ports, companies and organisations that reward quality ships.",
      image: { src: "/images/yokohama.jpg", alt: "Port of Yokohama from the air" },
    },
    groups: [
      {
        title: "Why join",
        items: [{ label: "Become an Incentive Provider", href: "/incentive-providers", description: "Benefits for ports and service providers, and how to join." }],
      },
      {
        title: "Directory",
        items: [{ label: "Incentive Provider Directory", href: "/incentive-providers/directory", description: "Map and list, filtered by sector, type and country." }],
      },
      {
        title: "Stories",
        items: [{ label: "Provider case studies", href: "/news?type=case-study", description: "How providers use Green Award incentives." }],
      },
    ],
    footer: {
      text: "A standalone section to help grow the provider network, especially ports.",
      cta: { label: "Join as incentive provider", href: "/incentive-providers#join" },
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
    footer: { text: "Four pages instead of eight menu items.", cta: { label: "Contact us", href: "/contact" } },
  },
];

/** Top-level items without a dropdown. */
export const simpleNav: Link[] = [
  { label: "News & Media", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const applyLinks: Link[] = [
  { label: "Apply your ship", href: "/seagoing/certification-process#apply", description: "Seagoing" },
  { label: "Apply your inland vessel", href: "/inland/programmes/inland-navigation#apply", description: "Inland" },
  { label: "Join as incentive provider", href: "/incentive-providers#join", description: "Ports & service providers" },
];

export const loginLinks: Link[] = [siteConfig.portals.certificateHolder, siteConfig.portals.co2];

/** Shortcuts for existing users, shown under the homepage hero. */
export const quickAccess: (Link & { icon: "ship" | "pin" | "document" | "leaf" | "login" })[] = [
  { label: "Certified ships & vessels", description: "Seagoing and inland lists", href: "/seagoing#certified-ships", icon: "ship" },
  { label: "Incentive provider directory", description: "Map and list", href: "/incentive-providers/directory", icon: "pin" },
  { label: "Requirements & tariffs", description: "Seagoing · Inland", href: "/seagoing/requirements-tariffs", icon: "document" },
  { label: siteConfig.portals.co2.label, description: siteConfig.portals.co2.description, href: siteConfig.portals.co2.href, icon: "leaf" },
  { ...siteConfig.portals.certificateHolder, icon: "login" },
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
