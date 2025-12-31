"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import "./hero-animation-improved.css"

// Dynamically import the Lottie Player with SSR disabled
const LottiePlayer = dynamic(() => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player), {
  ssr: false,
  loading: () => <div className="cat-placeholder" aria-label="Loading animation"></div>,
})

const words = ["kampanie", "strategie", "reklamy", "marki", "historie"]

export default function HeroAnimationImproved() {
  const [currentWord, setCurrentWord] = useState(0)
  const [isMounted, setIsMounted] = useState(false)
  const wordRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    setIsMounted(true)

    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (wordRef.current) {
      wordRef.current.textContent = words[currentWord]
    }
  }, [currentWord])

  return (
    <section className="hero">
      <div className="cat-wrapper">
        {isMounted && <LottiePlayer autoplay loop src="/animations/kot-z-kasa.json" className="cat-animation" />}
      </div>

      <div className="text-wrapper">
        <span className="static-text">Tworzymy&nbsp;</span>
        <span className="animated-word" ref={wordRef}>
          {words[0]}
        </span>
        {isMounted && <div className="dot" />}
      </div>
    </section>
  )
}
