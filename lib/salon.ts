/**
 * Central salon configuration.
 * Everything business-specific lives here so future pages and Copilot-built
 * sections never hard-code details.
 */

const phoneDisplay = "+91 95560 52111";
const phoneDigits = "919556052111";

const addressLines = [
  "Cult Building, Plot No. 38/1",
  "Technology Corridor, Infocity",
  "Patia, Bhubaneswar, Odisha 751024",
];

const fullAddress =
  "Cult Building, Plot No. 38/1, Technology Corridor, Infocity, Patia, Bhubaneswar, Odisha 751024";

/**
 * WhatsApp: leave `null` until a verified WhatsApp Business number is
 * confirmed by the owner. While null, appointment CTAs fall back to the phone.
 * Format: country code + number, digits only (e.g. "919556052111").
 */
const whatsappNumber: string | null = null;

export const salon = {
  name: "TONI&GUY",
  fullName: "TONI&GUY Salon Bhubaneswar – Infocity",
  tagline: "The Art of Hairdressing",
  description:
    "TONI&GUY Salon at Infocity, Patia, Bhubaneswar. Professional hairdressing, personalised styling and contemporary beauty.",
  url: "https://saloninbhubaneswar.in",
  domain: "saloninbhubaneswar.in",
  copyrightYear: 2026,

  phone: {
    display: phoneDisplay,
    href: `tel:+${phoneDigits}`,
    e164: `+${phoneDigits}`,
  },

  whatsapp: {
    number: whatsappNumber,
    href: whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hello TONI&GUY Bhubaneswar, I would like to book an appointment."
        )}`
      : null,
  },

  address: {
    lines: addressLines,
    full: fullAddress,
    street: "Cult Building, Plot No. 38/1, Technology Corridor, Infocity, Patia",
    locality: "Bhubaneswar",
    region: "Odisha",
    postalCode: "751024",
    country: "IN",
  },

  hours: {
    label: "7 AM – 9 PM, daily",
    /** Flip to true once the owner confirms; schema.org hours are only emitted when true. */
    confirmed: false,
    schema: "Mo-Su 07:00-21:00",
  },

  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "TONI&GUY Salon, " + fullAddress
  )}`,

  /** Set `href` to a real profile URL to activate; null renders a muted placeholder. */
  social: [
    { label: "Instagram", href: null as string | null },
    { label: "Facebook", href: null as string | null },
    { label: "YouTube", href: null as string | null },
  ],

  keywords: [
    "Toni & Guy Salon Bhubaneswar",
    "Best Salon in Bhubaneswar",
    "Hair Salon in Bhubaneswar",
    "Salon in Infocity Bhubaneswar",
    "Professional Hair Styling Bhubaneswar",
  ],
} as const;

/** Primary appointment action: WhatsApp when verified, otherwise phone. */
export const booking = {
  href: salon.whatsapp.href ?? salon.phone.href,
  label: "Book Your Appointment",
  shortLabel: "Book Appointment",
  viaWhatsApp: Boolean(salon.whatsapp.href),
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Chakra Spa", href: "/spa" },
  { label: "Contact", href: "/#visit" },
] as const;

export type Service = {
  slug: string;
  title: string;
  description: string;
  image: Exclude<
    keyof typeof import("./images").images,
    "gallery" | "spaGallery"
  >;
  /** Optional. Leave undefined until real pricing is supplied; nothing is shown. */
  price?: string;
};

export const services: Service[] = [
  {
    slug: "haircuts-styling",
    title: "Haircuts & Styling",
    description:
      "Precision cutting and finishing, shaped around your face, your hair and your routine.",
    image: "serviceCut",
    price: "From ₹299",
  },
  {
    slug: "hair-colour",
    title: "Hair Colour",
    description:
      "From soft dimension to bold statements, colour designed to complement you.",
    image: "serviceColour",
    price: "From ₹299",
  },
  {
    slug: "hair-treatments",
    title: "Hair Treatments",
    description:
      "Restorative care that supports the look, feel and condition of your hair.",
    image: "serviceTreatment",
    price: "From ₹1,999",
  },
  {
    slug: "hair-spa",
    title: "Hair Spa",
    description:
      "A calming, nourishing ritual to refresh the scalp and leave hair feeling renewed.",
    image: "serviceSpa",
    price: "From ₹1,999",
  },
  {
    slug: "hair-smoothening",
    title: "Hair Smoothening",
    description:
      "Sleek, polished texture with a smooth, manageable finish.",
    image: "serviceSmoothening",
    price: "From ₹3,999",
  },
  {
    slug: "bridal-occasion-styling",
    title: "Bridal & Occasion Styling",
    description:
      "Considered styling for weddings and the moments you want to remember.",
    image: "serviceBridal",
    price: "From ₹699",
  },
  {
    slug: "mens-grooming",
    title: "Men's Grooming",
    description:
      "Sharp cuts and refined grooming with contemporary finishing.",
    image: "serviceMens",
    price: "From ₹199",
  },
];

export const features = [
  {
    title: "Personalised Consultations",
    description:
      "Every visit begins with a conversation, so the look we create is genuinely yours.",
    icon: "consult",
  },
  {
    title: "Professional Hair Expertise",
    description:
      "Skilled hairdressing, with careful attention to technique, finish and hair health.",
    icon: "expertise",
  },
  {
    title: "Contemporary Styling",
    description:
      "Modern shapes, current colour and finishing that feels fresh, never dated.",
    icon: "styling",
  },
  {
    title: "Premium Salon Experience",
    description:
      "A calm, considered space where every detail of your visit is looked after.",
    icon: "experience",
  },
] as const;
