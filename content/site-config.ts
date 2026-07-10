// Serene Wellness Clinic — central content + variant config.
// Dark, warm, candle-lit premium spa palette (all templates are dark-themed).

export const siteConfig = {
  company: {
    name: "Serene Wellness Clinic",
    tagline: "Wellness Clinic · Lagos",
    description:
      "A calm sanctuary in the heart of Lagos for massage therapy, physiotherapy, and holistic wellness — where expert care meets deep, restorative rest.",
    email: "hello@serenewellness.ng",
    phone: "+234 801 234 5678",
    location: "12 Bourdillon Road, Ikoyi, Lagos",
  },

  // Brand color anchors (also read inline by the oversized-type section).
  brand: {
    primary: "#C4A582", // warm sand / gold
    accent: "#8A9A7B", // sage green
    bg: "#141815", // deep charcoal-green
  },

  seo: {
    defaultTitle: "Serene Wellness Clinic — Massage, Physiotherapy & Wellness in Lagos",
    defaultDescription:
      "Book massage therapy, physiotherapy, and wellness consultations at Serene Wellness Clinic, Ikoyi Lagos. A calm, restorative sanctuary for body and mind.",
    siteUrl: "https://serenewellness.ng",
    defaultOgImage: "https://serenewellness.ng/og-default.png",
    twitterHandle: "@serenewellness",
    locale: "en_NG",
  },

  socials: {
    instagram: "https://instagram.com/serenewellness",
    facebook: "https://facebook.com/serenewellness",
    whatsapp: "https://wa.me/2348012345678",
  },

  hero: {
    h1: [
      { text: "Restore your" },
      { text: "natural balance.", accent: true },
    ] as { text: string; accent?: boolean }[],
  },

  cta: {
    primary: "Book an appointment",
    secondary: "Explore treatments",
  },

  servicesHeading: "Treatments",

  services: [
    {
      slug: "massage-therapy",
      name: "Massage Therapy",
      description:
        "Deep-tissue, Swedish, and aromatherapy massage tailored to release tension and quiet the nervous system.",
      pricePerNight: 45000,
      currency: "NGN",
      maxGuests: 1,
      highlights: [
        "Personalised pressure and technique",
        "Warm oils and calming aromatherapy",
        "60 or 90-minute sessions",
        "Private, candle-lit treatment rooms",
      ],
    },
    {
      slug: "physiotherapy",
      name: "Physiotherapy",
      description:
        "Evidence-based rehabilitation and movement therapy to relieve pain, recover from injury, and rebuild strength.",
      pricePerNight: 55000,
      currency: "NGN",
      maxGuests: 1,
      highlights: [
        "Assessment with a licensed physiotherapist",
        "Targeted manual therapy",
        "Guided rehabilitation programme",
        "Posture and mobility coaching",
      ],
    },
    {
      slug: "wellness-consultations",
      name: "Wellness Consultations",
      description:
        "One-on-one guidance on nutrition, stress, sleep, and lifestyle to help you feel your best, holistically.",
      pricePerNight: 35000,
      currency: "NGN",
      maxGuests: 1,
      highlights: [
        "Holistic lifestyle assessment",
        "Personalised nutrition guidance",
        "Stress and sleep strategies",
        "Herbal and botanical recommendations",
      ],
    },
  ],

  features: [
    {
      title: "Care designed around how you actually feel.",
      description:
        "Every visit begins by listening. We tailor each session to your body, your history, and the outcome you're seeking — never a one-size-fits-all routine.",
    },
    {
      title: "Licensed therapists",
      description: "Qualified, experienced practitioners you can trust.",
    },
    {
      title: "Serene, private spaces",
      description: "Candle-lit rooms designed to help you truly switch off.",
    },
    {
      title: "Flexible scheduling",
      description: "Book online in minutes, morning through evening.",
    },
  ],

  whyUs: {
    heading: "Why Serene",
    items: [
      {
        description:
          "Stillness is a practice. We've built a sanctuary where skilled hands and quiet spaces let your body do what it does best — heal.",
      },
    ],
  },

  sectionThemeWord: "Stillness",

  process: [
    {
      step: 1,
      title: "Book",
      description:
        "Choose your treatment, date, and time online in a couple of minutes.",
    },
    {
      step: 2,
      title: "Arrive & unwind",
      description:
        "Settle into a calm, private space with a warm welcome and herbal tea.",
    },
    {
      step: 3,
      title: "Your session",
      description:
        "A therapist tailors the session to exactly what your body needs today.",
    },
    {
      step: 4,
      title: "Aftercare",
      description:
        "Leave with simple guidance to carry the calm into your everyday life.",
    },
  ],

  aboutHeading: "A sanctuary for body and mind.",
  aboutStory:
    "Serene Wellness Clinic began with a simple belief: that rest is not a luxury but a necessity. In the middle of Lagos' constant motion, we created a place to slow down — where expert massage therapy, physiotherapy, and holistic wellness come together under one calm roof. Every detail, from the warm light to the therapists we choose, is here to help you feel restored.",
  manifesto:
    "Because your wellbeing deserves more than a moment — it deserves a practice.",

  values: [
    {
      title: "Care first",
      description:
        "Your comfort and outcomes guide every decision we make.",
    },
    {
      title: "Quiet expertise",
      description:
        "Licensed, seasoned practitioners who let their work speak softly.",
    },
    {
      title: "Whole-person",
      description:
        "We treat the body and the mind as one connected system.",
    },
    {
      title: "Sanctuary",
      description:
        "A space designed, down to the light, to help you exhale.",
    },
  ],

  stats: [
    { value: "8", label: "Years of care" },
    { value: "12k+", label: "Sessions delivered" },
    { value: "6", label: "Licensed therapists" },
    { value: "4.9", label: "Average rating" },
  ],

  // Gallery items (repurposed "work" — spa moments captured on visit).
  work: [
    { title: "The Treatment Room", client: "Ikoyi", service: "Massage Therapy", result: "Deep calm" },
    { title: "Stillness", client: "Meditation", service: "Wellness", result: "Reset" },
    { title: "Warm Light", client: "Ambience", service: "Sanctuary", result: "Unwind" },
    { title: "Eucalyptus Steam", client: "Detail", service: "Ritual", result: "Refresh" },
    { title: "Botanicals", client: "Herbal", service: "Consultations", result: "Nourish" },
    { title: "Reception", client: "Welcome", service: "Arrival", result: "Ease" },
  ],

  mixedMedia: {
    skipSecondaryVideo: true,
    accentEyebrow: "The Feeling",
    accentLine: "Leave lighter than you arrived.",
  },

  ctaBlock: {
    heading: "Your calm is waiting.",
    description:
      "Book a treatment today and give your body the rest it's been asking for.",
  },

  trustBar: [
    "Licensed therapists",
    "Ikoyi, Lagos",
    "Open 7 days",
    "No payment to reserve",
  ],

  // Booking treatments — same shape the BookingDrawer expects (Room[]).
  rooms: ([
    {
      slug: "massage-therapy",
      name: "Massage Therapy",
      description: "Deep-tissue, Swedish & aromatherapy massage.",
      pricePerNight: 45000,
      currency: "NGN",
      maxGuests: 1,
      amenities: ["60 or 90 min", "Aromatherapy", "Private room"],
    },
    {
      slug: "physiotherapy",
      name: "Physiotherapy",
      description: "Rehabilitation and movement therapy with a licensed physio.",
      pricePerNight: 55000,
      currency: "NGN",
      maxGuests: 1,
      amenities: ["Assessment", "Manual therapy", "Rehab plan"],
    },
    {
      slug: "wellness-consultations",
      name: "Wellness Consultation",
      description: "Holistic guidance on nutrition, stress and sleep.",
      pricePerNight: 35000,
      currency: "NGN",
      maxGuests: 1,
      amenities: ["Lifestyle review", "Nutrition", "Herbal advice"],
    },
  ] as {
    slug: string;
    name: string;
    description: string;
    pricePerNight: number;
    currency: string;
    maxGuests: number;
    squareMeters?: number;
    image?: string;
    amenities?: string[];
  }[]),

  scrollHero: {
    assetMode: "live-generate" as const,
    imageUrl:
      "https://images.unsplash.com/photo-1759214630580-7b2e97e2c29b?ixlib=rb-4.1.0&w=1920&h=1080&fit=crop&q=80&auto=format",
  },

  // Rolled variants — do not change.
  headerVariant: "fullscreen-overlay",
  footerVariant: "FT2",
  bookingVariant: "B1",
  sceneVariant: "SC2",
  loadingVariant: "L3",
  industry: "spa",
  premium: false,
};

export type SiteConfig = typeof siteConfig;
export default siteConfig;
