import { siteConfig } from "@/config/site";
import type { IconName } from "@/lib/icons";
import type { FeatureItem, ImageRef, Link } from "@/types/content";

/**
 * Homepage copy. Section order follows the final design:
 * hero → quick access → programmes → mission → audiences → network → news → CTA.
 */
export const homeContent = {
  hero: {
    eyebrow: "Seagoing & Inland · Since 1994",
    title: siteConfig.tagline,
    description: siteConfig.description,
    image: { src: "/images/hero-tanker.jpg", alt: "Tanker under way at sea" } satisfies ImageRef,
    actions: [
      { label: "Seagoing", href: "/seagoing", icon: "ship" as IconName },
      { label: "Inland", href: "/inland", icon: "anchor" as IconName },
    ],
  },
  programmes: {
    eyebrow: "Our programmes",
    title: "Seagoing and Inland, side by side",
    description: "Two certification programmes with the same commitment to quality, safety and the environment.",
    items: [
      {
        eyebrow: "Seagoing",
        title: "Seagoing Shipping",
        description: "Ships and their management companies, audited in the office and surveyed on board over a three-year cycle.",
        image: { src: "/images/sea.jpg", alt: "Tanker at sea" },
        primary: { label: "Explore Seagoing", href: "/seagoing" },
        links: [
          { label: "Requirements & tariffs", href: "/seagoing/requirements-tariffs" },
          { label: "GHG labels", href: "/seagoing/ghg-labels" },
        ],
      },
      {
        eyebrow: "Inland",
        title: "Inland Shipping",
        description: "Inland navigation, river cruise vessels and river cruise terminals on Europe's rivers and canals, certified since 2011.",
        image: { src: "/images/inland.jpg", alt: "Inland vessel on a canal" },
        primary: { label: "Explore Inland", href: "/inland" },
        links: [
          { label: "Requirements & tariffs", href: "/inland/requirements-tariffs" },
          { label: "Certification levels", href: "/inland/certification-levels" },
        ],
      },
    ],
  },
  mission: {
    eyebrow: "Our mission",
    /** Parts marked `strong` are emphasised. */
    statement: [
      { text: "Green Award helps to identify and recognise " },
      { text: "clean and safe, high-quality ships", strong: true },
      { text: ". A simple yet reliable tool to promote " },
      { text: "safety", strong: true },
      { text: ", " },
      { text: "high environmental standards", strong: true },
      { text: " and " },
      { text: "corporate social responsibility", strong: true },
      { text: " in shipping." },
    ],
    action: { label: "About Green Award", href: "/organisation" } satisfies Link,
    pillars: [
      { title: "Quality", description: "Independent audits of the ship and its management, against versioned requirements.", icon: "badge" },
      { title: "Safety", description: "On-board surveys that go beyond the regulatory minimum for crew and vessel.", icon: "shield" },
      { title: "Environment", description: "Lower emissions, better waste management and GHG labels that make performance visible.", icon: "leaf" },
    ] satisfies FeatureItem[],
  },
  audiences: {
    eyebrow: "Who it's for",
    title: "Two ways to take part",
    items: [
      {
        eyebrow: "Certificate holders",
        title: "For shipping companies",
        description: "Get recognition for your efforts and improve even further with Green Award.",
        points: ["Independent surveys and audits", "Listing in the public directories", "Incentives from ports worldwide"],
        image: { src: "/images/mol.jpg", alt: "MOL team receiving their Green Award certificate" },
        icon: "ship" as IconName,
        action: { label: "Become a certificate holder", href: "/seagoing" },
      },
      {
        eyebrow: "Incentive providers",
        title: "For ports & service providers",
        description: "Reward quality ships and show your commitment to sustainable shipping.",
        points: ["Attract the best-run ships", "CSR visibility", "A network in Asia, Europe and beyond"],
        image: { src: "/images/skaramangas.jpg", alt: "Skaramangas Shipyards receiving their Green Award plaque" },
        icon: "anchor" as IconName,
        action: { label: "Become an incentive provider", href: "/incentive-providers" },
      },
    ],
  },
  network: {
    eyebrow: "Our global network",
    title: "Recognised in ports around the world",
    description: "Certified ships and incentive providers across Asia, Europe and beyond. The map reads the Incentive Provider Directory, so it never needs separate updates.",
    figures: [
      { value: "1,500+", label: "certified ships" },
      { value: "200+", label: "incentive providers" },
      { value: "30+", label: "years · since 1994" },
      { value: "2", label: "programmes · Seagoing & Inland" },
    ],
    action: { label: "Open the provider directory", href: "/incentive-providers/directory" } satisfies Link,
  },
  news: {
    eyebrow: "News & insights",
    title: "Latest from Green Award and the industry",
    action: { label: "All news", href: "/news" } satisfies Link,
  },
  cta: {
    eyebrow: "Get started",
    title: "Ready to raise the standard?",
    description: "Join the ships, inland vessels, ports and service providers committed to clean, safe and responsible shipping.",
  },
};
