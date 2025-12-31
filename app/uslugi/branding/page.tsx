"use client"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import type React from "react"

import { useRef, useEffect, useState } from "react"
import { Inter } from "next/font/google"
import { useRouter } from "next/navigation"
import {
  Palette,
  TrendingUp,
  ExternalLink,
  ArrowUpRight,
  CheckCircle,
  Star,
  PenTool,
  Eye,
  Target,
  Layers,
  Mail,
  MessageCircle,
} from "lucide-react"

const inter = Inter({ subsets: ["latin"] })

const CustomButton = ({ children, variant = "primary", size = "md", className = "", onClick, ...props }) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2"

  const variants = {
    primary: "bg-gray-900 hover:bg-gray-800 text-white focus:ring-gray-500",
    white: "bg-white hover:bg-gray-50 text-gray-900 focus:ring-gray-500",
    outline: "bg-gray-50 hover:bg-gray-100 border border-gray-300 text-gray-900 focus:ring-gray-500",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-full md:px-4 md:py-2 md:text-base",
    md: "px-4 py-2 text-sm rounded-full md:px-6 md:py-3 md:text-base",
    lg: "px-5 py-2.5 text-base rounded-full md:px-8 md:py-4 md:text-lg",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

export default function BrandingPage() {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const serviceRef = useRef(null)
  const processRef = useRef(null)
  const typesRef = useRef(null)
  const portfolioRef = useRef(null)
  const benefitsRef = useRef(null)
  const ctaRef = useRef(null)

  const [activeTab, setActiveTab] = useState(0)
  const router = useRouter()

  const isServiceInView = useInView(serviceRef, { once: true, margin: "-100px" })
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" })
  const isTypesInView = useInView(typesRef, { once: true, margin: "-100px" })
  const isPortfolioInView = useInView(portfolioRef, { once: true, margin: "-100px" })
  const isBenefitsInView = useInView(benefitsRef, { once: true, margin: "-100px" })
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: portfolioRef,
    offset: ["start end", "end start"],
  })

  const underlineWidth = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"])

  const brandingTypes = [
    {
      title: "Identyfikacja wizualna",
      description: "Kompleksowa identyfikacja wizualna od logo po księgę znaku",
      features: ["Projektowanie logo", "Paleta kolorów", "Typografia"],
      icon: PenTool,
    },
    {
      title: "Strategia marki",
      description: "Opracowanie strategii pozycjonowania marki na rynku",
      features: ["Analiza konkurencji", "Pozycjonowanie", "Komunikacja"],
      icon: Target,
    },
    {
      title: "Materiały firmowe",
      description: "Spójne materiały firmowe i aplikacje marki",
      features: ["Wizytówki", "Papier firmowy", "Prezentacje"],
      icon: Layers,
    },
  ]

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    let frameId: number
    let currentBlur = 0

    const loop = () => {
      const scrollThreshold = window.innerHeight * 0.05
      const activeScroll = Math.max(0, window.scrollY - scrollThreshold)
      const maxScroll = window.innerHeight * 2
      const progress = Math.min(activeScroll / maxScroll, 1)
      const targetBlur = progress * 8

      currentBlur += (targetBlur - currentBlur) * 0.1
      heroEl.style.setProperty("--blur-value", `${currentBlur.toFixed(2)}px`)

      frameId = requestAnimationFrame(loop)
    }

    frameId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frameId)
  }, [])

  const benefits = [
    {
      title: "Rozpoznawalność marki",
      description:
        "Profesjonalna identyfikacja wizualna sprawia, że Twoja marka jest łatwo rozpoznawalna i zapamiętywana.",
      icon: Eye,
    },
    {
      title: "Budowanie zaufania",
      description: "Spójny branding buduje zaufanie klientów i pozytywne skojarzenia z Twoją firmą.",
      icon: CheckCircle,
    },
    {
      title: "Przewaga konkurencyjna",
      description: "Unikalna identyfikacja wizualna wyróżnia Cię na tle konkurencji i przyciąga uwagę klientów.",
      icon: TrendingUp,
    },
    {
      title: "Profesjonalny wizerunek",
      description: "Przemyślany branding buduje profesjonalny wizerunek i zwiększa wartość postrzeganą marki.",
      icon: Star,
    },
  ]

  const BrandingTypeIcon = ({ icon }) => {
    const IconComponent = icon
    return <IconComponent className="h-6 w-6 text-white" />
  }

  const BrandingTypeTitle = ({ title }) => {
    return <h3 className={`${inter.className} text-2xl md:text-4xl font-bold text-white mb-4`}>{title}</h3>
  }

  const BrandingTypeDescription = ({ description }) => {
    return <p className={`${inter.className} text-gray-300 mb-6 leading-relaxed text-base md:text-lg`}>{description}</p>
  }

  const BrandingTypeFeatures = ({ features, gradient }) => {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {features.map((feature, i) => (
          <div key={i} className="flex items-center">
            <div className={`w-2 h-2 bg-gradient-to-r ${gradient} rounded-full mr-3`}></div>
            <span className={`${inter.className} text-gray-300 text-sm md:text-base`}>{feature}</span>
          </div>
        ))}
      </div>
    )
  }

  const BrandingTypeButton = ({ gradient }) => {
    return (
      <CustomButton
        className={`bg-gradient-to-r ${gradient} hover:opacity-90 text-white px-6 py-3 rounded-full font-medium`}
      >
        Rozpocznij projekt
        <ArrowUpRight className="ml-2 h-4 w-4" />
      </CustomButton>
    )
  }

  const handleAnchorNavigation = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    const sectionId = href.substring(2) // Remove "/#" from href

    // Navigate to homepage and scroll to section
    router.push("/")

    // Wait for navigation to complete, then scroll
    setTimeout(() => {
      const section = document.getElementById(sectionId)
      if (section) {
        const headerHeight = 54 // Approximate navbar height
        const yOffset = -headerHeight - 10
        const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset

        window.scrollTo({ top: y, behavior: "smooth" })
      }
    }, 300)
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="hero-layer">
        <div className="hero-wrapper" ref={heroRef}>
          <div className="hero-bg" />
          <div className="hero-content">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
              >
                <div className="flex items-center justify-start mb-6 md:mb-10">
                  <div className="w-10 md:w-16 h-px bg-white/60 mr-4 md:mr-6" />
                  <span
                    className={`${inter.className} text-sm sm:text-base md:text-xl text-white/90 font-medium whitespace-nowrap`}
                  >
                    Identyfikacja wizualna
                  </span>
                </div>

                <h1
                  className={`${inter.className} text-2xl sm:text-3xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 md:mb-12 leading-tight`}
                >
                  Marka Która
                  <br />
                  Wyróżnia Się
                </h1>

                <p
                  className={`${inter.className} text-sm sm:text-base md:text-2xl text-white/90 mb-8 md:mb-16 max-w-3xl leading-relaxed font-light`}
                >
                  Tworzymy kompleksowe strategie brandingowe, które pomagają wyróżnić się na rynku i budować trwałe
                  relacje z klientami.
                </p>

                <CustomButton variant="white" size="lg" className="mb-12 md:mb-20">
                  Wycena
                  <div className="ml-2 sm:ml-3 w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 bg-black rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-2 sm:w-3 md:w-4 h-2 sm:h-3 md:h-4 text-white" />
                  </div>
                </CustomButton>

                <div className="flex items-center justify-start">
                  <div className="w-px h-12 sm:h-16 md:h-20 bg-white/30 mr-6 sm:mr-8 md:mr-10" />
                  <div className="text-left">
                    <div className="flex items-center mb-2 sm:mb-3">
                      <div className="w-2 sm:w-3 h-2 sm:h-3 bg-[#ff6b35] rounded-full mr-1 sm:mr-2"></div>
                      <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#ff6b35]/80 rounded-full mr-1 sm:mr-2"></div>
                      <div className="w-1 h-1 bg-[#ff6b35]/60 rounded-full"></div>
                    </div>
                    <p className={`${inter.className} text-white/90 text-base sm:text-lg md:text-xl font-medium`}>
                      Kreatywne Rozwiązania
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: "100vh" }} aria-hidden />

      <section ref={serviceRef} className="page-section bg-white py-16 md:py-32 px-6 sm:px-8 md:px-4 rounded-t-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isServiceInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12 md:mb-16">
            <h2
              className={`${inter.className} text-2xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight`}
            >
              Czym jest profesjonalny <span className="text-[#ff6b35]">branding?</span>
            </h2>
            <p className={`${inter.className} text-base md:text-xl text-gray-600 max-w-3xl mx-auto mb-6`}>
              To nie tylko ładne logo. To kompleksowa strategia budowania marki, która tworzy emocjonalne połączenie z
              klientami i buduje lojalność na lata.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-8">
            <div>
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl overflow-hidden">
                <img
                  src="/branding-workspace.png"
                  alt="Branding i identyfikacja wizualna"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h3 className={`${inter.className} text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4`}>
                Co obejmuje naszą usługa?
              </h3>
              <ul className="space-y-4">
                {[
                  "Analiza marki i konkurencji",
                  "Strategia pozycjonowania",
                  "Projektowanie logo i identyfikacji",
                  "Paleta kolorów i typografia",
                  "Księga znaku i guidelines",
                  "Materiały firmowe i aplikacje",
                  "Wsparcie przy wdrożeniu",
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`${inter.className} text-gray-700 text-sm md:text-base`}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center">
            <CustomButton size="md" className="max-w-xs mx-auto">
              Rozpocznij Projekt
              <div className="ml-3 w-5 h-5 md:w-6 md:h-6 bg-white rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 text-gray-900" />
              </div>
            </CustomButton>
          </div>
        </motion.div>
      </section>

      <section ref={processRef} className="page-section py-16 md:py-24 px-6 sm:px-8 md:px-4 bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className={`${inter.className} text-xl md:text-5xl font-bold text-white mb-4 md:mb-6`}>
            Jak tworzymy
            <br />
            <span className="text-orange-400">Twoją markę?</span>
          </h2>
          <p className={`${inter.className} text-base md:text-xl text-gray-300 max-w-3xl mx-auto`}>
            Nasz proces brandingowy jest oparty na głębokiej analizie i strategicznym myśleniu. Każdy etap ma swój cel i
            prowadzi do stworzenia silnej, rozpoznawalnej marki.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto px-2">
          <div className="bg-gray-50 rounded-3xl p-6 md:p-8 border border-gray-200">
            <div className="space-y-6 md:space-y-8">
              {[
                {
                  title: "ODKRYWANIE",
                  description:
                    "Poznajemy Twoją firmę, wartości, cele biznesowe i grupę docelową. Analizujemy konkurencję i rynek.",
                },
                {
                  title: "STRATEGIA",
                  description:
                    "Opracowujemy strategię marki, pozycjonowanie i kierunek kreatywny. Definiujemy osobowość marki.",
                },
                {
                  title: "PROJEKTOWANIE",
                  description:
                    "Tworzymy logo, paletę kolorów, typografię i wszystkie elementy identyfikacji wizualnej.",
                },
                {
                  title: "WDROŻENIE",
                  description:
                    "Przygotowujemy księgę znaku, materiały firmowe i wspieramy przy wdrożeniu marki we wszystkich kanałach.",
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isProcessInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex items-start gap-4 md:gap-6"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className={`${inter.className} text-white font-bold text-sm md:text-base`}>
                        {index + 1}
                      </span>
                    </div>
                    {index < 3 && <div className="w-px h-8 md:h-12 bg-gray-300 mt-3"></div>}
                  </div>
                  <div className="flex-1 pb-2">
                    <h3 className={`${inter.className} text-base md:text-xl font-bold text-gray-900 mb-2`}>
                      {step.title}
                    </h3>
                    <p className={`${inter.className} text-gray-600 leading-relaxed text-sm md:text-base`}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={typesRef} className="page-section py-16 md:py-24 px-6 sm:px-8 md:px-4 bg-[#f9fafc]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isTypesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Palette className="h-5 w-5 text-orange-500 mr-2" />
            <span className={`${inter.className} text-orange-600 text-sm font-medium`}>Nasze usługi</span>
          </div>
          <h2 className={`${inter.className} text-2xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6`}>
            Branding
            <br />
            <span className="text-orange-600">dopasowany do Ciebie</span>
          </h2>
          <p className={`${inter.className} text-base md:text-xl text-gray-600 max-w-3xl mx-auto mb-8`}>
            Od identyfikacji wizualnej po kompleksową strategię marki. Każdy projekt jest unikalny i dostosowany do
            Twoich potrzeb biznesowych i charakteru marki.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isTypesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-2"
        >
          <div className="grid lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {brandingTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isTypesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center justify-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-18 md:h-18 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl group-hover:from-orange-500 group-hover:to-orange-700 transition-all duration-300 shadow-lg">
                    <type.icon className="h-8 w-8 md:h-9 md:w-9 text-white" />
                  </div>
                </div>

                <h3
                  className={`${inter.className} text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight text-center group-hover:text-orange-700 transition-colors duration-300`}
                >
                  {type.title}
                </h3>

                <p className={`${inter.className} text-gray-600 mb-6 leading-relaxed text-sm md:text-base text-center`}>
                  {type.description}
                </p>

                <div className="space-y-3">
                  {type.features.map((feature, i) => (
                    <div key={i} className="flex items-center">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      <span className={`${inter.className} text-gray-700 text-sm md:text-base`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isTypesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-4xl mx-auto text-center px-2"
        >
          <h2 className={`${inter.className} text-xl md:text-3xl font-bold text-gray-900 mb-4`}>
            Potrzebujesz rebrandingu?
          </h2>

          <p className={`${inter.className} text-gray-600 leading-relaxed text-base md:text-lg mb-6 max-w-2xl mx-auto`}>
            Odświeżamy istniejące marki i tworzymy nowe - każdy projekt brandingowy jest dla nas wyzwaniem.
          </p>

          <CustomButton
            size="sm"
            className="bg-orange-600 hover:bg-orange-700 max-w-xs mx-auto"
            onClick={() => {
              const contactSection = document.getElementById("kontakt")
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" })
              }
            }}
          >
            Porozmawiajmy o Twojej marce
            <ArrowUpRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
          </CustomButton>
        </motion.div>
      </section>

      <section ref={portfolioRef} className="page-section py-16 md:py-24 px-6 sm:px-8 md:px-4 bg-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="relative inline-block">
            <h2
              className={`${inter.className} text-2xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight`}
            >
              Przykład z naszego portfolio
            </h2>
          </div>
          <p className={`${inter.className} text-base md:text-xl text-gray-300 max-w-3xl mx-auto mb-6 md:mb-8`}>
            Każda marka to unikalna historia. Oto jeden z naszych ostatnich projektów, który pokazuje nasze podejście do
            tworzenia silnych identyfikacji wizualnych.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg max-w-6xl mx-auto"
        >
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <div className="inline-block px-3 py-1 md:px-4 md:py-2 bg-orange-100 text-orange-800 rounded-full text-xs md:text-sm mb-3 md:mb-4">
                Branding • B2B
              </div>
              <h3 className={`${inter.className} text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4`}>
                Rebranding TechFlow Solutions
              </h3>
              <p className={`${inter.className} text-gray-600 mb-6 md:mb-8 leading-relaxed text-sm md:text-base`}>
                Kompleksowy rebranding firmy technologicznej TechFlow Solutions. Projekt obejmował nową strategię marki,
                identyfikację wizualną, księgę znaku oraz materiały firmowe, które pomogły firmie zwiększyć
                rozpoznawalność o 250%.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <CustomButton size="md">
                  Zobacz szczegóły
                  <ExternalLink className="ml-2 h-3 w-3 md:h-4 md:w-4" />
                </CustomButton>
                <CustomButton variant="outline" size="md">
                  Więcej projektów
                </CustomButton>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl overflow-hidden">
                <img
                  src="/images/branding-portfolio.png"
                  alt="TechFlow Solutions - rebranding"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section ref={benefitsRef} className="page-section py-16 md:py-24 px-6 sm:px-8 md:px-4 bg-[#f9fafc]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isBenefitsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className={`${inter.className} text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6`}>
            Korzyści dla Twojego biznesu
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto px-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isBenefitsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6 md:space-y-8"
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 bg-orange-500 rounded-full flex items-center justify-center mt-1">
                  <benefit.icon className="h-4 w-4 md:h-5 md:w-5 text-white" />
                </div>
                <div>
                  <h3 className={`${inter.className} text-lg md:text-xl font-semibold text-gray-900 mb-2`}>
                    {benefit.title}
                  </h3>
                  <p className={`${inter.className} text-gray-600 leading-relaxed text-sm md:text-base`}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="kontakt" ref={ctaRef} className="page-section py-12 md:py-24 px-6 sm:px-8 md:px-4 bg-white relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-orange-500 rounded-2xl mb-4 md:mb-6">
              <Palette className="h-6 w-6 md:h-8 md:w-8 text-white" />
            </div>

            <h2
              className={`${inter.className} text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight`}
            >
              Rozpocznijmy
              <br />
              <span className="text-orange-600">Twoją markę</span>
            </h2>

            <p
              className={`${inter.className} text-base md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed`}
            >
              Gotowy na profesjonalny branding? Porozmawiajmy o Twojej wizji i stwórzmy markę, która wyróżni się na
              rynku.
            </p>
          </div>

          <div className="max-w-2xl mx-auto px-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200"
            >
              <h3 className={`${inter.className} text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6`}>
                Bezpłatna konsultacja
              </h3>

              <div className="space-y-4 md:space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={`${inter.className} block text-sm font-medium text-gray-700 mb-2`}>
                      Imię i nazwisko
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                  <div>
                    <label className={`${inter.className} block text-sm font-medium text-gray-700 mb-2`}>Email</label>
                    <input
                      type="email"
                      className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200"
                      placeholder="jan@firma.pl"
                    />
                  </div>
                </div>

                <div>
                  <label className={`${inter.className} block text-sm font-medium text-gray-700 mb-2`}>
                    Rodzaj projektu
                  </label>
                  <select className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200">
                    <option>Identyfikacja wizualna</option>
                    <option>Strategia marki</option>
                    <option>Rebranding</option>
                    <option>Materiały firmowe</option>
                    <option>Inne</option>
                  </select>
                </div>

                <div>
                  <label className={`${inter.className} block text-sm font-medium text-gray-700 mb-2`}>
                    Opowiedz o swojej marce
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 resize-none"
                    placeholder="Opisz swoją firmę, wartości i wizję marki..."
                  />
                </div>

                <CustomButton size="sm" className="w-full max-w-xs mx-auto">
                  Wyślij
                  <ArrowUpRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                </CustomButton>

                <div className="text-center pt-4 border-t border-gray-200">
                  <p className={`${inter.className} text-sm text-gray-600 mb-3`}>Potrzebujesz szybkiej odpowiedzi?</p>
                  <div className="flex gap-4 justify-center items-center">
                    <a
                      href="https://wa.me/48123456789"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors duration-200"
                      title="WhatsApp"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </a>
                    <a
                      href="mailto:kontakt@srakulka.pl"
                      className="flex items-center justify-center w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-200"
                      title="Email"
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                  <p className={`${inter.className} text-xs text-gray-500 mt-2`}>
                    Odpowiadamy w ciągu 2 godzin w dni robocze
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <footer className="page-section bg-slate-800 text-white py-8 md:py-12 px-6 sm:px-8 md:px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 md:mb-8">
            <h3 className={`${inter.className} text-2xl md:text-3xl font-bold mb-4`}>Reklamour</h3>
            <p className={`${inter.className} text-gray-100 max-w-md text-sm md:text-base leading-relaxed`}>
              Tworzymy kompleksowe strategie brandingowe, które pomagają wyróżnić się na rynku i budować trwałe relacje
              z klientami.
            </p>
          </div>

          <div className="mb-6 md:mb-8">
            <div>
              <h4 className={`${inter.className} text-white font-semibold mb-4 text-sm md:text-base`}>Sekcje</h4>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2 md:gap-y-3">
                <li>
                  <a
                    href="/#poznajmy-sie"
                    onClick={(e) => handleAnchorNavigation("/#poznajmy-sie", e)}
                    className={`${inter.className} text-gray-200 hover:text-white transition-colors text-sm md:text-base`}
                  >
                    O nas
                  </a>
                </li>
                <li>
                  <a
                    href="/#uslugi"
                    onClick={(e) => handleAnchorNavigation("/#uslugi", e)}
                    className={`${inter.className} text-gray-200 hover:text-white transition-colors text-sm md:text-base`}
                  >
                    Usługi
                  </a>
                </li>
                <li>
                  <a
                    href="/portfolio"
                    onClick={(e) => {
                      e.preventDefault()
                      router.push("/portfolio")
                    }}
                    className={`${inter.className} text-gray-200 hover:text-white transition-colors text-sm md:text-base`}
                  >
                    Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="/#kontakt"
                    onClick={(e) => handleAnchorNavigation("/#kontakt", e)}
                    className={`${inter.className} text-gray-200 hover:text-white transition-colors text-sm md:text-base`}
                  >
                    Kontakt
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 md:pt-6 border-t border-gray-700">
            <p className={`${inter.className} text-gray-300 text-center text-xs md:text-sm`}>
              © 2025 Reklamour. Wszystkie prawa zastrzeżone.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .hero-layer {
          position: fixed;
          inset: 0 auto auto 0;
          width: 100%;
          height: 100vh;
          z-index: 1;
          overflow: clip;
          isolation: isolate;
        }

        .hero-wrapper {
          width: 100%;
          height: 100%;
          transform: translateZ(0);
          backface-visibility: hidden;
          contain: layout paint style;
          will-change: transform;
          filter: blur(var(--blur-value, 0px));
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: url(/branding-workspace.png) center/cover no-repeat;
        }

        .hero-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.3);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          display: grid;
          place-items: center;
          height: 100vh;
          color: white;
          text-shadow: 0 2px 10px rgba(0,0,0,.4);
        }

        .page-section {
          position: relative;
          z-index: 2;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-wrapper { 
            transform: none !important;
            filter: none !important;
          }
        }
      `}</style>
    </div>
  )
}
