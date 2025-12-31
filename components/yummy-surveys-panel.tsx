"use client"

import { useEffect, useState } from "react"
import { db } from "@/lib/firebase"
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore"
import { ArrowLeft, ClipboardList, Trash2, ChevronDown, ChevronUp, Calendar, Clock, Download } from "lucide-react"

interface SurveyResponse {
  id: string
  answers: Record<string, string>
  completedAt: any
}

const questionLabels: Record<string, string> = {
  // Sekcja 1: Sprzedaż i produkty
  q1_1: "Jakie jest Twoje top 3 najlepiej sprzedających się pozycji w menu? Czy masz dane ile sztuk sprzedajesz średnio na dzień/tydzień/miesiąc każdej pozycji?",
  q1_2: "Jaki jest średni paragon (wartość zamówienia) dla dostaw, a ile na miejscu w lokalu?",
  q1_3: "Ile procent sprzedaży to dostawy (np. przez Pyszne.pl, Uber Eats, własną apkę), a ile to wizyty w lokalu?",
  q1_4: "Czy masz dane o marżach na poszczególne produkty (np. który burger daje największy zysk na sztuce, a który jest stratny w promocjach)?",
  q1_5: "Jakie są koszty składników dla top produktów (np. ile kosztuje zrobienie Yumtastic, żeby wiedzieć, ile można zejść z ceny w promocji)?",
  q1_6: "Czy zauważasz sezonowość lub trendy w sprzedaży (np. więcej wege w piątki, więcej dostaw w deszcz)?",

  // Sekcja 2: Godziny i ruch
  q2_1: "W jakich godzinach masz największy ruch (np. peak lunch 12-14, wieczór 18-21)?",
  q2_2: "Podaj średnią liczbę zamówień na godzinę w dni robocze vs. weekendy",
  q2_3: "Ile średnio zamówień robisz ogółem (dostawy + lokal + apka)? I ile średnio w szczytowych dniach?",
  q2_4: "Jak zmienia się ruch w ciągu miesiąca/roku (np. początek vs. koniec miesiąca, wakacje vs. zima, wpływ wydarzeń lokalnych jak festiwale w Rybniku)?",
  q2_5: "Czy masz dane o czasach przygotowania i dostawy (np. ile minut średnio trwa przygotowanie zamówienia w szczytowym ruchu i dostawa w promieniu 5 km)?",
  q2_6: "Jakie są najsłabsze godziny/dni (np. poniedziałek rano)?",

  // Sekcja 3: Klienci
  q3_1: "Jaka jest demografia Twoich klientów (wiek, płeć, np. 60% faceci 18-35 lat, rodziny, studenci z pobliskich szkół)?",
  q3_2: "Skąd przychodzą nowi klienci (np. z reklam, poleceń, Google Maps, aplikacji dowozowych, przechodnie)?",
  q3_3: "Ile masz stałych klientów / czy prowadzisz bazę stałych klientów (np. powtarzalne zamówienia z tych samych numerów/telefonów/miejsc – procentowo)?",
  q3_4: "Czy zbierasz feedback (np. co klienci chwalą: smak, porcje, dostawa; co narzekają: cena, czekanie, jakość)?",
  q3_5: "Jakie są wzorce zachowań / czy zbierasz dane wzorców zachowań (np. ile % klientów wraca w ciągu tygodnia, ile zamawia w grupach vs. w pojedynkę)?",
  q3_6: "Czy masz dane o churnie (np. ile klientów odpada po pierwszej wizycie i dlaczego)?",

  // Sekcja 4: Marketing i reklamy
  q4_1: "Ile wydajesz miesięcznie na FB Ads (budżet, ile kampanii) i jaki jest zwrot (np. ile zamówień z reklam, koszt na konwersję)?",
  q4_2: "Czy masz raporty z FB Ads / Google Analytics (np. CTR - wskaźnik kliknięć, CPC - koszt kliknięcia, przełożenie na zamówienia) z ostatnich 3-6 miesięcy?",
  q4_3: "Czy masz bazę danych klientów (np. maile, numery, apka users – ile rekordów)? Jeśli tak, jak ją wykorzystujesz (np. SMS promo, ile open rate)?",
  q4_4: "Jak wyglądała Twoja ostatnia akcja marketingowa (np. promocje, eventy, kolaboracje) i jakie były efekty (np. +% ruchu, zysk/strata)?",
  q4_5: "Czy mierzysz źródła ruchu? (Skąd pochodzą klienci - np. z polecenia, FB, Instagram)",

  // Sekcja 5: System i narzędzia
  q5_1: "Ile zamówień przypada na apkę własną / stronę internetową?",
  q5_2: "Czy mierzysz konwersje online (np. ile wizyt na stronie kończy się zamówieniem, bounce rate - wejście na stronę i wyjście bez zamówienia)?",
  q5_3: "Czy system radzi sobie z dużym ruchem (np. czy apka działa stabilnie przy 100 zamówieniach/h)?",

  // Sekcja 6: Pracownicy i operacje
  q6_1: "Ile osób pracuje na zmianie w godzinach szczytu (np. kucharze, dostawcy, kelnerzy – ile max zamówień obsłużą bez kolejek)?",
  q6_2: "Jak radzicie sobie z nagłym wzrostem zamówień (np. co jeśli wpadnie 300 zamówień w 2h – macie zapas składników, samochodów dostawczych)?",
  q6_3: "Czy macie wypracowane jakieś procedury na promocje (np. kto sprawdza kody promocyjne)?",
  q6_4: "Jakie ryzyka widzisz w akcjach marketingowych (np. tłum w lokalu, negatywne opinie od czekania, brak składników)?",

  // Sekcja 7: Budżet i finanse
  q7_1: "Ile możesz wydać na jednorazową akcję promocyjną?",
  q7_2: "Jakie są Twoje oczekiwania co do wskaźnika opłacalności? (np. za wydane 1000zł minimum 3000zł przychodu)",

  // Sekcja 8: Cele i konkurencja
  q8_1: "Jaki jest Twój główny cel na 1-3 miesiące (np. +50% ruchu, +50% przychodu, więcej dostaw)?",
  q8_2: "Kto jest Twoją największą konkurencją w Rybniku (np. Swojski Burger, Miami Burger, McD – co oni robią lepiej, np. szybsze dostawy)?",
  q8_3: "Jakie problemy masz teraz (np. za mało dostaw, pusta sala w tygodniu, wysoki koszt pozyskania klienta)?",
  q8_4: "Czy masz jakieś zakazy/tabu w marketingu (np. nie dajemy gratisów, nie robimy kontrowersyjnych postów)?",
}

