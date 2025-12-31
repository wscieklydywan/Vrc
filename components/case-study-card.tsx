"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface Metric {
  label: string
  value: string
}

interface CaseStudyCardProps {
  title: string
  industry: string
  metrics: Metric[]
  image: string
  accentColor?: string
}

export default function CaseStudyCard({
  title,
  industry,
  metrics,
  image,
  accentColor = "#4F46E5",
}: CaseStudyCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-[#E0E0E0] bg-white shadow-sm hover:shadow-lg transition-all duration-300 h-full group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/50 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300"></div>
          <div className="absolute bottom-0 left-0 p-4">
            <span className="inline-block text-white text-xs px-2 py-1 rounded mb-2 bg-[#4F46E5]/80">{industry}</span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              Zobacz więcej
            </span>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-4 text-[#111827]">{title}</h3>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center p-2 bg-[#F9FAFB] rounded shadow-sm">
                <p className="text-xs text-[#6B7280]">{metric.label}</p>
                <p className="text-lg font-bold text-[#4F46E5]">{metric.value}</p>
              </div>
            ))}
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center text-[#4F46E5] hover:text-[#BD40BD] text-sm transition-colors group-hover:translate-x-1 duration-300"
          >
            Zobacz szczegóły
            <ArrowRight className="ml-1 h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  )
}
