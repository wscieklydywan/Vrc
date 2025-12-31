"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface RatingDrawerProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (rating: number, feedback: string) => void
  isSubmitting: boolean
}

export function RatingDrawer({ isOpen, onClose, onSubmit, isSubmitting }: RatingDrawerProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  const handleClose = () => {
    setRating(0)
    setHoveredRating(0)
    onClose()
  }

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit(rating, "")
      setRating(0)
      setHoveredRating(0)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="overflow-hidden border-t border-gray-100 bg-gray-50"
        >
          <div className="px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-gray-500 font-medium">Oceń rozmowę</span>

              {/* Gwiazdki */}
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="p-0.5 transition-transform hover:scale-110 focus:outline-none"
                    aria-label={`Oceń na ${star} gwiazdek`}
                  >
                    <svg
                      className={`w-5 h-5 transition-colors ${
                        star <= (hoveredRating || rating) ? "text-amber-400" : "text-gray-300"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </button>
                ))}
              </div>

              {/* Przyciski */}
              <div className="flex items-center gap-2">
                {rating > 0 && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="px-3 py-1 text-xs font-medium bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? "..." : "Wyślij"}
                  </motion.button>
                )}
                <button
                  onClick={handleClose}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-200"
                  aria-label="Zamknij"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
