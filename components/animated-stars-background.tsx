"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface AnimatedStarsBackgroundProps {
  baseColor?: string
  secondaryColor?: string
  starColor?: string
  starCount?: number
  starOpacity?: number
  className?: string
}

export default function AnimatedStarsBackground({
  baseColor = "#071230", // Changed to match main hero dark navy
  secondaryColor = "#0C235A", // Changed to match main hero navy
  starColor = "#ffffff",
  starCount = 80,
  starOpacity = 0.4,
  className = "",
}: AnimatedStarsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Ustawienie rozmiaru canvas
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = canvas.parentElement?.offsetHeight || 400
      drawStars()
    }

    // Tworzenie gwiazd
    const stars: { x: number; y: number; radius: number; opacity: number; speed: number }[] = []

    const createStars = () => {
      stars.length = 0
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.2, // Mniejszy rozmiar gwiazd
          opacity: Math.random() * 0.3 + 0.1, // Niższa przezroczystość
          speed: Math.random() * 0.03 + 0.005, // Wolniejszy ruch
        })
      }
    }

    // Rysowanie gwiazd
    const drawStars = () => {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * starOpacity})`
        ctx.fill()

        // Subtelniejsze migotanie
        star.opacity += Math.random() * 0.01 - 0.005
        star.opacity = Math.max(0.1, Math.min(0.4, star.opacity))

        // Poruszanie gwiazd
        star.y -= star.speed
        if (star.y < -5) {
          star.y = canvas.height + 5
          star.x = Math.random() * canvas.width
        }
      })
    }

    // Animacja
    let animationId: number
    const animate = () => {
      drawStars()
      animationId = requestAnimationFrame(animate)
    }

    // Inicjalizacja
    handleResize()
    window.addEventListener("resize", handleResize)
    createStars()
    animate()

    // Czyszczenie
    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [starCount, starOpacity])

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: `linear-gradient(135deg, ${baseColor} 0%, ${secondaryColor} 50%, ${baseColor} 100%)`,
          backgroundSize: "400% 400%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 z-10" style={{ mixBlendMode: "screen", opacity: 0.5 }} />
    </div>
  )
}
