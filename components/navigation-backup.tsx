"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Globe, ChevronDown, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMobile } from "@/hooks/use-mobile"
import { useLanguage } from "@/contexts/language-context"

// Define section descriptions for mobile menu
const sectionDescriptions = {
  "o-nas": "Poznaj naszą historię, zespół i wartości",
  portfolio: "Zobacz nasze najlepsze realizacje i projekty",
  uslugi: "Sprawdź pełną ofertę naszych usług marketingowych",
  blog: "Przeczytaj najnowsze artykuły i porady",
  oferta: "Zapoznaj się ze szczegółową ofertą i cennikiem",
  kontakt: "Skontaktuj się z nami i rozpocznij współpracę",
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("hero")
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const isMobile = useMobile()
  const { language, setLanguage, t } = useLanguage()
  const navRef = useRef<HTMLElement>(null)

  const isHomePage = pathname === "/"

  // Define sections to track for scroll spy
  const sectionsRef = useRef([
    { id: "hero", name: "Home" },
    { id: "o-nas", name: t("nav.about") },
    { id: "portfolio", name: t("nav.portfolio") },
    { id: "uslugi", name: t("nav.services") },
    { id: "testimonials", name: "Testimonials" },
    { id: "kontakt", name: t("nav.contact") },
  ])

  // Handle hash in URL on page load
  useEffect(() => {
    // Check if there's a hash in the URL and we're on the homepage
    if (isHomePage && window.location.hash) {
      // Wait for the page to fully load
      const timer = setTimeout(() => {
        const sectionId = window.location.hash.substring(1)
        const section = document.getElementById(sectionId)
        if (section) {
          // Use scrollIntoView for better compatibility
          section.scrollIntoView({ behavior: "smooth" })
          // Add small offset for header
          window.scrollBy(0, -(navRef.current?.offsetHeight || 80))
        }
      }, 500) // Longer delay to ensure page is fully loaded

      return () => clearTimeout(timer)
    }
  }, [isHomePage])

  // Scroll spy functionality
  useEffect(() => {
    if (!isHomePage) return

    const handleScroll = () => {
      // Update isScrolled state
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }

      // Scroll spy logic
      const scrollPosition = window.scrollY + 100 // Adjust offset to trigger earlier

      // Find the current section
      const sections = sectionsRef.current
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id)
        if (section) {
          const offsetTop = section.offsetTop
          const offsetHeight = section.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sections[i].id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    // Initial check
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [isHomePage])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (isMenuOpen && !target.closest("nav") && !target.closest("button")) {
        setIsMenuOpen(false)
      }
      if (isLanguageMenuOpen && !target.closest(".language-menu") && !target.closest(".language-button")) {
        setIsLanguageMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isMenuOpen, isLanguageMenuOpen])

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
    setIsLanguageMenuOpen(false)
  }, [pathname])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    setExpandedSection(null) // Reset expanded section when toggling menu
  }

  const toggleLanguageMenu = () => {
    setIsLanguageMenuOpen(!isLanguageMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const changeLanguage = (lang: "pl" | "en") => {
    setLanguage(lang)
    setIsLanguageMenuOpen(false)
  }

  // Completely rewritten navigation handler
  const handleNavigation = (sectionId: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault()
    closeMenu()

    // If we're not on the homepage, navigate to homepage with hash
    if (!isHomePage) {
      router.push(`/#${sectionId}`)
      return
    }

    // If we're on the homepage, scroll to section
    const section = document.getElementById(sectionId)
    if (section) {
      // Use scrollIntoView for better compatibility
      section.scrollIntoView({ behavior: "smooth" })
      // Add small offset for header
      window.scrollBy(0, -(navRef.current?.offsetHeight || 80))
    } else {
      console.log(`Section with id ${sectionId} not found`)
    }
  }

  const toggleExpandSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const navLinks = [
    { name: t("nav.about"), href: "/#o-nas", section: "o-nas" },
    { name: t("nav.portfolio"), href: "/#portfolio", section: "portfolio" },
    { name: t("nav.services"), href: "/#uslugi", section: "uslugi" },
    { name: t("nav.blog"), href: "/blog", section: "blog" },
    { name: t("nav.offer"), href: "/oferta", section: "oferta" },
  ]

  // Animation variants for MUCH faster transitions
  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.15, // Much faster animation
        ease: "easeOut", // Simpler easing
        when: "beforeChildren",
        staggerChildren: 0.02, // Much faster staggering
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.1, // Much faster exit animation
        ease: "easeIn",
      },
    },
  }

  const menuItemVariants = {
    hidden: { opacity: 0, y: -5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.1 }, // Much faster animation
    },
  }

  const expandedContentVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.1, // Much faster animation
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.05, // Much faster exit animation
        ease: "easeIn",
      },
    },
  }

  return (
    <motion.header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out backdrop-blur-sm ${
        isScrolled || !isHomePage ? "bg-[#1B1F3B]/90 shadow-md py-2" : "bg-transparent py-3 md:py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <motion.img
              src="/logo.png"
              alt="Reklamour"
              className={`h-12 md:h-16 transition-all duration-300 ${
                isScrolled || !isHomePage ? "opacity-100" : "opacity-90 hover:opacity-100"
              }`}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            />
          </Link>

          {/* Desktop Navigation */}
          {!isMobile && (
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <div key={link.name} className="relative px-1">
                  {link.section !== "blog" && link.section !== "oferta" ? (
                    <button
                      onClick={(e) => handleNavigation(link.section, e)}
                      className={`relative px-3 py-2 rounded-md text-sm lg:text-base transition-all duration-300 ${
                        activeSection === link.section && isHomePage
                          ? "text-white font-semibold bg-[#8A4FFF]/30"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {link.name}
                      {activeSection === link.section && isHomePage && (
                        <motion.div
                          layoutId="activeSection"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8A4FFF] rounded-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={`relative px-3 py-2 rounded-md text-sm lg:text-base transition-all duration-300 ${
                        pathname === link.href
                          ? "text-white font-semibold bg-[#8A4FFF]/30"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {link.name}
                      {pathname === link.href && (
                        <motion.div
                          layoutId="activePage"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8A4FFF] rounded-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </Link>
                  )}
                </div>
              ))}
              <Button
                className={`ml-2 ${
                  isScrolled || !isHomePage ? "bg-[#7a3aba] hover:bg-[#662da0]" : "bg-[#7a3aba] hover:bg-[#662da0]"
                } text-white transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(122,62,186,0.6)] hover:scale-105`}
                onClick={(e) => handleNavigation("kontakt", e)}
              >
                {t("nav.contact")}
              </Button>

              {/* Language Switcher */}
              <div className="relative ml-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleLanguageMenu}
                  className={`language-button text-white hover:text-[#8A4FFF] hover:bg-white/10`}
                  aria-label="Change language"
                >
                  <Globe className="h-5 w-5" />
                  <span className="ml-1">{language.toUpperCase()}</span>
                </Button>

                <AnimatePresence>
                  {isLanguageMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }} // Faster animation
                      className="language-menu absolute right-0 mt-2 w-28 bg-[#1B1F3B]/90 backdrop-blur-md border border-white/20 rounded-md shadow-lg overflow-hidden z-20"
                    >
                      <button
                        className={`w-full text-left px-4 py-2 text-sm ${
                          language === "pl"
                            ? "bg-[#7a3aba]/50 text-white"
                            : "hover:bg-[#7a3aba]/30 text-white/80 hover:text-white"
                        } transition-colors duration-200`}
                        onClick={() => changeLanguage("pl")}
                      >
                        Polski
                      </button>
                      <button
                        className={`w-full text-left px-4 py-2 text-sm ${
                          language === "en"
                            ? "bg-[#7a3aba]/50 text-white"
                            : "hover:bg-[#7a3aba]/30 text-white/80 hover:text-white"
                        } transition-colors duration-200`}
                        onClick={() => changeLanguage("en")}
                      >
                        English
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          )}

          {/* Mobile Menu Button and Language Switcher */}
          {isMobile && (
            <div className="flex items-center">
              {/* Language Switcher */}
              <div className="relative mr-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleLanguageMenu}
                  className={`language-button text-white hover:text-[#8A4FFF] hover:bg-white/10 p-1`}
                  aria-label="Change language"
                >
                  <Globe className="h-5 w-5" />
                  <span className="ml-1 text-xs">{language.toUpperCase()}</span>
                </Button>

                <AnimatePresence>
                  {isLanguageMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }} // Faster animation
                      className="language-menu absolute right-0 mt-2 w-28 bg-[#1B1F3B]/90 backdrop-blur-md border border-white/20 rounded-md shadow-lg overflow-hidden z-20"
                    >
                      <button
                        className={`w-full text-left px-4 py-2 text-sm ${
                          language === "pl"
                            ? "bg-[#7a3aba]/50 text-white"
                            : "hover:bg-[#7a3aba]/30 text-white/80 hover:text-white"
                        } transition-colors duration-200`}
                        onClick={() => changeLanguage("pl")}
                      >
                        Polski
                      </button>
                      <button
                        className={`w-full text-left px-4 py-2 text-sm ${
                          language === "en"
                            ? "bg-[#7a3aba]/50 text-white"
                            : "hover:bg-[#7a3aba]/30 text-white/80 hover:text-white"
                        } transition-colors duration-200`}
                        onClick={() => changeLanguage("en")}
                      >
                        English
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Super fast Burger Menu Button */}
              <button
                onClick={toggleMenu}
                className="relative w-10 h-10 flex items-center justify-center focus:outline-none"
                aria-label="Menu"
              >
                <div className="relative">
                  <motion.span
                    className="block w-6 h-0.5 bg-white rounded-full absolute"
                    initial={false}
                    animate={{
                      rotate: isMenuOpen ? 45 : 0,
                      y: isMenuOpen ? 0 : -4,
                      transition: { duration: 0.1, ease: "easeOut" }, // Much faster animation
                    }}
                  />
                  <motion.span
                    className="block w-6 h-0.5 bg-white rounded-full absolute"
                    initial={false}
                    animate={{
                      opacity: isMenuOpen ? 0 : 1,
                      transition: { duration: 0.05 }, // Much faster animation
                    }}
                  />
                  <motion.span
                    className="block w-6 h-0.5 bg-white rounded-full absolute"
                    initial={false}
                    animate={{
                      rotate: isMenuOpen ? -45 : 0,
                      y: isMenuOpen ? 0 : 4,
                      transition: { duration: 0.1, ease: "easeOut" }, // Much faster animation
                    }}
                  />
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu with MUCH improved animations */}
      <AnimatePresence>
        {isMobile && isMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden bg-[#1B1F3B]/95 backdrop-blur-md shadow-lg"
          >
            <nav className="container mx-auto px-4 py-2 flex flex-col space-y-0">
              {navLinks.map((link) => (
                <motion.div key={link.name} className="relative" variants={menuItemVariants}>
                  {link.section !== "blog" && link.section !== "oferta" ? (
                    <div className="border-b border-[#2C2F48]/50 last:border-b-0">
                      <button
                        onClick={() => toggleExpandSection(link.section)}
                        className={`w-full flex justify-between items-center py-2 px-4 rounded-md transition-all duration-200 ${
                          activeSection === link.section && isHomePage
                            ? "bg-[#8A4FFF]/40 text-white font-semibold"
                            : "text-white/80 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span>{link.name}</span>
                        <motion.div
                          animate={{ rotate: expandedSection === link.section ? 180 : 0 }}
                          transition={{ duration: 0.1 }} // Faster animation
                        >
                          <ChevronDown
                            className={`h-4 w-4 ${expandedSection === link.section ? "text-[#8A4FFF]" : ""}`}
                          />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {expandedSection === link.section && (
                          <motion.div
                            variants={expandedContentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="px-4 py-2 bg-[#2C2F48]/30 rounded-b-md mb-1"
                          >
                            <p className="text-sm text-gray-300 mb-2">
                              {sectionDescriptions[link.section as keyof typeof sectionDescriptions]}
                            </p>
                            <button
                              onClick={(e) => handleNavigation(link.section, e)}
                              className="text-sm text-[#8A4FFF] hover:text-[#9B6FFF] flex items-center"
                            >
                              Przejdź do sekcji
                              <ChevronRight className="h-3 w-3 ml-1" />
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="border-b border-[#2C2F48]/50 last:border-b-0">
                      <button
                        onClick={() => toggleExpandSection(link.section)}
                        className={`w-full flex justify-between items-center py-2 px-4 rounded-md transition-all duration-200 ${
                          pathname === link.href
                            ? "bg-[#8A4FFF]/40 text-white font-semibold"
                            : "text-white/80 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span>{link.name}</span>
                        <motion.div
                          animate={{ rotate: expandedSection === link.section ? 180 : 0 }}
                          transition={{ duration: 0.1 }} // Faster animation
                        >
                          <ChevronDown
                            className={`h-4 w-4 ${expandedSection === link.section ? "text-[#8A4FFF]" : ""}`}
                          />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {expandedSection === link.section && (
                          <motion.div
                            variants={expandedContentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="px-4 py-2 bg-[#2C2F48]/30 rounded-b-md mb-1"
                          >
                            <p className="text-sm text-gray-300 mb-2">
                              {sectionDescriptions[link.section as keyof typeof sectionDescriptions]}
                            </p>
                            <Link
                              href={link.href}
                              onClick={closeMenu}
                              className="text-sm text-[#8A4FFF] hover:text-[#9B6FFF] flex items-center"
                            >
                              Przejdź do strony
                              <ChevronRight className="h-3 w-3 ml-1" />
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              ))}
              <motion.div variants={menuItemVariants} className="pt-2 mt-1 border-t border-[#2C2F48]">
                <Button
                  className="bg-gradient-to-r from-[#7a3aba] to-[#6a2aaa] hover:from-[#8A4FFF] hover:to-[#7a3aba] text-white w-full transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(122,62,186,0.6)]"
                  onClick={(e) => handleNavigation("kontakt", e)}
                >
                  {t("nav.contact")}
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
