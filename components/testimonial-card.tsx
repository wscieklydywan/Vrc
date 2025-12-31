"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

interface TestimonialCardProps {
  name: string
  company: string
  quote: string
  image: string
}

export default function TestimonialCard({ name, company, quote, image }: TestimonialCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
      <Card className="h-full border-[#2C003E]/30 bg-[#0D0D2B]/70 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <div className="mr-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#264B96]">
                <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold">{name}</h3>
              <p className="text-sm text-gray-400">{company}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-300 italic">"{quote}"</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
