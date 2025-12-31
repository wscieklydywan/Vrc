"use client"

import { Space_Grotesk } from "next/font/google"
import Chatbot from "@/components/chatbot"
import HeroSection from "@/components/hero-section"
import AboutPortfolioSection from "@/components/about-portfolio-section"
import ServicesSection from "@/components/services-section"
import ContactSection from "@/components/contact-section"
import SEOAuditSection from "@/components/seo-audit-section"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })

export default function Home() {
  return (
    <main className={`${spaceGrotesk.className} overflow-x-hidden`}>
      <HeroSection />
      <ServicesSection />
      <AboutPortfolioSection />
      <SEOAuditSection />
      <ContactSection />
      <Chatbot />
    </main>
  )
}
