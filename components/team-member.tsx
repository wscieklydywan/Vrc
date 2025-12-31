"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

interface TeamMemberProps {
  name: string
  position: string
  image: string
}

export default function TeamMember({ name, position, image }: TeamMemberProps) {
  return (
    <motion.div whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 300 }}>
      <Card className="overflow-hidden border-[#2C003E]/30 bg-[#0D0D2B]/70 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
        <div className="relative h-64 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-60"></div>
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
        <CardContent className="text-center py-4">
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-gray-400">{position}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
