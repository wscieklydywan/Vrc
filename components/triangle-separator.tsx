"use client"

import { motion } from "framer-motion"
import { Triangle } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function TriangleSeparator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="flex items-center justify-center my-12"
    >
      <Separator className="flex-1 h-px bg-gray-200" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 1, 0], // Animacja fade-in i fade-out
          color: ["#f59e0b", "#1f2937", "#3b82f6", "#f59e0b"], // Żółty, Czarny, Niebieski
        }}
        transition={{
          duration: 6, // Dłuższy czas trwania dla "wolnego, miękkiego, gładkiego" fade
          repeat: Number.POSITIVE_INFINITY, // Powtarzaj w nieskończoność
          ease: "easeInOut", // Gładkie przejście
        }}
        className="mx-4" // Usunięto wszelkie tła i paddingi, aby był tylko trójkąt
      >
        <Triangle className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} />{" "}
        {/* Sam kontur, bez wypełnienia */}
      </motion.div>
      <Separator className="flex-1 h-px bg-gray-200" />
    </motion.div>
  )
}
