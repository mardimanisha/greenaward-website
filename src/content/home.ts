import { siteConfig } from "@/config/site";
import type { IconName } from "@/lib/icons";
import type { ImageRef, Link } from "@/types/content";

/**
 * Homepage copy. Section order follows the final design:
 * hero → quick access → programmes → mission → audiences → featured → network → news and insights → CTA.
 */
export const homeContent = {
  hero: {
    eyebrow: "Seagoing & Inland · Since 1994",
    title: siteConfig.tagline,
    description: siteConfig.description,
    actions: [
      { label: "Seagoing", href: "/seagoing", icon: "ship" as IconName, image: { src: "/images/hero-tanker.jpg", alt: "Tanker under way at sea" } as ImageRef },
      { label: "Inland", href: "/inland", icon: "anchor" as IconName, image: { src: "/images/hero-inland.jpg", alt: "Inland vessel on a canal" } as ImageRef },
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
    pillars: [
      { label: "Quality", icon: "badge" as IconName },
      { label: "Safety", icon: "shield" as IconName },
      { label: "Environment", icon: "leaf" as IconName },
    ],
    action: { label: "About Green Award", href: "/organisation" } satisfies Link,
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
  featured: {
    eyebrow: "Featured",
    title: "Stories that shape the standard",
    items: [
      {
        eyebrow: "News",
        title: "European ports can now use the Green Award Ship Waste module to implement EU Regulation 2022/91",
        description: "Ports can use Green Award as verifying body when they reduce waste fees.",
        image: { src: "/images/plan-container.jpg", alt: "Container ship from above" } as ImageRef,
        action: { label: "Read more", href: "/news/ship-waste-module" } satisfies Link,
      },
      {
        eyebrow: "News",
        title: "A look at the horizon: explore the Green Award strategic plan",
        description: "Our challenges, strengths and strategy for the years ahead.",
        image: { src: "/images/strategic-plan.jpg", alt: "Green Award strategic plan illustration" } as ImageRef,
        action: { label: "Read more", href: "/news/strategic-plan" } satisfies Link,
      },
      {
        eyebrow: "Seagoing",
        title: "Sea-Going requirements: Version 2025",
        description: "Clearer operational standards, and more ship types that can be certified.",
        image: { src: "/images/requirements-2025.jpg", alt: "Green Award Sea-Going requirements, Version 2025" } as ImageRef,
        action: { label: "Read more", href: "/news/sea-going-requirements-update-2025" } satisfies Link,
      },
      {
        eyebrow: "Inland",
        title: "CO₂ Registration Portal: register once, benefit more",
        description: "Open to every inland vessel. Sharing your data can earn a discount on port dues.",
        image: { src: "/images/co2.jpg", alt: "CO₂ illustration with a globe" } as ImageRef,
        action: { label: "Discover the portal", href: "/inland/co2-registration-portal" } satisfies Link,
      },
    ],
  },
  network: {
    eyebrow: "Our global network",
    title: "Recognised in ports around the world",
    description: "Certified ships and incentive providers across Asia, Europe and beyond.",
    figures: [
      { value: "200+", label: "certified seagoing ships" },
      { value: "1,500+", label: "certified inland vessels" },
      { value: "200+", label: "incentive providers" },
      { value: "30+", label: "years · since 1994" },
    ],
    action: { label: "Find incentive providers", href: "/incentive-providers/directory" } satisfies Link,
  },
  news: {
    eyebrow: "News & insights",
    title: "Latest from Green Award",
    action: { label: "All news", href: "/news" } satisfies Link,
    insights: {
      title: "Industry insights",
      description: "Research and developments that matter to shipping.",
      action: { label: "All insights", href: "/news?type=insight" } satisfies Link,
    },
  },
  cta: {
    eyebrow: "Get started",
    title: "Ready to raise the standard?",
    description: "Join the ships, inland vessels, ports and service providers committed to clean, safe and responsible shipping.",
  },
};
