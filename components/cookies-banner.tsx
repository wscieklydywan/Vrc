"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X, Cookie } from "lucide-react"

export default function CookiesBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const cookiesAccepted = localStorage.getItem("cookiesAccepted")
      if (!cookiesAccepted) {
        // Show banner after a short delay
        const timer = setTimeout(() => {
          setIsVisible(true)
        }, 1000)
        return () => clearTimeout(timer)
      }
    }
  }, [])

  const acceptCookies = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cookiesAccepted", "true")
    }
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md sm:max-w-2xl md:max-w-4xl sm:bottom-6"
        >
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl overflow-hidden">
            <div className="flex items-start gap-3 p-4 sm:p-5">
              <div className="hidden xs:block sm:block flex-shrink-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                  <Cookie className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white pr-2">
                    Używamy plików cookies
                  </h3>
                  <Button
                    onClick={() => setIsVisible(false)}
                    variant="ghost"
                    size="icon"
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 h-6 w-6 sm:h-8 sm:w-8 flex-shrink-0"
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed">
                  Nasza strona wykorzystuje pliki cookies, aby zapewnić najlepsze doświadczenia. Kontynuując korzystanie
                  z witryny, zgadzasz się na używanie plików cookies zgodnie z naszą{" "}
                  <a
                    href="/polityka-cookies"
                    className="text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-2"
                  >
                    Polityką Cookies
                  </a>
                  .
                </p>

                <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                  <Button
                    onClick={acceptCookies}
                    className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white shadow-md text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2 h-8 sm:h-9"
                  >
                    Akceptuję wszystkie
                  </Button>
                  <Button
                    onClick={acceptCookies}
                    variant="outline"
                    className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500 text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2 h-8 sm:h-9 bg-transparent"
                  >
                    Tylko niezbędne
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
