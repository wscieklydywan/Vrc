"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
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
  Lock,
  Eye,
  EyeOff,
  Shield,
  Lightbulb,
  LayoutGrid,
  MessageSquare,
} from "lucide-react"
import { submitYummySurvey } from "@/lib/yummy-survey"
import Image from "next/image"
import { Button } from "@/components/ui/button" // Fixed Button import to use shadcn ui button
import { notFound } from "next/navigation"

// Definicja sekcji ankiety
const surveySections = [
  {
    id: 1,
    title: "Sprzedaż i produkty",
    icon: ShoppingCart,
    questions: [
      {
        id: "q1_1",
        question:
          "Jakie jest Twoje top 3 najlepiej sprzedających się pozycji w menu (np. burgery, dodatki, napoje, zestawy)? Czy masz dane ile sztuk sprzedajesz średnio na dzień/tydzień/miesiąc każdej pozycji?",
      },
      { id: "q1_2", question: "Jaki jest średni paragon (wartość zamówienia) dla dostaw, a ile na miejscu w lokalu?" },
      {
        id: "q1_3",
        question:
          "Ile procent sprzedaży to dostawy (np. przez Pyszne.pl, Uber Eats, własną apkę), a ile to wizyty w lokalu?",
      },
      {
        id: "q1_4",
        question:
          "Czy masz dane o marżach na poszczególne produkty (np. który burger daje największy zysk na sztuce, a który jest stratny w promocjach)?",
      },
      {
        id: "q1_5",
        question:
          "Jakie są koszty składników dla top produktów (np. ile kosztuje zrobienie Yumtastic, żeby wiedzieć, ile można zejść z ceny w promocji)?",
      },
      {
        id: "q1_6",
        question: "Czy zauważasz sezonowość lub trendy w sprzedaży (np. więcej wege w piątki, więcej dostaw w deszcz)?",
      },
    ],
  },
  {
    id: 2,
    title: "Godziny i ruch",
    icon: Clock,
    questions: [
      { id: "q2_1", question: "W jakich godzinach masz największy ruch (np. peak lunch 12-14, wieczór 18-21)?" },
      { id: "q2_2", question: "Podaj średnią liczbę zamówień na godzinę w dni robocze vs. weekendy" },
      {
        id: "q2_3",
        question: "Ile średnio zamówień robisz ogółem (dostawy + lokal + apka)? I ile średnio w szczytowych dniach?",
      },
      {
        id: "q2_4",
        question:
          "Jak zmienia się ruch w ciągu miesiąca/roku (np. początek vs. koniec miesiąca, wakacje vs. zima, wpływ wydarzeń lokalnych jak festiwale w Rybniku)?",
      },
      {
        id: "q2_5",
        question:
          "Czy masz dane o czasach przygotowania i dostawy (np. ile minut średnio trwa przygotowanie zamówienia w szczytowym ruchu i dostawa w promieniu 5 km)?",
      },
      { id: "q2_6", question: "Jakie są najsłabsze godziny/dni (np. poniedziałek rano)?" },
    ],
  },
  {
    id: 3,
    title: "Klienci",
    icon: Users,
    questions: [
      {
        id: "q3_1",
        question:
          "Jaka jest demografia Twoich klientów (wiek, płeć, np. 60% faceci 18-35 lat, rodziny, studenci z pobliskich szkół)?",
      },
      {
        id: "q3_2",
        question:
          "Skąd przychodzą nowi klienci (np. z reklam, poleceń, Google Maps, aplikacji dowozowych, przechodnie)?",
      },
      {
        id: "q3_3",
        question:
          "Ile masz stałych klientów / czy prowadzisz bazę stałych klientów (np. powtarzalne zamówienia z tych samych numerów/telefonów/miejsc – procentowo)?",
      },
      {
        id: "q3_4",
        question:
          "Czy zbierasz feedback (np. co klienci chwalą: smak, porcje, dostawa; co narzekają: cena, czekanie, jakość)?",
      },
      {
        id: "q3_5",
        question:
          "Jakie są wzorce zachowań / czy zbierasz dane wzorców zachowań (np. ile % klientów wraca w ciągu tygodnia, ile zamawia w grupach vs. w pojedynkę)?",
      },
      { id: "q3_6", question: "Czy masz dane o churnie (np. ile klientów odpada po pierwszej wizycie i dlaczego)?" },
    ],
  },
  {
    id: 4,
    title: "Marketing i reklamy",
    icon: Megaphone,
    questions: [
      {
        id: "q4_1",
        question:
          "Ile wydajesz miesięcznie na FB Ads (budżet, ile kampanii) i jaki jest zwrot (np. ile zamówień z reklam, koszt na konwersję)?",
      },
      {
        id: "q4_2",
        question:
          "Czy masz raporty z FB Ads / Google Analytics (np. CTR - wskaźnik kliknięć, CPC - koszt kliknięcia, przełożenie na zamówienia) z ostatnich 3-6 miesięcy?",
      },
      {
        id: "q4_3",
        question:
          "Czy masz bazę danych klientów (np. maile, numery, apka users – ile rekordów)? Jeśli tak, jak ją wykorzystujesz (np. SMS promo, ile open rate)?",
      },
      {
        id: "q4_4",
        question:
          "Jak wyglądała Twoja ostatnia akcja marketingowa (np. promocje, eventy, kolaboracje) i jakie były efekty (np. +% ruchu, zysk/strata)?",
      },
      { id: "q4_5", question: "Czy mierzysz źródła ruchu? (Skąd pochodzą klienci - np. z polecenia, FB, Instagram)" },
    ],
  },
  {
    id: 5,
    title: "System i narzędzia",
    icon: Settings,
    questions: [
      { id: "q5_1", question: "Ile zamówień przypada na apkę własną / stronę internetową?" },
      {
        id: "q5_2",
        question:
          "Czy mierzysz konwersje online (np. ile wizyt na stronie kończy się zamówieniem, bounce rate - wejście na stronę i wyjście bez zamówienia)?",
      },
      {
        id: "q5_3",
        question: "Czy system radzi sobie z dużym ruchem (np. czy apka działa stabilnie przy 100 zamówieniach/h)?",
      },
    ],
  },
  {
    id: 6,
    title: "Pracownicy i operacje",
    icon: UserCheck,
    questions: [
      {
        id: "q6_1",
        question:
          "Ile osób pracuje na zmianie w godzinach szczytu (np. kucharze, dostawcy, kelnerzy – ile max zamówień obsłużą bez kolejek)?",
      },
      {
        id: "q6_2",
        question:
          "Jak radzicie sobie z nagłym wzrostem zamówień (np. co jeśli wpadnie 300 zamówień w 2h – macie zapas składników, samochodów dostawczych)?",
      },
      {
        id: "q6_3",
        question: "Czy macie wypracowane jakieś procedury na promocje (np. kto sprawdza kody promocyjne)?",
      },
      {
        id: "q6_4",
        question:
          "Jakie ryzyka widzisz w akcjach marketingowych (np. tłum w lokalu, negatywne opinie od czekania, brak składników)?",
      },
    ],
  },
  {
    id: 7,
    title: "Budżet i finanse",
    icon: DollarSign,
    questions: [
      { id: "q7_1", question: "Ile możesz wydać na jednorazową akcję promocyjną?" },
      {
        id: "q7_2",
        question:
          "Jakie są Twoje oczekiwania co do wskaźnika opłacalności? (np. za wydane 1000zł minimum 3000zł przychodu)",
      },
    ],
  },
  {
    id: 8,
    title: "Cele i konkurencja",
    icon: Target,
    questions: [
      {
        id: "q8_1",
        question: "Jaki jest Twój główny cel na 1-3 miesiące (np. +50% ruchu, +50% przychodu, więcej dostaw)?",
      },
      {
        id: "q8_2",
        question:
          "Kto jest Twoją największą konkurencją w Rybniku (np. Swojski Burger, Miami Burger, McD – co oni robią lepiej, np. szybsze dostawy)?",
      },
      {
        id: "q8_3",
        question:
          "Jakie problemy masz teraz (np. za mało dostaw, pusta sala w tygodniu, wysoki koszt pozyskania klienta)?",
      },
      {
        id: "q8_4",
        question:
          "Czy masz jakieś zakazy/tabu w marketingu (np. nie dajemy gratisów, nie robimy kontrowersyjnych postów)?",
      },
    ],
  },
]

