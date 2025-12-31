"use client"

import { useEffect, useRef, useState } from "react"
import { DotLottieReact } from "@lottiefiles/dotlottie-react"
import "./hero-animation-vertical.css"

// The file will be added manually by the user
// Path is relative to the public directory
const catAnimationPath = "/animacjakot.lottie"

const words = ["kampanie", "strategie", "reklamy", "marki", "opowieści"]

export default function HeroAnimationVertical() {
  const [isMounted, setIsMounted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const wordListRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % words.length
      setCurrentIndex(nextIndex)

      if (wordListRef.current) {
        wordListRef.current.style.transform = `translateY(-${nextIndex * 40}px)`
      }
    }, 1500)

    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <section className="hero-vertical">
      <div className="cat-wrapper-vertical">{isMounted && <DotLottieReact src={catAnimationPath} autoplay loop />}</div>

      <div className="text-wrapper-vertical">
        <span className="static-text-vertical">Tworzymy&nbsp;</span>
        <div className="words-container-vertical">
          <div className="words-list-vertical" ref={wordListRef}>
            {words.map((word, index) => (
              <span key={index}>{word}</span>
            ))}
          </div>
        </div>
        {isMounted && <div className="dot-vertical" />}
      </div>
    </section>
  )
}
