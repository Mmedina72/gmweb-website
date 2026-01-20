import { HeroSection } from '@/components/sections/hero-section-enhanced'
import { FeaturesSection } from '@/components/sections/features-section'
import { CaseStudiesSection } from '@/components/sections/case-studies-section'
import { ValuePropositionSection } from '@/components/sections/value-proposition-section'
import { ServicesSection } from '@/components/sections/services-section-enhanced'
import { EnterpriseSection } from '@/components/sections/enterprise-section'
import { PricingSection } from '@/components/sections/pricing-section-enhanced'
import { CTASection } from '@/components/sections/cta-section-enhanced'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <CaseStudiesSection />
      <ValuePropositionSection />
      <ServicesSection />
      <EnterpriseSection />
      <PricingSection />
      <CTASection />
    </main>
  )
}
