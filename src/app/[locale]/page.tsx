import Hero from '@/components/home/Hero'
import TrustBand from '@/components/home/TrustBand'
import ThreeSteps from '@/components/home/ThreeSteps'
import ServicesSection from '@/components/home/ServicesSection'
import SolutionsSection from '@/components/home/SolutionsSection'
import IndustriesSection from '@/components/home/IndustriesSection'
import ClarityEngine from '@/components/home/ClarityEngine'
import MapSection from '@/components/home/MapSection'
import ResearchSection from '@/components/home/ResearchSection'
import CaseStudiesSection from '@/components/home/CaseStudiesSection'
import CtaBand from '@/components/home/CtaBand'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBand />
      <ThreeSteps />
      <ServicesSection />
      <SolutionsSection />
      <IndustriesSection />
      <ClarityEngine />
      <MapSection />
      <ResearchSection />
      <CaseStudiesSection />
      <CtaBand />
    </>
  )
}
