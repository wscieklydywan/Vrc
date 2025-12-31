"use client"

import { motion } from "framer-motion"
import { Palette, Lightbulb, BarChart3, Users, Sparkles } from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"

export default function WhyReklamourSection() {
  const isMobile = useMobile()

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  }

  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  }

  // Content for the blocks
  const blocks = [
    {
      icon: <Palette className="h-6 w-6 text-[#7a3aba]" />,
      title: "Kreatywność z sensem",
      description: "Nie rzucamy brokatem na oślep. Tworzymy rzeczy, które działają.",
      color: "bg-purple-50",
      borderColor: "border-purple-200",
      hoverColor: "group-hover:border-[#7a3aba]",
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-[#4338ca]" />,
      title: "Technologia w tle",
      description: "Automatyzujemy to, co nudne, by skupić się na tym, co twórcze.",
      color: "bg-indigo-50",
      borderColor: "border-indigo-200",
      hoverColor: "group-hover:border-[#4338ca]",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-[#8b5cf6]" />,
      title: "Strategia > chaos",
      description: "Każdy projekt ma swój plan, nie tylko ładną twarz.",
      color: "bg-violet-50",
      borderColor: "border-violet-200",
      hoverColor: "group-hover:border-[#8b5cf6]",
    },
    {
      icon: <Users className="h-6 w-6 text-[#ec4899]" />,
      title: "Relacje, nie zlecenia",
      description: "Współpracujemy, nie tylko realizujemy. Zawsze po ludzku.",
      color: "bg-pink-50",
      borderColor: "border-pink-200",
      hoverColor: "group-hover:border-[#ec4899]",
    },
  ]

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[#fdfcff]">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="1" fill="#7a3aba" />
            <circle cx="40" cy="40" r="1" fill="#7a3aba" />
            <circle cx="60" cy="60" r="1" fill="#7a3aba" />
            <circle cx="80" cy="80" r="1" fill="#7a3aba" />
            <circle cx="30" cy="70" r="1" fill="#7a3aba" />
            <circle cx="70" cy="30" r="1" fill="#7a3aba" />
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 rotate-180">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="1" fill="#7a3aba" />
            <circle cx="40" cy="40" r="1" fill="#7a3aba" />
            <circle cx="60" cy="60" r="1" fill="#7a3aba" />
            <circle cx="80" cy="80" r="1" fill="#7a3aba" />
            <circle cx="30" cy="70" r="1" fill="#7a3aba" />
            <circle cx="70" cy="30" r="1" fill="#7a3aba" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">Dlaczego Reklamour?</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Nie jesteśmy dla każdego. I dobrze. Ale jeśli doceniasz jakość, detale i myślenie – to może być to.
          </p>
        </motion.div>

        {/* Blocks grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {blocks.map((block, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`${block.color} rounded-2xl p-6 border ${block.borderColor} group transition-all duration-300 hover:shadow-lg relative overflow-hidden`}
              whileHover={{ y: -5 }}
            >
              {/* Animated border on hover */}
              <div
                className={`absolute inset-0 border-2 border-transparent rounded-2xl transition-colors duration-300 ${block.hoverColor}`}
              ></div>

              <div className="flex flex-col items-center text-center">
                <div className={`p-3 rounded-full mb-4 ${block.color} border ${block.borderColor}`}>{block.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{block.title}</h3>
                <p className="text-gray-600">{block.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote/tagline */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-2xl md:text-3xl font-medium">
            Nie robimy reklamy. Robimy{" "}
            <span className="relative inline-block">
              <span className="font-handwriting text-[#7a3aba] text-3xl md:text-4xl">Reklamour</span>
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                height="6"
                viewBox="0 0 100 6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.path
                  d="M0,3 Q25,0 50,3 T100,3"
                  fill="none"
                  stroke="#7a3aba"
                  strokeWidth="2"
                  variants={lineVariants}
                />
              </motion.svg>
            </span>
            <Sparkles className="inline-block ml-2 h-5 w-5 text-[#7a3aba]" />
          </p>
        </motion.div>

        <h3 className="text-2xl font-bold mb-4 text-center">widzisz tu coś dla siebie?</h3>
        <div className="text-center">
          <Button className="mt-6 text-sm px-4 py-2 md:text-lg md:px-6 md:py-3">zrób reklamour</Button>
        </div>

        {/* Decorative line */}
        <div className="relative">
          <motion.div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7a3aba]/30 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          ></motion.div>
        </div>
      </div>

      {/* CSS for font styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&display=swap');
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
        
        .font-handwriting {
          font-family: 'Caveat', cursive;
        }
      `}</style>
    </section>
  )
}
