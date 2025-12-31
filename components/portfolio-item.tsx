"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { X, ArrowRight } from "lucide-react"
import Link from "next/link"

interface PortfolioItemProps {
  title: string
  category: string
  image: string
  description: string
  client?: string
  year?: string
  services?: string
  results?: string
  slug: string
}

export default function PortfolioItem({
  title,
  category,
  image,
  description,
  client = "Firma XYZ",
  year = "2023",
  services = "Design, Development",
  results = "Wzrost konwersji o 35%",
  slug,
}: PortfolioItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <motion.div
        whileHover={{ y: -10 }}
        transition={{ type: "spring", stiffness: 300 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Card className="overflow-hidden border-[#421C5D]/30 bg-gradient-to-br from-[#0D0D2B]/80 to-[#421C5D]/20 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow h-full group">
          <div className="relative h-64 overflow-hidden">
            <img
              src={image || "/placeholder.svg"}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 py-4 px-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-white font-medium">Zobacz więcej</span>
            </div>
          </div>
          <CardContent className="p-4">
            <div className="mb-2">
              <span className="inline-block bg-[#421C5D]/50 text-[#8A4FFF] text-xs px-2 py-1 rounded">{category}</span>
            </div>
            <Link href={`/portfolio/${slug}`} className="block">
              <h3 className="font-semibold text-lg mb-1 text-white hover:text-[#8A4FFF] transition-colors">{title}</h3>
            </Link>
            <p className="text-gray-300 text-sm line-clamp-2 mb-3">{description}</p>
            <Link
              href={`/portfolio/${slug}`}
              className="inline-flex items-center text-[#8A4FFF] hover:text-[#9B6FFF] text-sm transition-colors group-hover:translate-x-1 duration-300"
            >
              Zobacz szczegóły
              <ArrowRight className="ml-1 h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </CardContent>
        </Card>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0D0D2B] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto border border-[#421C5D]/50"
          >
            <div className="relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 bg-[#0D0D2B] rounded-full p-1 shadow-md hover:bg-[#421C5D]/50 transition z-10"
              >
                <X className="h-6 w-6 text-white" />
              </button>
              <div className="h-80 overflow-hidden">
                <img src={image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D2B] via-[#0D0D2B]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="mb-3">
                    <span className="inline-block bg-[#421C5D]/50 text-[#8A4FFF] text-sm px-2 py-1 rounded">
                      {category}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-white">{title}</h2>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">{description}</p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#8A4FFF]">Klient</h4>
                  <p className="text-gray-300">{client}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#8A4FFF]">Rok</h4>
                  <p className="text-gray-300">{year}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#8A4FFF]">Usługi</h4>
                  <p className="text-gray-300">{services}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#8A4FFF]">Wyniki</h4>
                  <p className="text-gray-300">{results}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <img
                  src="/placeholder.svg?height=300&width=500"
                  alt={`${title} - dodatkowe zdjęcie 1`}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <img
                  src="/placeholder.svg?height=300&width=500"
                  alt={`${title} - dodatkowe zdjęcie 2`}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>

              <Button onClick={() => setIsModalOpen(false)} className="bg-[#421C5D] hover:bg-[#4e2270] text-white">
                Zamknij
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}
