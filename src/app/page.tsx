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

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background paper-texture">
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
