"use client"

import type React from "react"

import { motion } from "framer-motion"
import Link from "next/link"
import { useMobile } from "@/hooks/use-mobile"
import { Globe, Share2, Palette, Code, Printer, Bot } from "lucide-react"

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  iconColor?: string
  buttonColor?: string
  transparent?: boolean
}

export default function ServiceCard({
  title,
  description,
  icon,
  iconColor = "#1e40af",
  buttonColor = "#1e40af",
  transparent = false,
}: ServiceCardProps) {
  const isMobile = useMobile()

  const getIconComponent = () => {
    const iconMap: Record<string, React.ComponentType<any>> = {
      Globe: Globe,
      Share2: Share2,
      Palette: Palette,
      Code: Code,
      Printer: Printer,
      Bot: Bot,
    }

    const IconComponent = iconMap[icon] || Globe
    const iconSize = isMobile ? 20 : 24

    return <IconComponent className={`h-${iconSize / 4} w-${iconSize / 4} text-white`} />
  }

  const getUrl = () => {
    const iconLower = icon?.toLowerCase() || ""

    const urlMap: Record<string, string> = {
      globe: "web-dev",
      share2: "social-media",
      palette: "branding",
      code: "web-apps",
      printer: "print",
      bot: "ai",
    }

    return `/uslugi/${urlMap[iconLower] || iconLower}`
  }

  const getHandwrittenNote = () => {
    const notes: Record<string, string> = {
      Globe: "Nowoczesne & responsywne",
      Share2: "Buduj społeczność!",
      Palette: "Wyróżnij się!",
      Code: "Automatyzuj procesy",
      Printer: "Wysokiej jakości",
      Bot: "Przyszłość jest teraz",
    }

    return notes[icon] || "Sprawdź to!"
  }

  if (isMobile) {
    return (
      <Link href={getUrl()} className="block h-full">
        <motion.div
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`${transparent ? "bg-transparent" : "bg-white"} shadow-sm rounded-3xl h-full relative overflow-visible p-5 border border-gray-200`}
        >
          <div className="flex justify-center mb-4 relative">
            <div className="w-12 h-12 bg-gradient-to-br from-[#1479b1] to-[#0f5f8a] rounded-full flex items-center justify-center shadow-lg">
              {getIconComponent()}
            </div>
          </div>

          <h3 className="font-sans text-center text-sm font-semibold text-[#1b1734]">{title}</h3>
        </motion.div>
      </Link>
    )
  }

  return (
    <Link href={getUrl()} className="block h-full">
      <motion.div
        whileHover={{
          y: -5,
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="h-full"
      >
        <div
          className={`${transparent ? "bg-transparent" : "bg-white"} shadow-md rounded-lg h-full relative overflow-visible border border-gray-100`}
          style={{ minHeight: "350px" }}
        >
          <div
            className="absolute -top-4 -left-2 transform rotate-[-4deg] z-10 px-3 py-1 bg-white shadow-sm rounded-full"
            style={{
              fontFamily: "'Caveat', cursive",
              color: "#1e40af",
              fontSize: "1.1rem",
            }}
          >
            {getHandwrittenNote()}
          </div>

          <div className="p-6 flex flex-col h-full">
            <div className="flex justify-center mb-6 relative mt-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#1479b1] to-[#0f5f8a] rounded-full flex items-center justify-center shadow-lg">
                {getIconComponent()}
              </div>
            </div>

            <h3 className="font-sans text-center text-lg font-semibold mb-3 text-[#1b1734]">{title}</h3>

            <div className="w-24 h-[2px] bg-gradient-to-r from-[#1e40af] to-[#fbbf24] mx-auto mb-5"></div>

            <p className="font-sans text-center text-gray-500 text-sm mb-6 flex-grow">{description}</p>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