const questionCategories = [
  { title: "Sprzedaż i produkty", questions: ["q1_1", "q1_2", "q1_3", "q1_4", "q1_5", "q1_6"] },
  { title: "Godziny i ruch", questions: ["q2_1", "q2_2", "q2_3", "q2_4", "q2_5", "q2_6"] },
  { title: "Klienci", questions: ["q3_1", "q3_2", "q3_3", "q3_4", "q3_5", "q3_6"] },
  { title: "Marketing i reklamy", questions: ["q4_1", "q4_2", "q4_3", "q4_4", "q4_5"] },
  { title: "System i narzędzia", questions: ["q5_1", "q5_2", "q5_3"] },
  { title: "Pracownicy i operacje", questions: ["q6_1", "q6_2", "q6_3", "q6_4"] },
  { title: "Budżet i finanse", questions: ["q7_1", "q7_2"] },
  { title: "Cele i konkurencja", questions: ["q8_1", "q8_2", "q8_3", "q8_4"] },
]

interface YummySurveysPanelProps {
  onBack: () => void
}

export default function YummySurveysPanel({ onBack }: YummySurveysPanelProps) {
  const [surveys, setSurveys] = useState<SurveyResponse[]>([])
  const [expandedSurvey, setExpandedSurvey] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const surveysQuery = query(collection(db, "surveys"), orderBy("completedAt", "desc"))

    const unsubscribe = onSnapshot(
      surveysQuery,
      (snapshot) => {
        const surveysData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as SurveyResponse[]

        setSurveys(surveysData)
        setIsLoading(false)
      },
      (error) => {
        console.error("Error loading surveys:", error)
        setIsLoading(false)
      },
    )

    return () => unsubscribe()
  }, [])

  const deleteSurvey = async (surveyId: string) => {
    if (!confirm("Czy na pewno chcesz usunąć tę ankietę?")) return

    try {
      await deleteDoc(doc(db, "surveys", surveyId))
    } catch (error) {
      console.error("Error deleting survey:", error)
    }
  }

  const downloadSurveyPDF = (survey: SurveyResponse) => {
    const date = formatDate(survey.completedAt)
    let pdfContent = `ANKIETA\n`
    pdfContent += `Data wypełnienia: ${date}\n`
    pdfContent += `ID ankiety: ${survey.id}\n`
    pdfContent += `\n${"=".repeat(80)}\n\n`

    // Grupowanie pytań według kategorii
    questionCategories.forEach((category) => {
      pdfContent += `\n${category.title.toUpperCase()}\n`
      pdfContent += `${"-".repeat(80)}\n\n`

      category.questions.forEach((questionId) => {
        const question = questionLabels[questionId]
        const answer = survey.answers[questionId]

        pdfContent += `Pytanie: ${question}\n\n`
        pdfContent += `Odpowiedź: ${answer || "Brak odpowiedzi"}\n\n`
        pdfContent += `${"-".repeat(80)}\n\n`
      })
    })

    // Tworzenie blob i pobieranie
    const blob = new Blob([pdfContent], { type: "text/plain;charset=utf-8" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `ankieta-${survey.id.slice(0, 8)}-${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "Brak daty"
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getAnswerCount = (answers: Record<string, string>) => {
    return Object.keys(answers).filter((key) => answers[key] && answers[key].trim() !== "").length
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-semibold text-gray-800">Ankiety</h2>
            <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full font-medium">
              {surveys.length}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-amber-600 border-t-transparent" />
          </div>
        ) : surveys.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <ClipboardList className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-lg font-medium">Brak ankiet</p>
            <p className="text-sm">Ankiety pojawią się tutaj po wypełnieniu przez użytkowników</p>
          </div>
        ) : (
          <div className="space-y-4 max-w-4xl mx-auto">
            {surveys.map((survey) => (
              <div key={survey.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                {/* Survey header */}
                <div
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedSurvey(expandedSurvey === survey.id ? null : survey.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                        <ClipboardList className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Ankieta #{survey.id.slice(0, 8)}</div>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(survey.completedAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {getAnswerCount(survey.answers)} odpowiedzi
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          downloadSurveyPDF(survey)
                        }}
                        className="p-2 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"
                        title="Pobierz pełną ankietę"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteSurvey(survey.id)
                        }}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                        title="Usuń ankietę"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {expandedSurvey === survey.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded answers */}
                {expandedSurvey === survey.id && (
                  <div className="border-t border-gray-100 p-4 bg-gray-50">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Odpowiedzi:</h4>
                    <div className="grid gap-4">
                      {questionCategories.map((category) => {
                        const categoryAnswers = category.questions.filter((qId) => survey.answers[qId])
                        if (categoryAnswers.length === 0) return null

                        return (
                          <div key={category.title} className="space-y-3">
                            <h5 className="text-xs font-semibold text-amber-700 uppercase tracking-wide">
                              {category.title}
                            </h5>
                            {category.questions.map((questionId) => {
                              const answer = survey.answers[questionId]
                              if (!answer) return null

                              return (
                                <div key={questionId} className="bg-white rounded-lg p-4 border border-gray-200">
                                  <div className="text-sm font-medium text-gray-700 mb-2 leading-relaxed">
                                    {questionLabels[questionId]}
                                  </div>
                                  <div className="text-sm text-gray-900 bg-gray-50 p-3 rounded border border-gray-100">
                                    {answer}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
