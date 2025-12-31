"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import "./hero-animation-lottie.css"

// Dynamically import the DotLottieReact component with SSR disabled
const DotLottieReact = dynamic(() => import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact), {
  ssr: false,
  loading: () => <div className="hero-cat-placeholder" aria-label="Loading animation"></div>,
})

const words = ["kreacje", "strategie", "branding", "kampanie", "pomysły", "content", "efekty"]

export default function HeroAnimationLottie() {
  const [index, setIndex] = useState(0)
  const [isMounted, setIsMounted] = useState(false)
  const [animationError, setAnimationError] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero">
      {isMounted && (
        <div className="cat-wrapper">
          <DotLottieReact
            src="https://lottie.host/embed/a0c1d2e3-f4g5-h6i7-j8k9-l0m1n2o3p4q5/animation.json"
            loop
            autoplay
            onError={(error) => {
              console.error("Lottie animation failed to load:", error)
              setAnimationError(true)
            }}
          />
        </div>
      )}

      {animationError && (
        <div className="hero-cat-placeholder">
          <div className="w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse flex items-center justify-center">
            <span className="text-white text-4xl">🎨</span>
          </div>
        </div>
      )}

      <div className="text-wrapper">
        <h1 className="hero-text">
          Tworzymy{" "}
          <span key={index} className="changing-word">
            {words[index]}
          </span>
        </h1>
        <div className="dot" key={index}></div>
      </div>
    </section>
  )
}
