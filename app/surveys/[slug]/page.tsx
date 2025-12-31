"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  ArrowLeft,
  ShoppingCart,
  Clock,
  Users,
  Megaphone,
  Settings,
  UserCheck,
  Target,
  CheckCircle2,
  Loader2,
  DollarSign,
  HelpCircle,
} from "lucide-react"
import { getSurveyConfig, submitSurveyResponse } from "@/lib/survey-db"
import type { SurveyConfig } from "@/lib/survey-config"
import Image from "next/image"

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  ShoppingCart,
  Clock,
  Users,
  Megaphone,
  Settings,
  UserCheck,
  Target,
  DollarSign,
  HelpCircle,
}

function BackgroundDecor({ primaryColor = "#f59e0b" }: { primaryColor?: string }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: primaryColor }}
      />
      <div
        className="absolute bottom-1/3 right-1/6 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full blur-3xl opacity-15"
        style={{ backgroundColor: primaryColor }}
      />
      <div
        className="absolute top-1/2 left-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full blur-3xl opacity-5"
        style={{ backgroundColor: primaryColor }}
      />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  )
}

function SuccessScreen({ companyName, primaryColor }: { companyName: string; primaryColor: string }) {
  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-3 sm:px-4 relative overflow-hidden">
      <BackgroundDecor primaryColor={primaryColor} />

      <main className="relative z-10 w-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full bg-neutral-900/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl border shadow-2xl p-5 sm:p-8 md:p-12 text-center"
          style={{
            borderColor: `${primaryColor}33`,
            boxShadow: `0 0 40px ${primaryColor}1A`,
          }}
        >
          <div
            className="w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg"
            style={{ boxShadow: `0 10px 30px ${primaryColor}4D` }}
          >
            <CheckCircle2 className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Dziękujemy!</h1>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
            Twoje odpowiedzi zostały zapisane. Przeanalizujemy je i wkrótce skontaktujemy się z dedykowaną ofertą dla{" "}
            <span className="font-semibold" style={{ color: primaryColor }}>
              {companyName}
            </span>
            .
          </p>
        </motion.div>
      </main>
    </div>
  )
}

export default function DynamicSurveyPage() {
  const params = useParams()
  const slug = params.slug as string

  const [surveyConfig, setSurveyConfig] = useState<SurveyConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  const [currentSection, setCurrentSection] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load survey config
  useEffect(() => {
    async function loadSurvey() {
      setLoading(true)
      const config = await getSurveyConfig(slug)

      if (!config) {
        setNotFound(true)
      } else {
        setSurveyConfig(config)
      }

      setLoading(false)
    }

    loadSurvey()
  }, [slug])

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleNext = () => {
    if (surveyConfig && currentSection < surveyConfig.sections.length - 1) {
      setCurrentSection((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handlePrev = () => {
    if (currentSection > 0) {
      setCurrentSection((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleSubmit = async () => {
    if (!surveyConfig) return

    setIsSubmitting(true)

    const success = await submitSurveyResponse(surveyConfig.slug, surveyConfig.companyName, answers)

    if (success) {
      setSubmitted(true)
    } else {
      alert("Wystąpił błąd podczas wysyłania ankiety. Spróbuj ponownie.")
    }

    setIsSubmitting(false)
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    )
  }

  // Not found state
  if (notFound || !surveyConfig) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Ankieta nie znaleziona</h1>
          <p className="text-neutral-400">Sprawdź czy link jest prawidłowy.</p>
        </div>
      </div>
    )
  }

  const primaryColor = surveyConfig.primaryColor || "#f59e0b"
  const totalQuestions = surveyConfig.sections.reduce((acc, section) => acc + section.questions.length, 0)
  const answeredQuestions = Object.keys(answers).length
  const progressPercent = Math.round((answeredQuestions / totalQuestions) * 100)

  // Success screen
  if (submitted) {
    return <SuccessScreen companyName={surveyConfig.companyName} primaryColor={primaryColor} />
  }

  const currentSectionData = surveyConfig.sections[currentSection]
  const IconComponent = iconMap[currentSectionData?.icon] || HelpCircle

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col relative overflow-hidden">
      <BackgroundDecor primaryColor={primaryColor} />

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-800">
        <div className="px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between border-b border-neutral-800/50">
          <div className="flex items-center gap-2">
            {surveyConfig.logoUrl ? (
              <Image
                src={surveyConfig.logoUrl || "/placeholder.svg"}
                alt={surveyConfig.companyName}
                width={120}
                height={48}
                className="h-10 sm:h-12 w-auto"
              />
            ) : (
              <span className="text-xl sm:text-2xl font-bold text-white">{surveyConfig.companyName}</span>
            )}
          </div>
          <span className="text-xs sm:text-sm text-neutral-400">Ankieta</span>
        </div>

        <div className="px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-1 sm:mb-1.5">
              <span className="text-xs sm:text-sm font-medium text-neutral-400">
                Sekcja {currentSection + 1} z {surveyConfig.sections.length}
              </span>
              <span className="text-xs sm:text-sm font-bold" style={{ color: primaryColor }}>
                {progressPercent}% ukończone
              </span>
            </div>
            <div className="h-1.5 sm:h-2 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: primaryColor }}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 px-3 sm:px-6 py-5 sm:py-8 relative z-10 pt-32 sm:pt-36">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-8">
                <div
                  className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}CC 100%)`,
                    boxShadow: `0 10px 30px ${primaryColor}4D`,
                  }}
                >
                  <IconComponent className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-2xl font-bold text-white">{currentSectionData.title}</h2>
                  <p className="text-xs sm:text-sm text-neutral-400">
                    {currentSectionData.questions.length} pytań w tej sekcji
                  </p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {currentSectionData.questions.map((q, index) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-neutral-900/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-neutral-800 hover:border-opacity-30 transition-colors"
                    style={{
                      borderColor: answers[q.id] ? `${primaryColor}4D` : undefined,
                    }}
                  >
                    <label className="text-neutral-100 font-medium text-sm sm:text-base leading-relaxed mb-2 sm:mb-3 block">
                      <span className="font-bold mr-1.5 sm:mr-2" style={{ color: primaryColor }}>
                        {index + 1}.
                      </span>
                      {q.question}
                      {q.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    <textarea
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      placeholder="Twoja odpowiedź..."
                      className="w-full mt-2 sm:mt-3 min-h-[80px] sm:min-h-[100px] p-3 sm:p-4 bg-neutral-800/50 border border-neutral-700 rounded-lg sm:rounded-xl resize-none focus:outline-none focus:ring-2 focus:border-opacity-50 text-sm sm:text-base text-white placeholder:text-neutral-500 transition-all"
                      style={{
                        focusRingColor: `${primaryColor}80`,
                        focusBorderColor: `${primaryColor}80`,
                      }}
                    />
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6 sm:mt-10 pt-4 sm:pt-6 border-t border-neutral-800">
                <button
                  onClick={handlePrev}
                  disabled={currentSection === 0}
                  className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border-2 border-neutral-700 text-sm sm:text-base text-neutral-300 font-medium hover:bg-neutral-800 hover:border-neutral-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Wstecz
                </button>

                {currentSection < surveyConfig.sections.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                    style={{
                      background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}CC 100%)`,
                      boxShadow: `0 10px 30px ${primaryColor}4D`,
                    }}
                  >
                    Dalej
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex items-center gap-1.5 sm:gap-2 px-5 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 text-sm sm:text-base text-white font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                        Wysyłanie...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Wyślij ankietę
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
