import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { IndustriesSection } from "@/components/industries-section"
import { ScreenshotsSection } from "@/components/screenshots-section"
import { HowItWorks } from "@/components/how-it-works"
import { PricingSection } from "@/components/pricing-section"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <WhyChooseUs />
      <IndustriesSection />
      <ScreenshotsSection />
      <HowItWorks />
      <PricingSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