const totalQuestions = surveySections.reduce((acc, section) => acc + section.questions.length, 0)

function FoodDecorations() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Burger icon - top right */}
      <svg
        className="absolute top-20 right-8 w-16 h-16 sm:w-24 sm:h-24 text-amber-500/10"
        viewBox="0 0 64 64"
        fill="currentColor"
      >
        <path d="M8 28h48c2.2 0 4 1.8 4 4s-1.8 4-4 4H8c-2.2 0-4-1.8-4-4s1.8-4 4-4zm0-8c0-11 10.7-16 24-16s24 5 24 16H8zm48 20H8c-1.1 0-2 .9-2 2v2c0 3.3 2.7 6 6 6h40c3.3 0 6-2.7 6-6v-2c0-1.1-.9-2-2-2zm-40-4h32v2H16v-2z" />
      </svg>

      {/* Fries icon - bottom left */}
      <svg
        className="absolute bottom-32 left-6 w-12 h-12 sm:w-20 sm:h-20 text-orange-500/10"
        viewBox="0 0 64 64"
        fill="currentColor"
      >
        <path d="M16 8l4 40h4L20 8h-4zm8 0l2 40h4l2-40h-8zm12 0l-4 40h4l4-40h-4zm8 0l4 40h4L44 8h-4zM12 52c0 2.2 1.8 4 4 4h32c2.2 0 4-1.8 4-4v-2H12v2z" />
      </svg>

      {/* Drink cup - top left */}
      <svg
        className="absolute top-40 left-4 w-10 h-10 sm:w-16 sm:h-16 text-red-500/8"
        viewBox="0 0 64 64"
        fill="currentColor"
      >
        <path d="M18 8h28l-4 48H22L18 8zm-2-4h32c1.1 0 2 .9 2 2s-.9 2-2 2H16c-1.1 0-2-.9-2-2s.9-2 2-2zm10 12h12v4H26v-4z" />
      </svg>

      {/* Small burger - bottom right */}
      <svg
        className="absolute bottom-20 right-12 w-10 h-10 sm:w-14 sm:h-14 text-amber-500/8"
        viewBox="0 0 64 64"
        fill="currentColor"
      >
        <path d="M8 28h48c2.2 0 4 1.8 4 4s-1.8 4-4 4H8c-2.2 0-4-1.8-4-4s1.8-4 4-4zm0-8c0-11 10.7-16 24-16s24 5 24 16H8zm48 20H8c-1.1 0-2 .9-2 2v2c0 3.3 2.7 6 6 6h40c3.3 0 6-2.7 6-6v-2c0-1.1-.9-2-2-2zm-40-4h32v2H16v-2z" />
      </svg>

      {/* Cheese slice - mid left */}
      <svg
        className="absolute top-1/2 left-2 w-8 h-8 sm:w-12 sm:h-12 text-yellow-500/8"
        viewBox="0 0 64 64"
        fill="currentColor"
      >
        <path d="M4 48L60 8v8L4 56v-8zm20-16a4 4 0 100-8 4 4 0 000 8zm16-8a3 3 0 100-6 3 3 0 000 6z" />
      </svg>
    </div>
  )
}

