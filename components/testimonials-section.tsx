"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { Space_Grotesk, Inter } from "next/font/google"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })
const inter = Inter({ subsets: ["latin"] })
const interBold = Inter({ subsets: ["latin"], weight: ["600", "700"] })

interface Testimonial {
  id: number
  name: string
  company: string
  role: string
  content: string
  rating: number
  avatar: string
  result: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    company: "TechStart",
    role: "CEO",
    content:
      "Po wdrożeniu nowej strategii marketingowej nasze przychody wzrosły o 340% w ciągu 6 miesięcy. Zespół nie tylko dostarczył kampanię, ale całkowicie zmienił sposób, w jaki postrzegamy marketing cyfrowy.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    result: "+340% przychodów",
  },
  {
    id: 2,
    name: "Michał Nowak",
    company: "EcoLife",
    role: "Założyciel",
    content:
      "Dzięki nowej stronie internetowej i kampanii SEO nasza konwersja wzrosła z 2% do 12%. To nie tylko liczby - to prawdziwe zamówienia i zadowoleni klienci, którzy teraz nas znajdują.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    result: "+500% konwersji",
  },
  {
    id: 3,
    name: "Katarzyna Wiśniewska",
    company: "BeautyZone",
    role: "Dyrektor Marketingu",
    content:
      "ROI z kampanii reklamowych osiągnął 850%. Nigdy wcześniej nie widzieliśmy tak spektakularnych rezultatów. Każda złotówka zainwestowana w marketing przynosi nam prawie 9 złotych zysku.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    result: "850% ROI",
  },
  {
    id: 4,
    name: "Piotr Zieliński",
    company: "FitnessPro",
    role: "Właściciel",
    content:
      "Świadomość naszej marki wzrosła o 280% w ciągu 4 miesięcy. Teraz klienci sami nas znajdują i polecają znajomym. To była najlepsza inwestycja w historii naszej firmy.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    result: "+280% świadomości marki",
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [progress, setProgress] = useState(0)

  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardRef = useRef(null)

  const headerIsInView = useInView(headerRef, { once: true, margin: "-100px" })
  const cardIsInView = useInView(cardRef, { once: true, margin: "-50px" })

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((current) => (current + 1) % testimonials.length)
          return 0
        }
        return prev + 2
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isAutoPlay, currentIndex])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setProgress(0)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setProgress(0)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-12 md:py-28 bg-[#f9fafc] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          ref={headerRef}
          className="text-center mb-12 md:mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={headerIsInView ? "visible" : "hidden"}
        >
          <div className="flex flex-col items-center justify-center mb-8 md:mb-16 relative">
            {/* Label design */}
            <motion.div className="mb-3 md:mb-5" variants={itemVariants}>
              <motion.div
                className={`inline-block px-3 py-1 md:px-4 md:py-1.5 text-xs text-amber-700 bg-amber-50 rounded-full font-medium tracking-wider uppercase relative border border-amber-200/50 ${inter.className}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-full opacity-50"></span>
                <span className="relative">opinie</span>
              </motion.div>
            </motion.div>

            {/* Title */}
            <motion.div className="relative mb-4 md:mb-8" variants={itemVariants}>
              <motion.h2
                className={`text-3xl md:text-6xl font-bold tracking-tight flex flex-col md:flex-row items-center gap-1 md:gap-4 ${interBold.className}`}
              >
                <span className="text-gray-900">Nasze</span>
                <span className="text-[#fbc92d] relative">
                  sukcesy
                  <motion.div
                    className="absolute -bottom-1 md:-bottom-2 left-0 right-0 h-0.5 md:h-1 bg-gradient-to-r from-transparent via-[#fbc92d] to-transparent opacity-30"
                    initial={{ scaleX: 0 }}
                    animate={headerIsInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                </span>
              </motion.h2>
            </motion.div>

            {/* Separator */}
            <motion.div
              className="flex items-center justify-center w-full max-w-xs mb-6 md:mb-8"
              variants={itemVariants}
            >
              <div className="h-px w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-30"></div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              className={`text-base md:text-xl text-gray-600 max-w-2xl leading-relaxed text-center px-4 md:px-0 ${inter.className}`}
              variants={itemVariants}
            >
              Poznaj historie naszych klientów i konkretne rezultaty, które osiągnęliśmy razem
            </motion.p>
          </div>
        </motion.div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl md:rounded-[3rem] mx-4 md:mx-6 p-6 md:p-16 relative overflow-hidden">
        <motion.div ref={sectionRef} className="relative z-10">
          <div className="max-w-6xl mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                ref={cardRef}
                key={currentTestimonial.id}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  cardIsInView
                    ? {
                        opacity: 1,
                        y: 0,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 20,
                          duration: 0.8,
                        },
                      }
                    : {}
                }
                whileHover={{
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-3xl p-4 md:p-12 relative overflow-hidden hover:bg-white/15 hover:shadow-3xl transition-all duration-500 ease-out"
              >
                {/* Gradient border at the top of the card */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fbc92d] to-transparent opacity-60"></div>

                <motion.div
                  className="absolute top-2 right-2 md:top-6 md:right-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
                >
                  <div className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-xs font-bold shadow-lg">
                    {currentTestimonial.result}
                  </div>
                </motion.div>

                <motion.div
                  className="flex justify-center mb-3 md:mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3 w-3 md:h-5 md:w-5 fill-[#fbc92d] text-[#fbc92d] mx-0.5 drop-shadow-sm"
                    />
                  ))}
                </motion.div>

                <motion.blockquote
                  className={`${inter.className} text-sm md:text-xl text-white text-center mb-4 md:mb-8 leading-relaxed drop-shadow-sm`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  "{currentTestimonial.content}"
                </motion.blockquote>

                <motion.div
                  className="flex items-center justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <motion.div
                    className="w-8 h-8 md:w-16 md:h-16 rounded-full overflow-hidden mr-2 md:mr-4 ring-1 md:ring-2 ring-white/20"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <img
                      src={currentTestimonial.avatar || "/placeholder.svg"}
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="text-left">
                    <div
                      className={`${spaceGrotesk.className} font-semibold text-white text-sm md:text-lg drop-shadow-sm`}
                    >
                      {currentTestimonial.name}
                    </div>
                    <div className="text-gray-300 text-xs md:text-base">{currentTestimonial.role}</div>
                    <div className="text-[#fbc92d] font-medium text-xs md:text-base drop-shadow-sm">
                      {currentTestimonial.company}
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                className="flex items-center justify-center mt-6 md:mt-8 space-x-3 md:space-x-4"
                initial={{ opacity: 0, y: 20 }}
                animate={cardIsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <motion.button
                  onClick={prevTestimonial}
                  className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300 ease-out"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft className="h-4 w-4 md:h-6 md:w-6 text-white" />
                </motion.button>

                {/* Auto-play control */}
                <motion.button
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                  className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300 ease-out"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isAutoPlay ? (
                    <Pause className="h-3 w-3 md:h-5 md:w-5 text-white" />
                  ) : (
                    <Play className="h-3 w-3 md:h-5 md:w-5 text-white ml-0.5" />
                  )}
                </motion.button>

                <div className="flex flex-col items-center space-y-2">
                  {/* Progress bar */}
                  <div className="w-20 md:w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#fbc92d] to-[#f59e0b] rounded-full"
                      style={{ width: `${progress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>

                  {/* Dots navigation */}
                  <div className="flex space-x-1.5 md:space-x-2">
                    {testimonials.map((_, index) => (
                      <motion.button
                        key={index}
                        onClick={() => {
                          setCurrentIndex(index)
                          setProgress(0)
                        }}
                        className={`w-1.5 h-1.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                          index === currentIndex ? "bg-[#fbc92d] shadow-lg" : "bg-white/30 hover:bg-white/50"
                        }`}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        animate={{
                          scale: index === currentIndex ? 1.25 : 1,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <motion.button
                  onClick={nextTestimonial}
                  className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300 ease-out"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight className="h-4 w-4 md:h-6 md:w-6 text-white" />
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
