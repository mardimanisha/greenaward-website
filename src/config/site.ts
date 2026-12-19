/**
 * Site-wide settings: organisation details, languages and external portals.
 * Values marked TODO need confirming by Green Award before launch.
 */
export const siteConfig = {
  name: "Green Award",
  legalName: "Green Award Foundation",
  copyrightYear: 2026,
  tagline: "Certifying clean, safe and responsible shipping",
  description:
    "A certification and incentive programme for shipping. Together we contribute globally to sustainable waterborne transport.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3030",
  logo: { src: "/images/ga-logo-full.jpg", alt: "Green Award" },
  contact: {
    phone: "+31 10 21 70 200",
    phoneHref: "tel:+31102170200",
    email: "info@greenaward.org",
    inlandEmail: "inlandshipping@greenaward.org",
    address: ["Westerkade 7b", "3016 CL Rotterdam", "The Netherlands"],
  },
  /** EN is live; the other languages arrive with the CMS translation workflow. */
  languages: [
    { code: "en", label: "EN", available: true },
    { code: "nl", label: "NL", available: false },
    { code: "de", label: "DE", available: false },
    { code: "fr", label: "FR", available: false },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/green-award-foundation" }, // TODO confirm
  ],
  /** TODO: replace with the real portal addresses. */
  portals: {
    certificateHolder: { label: "Certificate holder login", description: "Seagoing & Inland", href: "#" },
    co2: { label: "CO₂ Registration Portal", description: "Inland vessels", href: "#" },
  },
} as const;

export type SiteConfig = typeof siteConfig;