function BackgroundDecor() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/6 w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-orange-500/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-red-500/5 rounded-full blur-3xl" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <FoodDecorations />
    </div>
  )
}

function Header() {
  return (
    <header className="relative z-20 px-4 sm:px-8 py-4 sm:py-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full p-2">
            <Image src="/yummy-logo.png" alt="Yummy" width={100} height={40} className="h-8 sm:h-10 w-auto" />
          </div>
        </div>
        <span className="text-xs sm:text-sm text-neutral-400 bg-neutral-800/50 px-3 py-1.5 rounded-full border border-neutral-700">
          Ankieta biznesowa
        </span>
      </div>
    </header>
  )
}

// Ekran sukcesu
function SuccessScreen() {
  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-3 sm:px-4 relative overflow-hidden">
      <BackgroundDecor />

      <main className="relative z-10 w-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full bg-neutral-900/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-amber-500/20 shadow-2xl shadow-amber-500/10 p-5 sm:p-8 md:p-12 text-center"
        >
          <div className="w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Dziękujemy, Marcin!</h1>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
            Twoje odpowiedzi zostały zapisane. Przeanalizujemy je i wkrótce skontaktujemy się z dedykowaną ofertą dla{" "}
            <span className="text-amber-400 font-semibold">Yummy</span>.
          </p>
        </motion.div>
      </main>
    </div>
  )
}

