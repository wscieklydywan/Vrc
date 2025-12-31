"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, MessageCircle } from "lucide-react"

// Random triangles and stars component
const RandomTrianglesAndStars = () => {
  // 8 triangles with different sizes and positions (right side focused)
  const triangles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: i % 3 === 0 ? 50 : i % 2 === 0 ? 35 : 28,
    left: 65 + ((i * 5) % 30), // 65-95% from left
    top: 15 + ((i * 11) % 70), // 15-85% from top
    pointingUp: i % 2 === 0,
    opacity: i < 2 ? 0.04 : i < 4 ? 0.025 : 0.015,
    duration: 12 + ((i * 2) % 10), // 12-22s
    delay: i * 3 + Math.random() * 5, // staggered start
    pause: 10 + ((i * 3) % 20), // 10-30s pause
  }))

  // 12 stars - 8 on right side, 4 scattered
  const stars = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: 1.5 + (i % 4) * 0.8, // 1.5-4.7px
    left: i < 8 ? 70 + ((i * 4) % 25) : 20 + ((i * 15) % 60), // first 8 on right, rest scattered
    top: 10 + ((i * 13) % 80),
    opacity: 0.015 + (i % 3) * 0.012, // 0.015-0.05
    duration: 8 + ((i * 2) % 12), // 8-20s
    delay: i * 2 + Math.random() * 8,
    pause: 15 + ((i * 4) % 25), // 15-40s pause
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Triangles */}
      {triangles.map((triangle) => (
        <motion.div
          key={`triangle-${triangle.id}`}
          className="absolute"
          style={{
            left: `${triangle.left}%`,
            top: `${triangle.top}%`,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0, triangle.opacity, triangle.opacity, 0],
            scale: [0.8, 1, 1, 0.8],
          }}
          transition={{
            duration: triangle.duration,
            delay: triangle.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: triangle.pause,
            ease: "easeInOut",
          }}
        >
          <svg width={triangle.size} height={triangle.size * 0.866} className="text-white">
            <polygon
              points={
                triangle.pointingUp
                  ? `${triangle.size / 2},0 0,${triangle.size * 0.866} ${triangle.size},${triangle.size * 0.866}`
                  : `0,0 ${triangle.size},0 ${triangle.size / 2},${triangle.size * 0.866}`
              }
              fill="currentColor"
            />
          </svg>
        </motion.div>
      ))}

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={`star-${star.id}`}
          className="absolute"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, star.opacity, star.opacity, 0],
            scale: [0.5, 1, 1, 0.5],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: star.pause,
            ease: "easeInOut",
          }}
        >
          <svg width={star.size * 2} height={star.size * 2} className="text-white">
            <polygon
              points={`${star.size},0 ${star.size * 1.2},${star.size * 0.8} ${star.size * 2},${star.size} ${star.size * 1.2},${star.size * 1.2} ${star.size},${star.size * 2} ${star.size * 0.8},${star.size * 1.2} 0,${star.size} ${star.size * 0.8},${star.size * 0.8}`}
              fill="currentColor"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

export default function Footer() {
  const { t } = useLanguage()

  const openLiveChat = () => {
    const chatButton = document.querySelector(".chatbot-button button") as HTMLButtonElement
    if (chatButton) {
      chatButton.click()
      setTimeout(() => {
        const liveChatTab = document.querySelector('[data-tab="live"]') as HTMLButtonElement
        if (liveChatTab) {
          liveChatTab.click()
        }
      }, 100)
    }
  }

  return (
    <footer className="bg-[#1e293b] text-white relative overflow-hidden">
      {/* Animated background elements */}
      <RandomTrianglesAndStars />

      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Reklamour</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Tworzymy nowoczesne rozwiązania marketingowe, które pomagają firmom osiągnąć sukces w świecie cyfrowym.
            </p>
            <div className="flex space-x-4 pt-4">
              <Link
                href="https://facebook.com"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="https://instagram.com"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://linkedin.com"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Usługi</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/uslugi/web-dev"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Strony internetowe
                </Link>
              </li>
              <li>
                <Link
                  href="/uslugi/social-media"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Social Media
                </Link>
              </li>
              <li>
                <Link
                  href="/uslugi/branding"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Branding
                </Link>
              </li>
              <li>
                <Link
                  href="/uslugi/web-apps"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Aplikacje webowe
                </Link>
              </li>
              <li>
                <Link
                  href="/uslugi/print"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Usługi drukarskie
                </Link>
              </li>
              <li>
                <Link
                  href="/uslugi/ai"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Rozwiązania AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Firma</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/portfolio"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/#kontakt"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/panel-klienta"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Panel klienta
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Kontakt</h4>
            <div className="space-y-3">
              <button
                onClick={openLiveChat}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-200 w-full text-left"
              >
                <MessageCircle size={16} className="text-gray-400" />
                <span className="text-sm">Live Chat</span>
              </button>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gray-400" />
                <span className="text-gray-300 text-sm">biuro@reklamour.pl</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gray-400" />
                <span className="text-gray-300 text-sm">+48 796 646 442</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-gray-400 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Gruntowa 44SJ/5
                  <br />
                  44-270 Rybnik
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col space-y-4">
            {/* Copyright and Made with love - stacked on mobile */}
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start space-y-2 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
              <p className="text-gray-400 text-xs sm:text-sm">© 2025 Reklamour. Wszystkie prawa zastrzeżone.</p>
              <p className="text-gray-400 text-xs sm:text-sm flex items-center justify-center">
                Made with{" "}
                <motion.span
                  className="text-yellow-400 mx-1"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  ❤️
                </motion.span>{" "}
                Reklamour
              </p>
            </div>

            {/* Legal links - centered on mobile, properly spaced */}
            <div className="flex flex-row items-center justify-center space-x-4 sm:space-x-6">
              <Link
                href="/polityka-prywatnosci"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-xs sm:text-sm"
              >
                Polityka prywatności
              </Link>
              <Link
                href="/regulamin"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-xs sm:text-sm"
              >
                Regulamin
              </Link>
              <Link
                href="/polityka-cookies"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-xs sm:text-sm"
              >
                Polityka cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
