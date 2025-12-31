"use client"

import { useEffect, useRef } from "react"

export default function HeroGradient() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    // Animation loop
    function animate() {
      if (!ctx || !canvas) return

      // Create gradient - dark navy to slightly lighter navy
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, "#111322") // Darker navy
      gradient.addColorStop(0.5, "#1B1F3B") // Medium navy
      gradient.addColorStop(1, "#2C2F48") // Slightly lighter navy

      // Fill background
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add subtle animated particles
      const time = Date.now() * 0.0005
      for (let i = 0; i < 30; i++) {
        const angle = time * 0.2 + (i * Math.PI * 2) / 30
        const x = canvas.width / 2 + Math.cos(angle) * (canvas.width * 0.3 * Math.sin(time * 0.1))
        const y = canvas.height / 2 + Math.sin(angle) * (canvas.height * 0.3 * Math.sin(time * 0.1))
        const size = 1 + Math.sin(time + i) * 0.5
        const opacity = 0.05 + Math.sin(time + i) * 0.03

        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}
