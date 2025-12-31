"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

interface ExpandableSectionProps {
  title: string
  subtitle?: string
  children: React.ReactNode
  initiallyExpanded?: boolean
  className?: string
  titleClassName?: string
  contentClassName?: string
}

export default function ExpandableSection({
  title,
  subtitle,
  children,
  initiallyExpanded = false,
  className = "",
  titleClassName = "",
  contentClassName = "",
}: ExpandableSectionProps) {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded)

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      {/* Header with arrow */}
      <div
        className={`flex items-center justify-between cursor-pointer ${titleClassName}`}
        onClick={toggleExpand}
        role="button"
        aria-expanded={isExpanded}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            toggleExpand()
            e.preventDefault()
          }
        }}
      >
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex-shrink-0 bg-[#8A4FFF]/20 rounded-full p-2"
        >
          <ChevronDown className="h-5 w-5 text-[#8A4FFF]" />
        </motion.div>
      </div>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.2, delay: 0.1 },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: { duration: 0.4, ease: [0.6, 0.05, 0.01, 0.99] },
                opacity: { duration: 0.2 },
              },
            }}
            className={`overflow-hidden ${contentClassName}`}
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
