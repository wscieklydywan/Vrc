"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Search, CheckCircle2, TrendingUp, Globe, ArrowRight } from "lucide-react"
import { performSEOAudit, type SEOAuditResult } from "@/app/actions/seo-audit"
import { motion, useInView } from "framer-motion"

export default function SEOAuditSection() {
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<SEOAuditResult | null>(null)
  const [error, setError] = useState("")

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  const inputRef = useRef<HTMLInputElement>(null)
  const submitButtonRef = useRef<HTMLButtonElement>(null)

  const handleInputFocus = () => {
    setTimeout(() => {
      if (submitButtonRef.current) {
        submitButtonRef.current.scrollIntoView({
          behavior: "smooth",
          block: "end",
        })
      }
    }, 500)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    setIsAnalyzing(true)
    setError("")
    setResult(null)

    try {
      const response = await performSEOAudit(url.trim())

      if (response.success && response.data) {
        const encodedData = encodeURIComponent(JSON.stringify(response.data))
        window.location.href = `/seo-audit?data=${encodedData}`
      } else {
        setError(response.error || "Wystąpił błąd podczas analizy")
      }
    } catch (err) {
      setError("Wystąpił nieoczekiwany błąd")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const benefits = [
    {
      title: "Widoczność w Google",
      description: "Sprawdzamy jak Twoja strona wypada w wynikach wyszukiwania",
    },
    {
      title: "Błędy techniczne",
      description: "Wykrywamy problemy z kodem blokujące indeksowanie",
    },
    {
      title: "Szybkość ładowania",
      description: "Analizujemy wydajność wpływającą na pozycje",
    },
    {
      title: "Optymalizacja treści",
      description: "Sprawdzamy meta tagi, nagłówki i strukturę",
    },
  ]

  return (
    <section id="seo-audit" className="py-16 md:py-24 lg:py-32 bg-slate-900 relative overflow-hidden">
      {/* Tło z efektami */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-900" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Dwukolumnowy układ */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Lewa kolumna - tekst */}
            <div className="text-center lg:text-left">
              <motion.div
                className="inline-flex items-center justify-center lg:justify-start mb-6"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full">
                  <TrendingUp className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-yellow-500">Darmowe narzędzie</span>
                </div>
              </motion.div>

              <motion.h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Audyt{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  SEO
                </span>
              </motion.h2>

              <motion.p
                className="text-base md:text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Sprawdź widoczność swojej strony w wyszukiwarkach i otrzymaj konkretne wskazówki do poprawy pozycji w
                Google.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-2 gap-4 mb-8"
              >
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    className="text-left"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="flex-shrink-0 mt-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-white leading-tight">{benefit.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{benefit.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Analiza w 30 sekund</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>50+ punktów kontrolnych</span>
                </div>
              </motion.div>
            </div>

            {/* Prawa kolumna - formularz */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-yellow-500/20 rounded-2xl blur-xl opacity-50" />

                <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 md:p-8">
                  <div className="text-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-yellow-500/20">
                      <Search className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Sprawdź swoją stronę</h3>
                    <p className="text-sm text-slate-400">Wpisz adres URL i rozpocznij analizę</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Globe className="h-5 w-5 text-slate-500" />
                      </div>
                      <Input
                        ref={inputRef}
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onFocus={handleInputFocus}
                        placeholder="https://twoja-strona.pl"
                        className="w-full h-14 pl-12 pr-4 text-base bg-slate-900/50 border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200"
                        disabled={isAnalyzing}
                        required
                      />
                    </div>

                    <Button
                      ref={submitButtonRef}
                      type="submit"
                      disabled={isAnalyzing || !url.trim()}
                      className="w-full h-14 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white text-base font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/30 disabled:opacity-50 disabled:shadow-none group"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          <span>Analizuję stronę...</span>
                        </>
                      ) : (
                        <>
                          <span>Rozpocznij analizę</span>
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center"
                      >
                        {error}
                      </motion.div>
                    )}
                  </form>

                  {/* Informacja na dole */}
                  <p className="text-xs text-slate-500 text-center mt-6">
                    Bezpłatna analiza • Bez rejestracji • Wyniki w PDF
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
