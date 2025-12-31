"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Languages,
  Code,
  Palette,
  Smartphone,
  Megaphone,
  Star,
  Lock,
  Home,
  User,
  Phone,
  Mail,
  ChevronRight,
  Printer,
  Bot,
} from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { ReklamourLogo } from "./reklamour-logo"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [showContactOptions, setShowContactOptions] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const navRef = useRef<HTMLElement>(null)
  const menuContainerRef = useRef<HTMLDivElement>(null)
  const burgerButtonRef = useRef<HTMLButtonElement>(null)
  const scrollPositionRef = useRef(0)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const cleanupFunctionsRef = useRef<(() => void)[]>([])
  const isHomePage = pathname === "/"
  const isSubpage = pathname === "/blog" || pathname === "/oferta"
  const isSEOAuditPage = pathname.startsWith("/seo-audit")
  const isPortfolioDetailPage = pathname.startsWith("/portfolio/") && pathname !== "/portfolio"
  const isPortfolioMainPage = pathname === "/portfolio"
  const { language, setLanguage } = useLanguage()

  // Track if it's the first navigation
  const isFirstNavigation = useRef(true)

  // Track if we're coming from a subpage with a hash
  const pendingScrollRef = useRef<string | null>(null)

  // Handle scroll effect and section detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150)

      // Only detect sections on homepage
      if (isHomePage) {
        const sections = ["hero", "uslugi", "seo-audit", "poznajmy-sie", "portfolio", "kontakt"]

        for (const section of sections) {
          const element = document.getElementById(section)
          if (!element) continue

          const rect = element.getBoundingClientRect()
          const isInView = rect.top <= 300 && rect.bottom >= 300

          if (isInView) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHomePage])

  // Auto-expand/collapse submenu based on active section
  useEffect(() => {
    const servicePages = [
      "/uslugi/web-dev",
      "/uslugi/analytics",
      "/uslugi/branding",
      "/uslugi/web-apps",
      "/uslugi/print",
      "/uslugi/ai",
    ]

    // Check if we're on a service page or in services section
    const isInServicesArea =
      servicePages.some((page) => pathname.startsWith(page)) || (isHomePage && activeSection === "uslugi")

    if (isInServicesArea) {
      setExpandedItems((prev) => (prev.includes("uslugi") ? prev : [...prev, "uslugi"]))
    } else {
      setExpandedItems((prev) => prev.filter((id) => id !== "uslugi"))
    }
  }, [pathname, activeSection, isHomePage])

  // Handle pending scroll after navigation from subpage
  useEffect(() => {
    if (isHomePage && pendingScrollRef.current) {
      const timer = setTimeout(() => {
        const sectionId = pendingScrollRef.current
        const section = document.getElementById(sectionId)

        if (section) {
          const headerHeight = navRef.current?.offsetHeight || 54
          const yOffset = -headerHeight - 10
          const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset

          window.scrollTo({ top: y, behavior: "smooth" })
          pendingScrollRef.current = null
        }
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [isHomePage])

  // Close menu when screen size changes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
        setExpandedItems([])
        setShowContactOptions(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Complete cleanup function
  const performCompleteCleanup = useCallback(() => {
    // Run all stored cleanup functions
    cleanupFunctionsRef.current.forEach((cleanup) => cleanup())
    cleanupFunctionsRef.current = []

    // Force clean all styles
    const html = document.documentElement
    const body = document.body

    // Remove all possible style attributes
    html.removeAttribute("style")
    body.removeAttribute("style")

    // Reset to default values explicitly
    html.style.overflow = ""
    html.style.height = ""
    html.style.position = ""
    html.style.top = ""
    html.style.left = ""
    html.style.right = ""
    html.style.width = ""

    body.style.overflow = ""
    body.style.height = ""
    body.style.position = ""
    body.style.top = ""
    body.style.left = ""
    body.style.right = ""
    body.style.width = ""

    // Clear any remaining scroll locks
    document.body.classList.remove("scroll-locked")
    document.documentElement.classList.remove("scroll-locked")

    // Force reflow
    void html.offsetHeight
    void body.offsetHeight
  }, [])

  // Callback for closing menu
  const closeMenu = () => {
    setIsMenuOpen(false)
    setShowContactOptions(false)
  }

  // New approach: Block scroll without changing visual position
  useEffect(() => {
    if (!isMenuOpen) {
      // Ensure cleanup when menu is closed
      performCompleteCleanup()
      return
    }

    // Store current scroll position but DON'T change it visually
    scrollPositionRef.current = window.pageYOffset

    // Get elements
    const html = document.documentElement
    const body = document.body

    // Store original styles
    const originalStyles = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
    }

    // Apply scroll lock WITHOUT position fixed (this prevents visual jump)
    html.style.overflow = "hidden"
    body.style.overflow = "hidden"

    // Check if element is interactive or within menu
    const isInteractiveElement = (target: EventTarget | null): boolean => {
      if (!target) return false

      const element = target as Element

      // Check if it's the burger button
      if (
        burgerButtonRef.current &&
        (element === burgerButtonRef.current || burgerButtonRef.current.contains(element))
      ) {
        return true
      }

      // Check if it's within menu container
      if (
        menuContainerRef.current &&
        (element === menuContainerRef.current || menuContainerRef.current.contains(element))
      ) {
        return true
      }

      // Check if it's an interactive element
      const interactiveTags = ["BUTTON", "A", "INPUT", "SELECT", "TEXTAREA"]
      if (interactiveTags.includes(element.tagName)) {
        return true
      }

      // Check for interactive roles or attributes
      if (
        element.getAttribute("role") === "button" ||
        element.hasAttribute("onclick") ||
        element.classList.contains("cursor-pointer")
      ) {
        return true
      }

      return false
    }

    // Prevent scroll events
    const preventScrolling = (e: Event) => {
      if (isInteractiveElement(e.target)) {
        return
      }
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    const preventTouchScrolling = (e: TouchEvent) => {
      // Track touch start position
      if (e.type === "touchstart") {
        const touch = e.touches[0]
        touchStartRef.current = { x: touch.clientX, y: touch.clientY }
      }

      // Allow touch on interactive elements
      if (isInteractiveElement(e.target)) {
        // Additional check for menu scrolling
        if (menuContainerRef.current) {
          const menuRect = menuContainerRef.current.getBoundingClientRect()
          const touch = e.touches[0] || e.changedTouches[0]

          if (touch) {
            const isWithinMenu =
              touch.clientX >= menuRect.left &&
              touch.clientX <= menuRect.right &&
              touch.clientY >= menuRect.top &&
              touch.clientY <= menuRect.bottom

            if (isWithinMenu && e.type === "touchmove") {
              const menu = menuContainerRef.current
              const scrollTop = menu.scrollTop
              const scrollHeight = menu.scrollHeight
              const clientHeight = menu.clientHeight
              const touchStart = touchStartRef.current

              if (touchStart) {
                const deltaY = touch.clientY - touchStart.y

                // Prevent overscroll at boundaries
                if ((scrollTop <= 0 && deltaY > 0) || (scrollTop >= scrollHeight - clientHeight && deltaY < 0)) {
                  e.preventDefault()
                  return false
                }
              }
            }
          }
        }
        return // Allow touch on interactive elements
      }

      // Block all other touches
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    const preventWheelScrolling = (e: WheelEvent) => {
      // Allow wheel on interactive elements
      if (isInteractiveElement(e.target)) {
        // Additional check for menu scrolling
        if (menuContainerRef.current && menuContainerRef.current.contains(e.target as Node)) {
          const menu = menuContainerRef.current
          const scrollTop = menu.scrollTop
          const scrollHeight = menu.scrollHeight
          const clientHeight = menu.clientHeight

          if ((scrollTop <= 0 && e.deltaY < 0) || (scrollTop >= scrollHeight - clientHeight && e.deltaY > 0)) {
            e.preventDefault()
            return false
          }
        }
        return // Allow wheel on interactive elements
      }

      // Block all other wheel events
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    const preventKeyboardScrolling = (e: KeyboardEvent) => {
      const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]
      if (scrollKeys.includes(e.key)) {
        // Allow if focus is on interactive element
        if (!isInteractiveElement(document.activeElement)) {
          e.preventDefault()
          e.stopPropagation()
          return false
        }
      }
    }

    // Add event listeners
    const eventOptions = { passive: false, capture: true }

    document.addEventListener("scroll", preventScrolling, eventOptions)
    document.addEventListener("wheel", preventWheelScrolling, eventOptions)
    document.addEventListener("touchstart", preventTouchScrolling, { capture: true })
    document.addEventListener("touchmove", preventTouchScrolling, { capture: true })
    document.addEventListener("keydown", preventKeyboardScrolling, { capture: true })

    // Store cleanup functions
    const cleanup = () => {
      // Remove event listeners
      document.removeEventListener("scroll", preventScrolling, { capture: true })
      document.removeEventListener("wheel", preventWheelScrolling, { capture: true })
      document.removeEventListener("touchstart", preventTouchScrolling, { capture: true })
      document.removeEventListener("touchmove", preventTouchScrolling, { capture: true })
      document.removeEventListener("keydown", preventKeyboardScrolling, { capture: true })

      // Restore original styles
      html.style.overflow = originalStyles.htmlOverflow
      body.style.overflow = originalStyles.bodyOverflow

      // Final cleanup
      requestAnimationFrame(() => {
        // Ensure completely clean state
        html.removeAttribute("style")
        body.removeAttribute("style")

        // Reset everything to empty
        html.style.overflow = ""
        body.style.overflow = ""
      })
    }

    // Store cleanup function
    cleanupFunctionsRef.current.push(cleanup)

    // Return cleanup function
    return cleanup
  }, [isMenuOpen, performCompleteCleanup])

  // Clean up any scroll issues when component unmounts or pathname changes
  useEffect(() => {
    return () => {
      performCompleteCleanup()
    }
  }, [pathname, performCompleteCleanup])

  // Additional cleanup on pathname change
  useEffect(() => {
    performCompleteCleanup()
  }, [pathname, performCompleteCleanup])

  const menuItems = [
    {
      href: "#uslugi",
      label: "Usługi",
      id: "uslugi",
      hasSubmenu: true,
      type: "main",
      submenu: [
        { href: "/uslugi/web-dev", label: "Strony internetowe", icon: Code },
        { href: "/uslugi/branding", label: "Branding", icon: Palette },
        { href: "/uslugi/web-apps", label: "Aplikacje webowe", icon: Smartphone },
        { href: "/uslugi/social-media", label: "Social Media", icon: Megaphone },
        { href: "/uslugi/print", label: "Usługi drukarskie", icon: Printer },
        { href: "/uslugi/ai", label: "Rozwiązania AI", icon: Bot },
      ],
    },
    { href: "#poznajmy-sie", label: "O nas", id: "o-nas", type: "main" },
    { href: "/portfolio", label: "Portfolio", id: "portfolio", type: "main" },
    { href: "/blog", label: "Blog", id: "blog", type: "secondary" },
    { href: "/seo-audit", label: "Darmowy audyt SEO", id: "seo-audit", type: "special" },
    { href: "/funzone", label: "FunZone", id: "funzone", type: "secondary" },
  ]

  // Toggle submenu expansion (manual override)
  const toggleSubmenu = (itemId: string) => {
    setExpandedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  // Separate handlers for different link types
  const handleAnchorNavigation = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    closeMenu()

    const sectionId = href.substring(1)

    if (isHomePage) {
      // Small delay to allow menu to close first
      setTimeout(() => {
        const section = document.getElementById(sectionId)
        if (section) {
          const headerHeight = navRef.current?.offsetHeight || 54
          const yOffset = -headerHeight - 10
          const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset

          window.scrollTo({ top: y, behavior: "smooth" })
        }
      }, 150)
    } else {
      pendingScrollRef.current = sectionId
      setTimeout(() => {
        router.push("/")
      }, 100)
    }
  }

  const handleExternalNavigation = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    closeMenu()

    // Simple direct navigation
    setTimeout(() => {
      router.push(href)
    }, 100)
  }

  // Helper function to determine if a menu item is active
  const isActive = (id: string) => {
    if (id === "blog") {
      return pathname === "/blog" || pathname.startsWith("/blog")
    }
    if (id === "seo-audit") {
      return isHomePage && activeSection === "seo-audit"
    }
    if (id === "funzone") {
      return pathname === "/funzone"
    }
    if (id === "portfolio") {
      return pathname === "/portfolio"
    }
    return isHomePage && activeSection === id
  }

  // Helper function to check if submenu item is active
  const isSubmenuItemActive = (href: string) => {
    return pathname === href || pathname.startsWith(href)
  }

  // Get menu item style based on type and active state
  const getMenuItemStyle = (item: any) => {
    const isItemActive = isActive(item.id)

    if (item.type === "special") {
      return isItemActive
        ? `${isScrolled ? "bg-white/15 text-white shadow-inner border border-white/30" : "bg-gray-100/90 text-gray-800 shadow-inner border border-gray-300/40"}`
        : `${isScrolled ? "text-white/90 hover:bg-white/10" : "text-gray-700 hover:bg-gray-100"}`
    }

    if (item.type === "secondary") {
      return isItemActive
        ? `${isScrolled ? "bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-300 shadow-inner border border-blue-400/30" : "bg-gradient-to-r from-blue-100/80 to-indigo-100/80 text-blue-800 shadow-inner border border-blue-300/40"}`
        : `${isScrolled ? "text-blue-300 hover:bg-blue-500/10" : "text-blue-700 hover:bg-blue-50"}`
    }

    // Main items
    return isItemActive
      ? `${isScrolled ? "bg-white/10 text-amber-300 shadow-inner border border-amber-400/20" : "bg-amber-100/80 text-amber-800 shadow-inner border border-amber-300/30"}`
      : `${isScrolled ? "text-white hover:bg-white/5" : "text-black hover:bg-black/5"}`
  }

  // Get mobile menu item style - clean and simple
  const getMobileMenuItemStyle = (item: any) => {
    const isItemActive = isActive(item.id)

    if (item.type === "special") {
      return isItemActive ? "text-white font-medium" : "text-white/90 hover:text-white transition-all duration-200"
    }

    if (item.type === "secondary") {
      return isItemActive ? "text-white font-medium" : "text-white/90 hover:text-white transition-all duration-200"
    }

    return isItemActive ? "text-white font-medium" : "text-white hover:text-white/90 transition-all duration-200"
  }

  // Handle logo click - scroll to top or navigate home
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    // Close menu if open
    if (isMenuOpen) {
      closeMenu()
    }

    if (isHomePage) {
      // If on homepage, scroll to top smoothly
      setTimeout(
        () => {
          window.scrollTo({ top: 0, behavior: "smooth" })
        },
        isMenuOpen ? 150 : 0,
      )
    } else {
      // If on subpage, navigate to homepage
      setTimeout(
        () => {
          router.push("/")
        },
        isMenuOpen ? 100 : 0,
      )
    }
  }

  return (
    <>
      {/* Main Navigation Bar - Changes color when menu is open */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 w-full py-2 px-6 flex justify-between items-center transition-all duration-200 ${
          isMenuOpen
            ? "bg-[#1e293b] z-[110]"
            : isScrolled
              ? "bg-[#1e293b] backdrop-blur-lg shadow-md z-50"
              : "bg-transparent z-50" // reverted back to transparent background at top
        }`}
      >
        {/* Logo */}
        <Link href="/" onClick={handleLogoClick} className="z-10 transition-all duration-200 hover:opacity-80">
          <ReklamourLogo
            className="h-8 w-auto"
            textColor={isScrolled || isMenuOpen ? "#ffffff" : "#000000"}
            accentColor="#3278f5"
          />
        </Link>

        {/* Mobile Burger Menu Button */}
        <div className="md:hidden flex items-center ml-auto">
          <motion.button
            ref={burgerButtonRef}
            onClick={() => {
              if (isMenuOpen) {
                closeMenu()
              } else {
                setIsMenuOpen(true)
              }
            }}
            className={`flex justify-center items-center w-10 h-10 rounded-full z-[130] transition-all duration-200 ${
              isMenuOpen
                ? "bg-white/20"
                : isScrolled ||
                    isSubpage ||
                    isPortfolioDetailPage ||
                    (isPortfolioMainPage && !isScrolled) ||
                    (isSEOAuditPage && isScrolled)
                  ? "bg-white/15 backdrop-blur-sm"
                  : "bg-black/10"
            }`}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.1 }}
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <X className="w-5 h-5 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <Menu
                    className={`w-5 h-5 transition-colors duration-200 ${
                      isScrolled ||
                      isSubpage ||
                      isPortfolioDetailPage ||
                      (isPortfolioMainPage && !isScrolled) ||
                      (isSEOAuditPage && isScrolled)
                        ? "text-white"
                        : "text-black"
                    }`}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          <Link
            href="/"
            onClick={handleLogoClick}
            className={`relative flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-sm transition-all duration-500 group ${
              (isScrolled && !isSEOAuditPage) ||
              (isScrolled && isSEOAuditPage) ||
              isSubpage ||
              isPortfolioDetailPage ||
              (isPortfolioMainPage && !isScrolled)
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-black/15 text-black hover:bg-black/25 shadow-sm"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Strona główna"
          >
            <Home
              className={`w-4 h-4 transition-colors duration-500 ${
                (isScrolled && !isSEOAuditPage) ||
                (isScrolled && isSEOAuditPage) ||
                isSubpage ||
                isPortfolioDetailPage ||
                (isPortfolioMainPage && !isScrolled)
                  ? "text-white"
                  : "text-black"
              }`}
            />
            {isHomePage && (
              <motion.div
                className="absolute inset-0 rounded-full bg-amber-500/20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />
            )}
          </Link>

          {/* Separator */}
          <div
            className={`h-6 w-px transition-colors duration-500 ${
              (isScrolled && !isSEOAuditPage) ||
              (isScrolled && isSEOAuditPage) ||
              isSubpage ||
              isPortfolioDetailPage ||
              (isPortfolioMainPage && !isScrolled)
                ? "bg-white/20"
                : "bg-black/20"
            }`}
          ></div>

          {/* Language Toggle Button */}
          <motion.button
            onClick={() => setLanguage(language === "pl" ? "en" : "pl")}
            className={`relative flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-sm transition-all duration-500 group ${
              (isScrolled && !isSEOAuditPage) ||
              (isScrolled && isSEOAuditPage) ||
              isSubpage ||
              isPortfolioDetailPage ||
              (isPortfolioMainPage && !isScrolled)
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-black/15 text-black hover:bg-black/25 shadow-sm"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={language === "pl" ? "Switch to English" : "Przełącz na Polski"}
          >
            <Languages
              className={`w-4 h-4 transition-colors duration-500 ${
                (isScrolled && !isSEOAuditPage) ||
                (isScrolled && isSEOAuditPage) ||
                isSubpage ||
                isPortfolioDetailPage ||
                (isPortfolioMainPage && !isScrolled)
                  ? "text-white"
                  : "text-black"
              }`}
            />
            <span className="absolute -top-1 -right-1 text-[8px] font-bold px-1 py-0.5 rounded-full bg-amber-500 text-slate-900">
              {language === "pl" ? "EN" : "PL"}
            </span>
          </motion.button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-4">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium transition-all duration-500 hover:text-indigo-600 relative px-3 py-2 rounded-lg flex items-center gap-1.5 ${getMenuItemStyle(item)}`}
                onClick={(e) => {
                  if (item.href.startsWith("#")) {
                    handleAnchorNavigation(item.href, e)
                  } else {
                    handleExternalNavigation(item.href, e)
                  }
                }}
              >
                {item.type === "special" && <Star className="w-3.5 h-3.5 text-yellow-500" />}
                {item.label}
                {isActive(item.id) && (
                  <motion.div
                    layoutId="activeIndicator"
                    className={`absolute inset-0 rounded-lg ${
                      item.type === "special"
                        ? isScrolled ||
                          isSubpage ||
                          isPortfolioDetailPage ||
                          (isPortfolioMainPage && !isScrolled) ||
                          (isSEOAuditPage && isScrolled)
                          ? "bg-gradient-to-r from-white/10 to-white/5"
                          : "bg-gradient-to-r from-gray-200/50 to-gray-100/50"
                        : item.type === "secondary"
                          ? isScrolled ||
                            isSubpage ||
                            isPortfolioDetailPage ||
                            (isPortfolioMainPage && !isScrolled) ||
                            (isSEOAuditPage && isScrolled)
                            ? "bg-gradient-to-r from-blue-400/10 to-indigo-400/10"
                            : "bg-gradient-to-r from-blue-200/50 to-indigo-200/50"
                          : isScrolled ||
                              isSubpage ||
                              isPortfolioDetailPage ||
                              (isPortfolioMainPage && !isScrolled) ||
                              (isSEOAuditPage && isScrolled)
                            ? "bg-gradient-to-r from-amber-400/10 to-amber-300/10"
                            : "bg-gradient-to-r from-amber-200/50 to-amber-100/50"
                    }`}
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Base Yellow Contact Button */}
          <Link
            href="#kontakt"
            onClick={(e) => handleAnchorNavigation("#kontakt", e)}
            className={`group relative flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg overflow-hidden transition-all duration-150 text-sm ${
              isActive("kontakt")
                ? "bg-[#F59E0B] text-white shadow-lg shadow-yellow-500/25 scale-105"
                : "bg-[#F59E0B] hover:bg-[#D97706] text-white hover:scale-105 shadow-md hover:shadow-lg"
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110" />
            <span className="relative z-10">Kontakt</span>

            <div
              className={`absolute inset-0 rounded-lg transition-opacity duration-150 ${
                isActive("kontakt") ? "bg-[#D97706] opacity-20" : "bg-[#D97706] opacity-0 group-hover:opacity-30"
              } blur-md`}
            ></div>

            {isActive("kontakt") && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-[#D97706]/20"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            )}
          </Link>

          {/* Panel Klienta Button */}
          <Link
            href="/panel-klienta"
            className={`group relative flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg overflow-hidden transition-all duration-150 text-sm ${
              pathname.startsWith("/panel-klienta")
                ? "bg-[#3B82F6] text-white shadow-lg shadow-blue-500/25 scale-105"
                : "bg-[#3B82F6] hover:bg-[#2563EB] text-white hover:scale-105 shadow-md hover:shadow-lg"
            }`}
          >
            <Lock className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110" />
            <span className="relative z-10">Panel Klienta</span>

            <div
              className={`absolute inset-0 rounded-lg transition-opacity duration-150 ${
                pathname.startsWith("/panel-klienta")
                  ? "bg-[#2563EB] opacity-20"
                  : "bg-[#2563EB] opacity-0 group-hover:opacity-30"
              } blur-md`}
            ></div>

            {pathname.startsWith("/panel-klienta") && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-[#2563EB]/20"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            )}
          </Link>

          {/* Separator */}
          <div
            className={`h-6 w-px transition-colors duration-500 ${
              isScrolled ||
              isSubpage ||
              isPortfolioDetailPage ||
              (isPortfolioMainPage && !isScrolled) ||
              (isSEOAuditPage && isScrolled)
                ? "bg-white/20"
                : "bg-black/20"
            }`}
          ></div>

          {/* Language Toggle Button */}
          <motion.button
            onClick={() => setLanguage(language === "pl" ? "en" : "pl")}
            className={`relative flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-sm transition-all duration-500 group ${
              isScrolled ||
              isSubpage ||
              isPortfolioDetailPage ||
              (isPortfolioMainPage && !isScrolled) ||
              (isSEOAuditPage && isScrolled)
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-black/15 text-black hover:bg-black/25 shadow-sm"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={language === "pl" ? "Switch to English" : "Przełącz na Polski"}
          >
            <Languages
              className={`w-4 h-4 transition-colors duration-500 ${
                isScrolled ||
                isSubpage ||
                isPortfolioDetailPage ||
                (isPortfolioMainPage && !isScrolled) ||
                (isSEOAuditPage && isScrolled)
                  ? "text-white"
                  : "text-black"
              }`}
            />
            <span className="absolute -top-1 -right-1 text-[8px] font-bold px-1 py-0.5 rounded-full bg-amber-500 text-slate-900">
              {language === "pl" ? "EN" : "PL"}
            </span>
          </motion.button>
        </div>
      </header>

      {/* Completely Isolated Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="md:hidden fixed top-[54px] left-0 right-0 bottom-0 z-[100]"
            onClick={(e) => {
              // Close menu when clicking outside menu content
              if (e.target === e.currentTarget) {
                closeMenu()
              }
            }}
          >
            {/* Background */}
            <div className="absolute inset-0 bg-[#1e293b]">
              <div className="absolute inset-0 bg-slate-800">
                <div className="absolute top-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-32 left-8 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl"></div>
              </div>
            </div>

            {/* Completely isolated scrollable container */}
            <div
              ref={menuContainerRef}
              className="relative h-full overflow-y-auto"
              style={{
                // Custom scrollbar
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(255, 255, 255, 0.3) transparent",
                // Overscroll prevention
                overscrollBehavior: "none",
                overscrollBehaviorY: "none",
                overscrollBehaviorX: "none",
                // Mobile optimizations
                WebkitOverflowScrolling: "touch",
                // Prevent browser gestures
                touchAction: "pan-y",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
                // Ensure proper isolation
                isolation: "isolate",
                // Prevent scroll restoration
                scrollRestoration: "manual",
              }}
              onTouchStart={(e) => {
                // Record touch start for delta calculations
                const touch = e.touches[0]
                touchStartRef.current = { x: touch.clientX, y: touch.clientY }
              }}
              onTouchMove={(e) => {
                // Boundary checking
                const container = e.currentTarget
                const rect = container.getBoundingClientRect()
                const touch = e.touches[0]

                // Ensure touch is within container bounds
                if (
                  touch.clientX < rect.left ||
                  touch.clientX > rect.right ||
                  touch.clientY < rect.top ||
                  touch.clientY > rect.bottom
                ) {
                  e.preventDefault()
                  e.stopPropagation()
                  return
                }

                // Prevent overscroll at boundaries
                const scrollTop = container.scrollTop
                const scrollHeight = container.scrollHeight
                const clientHeight = container.clientHeight
                const touchStart = touchStartRef.current

                if (touchStart) {
                  const deltaY = touch.clientY - touchStart.y

                  // Block overscroll that could trigger browser navigation bars
                  if ((scrollTop <= 0 && deltaY > 0) || (scrollTop >= scrollHeight - clientHeight && deltaY < 0)) {
                    e.preventDefault()
                    e.stopPropagation()
                  }
                }
              }}
              onScroll={(e) => {
                // Prevent any scroll event propagation
                e.stopPropagation()
              }}
            >
              <div className="min-h-full flex flex-col">
                {/* Menu Content */}
                <div className="flex-1 px-6 py-6">
                  <nav className="space-y-2">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.015, duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        {/* Main menu item */}
                        <div className="relative">
                          <div className="flex items-center">
                            {item.hasSubmenu ? (
                              <div className="flex-1 flex items-center">
                                <Link
                                  href={item.href}
                                  className={`flex-1 flex items-center gap-2 text-base font-light py-3 transition-all duration-150 rounded-md relative z-10 ${getMobileMenuItemStyle(item)} ${
                                    isActive(item.id) ? "pl-8 pr-3" : "px-3"
                                  }`}
                                  onClick={(e) => {
                                    if (item.href.startsWith("#")) {
                                      handleAnchorNavigation(item.href, e)
                                    } else {
                                      handleExternalNavigation(item.href, e)
                                    }
                                  }}
                                >
                                  {item.type === "special" && <Star className="w-4 h-4 text-yellow-500" />}
                                  {item.label}
                                </Link>
                                <button
                                  onClick={() => toggleSubmenu(item.id)}
                                  className="p-2 text-white/60 hover:text-white transition-colors duration-100"
                                >
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-150 ${
                                      expandedItems.includes(item.id) ? "rotate-180" : ""
                                    }`}
                                  />
                                </button>
                              </div>
                            ) : (
                              <>
                                <Link
                                  href={item.href}
                                  className={`flex-1 flex items-center gap-2 text-base font-light py-3 transition-all duration-300 rounded-md relative z-10 ${getMobileMenuItemStyle(item)} ${
                                    isActive(item.id) ? "pl-8 pr-3" : "px-3"
                                  }`}
                                  onClick={(e) => {
                                    if (item.href.startsWith("#")) {
                                      handleAnchorNavigation(item.href, e)
                                    } else {
                                      handleExternalNavigation(item.href, e)
                                    }
                                  }}
                                >
                                  {item.type === "special" && <Star className="w-4 h-4 text-yellow-500" />}
                                  {item.label}
                                </Link>
                              </>
                            )}
                          </div>

                          {/* Perfectly centered vertical line indicator */}
                          {isActive(item.id) && (
                            <motion.div
                              initial={{ scaleY: 0, opacity: 0 }}
                              animate={{ scaleY: 1, opacity: 1 }}
                              className="absolute left-4 top-[16px] w-1 h-4 bg-gradient-to-b from-yellow-400 via-amber-400 to-orange-400 rounded-full shadow-lg shadow-yellow-400/30"
                              transition={{ duration: 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                              style={{ originY: 0.5 }}
                            />
                          )}
                        </div>

                        {/* Submenu */}
                        <AnimatePresence>
                          {item.hasSubmenu && expandedItems.includes(item.id) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.15, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className="ml-6 mt-1 space-y-0.5 border-l border-white/10 pl-4">
                                {item.submenu?.map((subItem, subIndex) => (
                                  <motion.div
                                    key={subItem.href}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: subIndex * 0.005, duration: 0.06 }}
                                  >
                                    <Link
                                      href={subItem.href}
                                      className={`group flex items-center gap-3 py-2 transition-colors duration-100 ${
                                        isSubmenuItemActive(subItem.href)
                                          ? "text-amber-300"
                                          : "text-white/70 hover:text-white"
                                      }`}
                                      onClick={(e) => handleExternalNavigation(subItem.href, e)}
                                    >
                                      {subItem.icon && <subItem.icon className="w-4 h-4 flex-shrink-0" />}
                                      <span className="text-sm font-light">{subItem.label}</span>
                                      {isSubmenuItemActive(subItem.href) && (
                                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full ml-auto" />
                                      )}
                                    </Link>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Bottom section */}
                <div className="px-6 pb-6 space-y-4">
                  <div className="flex items-center justify-between">
                    {/* Contact button with sliding options */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08, duration: 0.06 }}
                      className="relative flex items-center"
                    >
                      <AnimatePresence>
                        {showContactOptions && (
                          <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            animate={{ scaleX: 1 }}
                            exit={{ scaleX: 0 }}
                            transition={{
                              duration: 0.08,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            className="absolute left-12 top-0 flex items-center gap-1"
                          >
                            <a
                              href="https://wa.me/48796646442"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-green-600/15 backdrop-blur-sm text-white/70 hover:text-green-300 transition-all duration-50 border border-green-500/30 hover:border-green-300/50"
                              onClick={() => setShowContactOptions(false)}
                            >
                              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                              </svg>
                            </a>

                            <a
                              href="tel:+48796646442"
                              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-blue-600/15 backdrop-blur-sm text-white/70 hover:text-blue-300 transition-all duration-50 border border-blue-500/30 hover:border-blue-300/50"
                              onClick={() => setShowContactOptions(false)}
                            >
                              <Phone className="w-4 h-4" />
                            </a>

                            <a
                              href="mailto:biuro@reklamour.pl"
                              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-red-600/15 backdrop-blur-sm text-white/70 hover:text-red-300 transition-all duration-50 border border-red-500/30 hover:border-red-300/50"
                              onClick={() => setShowContactOptions(false)}
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <button
                        onClick={() => {
                          setShowContactOptions(!showContactOptions)
                        }}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white/70 hover:text-white transition-all duration-50 border border-white/10 hover:border-white/20 hover:scale-110 active:scale-95"
                      >
                        {showContactOptions ? (
                          <ChevronRight className="w-4 h-4" />
                        ) : (
                          <MessageCircle className="w-4 h-4" />
                        )}
                      </button>
                    </motion.div>

                    {/* Panel Klienta button - no text, just icon with #f9fafc background */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12, duration: 0.08 }}
                    >
                      <Link
                        href="/panel-klienta"
                        className="flex items-center justify-center px-4 py-2 rounded-full bg-[#f9fafc] hover:bg-white backdrop-blur-sm text-slate-700 hover:text-slate-900 font-medium transition-all duration-150 text-sm border border-slate-200/50 hover:border-slate-300 hover:scale-105 active:scale-95 shadow-sm"
                        onClick={(e) => handleExternalNavigation("/panel-klienta", e)}
                      >
                        <User className="w-4 h-4 mr-1" />
                        <span className="text-xs">Panel Klienta</span>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom scrollbar styles */}
            <style jsx>{`
              div::-webkit-scrollbar {
                width: 4px;
              }
              div::-webkit-scrollbar-track {
                background: transparent;
              }
              div::-webkit-scrollbar-thumb {
                background: rgba(255, 255, 255, 0.3);
                border-radius: 2px;
              }
              div::-webkit-scrollbar-thumb:hover {
                background: rgba(255, 255, 255, 0.5);
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
