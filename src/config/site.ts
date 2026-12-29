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
  logo: { src: "/images/green-award-logo.png", alt: "Green Award", width: 712, height: 512 },
  contact: {
    phone: "+31 10 21 70 200",
    phoneHref: "tel:+31102170200",
    email: "info@greenaward.org",
    inlandEmail: "inlandshipping@greenaward.org",
    address: ["Westerkade 7b", "3016 CL Rotterdam", "The Netherlands"],
  },
  /** Languages are configured in src/i18n/config.ts. */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/green-award-foundation" }, // TODO confirm
  ],
  /** The full public lists in use today. */
  certifiedLists: {
    seagoing: "https://greenaward.org/sea-shipping/certificate-holders-ships/list-of-certified-ships/",
    inland: "https://greenaward.org/inland-shipping/certified-ships/",
  },
  /** The platforms in use today. */
  portals: {
    seagoing: { label: "Seagoing login", description: "Certificate holders", href: "https://greenaward.org/sea-shipping/login/" },
    inland: { label: "Inland login", description: "Certificate holders", href: "https://greenaward.org/inland-shipping/login/" },
    co2: { label: "CO₂ Registration Portal", description: "Inland vessels", href: "https://greenaward.coperniapps.nl/co2reg/login" },
  },
} as const;

export type SiteConfig = typeof siteConfig;