// Ekran ankiety
function SurveyScreen({
  currentSection,
  setCurrentSection,
  answers,
  handleAnswerChange,
  handleNext,
  handlePrev,
  handleSubmit,
  isSubmitting,
  progressPercent,
  totalQuestions,
  surveySections,
}: {
  currentSection: number
  setCurrentSection: React.Dispatch<React.SetStateAction<number>>
  answers: Record<string, string>
  handleAnswerChange: (questionId: string, value: string) => void
  handleNext: () => void
  handlePrev: () => void
  handleSubmit: () => Promise<void>
  isSubmitting: boolean
  progressPercent: number
  totalQuestions: number
  surveySections: {
    id: number
    title: string
    icon: React.ElementType
    questions: { id: string; question: string }[]
  }[]
}) {
  const currentSectionData = surveySections[currentSection]
  const CurrentIcon = currentSectionData?.icon || ShoppingCart

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col relative overflow-hidden">
      <BackgroundDecor />

      <div className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-800">
        <div className="px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between border-b border-neutral-800/50">
          <div className="flex items-center gap-2">
            <Image src="/yummy-burger-logo.webp" alt="Yummy" width={80} height={40} className="h-10 sm:h-12 w-auto" />
          </div>
          <span className="text-xs sm:text-sm text-neutral-400">Ankieta</span>
        </div>

        <div className="px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-1 sm:mb-1.5">
              <span className="text-xs sm:text-sm font-medium text-neutral-400">
                Sekcja {currentSection + 1} z {surveySections.length}
              </span>
              <span className="text-xs sm:text-sm font-bold text-amber-400">{progressPercent}% ukończone</span>
            </div>
            <div className="h-1.5 sm:h-2 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>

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
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <CurrentIcon className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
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
                    className="bg-neutral-900/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-neutral-800 hover:border-amber-500/30 transition-colors"
                  >
                    <label className="text-neutral-100 font-medium text-sm sm:text-base leading-relaxed mb-2 sm:mb-3 block">
                      <span className="text-amber-500 font-bold mr-1.5 sm:mr-2">{index + 1}.</span>
                      {q.question}
                    </label>
                    <textarea
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      placeholder="Twoja odpowiedź..."
                      className="w-full mt-2 sm:mt-3 min-h-[80px] sm:min-h-[100px] p-3 sm:p-4 bg-neutral-800/50 border border-neutral-700 rounded-lg sm:rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 text-sm sm:text-base text-white placeholder:text-neutral-500 transition-all"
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

                {currentSection < surveySections.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-sm sm:text-base text-white font-semibold shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:scale-105 transition-all"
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

              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-5 sm:mt-8">
                {surveySections.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentSection(idx)
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }}
                    className={`h-2 sm:h-2.5 rounded-full transition-all ${
                      idx === currentSection
                        ? "bg-amber-500 w-6 sm:w-8"
                        : idx < currentSection
                          ? "bg-amber-700 w-2 sm:w-2.5"
                          : "bg-neutral-700 w-2 sm:w-2.5"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

// Ekran powitania po uwierzytelnieniu
function WelcomeScreen({
  onStartSurvey,
  containerRef,
}: {
  onStartSurvey: () => void
  containerRef: React.RefObject<HTMLDivElement>
}) {
  return (
    <div ref={containerRef} className="fixed inset-0 bg-neutral-950 text-white overflow-y-auto overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-orange-500/15 rounded-full blur-3xl" />
      </div>

      <FoodDecorations />

      <div className="relative z-10 min-h-full flex flex-col items-center justify-start px-4 py-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`w-full text-center transition-all duration-300`}
        >
          <div className="flex justify-center mb-6">
            <Image src="/yummy-logo.png" alt="Yummy Logo" width={200} height={80} className="h-20 w-auto" />
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold mb-4">
            Witaj <span className="text-amber-500">Marcin</span>!
          </h1>
          <p className="text-neutral-300 text-base sm:text-lg mb-8 max-w-xl mx-auto">
            Cieszymy się, że chcesz z nami współpracować. Ta ankieta pomoże nam lepiej poznać Twój biznes i przygotować
            spersonalizowaną ofertę.
          </p>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 max-w-md mx-auto">
            <div className="bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-3 sm:p-4">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mx-auto mb-2" />
              <div className="text-xl sm:text-2xl font-bold">15</div>
              <div className="text-neutral-400 text-xs sm:text-sm">minut</div>
            </div>
            <div className="bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-3 sm:p-4">
              <LayoutGrid className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mx-auto mb-2" />
              <div className="text-xl sm:text-2xl font-bold">8</div>
              <div className="text-neutral-400 text-xs sm:text-sm">sekcji</div>
            </div>
            <div className="bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-3 sm:p-4">
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mx-auto mb-2" />
              <div className="text-xl sm:text-2xl font-bold">36</div>
              <div className="text-neutral-400 text-xs sm:text-sm">pytań</div>
            </div>
          </div>

          <p className="text-neutral-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
            Nie musisz odpowiadać na wszystko - pomiń to, czego nie wiesz lub nie chcesz udostępniać.
          </p>

          <div className="flex items-center gap-4 my-8 max-w-xl mx-auto">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
          </div>

          <div className="mb-8 max-w-5xl mx-auto">
            <div className="text-left">
              <div className="mb-6 bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-4 sm:p-6">
                <h3 className="text-amber-500 font-semibold text-base sm:text-lg mb-3">Po co ta ankieta?</h3>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                  Przygotowaliśmy konkretne pytania, które pomogą nam stworzyć ofertę skrojoną pod Twój biznes – czy to
                  pełny marketing, czy sama promocja. Te dane będą super przydatne, bo pozwolą dopasować promocje tak,
                  żeby nie przeciążyć kuchni, zmaksymalizować zyski i uniknąć ryzyka, np. braku składników czy kolejek.
                </p>
              </div>

              <div className="mb-6 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 sm:p-6">
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed">
                  <span className="text-amber-500 font-semibold">Nie musisz odpowiadać na wszystko</span> – jeśli czegoś
                  nie wiesz, nie masz danych lub po prostu nie chcesz dzielić się szczegółami, na luzie napisz "nie mam"
                  lub pomiń. W razie czego, możemy się podpiąć pod Twoje systemy (np. UpMenu, FB Ads, Analytics) i sami
                  zebrać te informacje podczas audytu – to standard, wszystkie dane traktujemy poufnie.
                </p>
              </div>

              <h3 className="text-amber-500 font-semibold text-base sm:text-lg mb-4">
                Dlaczego te dane są ważne? Oto przykłady:
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    icon: ShoppingCart,
                    title: "Sprzedaż i produkty",
                    desc: "Znając top 3 pozycje, marże, koszty i trendy (jak sezonowość), możemy promować te z największym zyskiem, co zwiększy przychody bez nadmiernych zniżek.",
                  },
                  {
                    icon: Clock,
                    title: "Godziny i ruch",
                    desc: "Dane o peak hours, średnich zamówieniach i słabych momentach pozwolą zaplanować timing promo, żeby nie tworzyć chaosu i wykorzystać słabsze sloty.",
                  },
                  {
                    icon: Users,
                    title: "Klienci i zachowania",
                    desc: "Demografia, feedback, wzorce pomogą targetować oferty – np. custom dla rodzin czy studentów, co zmniejszy koszt pozyskania.",
                  },
                  {
                    icon: Target,
                    title: "Marketing i reklamy",
                    desc: "Analiza wydatków na FB Ads, ROI i źródeł ruchu pozwoli zoptymalizować budżet – więcej na skuteczne kanały.",
                  },
                  {
                    icon: Settings,
                    title: "Systemy i narzędzia",
                    desc: "Info o apce, stronie i stabilności pomoże sprawdzić, co poprawić, żeby promo online konwertowało lepiej.",
                  },
                  {
                    icon: Shield,
                    title: "Pracownicy i operacje",
                    desc: "Wiedząc o personelu i procedurach, zaplanujemy akcje skalowalne – bez overtime'u czy negatywnych opinii.",
                  },
                  {
                    icon: DollarSign,
                    title: "Budżet i finanse",
                    desc: "Limity na wydatki i oczekiwania ROI ustawią realistyczne cele, np. minimum 3x zwrot za zainwestowane pieniądze.",
                  },
                  {
                    icon: Lightbulb,
                    title: "Cele i konkurencja",
                    desc: "Twój główny cel, problemy i tabu skierują nas na unikalne pomysły, które wyróżnią Cię od konkurencji.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-amber-500" />
                      </div>
                      <h4 className="text-white font-medium text-sm">{item.title}</h4>
                    </div>
                    <p className="text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button
            onClick={onStartSurvey}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/20 text-sm sm:text-base"
          >
            Rozpocznij ankietę
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

// Ekran hasła
function PasswordScreen({
  password,
  setPassword,
  showPassword,
  setShowPassword,
  passwordError,
  onSubmit,
  passwordInputRef,
}: {
  password: string
  setPassword: React.Dispatch<React.SetStateAction<string>>
  showPassword: boolean
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>
  passwordError: boolean
  onSubmit: (e: React.FormEvent) => void
  passwordInputRef: React.RefObject<HTMLInputElement>
}) {
  return (
    <div className="fixed inset-0 bg-neutral-950 text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/6 w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-orange-500/15 rounded-full blur-3xl" />
      </div>

      <FoodDecorations />

      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 rounded-2xl p-6 sm:p-8">
            <div className="flex justify-center mb-6">
              <Image src="/yummy-logo.png" alt="Yummy Logo" width={120} height={48} className="h-12 w-auto" />
            </div>

            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                <Lock className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-center mb-2">Ankieta chroniona hasłem</h1>
            <p className="text-neutral-400 text-center text-sm sm:text-base mb-6">
              Wprowadź hasło, aby uzyskać dostęp do ankiety
            </p>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="relative">
                <input
                  ref={passwordInputRef}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                  }}
                  placeholder="Wprowadź hasło..."
                  autoFocus
                  className={`w-full px-4 py-3 bg-neutral-800/50 border ${
                    passwordError ? "border-red-500" : "border-neutral-700"
                  } rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 text-sm sm:text-base transition-colors pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {passwordError && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center"
                >
                  Nieprawidłowe hasło. Spróbuj ponownie.
                </motion.p>
              )}

              <Button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/20"
              >
                Odblokuj ankietę
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function YummyPage() {
  const [currentSection, setCurrentSection] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [passwordError, setPasswordError] = useState(false)
  const [showSurvey, setShowSurvey] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const passwordInputRef = useRef<HTMLInputElement>(null)
  const welcomeContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (passwordInputRef.current) {
      passwordInputRef.current.focus()
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (passwordInputRef.current && document.activeElement === passwordInputRef.current) {
        passwordInputRef.current.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }

    window.visualViewport?.addEventListener("resize", handleResize)
    return () => window.visualViewport?.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.step === "survey") {
        setShowSurvey(true)
      } else if (event.state?.step === "welcome") {
        setShowSurvey(false)
      } else if (event.state?.step === "password") {
        setIsAuthenticated(false)
        setShowSurvey(false)
      }
    }

    window.addEventListener("popstate", handlePopState)

    if (!window.history.state) {
      window.history.replaceState({ step: "password" }, "")
    }

    return () => window.removeEventListener("popstate", handlePopState)
  }, [])

  useEffect(() => {
    if (isAuthenticated && !showSurvey) {
      window.history.pushState({ step: "welcome" }, "")
    }
  }, [isAuthenticated, showSurvey])

  useEffect(() => {
    if (showSurvey) {
      window.history.pushState({ step: "survey" }, "")
    }
  }, [showSurvey])

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "yummytime") {
      setIsAuthenticated(true)
      setPasswordError(false)
      setTimeout(() => {
        if (welcomeContainerRef.current) {
          welcomeContainerRef.current.scrollTo({ top: 0, behavior: "instant" })
        }
        window.scrollTo({ top: 0, behavior: "instant" })
      }, 100)
    } else {
      setPasswordError(true)
    }
  }

  const handleStartSurvey = () => {
    setShowSurvey(true)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" })
    }, 50)
  }

  const answeredQuestions = Object.keys(answers).filter((key) => answers[key]?.trim()).length
  const progressPercent = Math.round((answeredQuestions / totalQuestions) * 100)

  // Ekran hasła
  if (!isAuthenticated) {
    return (
      <PasswordScreen
        password={password}
        setPassword={setPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        passwordError={passwordError}
        onSubmit={handlePasswordSubmit}
        passwordInputRef={passwordInputRef}
      />
    )
  }

  // Ekran powitania po uwierzytelnieniu
  if (isAuthenticated && !showSurvey) {
    return <WelcomeScreen onStartSurvey={handleStartSurvey} containerRef={welcomeContainerRef} />
  }

  // Ekran sukcesu
  if (isCompleted) {
    return <SuccessScreen />
  }

  // Ekran ankiety
  if (isAuthenticated && showSurvey) {
    const handleAnswerChange = (questionId: string, value: string) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }))
    }

    const handleNext = () => {
      if (currentSection < surveySections.length - 1) {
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
      setIsSubmitting(true)
      try {
        await submitYummySurvey(answers)
        setIsCompleted(true)
      } catch (error) {
        console.error("Error submitting survey:", error)
        alert("Wystąpił błąd podczas wysyłania ankiety. Spróbuj ponownie.")
      } finally {
        setIsSubmitting(false)
      }
    }

    return (
      <SurveyScreen
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        answers={answers}
        handleAnswerChange={handleAnswerChange}
        handleNext={handleNext}
        handlePrev={handlePrev}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        progressPercent={progressPercent}
        totalQuestions={totalQuestions}
        surveySections={surveySections}
      />
    )
  }

  // Fallback for any unexpected state
  notFound()
}
