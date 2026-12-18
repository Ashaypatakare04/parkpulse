import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero } from "@/components/landing/LandingHero";
import {
  buildLandingJsonLd,
  getGeoConfig,
  getSiteUrl,
  LANDING_FAQS,
  SITE_CONFIG,
} from "@/lib/seo";
import { CheckCircle2, Clock, CreditCard, MapPin, QrCode, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

export default function LandingPage() {
  const siteUrl = getSiteUrl();
  const geo = getGeoConfig();
  const jsonLd = buildLandingJsonLd(siteUrl);

  const workflowSteps = [
    {
      step: "01",
      icon: MapPin,
      title: "Browse Live Slots",
      description:
        "Inspect real-time bay availability synchronized via Cloud Firestore listeners and reserve an open slot with your vehicle number.",
    },
    {
      step: "02",
      icon: Clock,
      title: "Monitor Live Meter",
      description:
        "Track elapsed parking duration and accruing charges in real time from your driver dashboard.",
    },
    {
      step: "03",
      icon: CreditCard,
      title: "Pay via UPI, Card, or Wallet",
      description:
        "Settle exit billing seamlessly with ParkPulse Wallet, UPI (GPay / PhonePe), or Credit/Debit Cards, including coupon support and 18% GST.",
    },
    {
      step: "04",
      icon: QrCode,
      title: "Exit with Digital QR Pass",
      description:
        "Receive an instant 15-minute verified QR exit pass while your parking slot automatically becomes available for the next driver.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        <LandingHero />

        {/* How ParkPulse Works */}
        <section
          aria-labelledby="how-it-works-heading"
          className="relative z-10 border-t border-white/10 bg-[#050507] px-6 py-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">
                End-to-End Driver Workflow
              </p>
              <h2
                id="how-it-works-heading"
                className="text-3xl md:text-4xl font-bold tracking-tight"
              >
                How ParkPulse streamlines every parking session
              </h2>
              <p className="text-white/60 mt-3 text-base md:text-lg">
                From instant slot discovery to QR-verified barrier exit, every
                step updates in real time without manual ticketing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflowSteps.map((item) => (
                <article
                  key={item.step}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <item.icon
                      className="h-6 w-6 text-white/80"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-mono text-white/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Transparent Billing & Admin Intelligence */}
        <section
          aria-labelledby="facility-intelligence-heading"
          className="border-t border-white/10 bg-[#000000] px-6 py-20"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Automated Billing Engine</span>
              </div>
              <h2
                id="facility-intelligence-heading"
                className="text-2xl md:text-3xl font-bold tracking-tight mb-4"
              >
                Transparent INR pricing &amp; instant checkout
              </h2>
              <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">
                Rates are governed by configurable global settings stored in
                Firestore and evaluated automatically at vehicle exit.
              </p>
              <dl className="grid grid-cols-2 gap-4 text-sm border-t border-white/10 pt-6">
                <div>
                  <dt className="text-white/50">Default Base Entry Fee</dt>
                  <dd className="text-xl font-bold mt-1">₹10</dd>
                </div>
                <div>
                  <dt className="text-white/50">Default Hourly Rate</dt>
                  <dd className="text-xl font-bold mt-1">₹5 / hr</dd>
                </div>
                <div>
                  <dt className="text-white/50">Exit Pass Validity</dt>
                  <dd className="text-xl font-bold mt-1">15 minutes</dd>
                </div>
                <div>
                  <dt className="text-white/50">Tax &amp; Discounts</dt>
                  <dd className="text-xl font-bold mt-1">18% GST + Coupons</dd>
                </div>
              </dl>
            </div>

            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                <span>Operator Command Center</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Built for facility operators &amp; smart lots
              </h2>
              <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">
                Administrators monitor real-time capacity utilization, inspect
                7-day Pulse Analytics trends, view historical bay-level
                Heatmaps, manage slot inventory, and control global rates.
              </p>
              {geo.city && (
                <p className="text-xs text-white/50 mb-6">
                  Configured service area:{" "}
                  <span className="text-white/80 font-medium">
                    {[geo.city, geo.region, geo.country]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </p>
              )}
              <Link
                href="/auth"
                className="inline-flex items-center justify-center rounded-lg bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Open Driver or Admin Portal
              </Link>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions for GEO & Search Rich Results */}
        <section
          aria-labelledby="faq-heading"
          className="border-t border-white/10 bg-[#050507] px-6 py-20"
        >
          <div className="max-w-4xl mx-auto">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">
                Frequently Asked Questions
              </p>
              <h2
                id="faq-heading"
                className="text-3xl font-bold tracking-tight"
              >
                Answers about ParkPulse parking &amp; billing
              </h2>
            </div>

            <dl className="space-y-4">
              {LANDING_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10"
                >
                  <dt className="text-lg font-semibold text-white">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-sm md:text-base text-white/60 leading-relaxed">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#000000] px-6 py-8 text-center text-sm text-white/50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ParkPulse (ParkFlow). All rights reserved.</p>
          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <Link href="/auth" className="hover:text-white transition-colors">
              Sign In / Register
            </Link>
            <a
              href="/llms.txt"
              className="hover:text-white transition-colors"
            >
              AI Overview (llms.txt)
            </a>
            <a
              href="/sitemap.xml"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
