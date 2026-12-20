import type { Metadata } from "next"

import { AboutHero } from "@/components/about/about-hero"
import { Ecosystem } from "@/components/about/ecosystem"
import { FinalCta } from "@/components/about/final-cta"
import { HowItWorks } from "@/components/about/how-it-works"
import { MissionVision } from "@/components/about/mission-vision"
import { WhyChoose } from "@/components/about/why-choose"

export const metadata: Metadata = {
  title: "About",
  description:
    "Krishok Bazar connects Bangladeshi farmers directly with buyers — fresh harvests, fair prices and a transparent farm-to-home marketplace.",
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Ecosystem />
      <MissionVision />
      <HowItWorks />
      <WhyChoose />
      <FinalCta />
    </>
  )
}
