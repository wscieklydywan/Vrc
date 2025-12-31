"use client"

import { motion, useInView } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { useRef } from "react"
import { useMobile } from "@/hooks/use-mobile"
import ServiceCard from "./service-card"
import { Space_Grotesk, Montserrat, Raleway, Inter } from "next/font/google"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })
const montserrat = Montserrat({ subsets: ["latin"] })
const raleway = Raleway({ subsets: ["latin"] })
const interBold = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] })

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  const { t } = useLanguage()
  const isMobile = useMobile()
  const buttonColor = "#1e40af"

  const openLiveChat = () => {
    // Trigger chatbot to open with live chat tab active
    const chatButton = document.querySelector(".chatbot-button button") as HTMLButtonElement
    if (chatButton) {
      chatButton.click()
      // Small delay to ensure chat opens, then switch to live tab
      setTimeout(() => {
        const liveChatTab = document.querySelector('[data-tab="live"]') as HTMLButtonElement
        if (liveChatTab) {
          liveChatTab.click()
        }
      }, 100)
    }
  }

  return (
    <section id="uslugi" className="py-20 md:py-32 bg-[#f9fafc] relative overflow-visible">
      {/* Static gradient blob - positioned to bleed into hero */}
      <div
        className="absolute right-0 -top-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-amber-200 via-yellow-100 to-orange-100 opacity-25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-20">
        <div className="mb-16">
          {/* Main heading - using Space_Grotesk */}
          <div className="relative">
            <h2
              className={`${spaceGrotesk.className} text-[2.4rem] md:text-7xl font-light leading-tight tracking-tight max-w-4xl`}
            >
              <span className="text-gray-900">CO</span>
              <br />
              <span className="text-gray-900">ROBIMY</span>
              <br />
              <span className="text-gray-900">NAJLEPIEJ.</span>
            </h2>
          </div>

          {/* Bottom section with button and description */}
          <div className="mt-16 md:mt-24 flex flex-col md:flex-row justify-between items-start">
            <div className="max-w-md mb-8 md:mb-0">
              <motion.button
                onClick={openLiveChat}
                className="group relative rounded-full border-2 border-black px-7 py-3 md:px-8 md:py-3 bg-transparent hover:bg-black hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative text-sm font-medium tracking-wider">
                  ROZPOCZNIJ PROJEKT
                  <div className="absolute -left-[23px] -right-[23px] -top-[23px] -bottom-[23px] md:-left-6 md:-right-6 md:-top-6 md:-bottom-6 animate-spin-slow rounded-full border border-black opacity-30 group-hover:opacity-60 transition-opacity"></div>
                </span>
              </motion.button>

              <p className="mt-8 text-sm leading-relaxed text-gray-600 tracking-wide">
                TWORZYMY ROZWIĄZANIA, KTÓRE
                <br />
                NAPĘDZAJĄ WZROST TWOJEGO BIZNESU.
              </p>
            </div>

            <div className="flex items-end">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium tracking-wider text-gray-700">NASZE USŁUGI</span>
                <span className="h-px w-16 bg-black"></span>
              </div>
            </div>
          </div>

          {/* Description paragraph */}
          <p className="mt-16 md:mt-24 max-w-2xl text-sm leading-relaxed text-gray-600 tracking-wide">
            Każdy projekt to dla nas wyzwanie, które podejmujemy z pasją. Łączymy strategiczne myślenie z kreatywnym
            wykonaniem, dostarczając rozwiązania, które nie tylko wyglądają świetnie, ale przede wszystkim działają i
            przynoszą wymierne rezultaty.
          </p>
        </div>

        {/* Services grid with original styling */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={
            isMobile ? "grid grid-cols-2 gap-4 mt-16" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20"
          }
        >
          <motion.div variants={itemVariants}>
            <ServiceCard
              title="Strony internetowe"
              description="Tworzymy nowoczesne, responsywne strony internetowe, które przyciągają uwagę i generują konwersje. Zawsze z optymalizacją SEO."
              icon="Globe"
              buttonColor={buttonColor}
              transparent={true}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ServiceCard
              title="Social Media"
              description="Budujemy społeczności, które angażują się w Twoją markę. Tworzymy strategie, które przekładają się na realne wyniki biznesowe."
              icon="Share2"
              buttonColor={buttonColor}
              transparent={true}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ServiceCard
              title="Branding"
              description="Tworzymy silne marki, które wyróżniają się na rynku i budują zaufanie wśród klientów."
              icon="Palette"
              buttonColor={buttonColor}
              transparent={true}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ServiceCard
              title="Aplikacje webowe"
              description="Projektujemy i rozwijamy aplikacje internetowe, które usprawniają procesy biznesowe i zwiększają efektywność."
              icon="Code"
              buttonColor={buttonColor}
              transparent={true}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ServiceCard
              title="Usługi drukarskie"
              description="Kompleksowe usługi projektowania i druku materiałów reklamowych najwyższej jakości, które skutecznie promują Twoją markę."
              icon="Printer"
              buttonColor={buttonColor}
              transparent={true}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ServiceCard
              title="Rozwiązania AI"
              description="Wykorzystanie sztucznej inteligencji w marketingu, automatyzacji procesów i personalizacji treści dla Twoich klientów."
              icon="Bot"
              buttonColor={buttonColor}
              transparent={true}
            />
          </motion.div>
        </motion.div>

        <div className="mt-32 text-center">
          <h2 className={`${interBold.className} text-2xl md:text-4xl font-light text-gray-900 mb-6`}>
            Masz pomysł na projekt?
          </h2>

          <p className="text-sm md:text-lg text-gray-600 mb-8 max-w-xl mx-auto">
            Wszystko zaczyna się od jednej rozmowy. Poznaj nasze podejście do każdego projektu i zobacz, co nas
            wyróżnia.
          </p>

          <motion.button
            onClick={() => {
              console.log("[v0] Arrow clicked, scrolling to about-portfolio section")
              setTimeout(() => {
                const aboutSection = document.getElementById("poznajmy-sie")
                console.log("[v0] About-portfolio section found:", aboutSection)
                if (aboutSection) {
                  aboutSection.scrollIntoView({ behavior: "smooth", block: "start" })
                  console.log("[v0] Scrolling initiated")
                } else {
                  console.log("[v0] About-portfolio section not found - trying alternative selector")
                  const aboutSectionAlt = document.querySelector('section[id="poznajmy-sie"]')
                  console.log("[v0] Alternative selector found:", aboutSectionAlt)
                  if (aboutSectionAlt) {
                    aboutSectionAlt.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                }
              }, 100)
            }}
            className="group inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full hover:bg-black hover:text-white transition-all duration-300 bg-[rgba(16,28,46,1)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-y-0.5 text-[rgba(249,250,252,1)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  )
}
