"use client"

import { motion, useScroll, type PanInfo } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Globe, Smartphone, Palette, Code, Megaphone } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useRef, useState } from "react"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })
const interBold = Inter({ subsets: ["latin"], weight: ["600", "700"] })

// Portfolio data
const portfolioItems = [
  {
    id: 1,
    title: "SKLEP ONLINE",
    subtitle: "E-commerce Platform",
    description:
      "Nowoczesna platforma e-commerce z zaawansowanym systemem zarządzania produktami i płatnościami online.",
    imageUrl: "/images/portfolio-ecommerce.png",
    icon: Globe,
    color: "#1a1a1a",
    accent: "#fbc92d",
  },
  {
    id: 2,
    title: "APLIKACJA MOBILNA",
    subtitle: "Mobile App Development",
    description: "Responsywna aplikacja mobilna z intuicyjnym interfejsem użytkownika i zaawansowanymi funkcjami.",
    imageUrl: "/images/portfolio-mobile-app.png",
    icon: Smartphone,
    color: "#0f2b46",
    accent: "#f59e0b",
  },
  {
    id: 3,
    title: "IDENTYFIKACJA WIZUALNA",
    subtitle: "Brand Identity",
    description: "Kompleksowa identyfikacja wizualna marki obejmująca logo, kolorystykę i materiały promocyjne.",
    imageUrl: "/images/portfolio-brand-identity.png",
    icon: Palette,
    color: "#2d4a22",
    accent: "#d97706",
  },
  {
    id: 4,
    title: "SYSTEM CRM",
    subtitle: "Custom Development",
    description: "Zaawansowany system CRM dostosowany do specyficznych potrzeb biznesowych klienta.",
    imageUrl: "/images/portfolio-crm-system.png",
    icon: Code,
    color: "#5a3a31",
    accent: "#fbbf24",
  },
  {
    id: 5,
    title: "KAMPANIA REKLAMOWA",
    subtitle: "Digital Marketing",
    description: "Kompleksowa kampania marketingowa w mediach społecznościowych z analizą wyników.",
    imageUrl: "/images/portfolio-marketing-campaign.png",
    icon: Megaphone,
    color: "#1a3a5f",
    accent: "#f59e0b",
  },
]

