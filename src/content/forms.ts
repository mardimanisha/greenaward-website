import type { ApplicationForm, FormField } from "@/types/content";

const contactFields: FormField[] = [
  { id: "company", label: "Company name", type: "text", required: true },
  { id: "person", label: "Contact person", type: "text", required: true, half: true },
  { id: "role", label: "Job title", type: "text", half: true },
  { id: "email", label: "Email address", type: "email", required: true, half: true },
  { id: "phone", label: "Phone number", type: "tel", half: true },
];

const addressFields: FormField[] = [
  { id: "street", label: "Street and number", type: "text", required: true },
  { id: "postcode", label: "Postal code", type: "text", required: true, half: true },
  { id: "city", label: "City", type: "text", required: true, half: true },
  { id: "country", label: "Country", type: "text", required: true, half: true },
  { id: "vat", label: "VAT number", type: "text", half: true },
];

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/**
 * Application forms, based on the questions in the current forms on greenaward.org.
 * Each form is a list of steps; a review step is added automatically.
 */
export const forms: ApplicationForm[] = [
  {
    slug: "seagoing",
    eyebrow: "Seagoing",
    title: "Apply your ship",
    summary: "Apply for Green Award certification of a seagoing ship. It takes about ten minutes.",
    image: { src: "/images/sea.jpg", alt: "Tanker at sea" },
    currentHref: "https://greenaward.org/sea-shipping/certificate-holders-ships/certification/application-form/",
    next: ["We review your application and contact you.", "We plan the office audit, then the survey on board.", "Your ship receives its certificate, valid for three years."],
    steps: [
      {
        title: "The ship",
        fields: [
          { id: "ship", label: "Ship name", type: "text", required: true, half: true },
          { id: "imo", label: "IMO number", type: "text", required: true, half: true, pattern: "[0-9]{7}", hint: "Seven digits" },
          {
            id: "shipType",
            label: "Ship type",
            type: "select",
            required: true,
            half: true,
            options: [
              { id: "bulk", label: "Bulk carrier" },
              { id: "chemical", label: "Chemical tanker" },
              { id: "container", label: "Container carrier" },
              { id: "lng", label: "LNG carrier" },
              { id: "lpg", label: "LPG carrier" },
              { id: "oil", label: "Oil tanker" },
              { id: "oilchem", label: "Oil/chemical tanker" },
              { id: "roro", label: "Ro-ro cargo ship" },
              { id: "offshore", label: "Offshore supply ship" },
            ],
          },
          { id: "flag", label: "Flag", type: "text", required: true, half: true },
          { id: "class", label: "Classification society", type: "text", half: true },
          { id: "gt", label: "Gross tonnage", type: "number", half: true },
          { id: "detained", label: "Detained by Port State Control in the last two years?", type: "radio", required: true, options: yesNo },
        ],
      },
      { title: "The applicant", fields: contactFields },
      {
        title: "Address",
        fields: [{ id: "certified", label: "Is your company already Green Award certified?", type: "radio", required: true, options: yesNo }, ...addressFields],
      },
    ],
  },
  {
    slug: "inland",
    eyebrow: "Inland",
    title: "Apply for inland certification",
    summary: "One form for inland vessels, river cruise vessels and river cruise terminals.",
    image: { src: "/images/inland.jpg", alt: "Inland vessel on a canal" },
    currentHref: "https://greenaward.org/inland-shipping/application-form/",
    next: ["We review your application at our office.", "A Green Award inspector visits you on board or on site.", "You receive your certificate, valid for three years."],
    steps: [
      {
        title: "Vessel or terminal",
        fields: [
          {
            id: "programme",
            label: "Certification programme",
            type: "radio",
            required: true,
            options: [
              { id: "inland-navigation", label: "Inland Navigation" },
              { id: "river-cruise-vessels", label: "River Cruise Vessels" },
              { id: "river-cruise-terminals", label: "River Cruise Terminals" },
            ],
          },
          { id: "vessel", label: "Vessel name", type: "text", required: true, half: true, onlyFor: ["inland-navigation", "river-cruise-vessels"] },
          { id: "eni", label: "ENI number", type: "text", required: true, half: true, pattern: "[0-9]{7,8}", hint: "Seven or eight digits", onlyFor: ["inland-navigation", "river-cruise-vessels"] },
          {
            id: "vesselType",
            label: "Vessel type",
            type: "select",
            required: true,
            half: true,
            onlyFor: ["inland-navigation"],
            options: [
              { id: "tanker", label: "Motor tanker" },
              { id: "dry", label: "Dry cargo vessel" },
              { id: "container", label: "Container vessel" },
              { id: "push", label: "Push boat or barge" },
              { id: "other", label: "Other" },
            ],
          },
          { id: "passengers", label: "Maximum number of passengers", type: "number", required: true, half: true, onlyFor: ["river-cruise-vessels"] },
          { id: "homePort", label: "Home port", type: "text", required: true, half: true, onlyFor: ["inland-navigation", "river-cruise-vessels"] },
          { id: "terminal", label: "Terminal name", type: "text", required: true, half: true, onlyFor: ["river-cruise-terminals"] },
          { id: "location", label: "Location", type: "text", required: true, half: true, onlyFor: ["river-cruise-terminals"] },
          { id: "berths", label: "Number of berths", type: "number", half: true, onlyFor: ["river-cruise-terminals"] },
        ],
      },
      { title: "The applicant", fields: contactFields },
      { title: "Address", fields: addressFields },
    ],
  },
  {
    slug: "incentive-provider",
    eyebrow: "Incentive Providers",
    title: "Join as incentive provider",
    summary: "Tell us about your organisation and the incentive you would like to offer.",
    image: { src: "/images/yokohama.jpg", alt: "Port of Yokohama from the air" },
    currentHref: "https://greenaward.org/sea-shipping/incentive-providers/application-form-for-incentive-providers/",
    next: ["We review your application at our office.", "We agree the incentive together.", "You are welcomed and appear in the directory."],
    steps: [
      {
        title: "Your organisation",
        fields: [
          {
            id: "kind",
            label: "Type of organisation",
            type: "radio",
            required: true,
            options: [
              { id: "port", label: "Port" },
              { id: "service", label: "Maritime products or services" },
              { id: "other", label: "Other organisation" },
            ],
          },
          ...contactFields,
          { id: "website", label: "Website", type: "url", half: true },
          { id: "country", label: "Country", type: "text", required: true, half: true },
        ],
      },
      {
        title: "Your incentive",
        fields: [
          {
            id: "appliesTo",
            label: "Who can use the incentive?",
            type: "checkboxes",
            required: true,
            options: [
              { id: "sea", label: "Certified seagoing ships" },
              { id: "inland", label: "Certified inland vessels" },
              { id: "company", label: "Certified shipping companies" },
              { id: "providers", label: "Other incentive providers" },
            ],
          },
          { id: "incentive", label: "Describe the incentive", type: "textarea", required: true, hint: "For example: 10% discount on port dues" },
          { id: "start", label: "Preferred starting date", type: "date", half: true },
        ],
      },
    ],
  },
  {
    slug: "co2-portal",
    eyebrow: "CO₂ Registration Portal",
    title: "Request portal access",
    summary: "For all inland vessels, with or without a Green Award certificate.",
    image: { src: "/images/inland.jpg", alt: "Inland vessel on a canal" },
    currentHref: "https://greenaward.org/inland-shipping/co2-portal/",
    next: ["Green Award sets up your account.", "You receive an email to activate it.", "You add your vessels and submit your data each quarter."],
    steps: [
      {
        title: "Your details",
        fields: [
          { id: "company", label: "Company name", type: "text", required: true },
          { id: "person", label: "First and last name", type: "text", required: true, half: true },
          { id: "email", label: "Email address", type: "email", required: true, half: true },
        ],
      },
    ],
  },
];

/** Short enquiry form on the Contact page. */
export const contactForm: ApplicationForm = {
  slug: "contact",
  eyebrow: "Contact",
  title: "Send us a message",
  summary: "We will pass your question to the right colleague.",
  image: { src: "/images/port-city.jpg", alt: "Port seen from the air" },
  currentHref: "mailto:info@greenaward.org",
  next: [],
  steps: [
    {
      title: "Your message",
      fields: [
        {
          id: "subject",
          label: "Subject",
          type: "select",
          required: true,
          options: [
            { id: "general", label: "General question" },
            { id: "seagoing", label: "Seagoing certification" },
            { id: "inland", label: "Inland certification" },
            { id: "incentive-provider", label: "Incentive Providers" },
            { id: "ship-waste", label: "Ship Waste Module" },
            { id: "careers", label: "Careers" },
          ],
        },
        { id: "person", label: "First and last name", type: "text", required: true, half: true },
        { id: "email", label: "Email address", type: "email", required: true, half: true },
        { id: "message", label: "Message", type: "textarea", required: true, rows: 10 },
      ],
    },
  ],
};
