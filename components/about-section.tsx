"use client"

import React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { useRef, useState } from "react"
import { useMobile } from "@/hooks/use-mobile"
import { Inter } from "next/font/google"
import { ChevronDown, Globe, Share2, Palette, Bot } from "lucide-react"

const inter = Inter({ subsets: ["latin"] })
const interBold = Inter({ subsets: ["latin"], weight: ["600", "700"] })

export default function AboutSection() {
  const { t } = useLanguage()
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useMobile()
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null)
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [openedCategories, setOpenedCategories] = useState<Set<number>>(new Set())
  const [specialMessageIndex, setSpecialMessageIndex] = useState(0)
  const [hasSeenAllCategories, setHasSeenAllCategories] = useState(false)

  const specialMessages = [
    "🎊 Brawo! Przeczytałeś wszystko! Teraz wiesz dlaczego jesteśmy wyjątkowi! 🚀",
    "Czy wiesz, że 90% ludzi nie czyta do końca? Ty jesteś wyjątkowy! 📊",
    "Marketing to psychologia w akcji - my to kochamy! 🧠",
    "Najlepsze kampanie powstają z pasji, nie z szablonów 💡",
    "Kolor czerwony zwiększa konwersje o 21% - magia czy nauka? 🔴",
    "Storytelling to nie trend, to podstawa dobrego marketingu 📖",
    "Emocje sprzedają, logika uzasadniają - pamiętaj o tym! ❤️",
    "Pierwszy kontakt z marką decyduje o 55% opinii klienta 👁️",
    "Konsystencja w brandingu zwiększa rozpoznawalność o 80% 🎨",
    "Social media to nie megafon, to rozmowa 💬",
    "Dobry design jest niewidzialny - zauważasz go dopiero gdy go brakuje 👀",
    "Video marketing generuje 1200% więcej udostępnień niż tekst i zdjęcia razem 🎬",
    "Personalizacja zwiększa otwieralność emaili o 26% 📧",
    "Ludzie zapominają co powiedziałeś, ale pamiętają jak się przy tym czuli 💭",
    "Najlepsza reklama to zadowolony klient 😊",
    "Content is king, ale context is kingdom 👑",
    "Mózg przetwarza obrazy 60,000 razy szybciej niż tekst 🖼️",
    "Mobilne urządzenia generują już 60% ruchu internetowego 📱",
    "Średni czas uwagi człowieka to 8 sekund - mniej niż złotej rybki! ⏰",
  ]

  const easterEggMessages = [
    "Kliknij w kółka powyżej i poznaj nasze sekrety! 🎯",
    "Reklamour to nie tylko nazwa, to styl życia ✨",
    "Każdy klik to nowa przygoda z nami! 🚀",
    "Ciekawość to nasz drugi język 💡",
    "Glamour bez pozowania - to my! 💎",
    "Twoja marka zasługuje na więcej niż przeciętność 🌟",
    "Kreatywność to nasza supermoc! 🎨",
    "Nie boimy się marzeń - realizujemy je! ⭐",
    "W Reklamour nudne nie istnieje 🎭",
    "Kolejny sekret odkryty! Gratulacje! 🎉",
  ]

  const categories = [
    {
      title: "Precyzja w działaniu",
      mobileTitle: "Precyzja",
      icon: Globe,
      description: "Każdy projekt realizujemy z najwyższą starannością, dbając o najmniejsze detale.",
      color: "#1f2937",
    },
    {
      title: "Innowacyjne rozwiązania",
      mobileTitle: "Tech",
      icon: Bot,
      description: "Wykorzystujemy najnowsze technologie i trendy, aby dostarczać nowoczesne rozwiązania.",
      color: "#1f2937",
    },
    {
      title: "Partnerskie podejście",
      mobileTitle: "Relacje",
      icon: Share2,
      description: "Traktujemy każdego klienta jak partnera biznesowego, budując długotrwałe relacje.",
      color: "#1f2937",
    },
    {
      title: "Gwarancja jakości",
      mobileTitle: "Jakość",
      icon: Palette,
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

  return (
    <section id="o-nas" ref={sectionRef} className="relative py-16 md:py-20 overflow-hidden bg-[#f9fafc]">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span
              className={`${inter.className} inline-block px-4 py-2 text-sm font-medium text-gray-600 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200`}
            >
              O nas
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`${interBold.className} text-5xl md:text-7xl font-bold mb-6`}
          >
            <span className="text-gray-900">O </span>
            <span className="text-[#1479b1]">nas</span>
          </motion.h2>

          <div className="w-24 h-1 bg-gradient-to-r from-gray-400 to-gray-600 mx-auto mb-8 rounded-full" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`${inter.className} text-base text-gray-600 max-w-2xl mx-auto leading-relaxed`}
          >
            W Reklamour wierzymy, że dobra marka to nie przypadek — to pomysł, pasja i szczypta kreatywnego szaleństwa.
          </motion.p>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-12"
        >
          <div className="flex flex-col items-center">
            <p className={`${inter.className} text-gray-700 text-lg font-medium mb-3`}>Sprawdź nasze podejście!</p>
            <ChevronDown className="text-gray-500 animate-bounce w-6 h-6" />
          </div>
        </motion.div>

        {/* Main container with original circular design */}
        <div className="relative w-full z-10">
          <motion.div
            className={`relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 overflow-visible ${
              isMobile ? "mx-0 rounded-none" : "max-w-4xl mx-auto rounded-2xl border border-gray-500/20"
            }`}
            style={isMobile ? { marginLeft: "-1rem", marginRight: "-1rem", width: "calc(100% + 2rem)" } : {}}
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
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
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
                                activeCategory === index ? (isMobile ? "110px" : "130px") : isMobile ? "48px" : "56px",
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
                            <motion.div
                              className="relative w-full h-full rounded-full bg-gradient-to-br from-[#1479b1] to-[#0f5f8a] flex items-center justify-center border border-gray-200"
                              animate={{
                                scale: activeCategory === index ? 1.1 : hoveredCategory === index ? 1.05 : 1,
                              }}
                              transition={{
                                duration: 0.1,
                              }}
                            >
                              <category.icon className={`${isMobile ? "w-5 h-5" : "w-6 h-6"} text-white`} />
                            </motion.div>
                          </motion.div>
                        </motion.div>

                        {/* Enhanced title */}
                        <motion.h3
                          className={`${interBold.className} ${isMobile ? "text-xs" : "text-sm"} font-semibold mt-3 transition-all duration-150 tracking-wide`}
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
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.1,
                        }}
                        className={`${isMobile ? "w-12 h-12 mb-4" : "w-16 h-16 mb-6"} mx-auto rounded-2xl flex items-center justify-center`}
                        style={{
                          background: "linear-gradient(135deg, #1479b1 0%, #0f5f8a 100%)",
                          border: "2px solid #e5e7eb",
                        }}
                      >
                        {React.createElement(categories[activeCategory].icon, {
                          className: `${isMobile ? "w-6 h-6" : "w-8 h-8"} text-white`,
                        })}
                      </motion.div>

                      {/* Title */}
                      <motion.h3
                        className={`${interBold.className} ${isMobile ? "text-lg" : "text-2xl"} font-bold ${isMobile ? "mb-3" : "mb-4"}`}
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

                      {/* Decorative line */}
                      <motion.div
                        className={`${isMobile ? "w-16 h-0.5" : "w-20 h-1"} mx-auto rounded-full`}
                        style={{ backgroundColor: "#6b7280" }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3, delay: 0.25 }}
                      />

                      {/* Close button at bottom */}
                      <motion.button
                        onClick={() => {
                          setActiveCategory(null)
                        }}
                        className={`${inter.className} ${isMobile ? "mt-4 px-4 py-1.5 text-xs" : "mt-6 px-6 py-2 text-sm"} rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 hover:text-gray-900 transition-all duration-150 font-medium`}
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
          <div className="text-center mt-6 px-6 sm:px-8 md:px-4">
            {/* Added mobile padding to prevent text overflow */}
            <motion.div
              key={`message-${hasSeenAllCategories ? `special-${specialMessageIndex}` : `normal-${currentMessageIndex}`}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className={`${inter.className} text-gray-500 italic ${isMobile ? "text-xs" : "text-sm"} max-w-md mx-auto opacity-75`}
            >
              {getCurrentMessage()}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Spacing */}
      <div className={activeCategory !== null ? "mt-8" : "mt-4"}></div>
    </section>
  )
}
