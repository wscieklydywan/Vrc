"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Gamepad2, Play, ArrowRight } from "lucide-react"
import FlappyBird from "@/components/flappy-bird"
import { PromptingIsAllYouNeed } from "@/components/prompting-is-all-you-need"
import ReklamourParticles from "@/components/reklamour-particles"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
}

export default function FunZone() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [showGame, setShowGame] = useState(false)
  const [activeGame, setActiveGame] = useState<"flappy" | "pong" | null>(null)
  const [currentLoadingText, setCurrentLoadingText] = useState("INICJALIZACJA KREATYWNYCH ALGORYTMÓW...")

  const loadingTexts = [
    "INICJALIZACJA KREATYWNYCH ALGORYTMÓW...",
    "ŁADOWANIE ZAAWANSOWANYCH ANIMACJI...",
    "KOMPILACJA ELEMENTÓW INTERAKTYWNYCH...",
    "OPTYMALIZACJA DOŚWIADCZEŃ UŻYTKOWNIKA...",
    "FINALIZACJA MAGII KODU...",
  ]

  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden"
      document.body.style.height = "100vh"
    } else {
      document.body.style.overflow = ""
      document.body.style.height = ""
    }

    return () => {
      document.body.style.overflow = ""
      document.body.style.height = ""
    }
  }, [isLoading])

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)

    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setTimeout(() => {
            setIsLoading(false)
            setTimeout(() => setShowGame(true), 800)
          }, 500)
          return 100
        }
        return prev + 2
      })
    }, 80)

    const textInterval = setInterval(() => {
      setCurrentLoadingText((prev) => {
        const currentIndex = loadingTexts.indexOf(prev)
        return loadingTexts[(currentIndex + 1) % loadingTexts.length]
      })
    }, 1600)

    return () => {
      clearInterval(progressInterval)
      clearInterval(textInterval)
    }
  }, [])

  useEffect(() => {
    if (!isLoading && showGame) {
      let smoother = ScrollSmoother.get()
      if (!smoother) {
        smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 0,
          effects: true,
          normalizeScroll: true,
          wholePixels: true,
        })
      }

      const handleResize = () => {
        const currentSmoother = ScrollSmoother.get()
        if (currentSmoother) {
          currentSmoother.refresh()
        }
        ScrollTrigger.refresh()
      }

      window.addEventListener("resize", handleResize)

      const heroReveal = document.querySelector(".next-level-reveal")
      if (!heroReveal) return

      const heroBox = heroReveal.querySelector(".next-level-reveal__header")
      const heroHeadings = heroReveal.querySelectorAll(".next-level-reveal_split_item")
      const contentEl = heroReveal.querySelector(".next-level-reveal__content")
      const middleText = heroReveal.querySelector(".next-level-reveal_split_middle")

      if (!heroBox || heroHeadings.length < 2 || !contentEl) return

      const heroBoxHeight = heroBox.offsetHeight
      const contentHeight = contentEl.offsetHeight

      gsap
        .timeline({
          scrollTrigger: {
            trigger: heroReveal,
            start: "top top",
            end: `+=${heroBoxHeight > contentHeight ? heroBoxHeight : contentHeight}`,
            scrub: true,
          },
        })
        .fromTo(contentEl, { y: "50%" }, { y: "0%", ease: "none" }, 0.2)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroReveal,
          start: "top top",
          end: `+=${heroBoxHeight > contentHeight ? heroBoxHeight : contentHeight}`,
          scrub: true,
          pin: true,
        },
      })

      tl.fromTo(
        heroBox,
        {
          clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%, 0 50%, 100% 50%, 100% 100%, 0 100%)",
        },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%, 0 100%, 100% 100%, 100% 100%, 0 100%)",
          duration: 1,
          ease: "power4.inOut",
        },
      )

      tl.fromTo(heroHeadings[0], { y: "0%" }, { y: "-15%", ease: "power4.inOut", duration: 1 }, 0)
      tl.fromTo(heroHeadings[1], { y: "0%" }, { y: "15%", ease: "power4.inOut", duration: 1 }, 0)

      if (middleText) {
        tl.fromTo(
          middleText,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, ease: "power4.inOut", duration: 1 },
          0,
        )
      }

      return () => {
        window.removeEventListener("resize", handleResize)
        ScrollTrigger.getAll().forEach((t) => t.kill())
        const currentSmoother = ScrollSmoother.get()
        if (currentSmoother) {
          currentSmoother.kill()
        }
      }
    }
  }, [isLoading, showGame])

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <div className={`bg-black relative ${isLoading ? "h-screen overflow-hidden" : "min-h-screen"}`}>
          <div className="absolute inset-0">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-1 h-1 bg-green-400"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                }}
                animate={{
                  opacity: [0.2, 1, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: particle.delay,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-center h-screen"
              >
                <div className="text-center space-y-12 max-w-md mx-auto px-6">
                  <motion.div
                    className="relative mx-auto w-24 h-24"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <div className="w-full h-full bg-green-400 pixel-loader" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      >
                        <Gamepad2 className="w-8 h-8 text-black" />
                      </motion.div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-6"
                  >
                    <h1 className="text-4xl font-bold text-green-400 font-mono tracking-wider">FUNZONE</h1>
                    <p className="text-sm text-green-300 font-mono tracking-wide">{currentLoadingText}</p>

                    <div className="space-y-3">
                      <div className="w-full bg-gray-800 h-2 border border-green-400">
                        <motion.div
                          className="h-full bg-green-400"
                          initial={{ width: 0 }}
                          animate={{ width: `${loadingProgress}%` }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-green-300 font-mono">
                        <span>ŁADOWANIE...</span>
                        <span>{loadingProgress}%</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <div className="min-h-screen">
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative z-10 pt-32 pb-20"
                >
                  <div className="container mx-auto px-6 text-center mb-16">
                    <motion.div
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className="space-y-8"
                    >
                      <div className="mb-12">
                        <h1 className="text-6xl sm:text-8xl font-bold text-green-400 font-mono tracking-wider mb-4">
                          FUN
                        </h1>
                        <h2 className="text-4xl sm:text-6xl font-bold text-white font-mono tracking-wider">ZONE</h2>
                        <div className="-mt-16">
                          <ReklamourParticles />
                        </div>
                      </div>

                      <div className="relative w-full max-w-4xl mx-auto h-64 sm:h-80 md:h-96 lg:h-[28rem] mb-8">
                        <PromptingIsAllYouNeed />
                      </div>

                      <p className="text-sm sm:text-lg text-gray-300 leading-relaxed font-mono">
                        To tutaj eksperymentujemy z nowymi technologiami, testujemy szalone pomysły i tworzymy
                        interakcje, które później robią furorę w projektach naszych klientów.
                      </p>

                      <p className="text-sm sm:text-lg text-gray-300 leading-relaxed font-mono">
                        <span className="text-green-400">Każdy pixel ma znaczenie.</span> Każda animacja opowiada
                        historię. Każda interakcja buduje emocje.
                      </p>

                      <p className="text-base sm:text-xl text-white font-mono font-bold">
                        Bo w Reklamour nie robimy zwykłych stron – tworzymy cyfrowe doświadczenia.
                      </p>
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {showGame && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="container mx-auto px-6 space-y-16"
                      >
                        <div className="bg-gray-900 border-2 border-green-400 p-6 sm:p-10 max-w-6xl mx-auto">
                          <div className="text-center mb-12">
                            <div className="flex items-center justify-center gap-4 mb-6">
                              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
                              <h3 className="text-2xl sm:text-4xl font-bold text-green-400 font-mono tracking-wider">
                                DEMO: FLAPPY BIRD
                              </h3>
                            </div>

                            <p className="text-sm sm:text-lg text-gray-300 mb-8 max-w-3xl mx-auto font-mono">
                              Kompletna gra w React. Fizyka, dźwięki, animacje, kolizje.
                              <br />
                              Tak podchodzimy do każdego projektu - z dbałością o każdy detal.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                              {[
                                { label: "SILNIK FIZYKI", color: "text-green-400" },
                                { label: "DETEKCJA KOLIZJI", color: "text-green-400" },
                                { label: "EFEKTY DŹWIĘKOWE", color: "text-green-400" },
                                { label: "ANIMACJE SPRITE", color: "text-green-400" },
                              ].map((tech, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.2 + index * 0.1 }}
                                  className="bg-black border border-green-400 p-2 sm:p-4"
                                >
                                  <span className="text-xs font-mono tracking-wide text-green-400">{tech.label}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          <div className="flex justify-center mb-12">
                            <div className="bg-black border-2 border-green-400 p-6">
                              <FlappyBird />
                            </div>
                          </div>

                          <div className="text-center">
                            <p className="text-sm text-green-400 font-mono">
                              Naciśnij SPACJĘ lub kliknij w grę aby skoczyć
                            </p>
                          </div>
                        </div>

                        <div className="text-center pt-10">
                          <p className="text-sm sm:text-lg text-gray-300 mb-8 max-w-3xl mx-auto font-mono">
                            Każdy projekt = maksymalna dbałość o detale + najnowsze technologie + niezapomniane
                            doświadczenia
                          </p>

                          <motion.a
                            href="/kontakt"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-3 bg-green-400 text-black px-6 sm:px-10 py-3 sm:py-4 font-bold text-base sm:text-lg font-mono tracking-wide transition-all duration-300 hover:bg-black hover:text-green-400 border-2 border-green-400"
                          >
                            ROZPOCZNIJ PROJEKT
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                          </motion.a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {showGame && (
                  <section className="next-level-reveal bg-white relative min-h-screen">
                    <div className="next-level-reveal__header bg-black text-white flex items-center justify-center min-h-screen relative z-10">
                      <div className="next-level-reveal_split flex flex-col items-center justify-center relative w-full">
                        <div className="next-level-reveal_split_item flex flex-col items-center justify-center w-full h-full min-h-screen text-[clamp(3.125rem,12.61vw+-0.138rem,15.625rem)] leading-[clamp(4.688rem,15.763vw+0.609rem,20.313rem)] font-black relative z-20">
                          <h1 className="m-0">NEXT LEVEL</h1>
                        </div>
                        <div className="next-level-reveal_split_item flex flex-col items-center justify-center w-full h-full min-h-screen text-[clamp(3.125rem,12.61vw+-0.138rem,15.625rem)] leading-[clamp(4.688rem,15.763vw+0.609rem,20.313rem)] font-black absolute left-0 top-0 z-10">
                          <h1 className="m-0">NEXT LEVEL</h1>
                        </div>
                        <div className="next-level-reveal_split_middle absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] text-[clamp(1.5rem,4vw,3rem)] font-semibold text-white opacity-0 pointer-events-none text-center whitespace-nowrap bg-black/90 px-4 py-2 rounded">
                          <span>PORTFOLIO</span>
                        </div>
                      </div>
                    </div>
                    <div className="next-level-reveal__content text-black flex justify-center p-0 relative bg-white min-h-screen">
                      <div className="next-level-reveal__content-inner max-w-[31.25rem] relative pt-32">
                        <div className="text-center space-y-8">
                          <div className="mb-8">
                            <h2 className="text-4xl font-bold text-black font-mono mb-4">SEKCJA W PRZYGOTOWANIU</h2>
                            <div className="w-24 h-1 bg-black mx-auto"></div>
                          </div>

                          <p className="text-lg text-gray-700 leading-relaxed">
                            Pracujemy nad czymś wyjątkowym. Ta sekcja będzie zawierać nasze najnowsze eksperymenty,
                            interaktywne doświadczenia i przełomowe rozwiązania technologiczne.
                          </p>

                          <div className="bg-gray-100 border-l-4 border-black p-6">
                            <p className="text-sm font-mono text-gray-600">
                              // Już wkrótce: zaawansowane animacje, interaktywne komponenty i więcej gier
                            </p>
                          </div>

                          <p className="text-base text-gray-600 pb-32">
                            Śledź nasze postępy i bądź pierwszym, który doświadczy nowych możliwości.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>
                )}
              </div>
            )}
          </AnimatePresence>

          <style jsx>{`
            .next-level-reveal_split_item:nth-child(1) {
              -webkit-clip-path: inset(0 0 calc(50% - 1px) 0);
              clip-path: inset(0 0 calc(50% - 1px) 0);
            }

            .next-level-reveal_split_item:nth-child(2) {
              -webkit-clip-path: inset(calc(50% - 1px) 0 0 0);
              clip-path: inset(calc(50% - 1px) 0 0 0);
            }
          `}</style>
        </div>
      </div>
    </div>
  )
}
