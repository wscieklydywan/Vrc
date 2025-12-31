"use client"

import { useRef, useEffect, useState } from "react"
import { motion } from "framer-motion"
import Autoplay from "embla-carousel-autoplay"
import Carousel from "./carousel"

interface Partner {
  name: string
  logo: string
}

interface PartnersCarouselProps {
  partners: Partner[]
}

export default function PartnersCarousel({ partners }: PartnersCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [plugin, setPlugin] = useState<Autoplay | null>(null)

  useEffect(() => {
    // Create autoplay plugin with desired options
    setPlugin(
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    )
  }, [])

  // Duplicate partners to create a seamless loop
  const duplicatedPartners = [...partners, ...partners]

  return (
    <section ref={containerRef} id="partners" className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12 text-[#111827]"
        >
          Firmy, z którymi <span className="text-[#0B0F1A]">współpracowaliśmy</span>
        </motion.h2>

        <div className="relative w-full max-w-5xl mx-auto overflow-hidden">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={plugin ? [plugin] : []}
            className="w-full"
          >
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="embla__slide flex-[0_0_auto] relative min-w-0 transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110"
              >
                <img
                  src={partner.logo || "/placeholder.svg?height=60&width=120"}
                  alt={partner.name}
                  className="h-16 w-auto object-contain"
                />
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      {/* <style jsx>{`
        .partners-track {
          animation: scroll 30s linear infinite;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 2));
          }
        }

        .partners-track:hover {
          animation-play-state: paused;
        }
      `}</style> */}
    </section>
  )
}
