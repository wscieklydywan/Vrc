"use client"

import { motion, AnimatePresence, useScroll, type PanInfo } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Globe,
  Smartphone,
  Palette,
  Code,
  Megaphone,
  ChevronDown,
  Target,
  Lightbulb,
  Handshake,
  Award,
} from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useRef, useState } from "react"
import { useMobile } from "@/hooks/use-mobile"
import { Inter, Poppins, Space_Grotesk, Montserrat, Raleway } from "next/font/google"
import React from "react"

const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })
const montserrat = Montserrat({ subsets: ["latin"] })
const raleway = Raleway({ subsets: ["latin"] })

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
    accent: "#eab308",
  },
  {
    id: 2,
    title: "APLIKACJA MOBILNA",
    subtitle: "Mobile App Development",
    description: "Responsywna aplikacja mobilna z intuicyjnym interfejsem użytkownika i zaawansowanymi funkcjami.",
    imageUrl: "/images/portfolio-mobile-app.png",
    icon: Smartphone,
    color: "#0f2b46",
    accent: "#eab308",
  },
  {
    id: 3,
    title: "IDENTYFIKACJA WIZUALNA",
    subtitle: "Brand Identity",
    description: "Kompleksowa identyfikacja wizualna marki obejmująca logo, kolorystykę i materiały promocyjne.",
    imageUrl: "/images/portfolio-brand-identity.png",
    icon: Palette,
    color: "#2d4a22",
    accent: "#eab308",
  },
  {
    id: 4,
    title: "SYSTEM CRM",
    subtitle: "Custom Development",
    description: "Zaawansowany system CRM dostosowany do specyficznych potrzeb biznesowych klienta.",
    imageUrl: "/images/portfolio-crm-system.png",
    icon: Code,
    color: "#5a3a31",
    accent: "#eab308",
  },
  {
    id: 5,
    title: "KAMPANIA REKLAMOWA",
    subtitle: "Digital Marketing",
    description: "Kompleksowa kampania marketingowa w mediach społecznościowych z analizą wyników.",
    imageUrl: "/images/portfolio-marketing-campaign.png",
    icon: Megaphone,
    color: "#1a3a5f",
    accent: "#eab308",
  },
]

