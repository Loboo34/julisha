import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { HeroSection } from '@/components/marketing/hero-section';
import { HowItWorksSection } from '@/components/marketing/how-it-works-section';
import { FeaturesSection } from '@/components/marketing/features-section';
import { StatisticsSection } from '@/components/marketing/statistics-section';
import { ScreenshotsSection } from '@/components/marketing/screenshots-section';
import { FaqSection } from '@/components/marketing/faq-section';

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <FeaturesSection />
        <StatisticsSection />
        <ScreenshotsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
