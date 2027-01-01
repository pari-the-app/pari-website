import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { HeroSection } from "@/components/site/hero-section";
import { StatsBar } from "@/components/site/stats-bar";
import { LaunchVideoSection } from "@/components/site/launch-video-section";
import { ProblemSolution } from "@/components/site/problem-solution";
import { FeaturesGrid } from "@/components/site/features-grid";
import { HowItWorks } from "@/components/site/how-it-works";
import { BenefitsSection } from "@/components/site/benefits-section";
import { AppPreview } from "@/components/site/app-preview";
import { PricingSection } from "@/components/site/pricing-section";
import { LanguageCoverage } from "@/components/site/language-coverage";
import { FAQSection } from "@/components/site/faq-section";
import { DownloadCTA } from "@/components/site/download-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { CONTACT, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "PARI",
        alternateName: "PARI App",
        legalName: CONTACT.operator,
        url: SITE_URL,
        logo: `${SITE_URL}/pari-icon.png`,
        email: CONTACT.email,
        telephone: CONTACT.helpline,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kannur",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: CONTACT.helpline,
          email: CONTACT.email,
          areaServed: "Kerala",
          availableLanguage: ["English", "Malayalam"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "PARI",
        alternateName: "PARI App",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background paper-texture">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <StatsBar />
        <LaunchVideoSection />
        <ProblemSolution />
        <FeaturesGrid />
        <HowItWorks />
        <BenefitsSection />
        <AppPreview />
        <PricingSection />
        <LanguageCoverage />
        <FAQSection />
        <DownloadCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
