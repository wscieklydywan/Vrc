"use client"

import type React from "react"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, Grid3X3, List } from "lucide-react"
import Chatbot from "@/components/chatbot"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Work_Sans, Open_Sans, Inter } from "next/font/google"

const workSans = Work_Sans({ subsets: ["latin"] })
const openSans = Open_Sans({ subsets: ["latin"] })
const interFont = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] })

const categories = [
  "Wszystkie",
  "Strony internetowe",
  "Branding",
  "Marketing cyfrowy",
  "Projekty graficzne",
  "Social Media",
  "Aplikacje mobilne",
]

const portfolioProjects = [
  {
    id: "finedine-restaurant",
    title: "Elegancka strona restauracji",
    subtitle: "FineDine Restaurant - Nowoczesna witryna z systemem rezerwacji",
    category: "Strony internetowe",
    tag: "Restauracja",
    image: "/elegant-restaurant-website-workspace.png",
    description:
      "Przykład kompleksowego projektu strony internetowej dla restauracji. Projekt łączy elegancki design z funkcjonalnością, oferując intuicyjny system rezerwacji i przejrzystą prezentację menu.",
    readTime: "3 min czytania",
    date: "15 grudnia 2023",
  },
  {
    id: "speedgo-logistics",
    title: "Identyfikacja wizualna firmy logistycznej",
    subtitle: "SpeedGo Logistics - Kompletny rebranding i strona korporacyjna",
    category: "Branding",
    tag: "Logistyka",
    image: "/cyfrowe-rewolucje-workspace.png",
    description:
      "Przykład kompleksowego rebrandingu firmy logistycznej. Projekt obejmuje nowe logo, kolorystykę, materiały firmowe oraz responsywną stronę internetową podkreślającą profesjonalizm marki.",
    readTime: "4 min czytania",
    date: "28 listopada 2023",
  },
  {
    id: "beautyvibes-salon",
    title: "Kampania Google Ads dla salonu beauty",
    subtitle: "BeautyVibes - Strategia PPC i kreacje reklamowe",
    category: "Marketing cyfrowy",
    tag: "Beauty",
    image: "/placeholder-eppri.png",
    description:
      "Przykład skutecznej kampanii reklamowej w Google Ads. Projekt zawiera optymalizację słów kluczowych, kreacje banerów oraz szczegółową analizę ROI, która przyniosła 300% wzrost konwersji.",
    readTime: "2 min czytania",
    date: "10 października 2023",
  },
  {
    id: "techstart-graphics",
    title: "Materiały promocyjne dla startupu",
    subtitle: "TechStart - Spójna identyfikacja wizualna i materiały marketingowe",
    category: "Projekty graficzne",
    tag: "Technologia",
    image: "/modern-office-workspace.png",
    description:
      "Przykład kompleksowego projektu graficznego dla młodej firmy technologicznej. Obejmuje wizytówki, ulotki, prezentacje i materiały targowe utrzymane w spójnej, nowoczesnej stylistyce.",
    readTime: "3 min czytania",
    date: "5 stycznia 2024",
  },
  {
    id: "lifestyle-social",
    title: "Strategia social media dla marki lifestyle",
    subtitle: "LifeStyle Brand - Content marketing na Instagram i Facebook",
    category: "Social Media",
    tag: "Lifestyle",
    image: "/seo-analytics-dashboard.png",
    description:
      "Przykład skutecznej strategii social media. Projekt obejmuje planowanie contentu, tworzenie grafik, zarządzanie społecznością i analizę zaangażowania, co przyniosło 250% wzrost followersów.",
    readTime: "4 min czytania",
    date: "20 lutego 2024",
  },
  {
    id: "foodie-app",
    title: "Design aplikacji kulinarnej",
    subtitle: "FoodieApp - Kompletny projekt UI/UX dla aplikacji mobilnej",
    category: "Aplikacje mobilne",
    tag: "Kulinaria",
    image: "/ai-neural-network.png",
    description:
      "Przykład projektu aplikacji mobilnej od koncepcji do gotowego designu. Zawiera research użytkowników, wireframes, prototypy interaktywne i finalne ekrany z naciskiem na user experience.",
    readTime: "5 min czytania",
    date: "12 marca 2024",
  },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Wszystkie")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const router = useRouter()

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

  useEffect(() => {
    document.body.classList.add("portfolio-page")
    return () => {
      document.body.classList.remove("portfolio-page")
    }
  }, [])

  const filteredProjects =
    activeCategory === "Wszystkie"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeCategory)

  return (
    <main className={`${workSans.className} min-h-screen bg-[#f9fafc] text-slate-900`}>
      <div>
        <section className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-[#11172a] py-16 md:py-32">
          <div
            className="absolute left-0 top-20 h-[500px] w-[500px] rounded-full bg-[#f9fafc]/5 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute right-0 bottom-20 h-[400px] w-[400px] rounded-full bg-[#f9fafc]/3 blur-3xl"
            aria-hidden="true"
          />

          {/* Animated floating elements */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full"
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400/40 rounded-full"
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 0.9, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 1,
            }}
          />

          <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                {/* Top section with tag and decorative line */}
                <div className="flex items-center justify-center mb-8 md:mb-12">
                  <div className="flex items-center space-x-4">
                    <span className="h-px w-12 bg-white/30"></span>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <span className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-sm text-white/80 rounded-full text-xs md:text-sm font-medium border border-white/20">
                        Przykłady Realizacji
                      </span>
                    </motion.div>
                    <span className="h-px w-12 bg-white/30"></span>
                  </div>
                </div>

                <div className="text-center mb-8 md:mb-12">
                  <h1
                    className={`${interFont.className} text-3xl md:text-5xl lg:text-7xl font-light leading-tight text-white mb-6`}
                  >
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="block"
                    >
                      NASZE
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="block text-white"
                    >
                      REALIZACJE
                    </motion.span>
                  </h1>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className={`${openSans.className} text-base md:text-lg text-white/70 max-w-3xl mx-auto leading-relaxed`}
                  >
                    Poznaj przykłady projektów, które stworzyliśmy dla naszych klientów.
                    <br />
                    Każda realizacja to unikalna historia sukcesu.
                  </motion.p>
                </div>

                {/* Scroll indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                  className="flex justify-center mt-12 md:mt-16"
                >
                  <motion.button
                    onClick={() => {
                      const projectsSection = document.getElementById("projekty")
                      if (projectsSection) {
                        projectsSection.scrollIntoView({ behavior: "smooth", block: "start" })
                      }
                    }}
                    className="group inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 text-white/80 bg-white/10 backdrop-blur-sm border border-white/20"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-y-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="projekty" className="py-6 bg-[rgba(249,250,252,1)]">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      activeCategory === category
                        ? "bg-blue-600 text-white"
                        : "bg-[#f9fafc] text-slate-600 hover:bg-blue-50 hover:text-blue-600 border border-slate-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-slate-200">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${viewMode === "grid" ? "bg-blue-600 text-white" : "text-slate-500 hover:text-slate-700"}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${viewMode === "list" ? "bg-blue-600 text-white" : "text-slate-500 hover:text-slate-700"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-8 md:px-10 lg:px-12">
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-8"}>
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/portfolio/${project.id}`}>
                    <div
                      className={`bg-white rounded-2xl overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                        viewMode === "list" ? "flex flex-row items-stretch h-48" : ""
                      }`}
                    >
                      {/* Project Image */}
                      <div
                        className={`relative overflow-hidden ${viewMode === "list" ? "w-80 flex-shrink-0" : "h-64"}`}
                      >
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-slate-700 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm">
                            {project.tag}
                          </span>
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className={`${viewMode === "list" ? "flex-1 p-6 flex flex-col justify-between" : "p-6"}`}>
                        <div>
                          <h2
                            className={`font-semibold mb-2 text-slate-900 group-hover:text-blue-600 transition-colors ${
                              viewMode === "list" ? "text-xl" : "text-xl"
                            }`}
                          >
                            {project.title}
                          </h2>
                          <h3
                            className={`${openSans.className} text-slate-500 mb-3 font-medium ${
                              viewMode === "list" ? "text-sm" : "text-sm"
                            }`}
                          >
                            {project.subtitle}
                          </h3>
                          <p
                            className={`${openSans.className} text-slate-600 leading-relaxed mb-4 ${
                              viewMode === "list" ? "text-sm line-clamp-3" : "text-sm line-clamp-3"
                            }`}
                          >
                            {project.description}
                          </p>
                        </div>

                        <div className={`flex items-center justify-between text-slate-400 text-xs`}>
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {project.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {project.readTime}
                            </span>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-16"
            >
              <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1 relative">
                {/* Background decorative elements */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_50%)]"></div>

                <div className="relative z-10 p-6 md:p-12">
                  <div className="max-w-2xl mx-auto text-center">
                    {/* Tag */}
                    <div className="mb-4 md:mb-6">
                      <span className="inline-flex items-center gap-1 bg-white/10 backdrop-blur-sm text-white/80 text-xs px-3 py-1.5 rounded-full font-medium border border-white/20">
                        Rozpocznij projekt
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-3xl font-bold mb-3 md:mb-4 text-white leading-tight">
                      Masz pomysł na projekt?
                    </h3>

                    {/* Description */}
                    <p
                      className={`${openSans.className} text-slate-300 mb-6 md:mb-8 text-sm md:text-lg max-w-md mx-auto leading-relaxed`}
                    >
                      Porozmawiajmy o Twoich potrzebach i stwórzmy razem coś wyjątkowego
                    </p>

                    {/* CTA Button */}
                    <Link href="/#kontakt">
                      <button className="group relative bg-white text-slate-900 px-6 py-2 md:px-8 md:py-3 rounded-2xl font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-slate-500/25 hover:-translate-y-1 text-sm md:text-base">
                        <span className="relative z-10 flex items-center justify-center">
                          Rozpocznij projekt
                          <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="bg-slate-900 text-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Brand Section */}
              <div className="md:col-span-1">
                <h3 className="text-xl font-bold mb-4">Reklamour</h3>
                <p className="text-base md:text-lg text-slate-300 mb-6">
                  Tworzymy cyfrowe doświadczenia, które pomagają markom osiągać sukces w nowoczesnym świecie.
                </p>
              </div>

              {/* Navigation Links */}
              <div className="md:col-span-3">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-4 text-base md:text-lg">Nawigacja</h4>
                    <ul className="space-y-2">
                      <li>
                        <a
                          href="/#poznajmy-sie"
                          onClick={(e) => handleAnchorNavigation("/#poznajmy-sie", e)}
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          O nas
                        </a>
                      </li>
                      <li>
                        <a
                          href="/#uslugi"
                          onClick={(e) => handleAnchorNavigation("/#uslugi", e)}
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Usługi
                        </a>
                      </li>
                      <li>
                        <Link
                          href="/portfolio"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Portfolio
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/blog"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Blog
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4 text-base md:text-lg">Usługi</h4>
                    <ul className="space-y-2">
                      <li>
                        <Link
                          href="/uslugi/web-dev"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Strony internetowe
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/uslugi/web-apps"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Aplikacje webowe
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/uslugi/branding"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Branding
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/uslugi/social-media"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Social Media
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4 text-base md:text-lg">Kontakt</h4>
                    <ul className="space-y-2">
                      <li>
                        <a
                          href="/#kontakt"
                          onClick={(e) => handleAnchorNavigation("/#kontakt", e)}
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Skontaktuj się
                        </a>
                      </li>
                      <li>
                        <Link
                          href="/polityka-cookies"
                          className="text-base md:text-base text-slate-300 hover:text-white transition-colors"
                        >
                          Polityka cookies
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-700 mt-8 pt-8 text-center">
              <p className="text-xs md:text-sm text-slate-400">&copy; 2025 Reklamour. Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </div>

      <Chatbot />
    </main>
  )
}
