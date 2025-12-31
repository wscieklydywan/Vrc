"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { useIsMobile } from "@/hooks/use-mobile"

interface LogoCarouselProps {
  className?: string
  autoplayOptions?: {
    delay?: number
    stopOnInteraction?: boolean
    stopOnMouseEnter?: boolean
  }
}

export function LogoCarousel({
  className = "",
  autoplayOptions = {
    delay: 3000,
    stopOnInteraction: false,
    stopOnMouseEnter: false,
  },
}: LogoCarouselProps) {
  const isMobile = useIsMobile()
  const scrollRef = useRef<HTMLDivElement>(null)

  // Define the logos array
  const logos = [
    { src: "/images/logos/speedgo-logistics.png", alt: "SpeedGo Logistics" },
    { src: "/images/logos/quantumhair.png", alt: "QuantumHair" },
    { src: "/images/logos/kk-import.png", alt: "KK Import" },
    { src: "/images/logos/club14.png", alt: "Club 14" },
    { src: "/images/logos/burger-cafe.png", alt: "Burger Cafe" },
  ]

  // Create a duplicated array of logos for seamless scrolling
  const duplicatedLogos = [...logos, ...logos]

  useEffect(() => {
    const scrollSpeed = 0.5 // pixels per frame - lower is slower
    let animationFrameId: number
    let lastTimestamp: number

    const scroll = (timestamp: number) => {
      if (!scrollRef.current) return

      if (!lastTimestamp) lastTimestamp = timestamp
      const elapsed = timestamp - lastTimestamp

      // Calculate how much to scroll based on elapsed time
      const scrollAmount = (scrollSpeed * elapsed) / 16 // normalize to 60fps

      scrollRef.current.scrollLeft += scrollAmount

      // Reset scroll position when we've scrolled through the first set of logos
      // This creates the infinite scroll effect
      if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
        scrollRef.current.scrollLeft = 0
      }

      lastTimestamp = timestamp
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div
        ref={scrollRef}
        className="flex items-center whitespace-nowrap overflow-x-hidden"
        style={{ scrollBehavior: "auto" }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={index}
            className="inline-flex items-center justify-center px-4"
            style={{
              minWidth: isMobile ? "33.333%" : "16.666%",
            }}
          >
            <div className="p-2 h-16 flex items-center justify-center">
              <Image
                src={logo.src || "/placeholder.svg"}
                alt={logo.alt}
                width={90}
                height={45}
                className="object-contain max-h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 filter brightness-75 contrast-125"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
