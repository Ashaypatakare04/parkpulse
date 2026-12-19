export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "ParkPulse",
  alternateName: "ParkFlow",
  tagline: "Smart Car Parking Management System",
  title: "ParkPulse | Smart Car Parking Management System",
  description:
    "Real-time car parking management system powered by Next.js and Firebase. Check live slot availability, track dynamic billing meters, pay via UPI, card, or wallet, generate 15-minute QR exit passes, and monitor facility heatmaps.",
  locale: "en_IN",
  currency: "INR",
  keywords: [
    "ParkPulse",
    "ParkFlow",
    "car parking management system",
    "smart parking software",
    "real-time parking slot availability",
    "parking slot booking",
    "automated parking billing",
    "QR exit pass parking",
    "parking occupancy heatmap",
    "UPI parking payment",
    "Next.js Firebase parking system",
  ],
} as const;

export function getSiteUrl(): string {
  const defaultFallback =
    process.env.NODE_ENV === "production"
      ? "https://parkflow-app.vercel.app"
      : "http://localhost:4000";

  const rawUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined) ||
    defaultFallback;

  return rawUrl.replace(/\/+$/, "");
}

export interface GeoConfig {
  city?: string;
  region?: string;
  country?: string;
  latitude?: string;
  longitude?: string;
  metaTags: Record<string, string>;
}

export function getGeoConfig(): GeoConfig {
  const city = process.env.NEXT_PUBLIC_FACILITY_CITY?.trim() || undefined;
  const region = process.env.NEXT_PUBLIC_FACILITY_REGION?.trim() || undefined;
  const country = process.env.NEXT_PUBLIC_FACILITY_COUNTRY?.trim() || "IN";
  const latitude = process.env.NEXT_PUBLIC_FACILITY_LAT?.trim() || undefined;
  const longitude = process.env.NEXT_PUBLIC_FACILITY_LNG?.trim() || undefined;

  const metaTags: Record<string, string> = {};

  if (region || country) {
    metaTags["geo.region"] = region ? `${country}-${region}` : country;
  }
  if (city) {
    metaTags["geo.placename"] = city;
  }
  if (latitude && longitude) {
    metaTags["geo.position"] = `${latitude};${longitude}`;
    metaTags["ICBM"] = `${latitude}, ${longitude}`;
  }

  return { city, region, country, latitude, longitude, metaTags };
}

export const LANDING_FAQS: FaqItem[] = [
  {
    question: "How does ParkPulse synchronize parking slot availability in real time?",
    answer:
      "ParkPulse uses Firebase Cloud Firestore real-time listeners (onSnapshot) to broadcast slot status updates—available or occupied—instantly to all connected driver and administrator screens while preventing duplicate active bookings per user.",
  },
  {
    question: "How are parking charges calculated at exit?",
    answer:
      "Parking fees are computed from an admin-configurable base entry fee plus an hourly rate multiplied by rounded-up elapsed hours (defaulting to a ₹10 base fee and ₹5 per hour, minimum 1 hour), with support for promotional coupons and 18% GST.",
  },
  {
    question: "What payment methods and exit verification are supported?",
    answer:
      "Drivers can settle their parking bill using the built-in ParkPulse Wallet, UPI (GPay or PhonePe), or Credit/Debit Cards. Upon payment, the parking slot is freed automatically and a 15-minute digital QR exit pass is generated.",
  },
  {
    question: "What tools do administrators get in the ParkPulse command center?",
    answer:
      "Administrators get live utilization percentages, daily and lifetime revenue totals, 7-day Pulse Analytics booking charts, a historical slot-usage Facilities Heatmap, slot inventory management, active session tracking, role management, and dynamic pricing controls.",
  },
];

export function buildLandingJsonLd(siteUrl: string) {
  const geo = getGeoConfig();

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.alternateName,
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon`,
        width: 192,
        height: 192,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE_CONFIG.name,
      alternateName: [SITE_CONFIG.alternateName, "ParkPulse Smart Parking"],
      url: `${siteUrl}/`,
      description: SITE_CONFIG.description,
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.alternateName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description: SITE_CONFIG.description,
      featureList: [
        "Real-time Firestore parking slot availability sync",
        "Interactive slot selection and single-session booking protection",
        "Live billing meter with configurable base fee and hourly rate",
        "Multi-mode checkout via ParkPulse Wallet, UPI, and Card",
        "15-minute digital QR exit pass generation",
        "Admin analytics, usage-intensity heatmap, and role-based access control",
      ],
      offers: {
        "@type": "Offer",
        price: "10",
        priceCurrency: SITE_CONFIG.currency,
        description: "Default base parking entry fee (₹10 base + ₹5/hr, configurable by admin).",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: LANDING_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  if (geo.city || (geo.latitude && geo.longitude)) {
    const facility: Record<string, unknown> = {
      "@type": "ParkingFacility",
      "@id": `${siteUrl}/#facility`,
      name: geo.city ? `${SITE_CONFIG.name} — ${geo.city}` : SITE_CONFIG.name,
      url: siteUrl,
      currenciesAccepted: SITE_CONFIG.currency,
      paymentAccepted: "UPI, Credit Card, Debit Card, ParkPulse Wallet",
    };

    if (geo.city || geo.region || geo.country) {
      facility.address = {
        "@type": "PostalAddress",
        ...(geo.city ? { addressLocality: geo.city } : {}),
        ...(geo.region ? { addressRegion: geo.region } : {}),
        ...(geo.country ? { addressCountry: geo.country } : {}),
      };
    }

    if (geo.latitude && geo.longitude) {
      facility.geo = {
        "@type": "GeoCoordinates",
        latitude: Number(geo.latitude),
        longitude: Number(geo.longitude),
      };
    }

    graph.push(facility);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