export default function PortfolioSection() {
  const { t } = useLanguage()
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  // Handle swipe gestures
  const handlePanEnd = (event: any, info: PanInfo) => {
    const swipeThreshold = 50
    if (info.offset.x > swipeThreshold) {
      // Swipe right - previous
      setActiveIndex((prev) => (prev === 0 ? portfolioItems.length - 1 : prev - 1))
    } else if (info.offset.x < -swipeThreshold) {
      // Swipe left - next
      setActiveIndex((prev) => (prev + 1) % portfolioItems.length)
    }
  }

  const activeProject = portfolioItems[activeIndex]
  const IconComponent = activeProject.icon

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 px-4 md:px-6 relative overflow-hidden bg-[#f9fafc]"
      ref={sectionRef}
    >
      {/* Section heading */}
      <div className="container mx-auto max-w-6xl px-4 relative">
        <div className="text-center mb-20">
          <div className="flex flex-col items-center justify-center mb-12 md:mb-16 relative">
            {/* Label design */}
            <div className="mb-4 md:mb-5">
              <motion.div
                className={`inline-block px-4 py-1.5 text-xs md:text-sm text-amber-700 bg-amber-50 rounded-full font-medium tracking-wider uppercase relative border border-amber-200/50 ${inter.className}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-full opacity-50 blur-3xl"></span>
                <span className="relative">portfolio</span>
              </motion.div>
            </div>

            {/* Title */}
            <div className="relative mb-6 md:mb-8">
              <motion.h2
                className={`text-4xl md:text-6xl font-bold tracking-tight flex flex-col md:flex-row items-center gap-2 md:gap-4 ${interBold.className}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-gray-900">Nasze</span>
                <span className="text-[#fbc92d]">realizacje</span>
              </motion.h2>
            </div>

            {/* Subtitle */}
            <motion.p
              className={`text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed text-center ${inter.className}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Odkryj projekty, które zmieniły sposób działania naszych klientów
            </motion.p>
          </div>
        </div>

        {/* Interactive Portfolio Section */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left side - Interactive Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:col-span-2"
          >
            <div className="relative w-full max-w-[320px] md:max-w-[380px]">
              {/* Main Project Display */}
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 cursor-grab active:cursor-grabbing"
                style={{
                  background: `linear-gradient(135deg, ${activeProject.color} 0%, ${activeProject.color}dd 100%)`,
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onPanEnd={handlePanEnd}
                whileDrag={{ scale: 1.02 }}
              >
                {/* Project Header */}
                <div className="p-5 md:p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                      <IconComponent className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                    <div className="text-xs opacity-75 font-mono">{String(activeProject.id).padStart(2, "0")}</div>
                  </div>
                  <h3 className={`text-base md:text-lg font-bold mb-1 ${interBold.className}`}>
                    {activeProject.title}
                  </h3>
                  <p className={`text-sm opacity-90 ${inter.className}`}>{activeProject.subtitle}</p>
                </div>

                {/* Project Image */}
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <motion.img
                    key={activeProject.imageUrl}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    src={activeProject.imageUrl}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Project Description */}
                <div className="p-5 md:p-6 bg-white">
                  <p className={`text-gray-600 text-sm leading-relaxed ${inter.className}`}>
                    {activeProject.description}
                  </p>
                </div>

                {/* Accent Border */}
                <div
                  className="absolute top-0 left-0 w-full h-1"
                  style={{ backgroundColor: activeProject.accent }}
                ></div>
              </motion.div>

              {/* Progress Bar Navigation */}
              <div className="mt-6 px-2">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs text-gray-400 ${inter.className}`}>
                    {activeIndex + 1} / {portfolioItems.length}
                  </span>
                  <span className={`text-xs text-gray-400 ${inter.className}`}>Przesuń palcem</span>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-1.5 cursor-pointer">
                  <motion.div
                    className="bg-gradient-to-r from-[#fbc92d] to-[#f59e0b] h-1.5 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((activeIndex + 1) / portfolioItems.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                  {/* Invisible clickable areas */}
                  <div className="absolute inset-0 flex">
                    {portfolioItems.map((_, index) => (
                      <button key={index} onClick={() => setActiveIndex(index)} className="flex-1 h-full" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Instruction moved here */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center mt-4 px-4"
              >
                <p className={`text-gray-400 text-xs opacity-75 ${inter.className}`}>
                  💡 <span className="md:hidden">Przesuń palcem</span>
                  <span className="hidden md:inline">Kliknij pasek</span> aby przełączyć projekt
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6 lg:sticky lg:top-8 lg:col-span-3"
          >
            <div>
              <h3 className={`text-xl md:text-2xl font-bold text-gray-900 mb-4 ${interBold.className}`}>
                Interaktywne Portfolio
              </h3>
              <p className={`text-base md:text-lg text-gray-600 mb-6 leading-relaxed ${inter.className}`}>
                Przesuń palcem lub kliknij pasek aby przeglądać nasze projekty. Każda realizacja to efekt współpracy z
                klientami i zastosowania najnowszych technologii.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Globe className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className={`font-semibold text-gray-900 text-sm md:text-base ${interBold.className}`}>
                    Strony internetowe
                  </h4>
                  <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                    Responsywne i zoptymalizowane pod SEO
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Smartphone className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className={`font-semibold text-gray-900 text-sm md:text-base ${interBold.className}`}>
                    Aplikacje mobilne
                  </h4>
                  <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                    Intuicyjne interfejsy i zaawansowane funkcje
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Palette className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 className={`font-semibold text-gray-900 text-sm md:text-base ${interBold.className}`}>
                    Identyfikacja wizualna
                  </h4>
                  <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                    Kompleksowy branding i materiały promocyjne
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Code className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                  <h4 className={`font-semibold text-gray-900 text-sm md:text-base ${interBold.className}`}>
                    Systemy dedykowane
                  </h4>
                  <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                    CRM, ERP i inne rozwiązania biznesowe
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/portfolio">
                <motion.button
                  className={`group relative overflow-hidden rounded-xl bg-gray-900 text-white font-medium px-6 md:px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 ${inter.className}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center text-sm md:text-base">
                    Zobacz wszystkie projekty
                    <motion.span
                      className="ml-2 transition-transform duration-300"
                      initial={{ x: 0 }}
                      whileHover={{ x: 3 }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-[#fbc92d]/20 to-[#f59e0b]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ type: "tween", duration: 0.3 }}
                  />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
