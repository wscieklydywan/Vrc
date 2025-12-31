"use client"

import { useEffect, useState } from "react"
import { DotLottieReact } from "@lottiefiles/dotlottie-react"
import { useLanguage } from "@/contexts/language-context"
import { useMobile } from "@/hooks/use-mobile"
import ScrollingLogos from "./scrolling-logos"
import { sampleLogos } from "@/lib/sample-logos"

const words = ["Reklamę", "Marketing", "Innowacje"]

export default function HeroSection() {
  const { t } = useLanguage()
  const isMobile = useMobile()
  const [mounted, setMounted] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [isEntering, setIsEntering] = useState(false)
  const [displayedWord, setDisplayedWord] = useState(words[0])
  const [nextWord, setNextWord] = useState("")
  const [dotAnimating, setDotAnimating] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      // Start exit animation
      setIsAnimating(true)
      setIsExiting(true)
      setDotAnimating(false)

      // Calculate next word index
      const nextIndex = (currentWordIndex + 1) % words.length
      setNextWord(words[nextIndex])

      // After exit completes, start enter animation
      setTimeout(() => {
        setIsExiting(false)
        setIsEntering(true)
        setDisplayedWord(words[nextIndex])
        setCurrentWordIndex(nextIndex)
        setDotAnimating(true)

        // After enter completes, reset animation state
        setTimeout(() => {
          setIsAnimating(false)
          setIsEntering(false)
        }, 250) // Reduced from 350ms to 250ms for faster enter animation
      }, 220) // Reduced from 250ms to 220ms for faster exit animation
    }, 1300) // Increased from 1200ms to 1300ms to slow down the word transitions

    return () => clearInterval(interval)
  }, [currentWordIndex])

  // Ensure we're mounted before using browser APIs
  useEffect(() => {
    setMounted(true)
  }, [])

  // Scroll to top on initial load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const heroStyles = `
  .hero-shape {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 120px;
    z-index: 0;
    pointer-events: none;
  }

  .hero-shape svg {
    display: block;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  @media (max-width: 767px) {
    .hero-shape {
      height: 100px;
    }
  }

  .hero-section {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 0;
    padding-bottom: 0;
    background-color: #f9fafc;
    text-align: center;
    height: 95vh;
    width: 100%;
    margin: 0;
    padding: 0;
    position: relative;
  }
  
  @media (min-width: 768px) {
    .hero-section {
      align-items: center;
      padding-top: 0;
      padding-bottom: 0;
      height: 98vh;
    }
  }
  
  .hero-animation {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: absolute;
    width: 100%;
    margin: 0;
    padding: 0;
    top: 48%; /* Adjusted from 45% to 48% to move content down slightly */
    transform: translateY(-50%); /* Center the content vertically */
  }
  
  @media (min-width: 768px) {
    .hero-animation {
      position: relative;
      top: auto;
      transform: translateY(0);
      margin-top: 20px; /* Added margin to move content down on desktop */
    }
  }
  
  .hero-cat-container {
    display: flex;
    justify-content: center;
    width: 100%;
    transform: translateX(15px); /* Direct shift to the right */
    margin-top: 15px; /* Added margin to move cat down slightly */
  }
  
  @media (min-width: 768px) {
    .hero-cat-container {
      transform: translateX(15px); /* Now matches mobile - shifted right by 15px */
      margin-top: 25px; /* Slightly more margin on desktop */
    }
  }
  
  .hero-cat {
    width: 280px;
    height: 280px;
    margin-bottom: 15px;
  }
  
  @media (min-width: 768px) {
    .hero-cat {
      width: 450px;
      height: 450px;
      margin-bottom: 20px;
    }
  }
  
  .text-section {
    margin-top: 40px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0;
    margin-left: 0;
    margin-right: 0;
  }
  
  @media (min-width: 768px) {
    .text-section {
      margin-top: 60px;
      width: 100%;
    }
  }
  
  .tagline {
    font-size: 0.95rem;
    color: #1b1734; /* Changed from #444 to match the animated text color */
    margin-bottom: 5px;
    font-weight: 500;
    width: 100%;
    line-height: 1.2;
    white-space: nowrap;
    overflow: visible;
    padding: 0;
  }
  
  @media (min-width: 768px) {
    .tagline {
      font-size: 1.4rem;
      margin-bottom: 8px;
      white-space: nowrap;
      line-height: 1.4;
      padding: 0;
    }
  }
  
  .text-wrapper {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: 0;
    padding: 0;
  }
  
  .word-container {
    position: relative;
    width: 100%;
    height: 35px;
    overflow: visible;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
  }
  
  @media (min-width: 768px) {
    .word-container {
      width: 100%;
      height: 50px;
    }
  }
  
  .changing-word {
    position: absolute;
    left: 0;
    right: 0;
    color: #1b1734;
    width: 100%;
    text-align: center;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.2rem; /* Increased from 1.9rem */
    font-weight: 600;
    padding: 0;
    margin: 0;
  }
  
  @media (min-width: 768px) {
    .changing-word {
      font-size: 3.8rem; /* Increased from 3.2rem */
    }
  }
  
  .word-exiting {
    animation: fadeOutDown 0.22s ease-out forwards;
  }
  
  .word-entering {
    animation: fadeInFromTop 0.25s ease-out forwards;
  }
  
  .word-hidden {
    opacity: 0;
    transform: translateY(-10px);
  }
  
  @keyframes fadeOutDown {
    0% {
      opacity: 1;
      transform: translateY(0);
    }
    50% {
      opacity: 0.2;
      transform: translateY(8px);
    }
    100% {
      opacity: 0;
      transform: translateY(12px);
    }
  }
  
  @keyframes fadeInFromTop {
    0% {
      opacity: 0;
      transform: translateY(-10px);
    }
    40% {
      opacity: 0.7;
      transform: translateY(-3px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Falling dot animation - with slightly delayed pop-in */
  .falling-dot-container {
    position: relative;
    width: 100%;
    height: 60px;
    margin-top: 25px;
    overflow: visible;
  }

  .falling-dot {
    position: absolute;
    width: 6px;
    height: 6px;
    background-color: #1b1734;
    border-radius: 50%;
    left: 50%;
    transform: translateX(-50%);
    opacity: 0;
  }

  .falling-dot.animate {
    animation: fallDot 1.2s linear forwards;
  }

  @keyframes fallDot {
    0% {
      top: 0;
      opacity: 0.02;
      transform: translateX(-50%) scale(0.1);
    }
    1% {
      top: 0;
      opacity: 0.04;
      transform: translateX(-50%) scale(0.15);
    }
    2% {
      top: 0;
      opacity: 0.06;
      transform: translateX(-50%) scale(0.2);
    }
    3% {
      top: 0;
      opacity: 0.08;
      transform: translateX(-50%) scale(0.25);
    }
    4% {
      top: 0;
      opacity: 0.1;
      transform: translateX(-50%) scale(0.3);
    }
    5% {
      top: 0;
      opacity: 0.12;
      transform: translateX(-50%) scale(0.35);
    }
    6% {
      top: 0;
      opacity: 0.15;
      transform: translateX(-50%) scale(0.4);
    }
    7% {
      top: 0;
      opacity: 0.18;
      transform: translateX(-50%) scale(0.45);
    }
    8% {
      top: 0;
      opacity: 0.21;
      transform: translateX(-50%) scale(0.5);
    }
    9% {
      top: 0;
      opacity: 0.24;
      transform: translateX(-50%) scale(0.55);
    }
    10% {
      top: 0;
      opacity: 0.27;
      transform: translateX(-50%) scale(0.6);
    }
    11% {
      top: 0;
      opacity: 0.3;
      transform: translateX(-50%) scale(0.65);
    }
    12% {
      top: 0;
      opacity: 0.35;
      transform: translateX(-50%) scale(0.7);
    }
    13% {
      top: 0;
      opacity: 0.4;
      transform: translateX(-50%) scale(0.75);
    }
    14% {
      top: 0;
      opacity: 0.45;
      transform: translateX(-50%) scale(0.8);
    }
    15% {
      top: 0;
      opacity: 0.5;
      transform: translateX(-50%) scale(0.85);
    }
    16% {
      top: 0;
      opacity: 0.55;
      transform: translateX(-50%) scale(0.9);
    }
    17% {
      top: 0;
      opacity: 0.6;
      transform: translateX(-50%) scale(0.95);
    }
    18% {
      top: 0;
      opacity: 0.7;
      transform: translateX(-50%) scale(1.0);
    }
    19% {
      top: 0;
      opacity: 0.8;
      transform: translateX(-50%) scale(1.1);
    }
    20% {
      top: 0;
      opacity: 0.9;
      transform: translateX(-50%) scale(1.2);
    }
    21% {
      top: 0;
      opacity: 0.95;
      transform: translateX(-50%) scale(1.1);
    }
    22% {
      top: 0;
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }
    /* Hold at top */
    42% {
      top: 0;
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }
    /* Start falling and stretching into oval */
    50% {
      top: 12px;
      opacity: 1;
      transform: translateX(-50%) scaleY(1.5) scaleX(0.9);
    }
    /* Maximum stretch in the middle of the fall */
    58% {
      top: 25px;
      opacity: 1;
      transform: translateX(-50%) scaleY(2.2) scaleX(0.8);
    }
    /* Return to circle at the bottom */
    65% {
      top: 37px;
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }
    /* Stay at bottom */
    80% {
      top: 37px;
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }
    /* Quick TV-like shrink effect - now slower */
    85% {
      top: 37px;
      opacity: 1;
      transform: translateX(-50%) scale(0.8);
    }
    90% {
      top: 37px;
      opacity: 0.9;
      transform: translateX(-50%) scale(0.6);
    }
    95% {
      top: 37px;
      opacity: 0.6;
      transform: translateX(-50%) scale(0.3);
    }
    100% {
      top: 37px;
      opacity: 0;
      transform: translateX(-50%) scale(0.1);
    }
  }

  @media (min-width: 768px) {
    .falling-dot-container {
      height: 80px;
      margin-top: 40px;
    }

    .falling-dot {
      width: 7px;
      height: 7px;
    }

    @keyframes fallDot {
      0% {
        top: 0;
        opacity: 0.02;
        transform: translateX(-50%) scale(0.1);
      }
      1% {
        top: 0;
        opacity: 0.04;
        transform: translateX(-50%) scale(0.15);
      }
      2% {
        top: 0;
        opacity: 0.06;
        transform: translateX(-50%) scale(0.2);
      }
      3% {
        top: 0;
        opacity: 0.08;
        transform: translateX(-50%) scale(0.25);
      }
      4% {
        top: 0;
        opacity: 0.1;
        transform: translateX(-50%) scale(0.3);
      }
      5% {
        top: 0;
        opacity: 0.12;
        transform: translateX(-50%) scale(0.35);
      }
      6% {
        top: 0;
        opacity: 0.15;
        transform: translateX(-50%) scale(0.4);
      }
      7% {
        top: 0;
        opacity: 0.18;
        transform: translateX(-50%) scale(0.45);
      }
      8% {
        top: 0;
        opacity: 0.21;
        transform: translateX(-50%) scale(0.5);
      }
      9% {
        top: 0;
        opacity: 0.24;
        transform: translateX(-50%) scale(0.55);
      }
      10% {
        top: 0;
        opacity: 0.27;
        transform: translateX(-50%) scale(0.6);
      }
      11% {
        top: 0;
        opacity: 0.3;
        transform: translateX(-50%) scale(0.65);
      }
      12% {
        top: 0;
        opacity: 0.35;
        transform: translateX(-50%) scale(0.7);
      }
      13% {
        top: 0;
        opacity: 0.4;
        transform: translateX(-50%) scale(0.75);
      }
      14% {
        top: 0;
        opacity: 0.45;
        transform: translateX(-50%) scale(0.8);
      }
      15% {
        top: 0;
        opacity: 0.5;
        transform: translateX(-50%) scale(0.85);
      }
      16% {
        top: 0;
        opacity: 0.55;
        transform: translateX(-50%) scale(0.9);
      }
      17% {
        top: 0;
        opacity: 0.6;
        transform: translateX(-50%) scale(0.95);
      }
      18% {
        top: 0;
        opacity: 0.7;
        transform: translateX(-50%) scale(1.0);
      }
      19% {
        top: 0;
        opacity: 0.8;
        transform: translateX(-50%) scale(1.1);
      }
      20% {
        top: 0;
        opacity: 0.9;
        transform: translateX(-50%) scale(1.2);
      }
      21% {
        top: 0;
        opacity: 0.95;
        transform: translateX(-50%) scale(1.1);
      }
      22% {
        top: 0;
        opacity: 1;
        transform: translateX(-50%) scale(1);
      }
      /* Hold at top */
      42% {
        top: 0;
        opacity: 1;
        transform: translateX(-50%) scale(1);
      }
      /* Start falling and stretching into oval */
      50% {
        top: 15px;
        opacity: 1;
        transform: translateX(-50%) scaleY(1.5) scaleX(0.9);
      }
      /* Maximum stretch in the middle of the fall */
      58% {
        top: 30px;
        opacity: 1;
        transform: translateX(-50%) scaleY(2.2) scaleX(0.8);
      }
      /* Return to circle at the bottom */
      65% {
        top: 44px;
        opacity: 1;
        transform: translateX(-50%) scale(1);
      }
      /* Stay at bottom */
      80% {
        top: 44px;
        opacity: 1;
        transform: translateX(-50%) scale(1);
      }
      /* Quick TV-like shrink effect - now slower */
      85% {
        top: 44px;
        opacity: 1;
        transform: translateX(-50%) scale(0.8);
      }
      90% {
        top: 44px;
        opacity: 0.9;
        transform: translateX(-50%) scale(0.6);
      }
      95% {
        top: 44px;
        opacity: 0.6;
        transform: translateX(-50%) scale(0.3);
      }
      100% {
        top: 44px;
        opacity: 0;
        transform: translateX(-50%) scale(0.1);
      }
    }
  }

  /* Additional breakpoints for consistent positioning on different mobile devices */
  @media (max-width: 380px) {
    .hero-animation {
      top: 48%;
    }
  }

  @media (min-width: 381px) and (max-width: 480px) {
    .hero-animation {
      top: 48%;
    }
  }

  @media (min-width: 481px) and (max-width: 767px) {
    .hero-animation {
      top: 48%;
    }
  }

  /* Logo carousel styles */
  .logo-carousel-container {
    width: 100%;
    margin-top: auto;
    padding-top: 20px;
    padding-bottom: 20px;
    background-color: #f9fafc;
  }

  @media (min-width: 768px) {
    .logo-carousel-container {
      padding-top: 30px;
      padding-bottom: 30px;
    }
  }
`

  function getWordClassName() {
    if (isExiting) return "changing-word word-exiting"
    if (isEntering) return "changing-word word-entering"
    return "changing-word"
  }

  function getDotClassName() {
    return dotAnimating ? "falling-dot animate" : "falling-dot"
  }

  return (
    <section id="hero" className="relative flex flex-col items-center justify-between w-full bg-[#f9fafc]">
      <style jsx>{heroStyles}</style>

      {/* SVG Background Pattern - With subtle animation */}

      <div className="hero-section">
        <div className="hero-animation">
          <div className="hero-cat-container">
            <DotLottieReact
              src="https://lottie.host/a3c20cdb-4a86-4699-b082-dbc8b1e27ff3/FAf2zW7CAz.lottie"
              autoplay
              loop
              className="hero-cat"
            />
          </div>

          <div className="text-section">
            <div className="tagline">Powierz środki w dobre łapy, na...</div>

            <div className="text-wrapper">
              <div className="word-container">
                <span className={getWordClassName()}>{displayedWord}</span>
              </div>
            </div>

            <div className="falling-dot-container">
              <div className={getDotClassName()} key={currentWordIndex} />
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling logos at the bottom of hero section */}
      <div className="logo-carousel-container w-full">
        <div className="text-center mb-6">
          <h3
            className="text-xs md:text-xl font-medium text-gray-700 mb-4 uppercase opacity-60 md:opacity-100"
            style={{ fontFamily: "var(--font-geist)" }}
          >
            <span className="block md:hidden">Dołącz do naszych klientów!</span>
            <span className="hidden md:block">Dołącz do naszych szczęśliwych klientów!</span>
          </h3>
        </div>
        <ScrollingLogos logos={sampleLogos} speed="normal" direction="left" className="max-w-7xl mx-auto px-4" />
      </div>
    </section>
  )
}