export default function AboutPortfolioSection() {
  const { t } = useLanguage()
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const portfolioRef = useRef(null)
  const isMobile = useMobile()

  // About section states
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null)
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [openedCategories, setOpenedCategories] = useState<Set<number>>(new Set())
  const [specialMessageIndex, setSpecialMessageIndex] = useState(0)
  const [hasSeenAllCategories, setHasSeenAllCategories] = useState(false)

  // Portfolio section states
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: portfolioRef,
    offset: ["start end", "end start"],
  })

  const specialMessages = [
    "Przeczytałeś wszystko! Teraz wiesz dlaczego jesteśmy wyjątkowi! 🎉",
    "90% ludzi nie czyta do końca. Ty jesteś wyjątkowy! 🌟",
    "Marketing to psychologia w akcji! 🧠✨",
    "Najlepsze kampanie powstają z pasji, nie z szablonów! 💡",
    "Kolor czerwony zwiększa konwersje o 21%! 🔴📈",
    "Storytelling to podstawa dobrego marketingu! 📚🎭",
    "Emocje sprzedają, logika uzasadnia! ❤️🧮",
    "Pierwszy kontakt z marką decyduje o 55% opinii! 👋💭",
    "Konsystencja w brandingu zwiększa rozpoznawalność o 80%! 🎯📊",
    "Social media to rozmowa, nie megafon! 💬📢",
    "Dobry design jest niewidzialny! 👻🎨",
    "Video marketing generuje 1200% więcej udostępnień! 🎥🚀",
    "Personalizacja zwiększa otwieralność emaili o 26%! 📧🎯",
    "Ludzie pamiętają jak się czuli, nie co powiedziałeś! 💭❤️",
    "Najlepsza reklama to zadowolony klient! 😊👥",
    "Content is king, context is kingdom! 👑🏰",
    "Mózg przetwarza obrazy 60,000 razy szybciej niż tekst! 🧠⚡",
    "Urządzenia mobilne generują 60% ruchu internetowego! 📱🌐",
    "Średni czas uwagi: 8 sekund. Mniej niż złotej rybki! ⏰🐠",
  ]

  const easterEggMessages = [
    "Kliknij w kółka powyżej i poznaj nasze sekrety! 🔍✨",
    "Reklamour to nie tylko nazwa, to styl życia! 💫🎨",
    "Każdy klik to nowa przygoda! 🚀🗺️",
    "Ciekawość to nasz drugi język! 🤔💭",
    "Glamour bez pozowania! ✨📸",
    "Twoja marka zasługuje na więcej! 🌟🚀",
    "Kreatywność to nasza supermoc! 🦸‍♂️🎨",
    "Nie boimy się marzeń - realizujemy je! 💭✅",
    "W Reklamour nudne nie istnieje! 🎪🌈",
    "Kolejny sekret odkryty. Gratulacje! 🏆🎉",
  ]

  const categories = [
    {
      title: "Precyzja w działaniu",
      mobileTitle: "Precyzja",
      icon: Target,
      description: "Każdy projekt realizujemy z najwyższą starannością, dbając o najmniejsze detale.",
      color: "#1f2937",
    },
    {
      title: "Innowacyjne rozwiązania",
      mobileTitle: "Tech",
      icon: Lightbulb,
      description: "Wykorzystujemy najnowsze technologie i trendy, aby dostarczać nowoczesne rozwiązania.",
      color: "#1f2937",
    },
    {
      title: "Partnerskie podejście",
      mobileTitle: "Relacje",
      icon: Handshake,
      description: "Traktujemy każdego klienta jak partnera biznesowego, budując długotrwałe relacje.",
      color: "#1f2937",
    },
    {
      title: "Gwarancja jakości",
      mobileTitle: "Jakość",
      icon: Award,
      description: "Wszystkie nasze projekty objęte są gwarancją i pełnym wsparciem technicznym.",
      color: "#1f2937",
    },
  ]

  const getCurrentMessage = () => {
    if (hasSeenAllCategories) {
      return specialMessages[specialMessageIndex % specialMessages.length]
    }
    return easterEggMessages[currentMessageIndex % easterEggMessages.length]
  }

  const handleCategoryClick = (index: number) => {
    const wasActive = activeCategory === index
    setActiveCategory(activeCategory === index ? null : index)

    if (!wasActive) {
      const newOpenedCategories = new Set([...openedCategories, index])
      setOpenedCategories(newOpenedCategories)

      if (newOpenedCategories.size === 4 && !hasSeenAllCategories) {
        setHasSeenAllCategories(true)
        setSpecialMessageIndex(0)
      } else {
        if (hasSeenAllCategories) {
          setSpecialMessageIndex((prev) => (prev + 1) % specialMessages.length)
        } else {
          setCurrentMessageIndex((prev) => (prev + 1) % easterEggMessages.length)
        }
      }
    }
  }

  // Handle swipe gestures for portfolio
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
    <section id="poznajmy-sie" ref={sectionRef} className="py-20 md:py-32 bg-white relative overflow-visible">
      <div className="container mx-auto px-6 relative z-20">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-8">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-500"></span>
            <span className="text-xs font-medium tracking-wider text-yellow-600 mx-4 uppercase">KIM JESTEŚMY</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-500"></span>
          </div>

          <h2
            className={`${spaceGrotesk.className} text-[2.4rem] md:text-7xl font-light leading-tight tracking-tight mb-12 relative`}
          >
            <span className="text-gray-900">POZNAJMY SIĘ</span>
            <motion.div
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-yellow-500/60 to-orange-500/60 rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "40%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </h2>

          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-sm leading-relaxed text-gray-600 tracking-wide mb-8">
              W Reklamour wierzymy, że dobra marka to nie przypadek — to pomysł, pasja i szczypta kreatywnego
              szaleństwa. Każdy projekt to dla nas wyzwanie, które podejmujemy z entuzjazmem i zaangażowaniem.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <p className="text-xs leading-relaxed text-gray-600 tracking-wide">
              <span className="text-yellow-600 font-medium">TWORZYMY WIĘCEJ NIŻ PROJEKTY</span> -
              <br />
              BUDUJEMY RELACJE I ZAUFANIE.
            </p>
          </div>
        </div>

        {/* About Section - ZACHOWANY ORYGINALNY PASEK Z KÓŁKAMI */}
        <div className="mb-20">
          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-12"
          >
            <div className="flex flex-col items-center">
              {/* Increased text size from text-sm to text-base */}
              <p className={`${inter.className} text-gray-700 mb-3 font-medium text-base`}>Sprawdź nasze podejście!</p>
              <ChevronDown className="text-yellow-500 animate-bounce w-6 h-6" />
            </div>
          </motion.div>

          {/* Main container with original circular design - ZACHOWANY ORYGINALNY DESIGN */}
          <div className="relative w-full z-10">
            <motion.div
              className={`relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 overflow-visible ${
                isMobile ? "mx-0 rounded-none" : "max-w-4xl mx-auto rounded-2xl border border-gray-500/20"
              }`}
              style={
                isMobile
                  ? { marginLeft: "-1.5rem", marginRight: "-1.5rem", width: "calc(100vw)", maxWidth: "none" }
                  : {}
              }
            >
              {/* Background grid */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                    linear-gradient(90deg, rgba(156, 163, 175, 0.1) 1px, transparent 1px),
                    linear-gradient(rgba(156, 163, 175, 0.1) 1px, transparent 1px)
                  `,
                    backgroundSize: "20px 20px",
                  }}
                ></div>
              </div>

              {/* Top accent line */}
              {!isMobile && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
              )}

              {/* Categories container - ORYGINALNY PASEK Z KÓŁKAMI */}
              <div className="relative z-10 py-5 md:py-6 px-6">
                <div className="flex justify-center">
                  <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-3xl mx-auto">
                    {categories.map((category, index) => (
                      <motion.div
                        key={index}
                        className="flex flex-col items-center text-center relative"
                        animate={{
                          y: activeCategory !== null && activeCategory !== index ? -8 : 0,
                          opacity: activeCategory !== null && activeCategory !== index ? 0.4 : 1,
                          scale: activeCategory !== null && activeCategory !== index ? 0.9 : 1,
                        }}
                        transition={{
                          duration: 0.1,
                          ease: "easeOut",
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                          className="flex flex-col items-center cursor-pointer group"
                          onClick={() => handleCategoryClick(index)}
                          onMouseEnter={() => setHoveredCategory(index)}
                          onMouseLeave={() => setHoveredCategory(null)}
                        >
                          {/* Circle with enhanced aesthetics - ORYGINALNY DESIGN */}
                          <motion.div
                            className={`${isMobile ? "w-12 h-12" : "w-14 h-14"} relative`}
                            animate={{
                              scale: activeCategory === index ? 1.1 : hoveredCategory === index ? 1.05 : 1,
                              y: activeCategory === index ? -3 : 0,
                            }}
                            transition={{
                              duration: 0.1,
                              ease: "easeOut",
                            }}
                          >
                            {/* Enhanced white background with perfect morphing - ZACHOWANY ORYGINALNY EFEKT */}
                            <motion.div
                              className="absolute bg-[#f9fafc]"
                              animate={{
                                width:
                                  activeCategory === index ? (isMobile ? "56px" : "64px") : isMobile ? "48px" : "56px",
                                height:
                                  activeCategory === index
                                    ? isMobile
                                      ? "110px"
                                      : "130px"
                                    : isMobile
                                      ? "48px"
                                      : "56px",
                                borderRadius: activeCategory === index ? "28px 28px 0px 0px" : "50%",
                                top: activeCategory === index ? "-4px" : "0px",
                                left: activeCategory === index ? (isMobile ? "-4px" : "-4px") : "0px",
                                zIndex: activeCategory === index ? 50 : 10,
                              }}
                              transition={{
                                duration: 0.12,
                                ease: "easeOut",
                              }}
                            />

                            {/* Icon container */}
                            <motion.div
                              className="relative w-full h-full rounded-full flex items-center justify-center z-50"
                              animate={{
                                rotateY: activeCategory === index ? 180 : 0,
                              }}
                              transition={{
                                duration: 0.3,
                                ease: "easeOut",
                              }}
                            >
                              {React.createElement(category.icon, {
                                className: `${isMobile ? "w-6 h-6" : "w-7 h-7"} text-[#1479b1]`,
                                strokeWidth: 2,
                              })}
                            </motion.div>
                          </motion.div>

                          {/* Enhanced title */}
                          <motion.h3
                            className={`${poppins.className} ${isMobile ? "text-xs" : "text-sm"} font-medium mt-3 transition-all duration-150 tracking-wide`}
                            animate={{
                              color: activeCategory === index ? category.color : "#ffffff",
                              y: activeCategory === index ? -2 : 0,
                            }}
                            transition={{
                              duration: 0.1,
                            }}
                          >
                            {isMobile ? category.mobileTitle : category.title}
                          </motion.h3>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enhanced expanding content panel */}
              <AnimatePresence>
                {activeCategory !== null && (
                  <motion.div
                    key="integrated-panel"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.15,
                      ease: "easeOut",
                    }}
                    className={`relative z-40 ${isMobile ? "rounded-none" : "rounded-t-2xl"}`}
                    style={{
                      backgroundColor: "#f9fafc",
                      borderBottom: "1px solid #6b7280",
                    }}
                  >
                    {/* Content area with better layout */}
                    <div className={`${isMobile ? "p-4 pt-4" : "p-8 pt-8"}`}>
                      <div className="max-w-xl mx-auto text-center">
                        {/* Icon at top center */}
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.1,
                          }}
                          className={`${isMobile ? "w-12 h-12 mb-4" : "w-16 h-16 mb-6"} mx-auto rounded-2xl bg-white border-2 border-[#1479b1] flex items-center justify-center`}
                        >
                          {React.createElement(categories[activeCategory].icon, {
                            className: `${isMobile ? "w-6 h-6" : "w-8 h-8"} text-[#1479b1]`,
                            strokeWidth: 2,
                          })}
                        </motion.div>

                        {/* Title */}
                        <motion.h3
                          className={`${poppins.className} ${isMobile ? "text-lg" : "text-2xl"} font-bold ${isMobile ? "mb-3" : "mb-4"}`}
                          style={{
                            color: "#1f2937",
                          }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: 0.15 }}
                        >
                          {categories[activeCategory].title}
                        </motion.h3>

                        {/* Description */}
                        <motion.p
                          className={`${inter.className} text-gray-700 leading-relaxed ${isMobile ? "text-sm mb-4" : "text-lg mb-6"}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: 0.2 }}
                        >
                          {categories[activeCategory].description}
                        </motion.p>

                        <motion.div
                          className={`${isMobile ? "w-16 h-0.5" : "w-20 h-1"} mx-auto rounded-full`}
                          style={{ backgroundColor: "#f97316" }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.3, delay: 0.25 }}
                        />

                        {/* Close button at bottom */}
                        <motion.button
                          onClick={() => {
                            setActiveCategory(null)
                          }}
                          className={`${inter.className} ${isMobile ? "mt-4 px-4 py-1.5 text-xs" : "mt-6 px-6 py-2 text-sm"} rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-800 transition-all duration-150 font-medium`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: 0.3,
                          }}
                        >
                          Zamknij
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Easter Egg Messages */}
            <div className="text-center mt-6">
              <motion.div
                key={`message-${hasSeenAllCategories ? `special-${specialMessageIndex}` : `normal-${currentMessageIndex}`}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                }}
                className={`${inter.className} text-gray-600/70 ${isMobile ? "text-sm" : "text-base"} max-w-md mx-auto`}
                style={{ fontStyle: "italic" }}
              >
                {getCurrentMessage()}
              </motion.div>
            </div>
          </div>

          {/* Spacing */}
          <div className={activeCategory !== null ? "mt-8" : "mt-4"}></div>
        </div>

        {/* Portfolio Section - ZACHOWANE ORYGINALNE KARTY PORTFOLIO */}
        <div ref={portfolioRef} className="mt-20">
          {/* Portfolio section heading - NOWY ELEGANCKI DESIGN */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center mb-8">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-500"></span>
              <span className="text-sm font-medium tracking-wider text-yellow-600 mx-4 uppercase">PORTFOLIO</span>
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-500"></span>
            </div>

            <motion.h3
              className={`${spaceGrotesk.className} text-3xl md:text-5xl font-light leading-tight tracking-tight mb-8 relative`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gray-900 relative">NASZE REALIZACJE</span>
            </motion.h3>

            {/* Description */}
            <motion.p
              className={`text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed text-center ${inter.className}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Odkryj projekty, które zmieniły sposób działania naszych klientów
            </motion.p>
          </div>

          {/* Interactive Portfolio Section - ZACHOWANE ORYGINALNE KARTY */}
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
                  // Increased border radius from rounded-xl to rounded-3xl for more Apple-like appearance
                  className="relative bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200 cursor-grab active:cursor-grabbing"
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
                    <h4 className={`text-base md:text-lg font-bold mb-1 ${poppins.className}`}>
                      {activeProject.title}
                    </h4>
                    <p className={`text-sm opacity-90 ${inter.className}`}>{activeProject.subtitle}</p>
                  </div>

                  {/* Project Image */}
                  {/* Increased height from h-48 md:h-56 to h-56 md:h-64 for taller appearance */}
                  <div className="relative h-56 md:h-64 overflow-hidden">
                    <motion.img
                      key={activeProject.imageUrl}
                      initial={{ scale: 1.1, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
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
                </motion.div>

                {/* Progress Bar Navigation */}
                <div className="mt-6">
                  {/* Apple-style dots indicator */}
                  <div className="flex justify-center space-x-2">
                    {portfolioItems.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === activeIndex
                            ? "bg-gradient-to-r from-yellow-500 to-orange-500 scale-125"
                            : "bg-gray-300 hover:bg-gray-400"
                        }`}
                      />
                    ))}
                  </div>
                </div>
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
                <h4 className={`text-lg md:text-xl font-bold text-gray-900 mb-4 ${poppins.className}`}>
                  Nasze projekty
                </h4>
                <p className={`text-sm md:text-base text-gray-600 mb-6 leading-relaxed ${inter.className}`}>
                  Każda realizacja to efekt współpracy z klientami i zastosowania najnowszych technologii.
                </p>
              </div>

              {/* ... existing features list ... */}
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className={`font-semibold text-gray-900 text-sm md:text-base ${poppins.className}`}>
                      Strony internetowe
                    </h5>
                    <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                      Responsywne i zoptymalizowane pod SEO
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className={`font-semibold text-gray-900 text-sm md:text-base ${poppins.className}`}>
                      Aplikacje mobilne
                    </h5>
                    <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                      Intuicyjne interfejsy i zaawansowane funkcje
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className={`font-semibold text-gray-900 text-sm md:text-base ${poppins.className}`}>
                      Identyfikacja wizualna
                    </h5>
                    <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                      Kompleksowy branding i materiały promocyjne
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className={`font-semibold text-gray-900 text-sm md:text-base ${poppins.className}`}>
                      Systemy dedykowane
                    </h5>
                    <p className={`text-gray-600 text-sm md:text-base ${inter.className}`}>
                      CRM, ERP i inne rozwiązania biznesowe
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link href="/portfolio">
                  <motion.button
                    className={`group relative overflow-hidden bg-[#1e293b] text-white font-medium px-6 md:px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 ${inter.className}`}
                    style={{ borderRadius: "3rem" }}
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
                      className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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
      </div>
    </section>
  )
}
