"use client"

import { useState, useEffect } from "react"
import { collection, onSnapshot, orderBy, query, limit } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { motion, AnimatePresence } from "framer-motion"
import { Trash2, Eye, FileText, Download, Filter, X, Calendar } from "lucide-react"
import { deleteSurveyResponse } from "@/lib/survey-db"
import type { SurveyResponse } from "@/lib/survey-config"

export function SurveysAdminPanel() {
  const [allResponses, setAllResponses] = useState<SurveyResponse[]>([])
  const [selectedResponse, setSelectedResponse] = useState<SurveyResponse | null>(null)
  const [filterSlug, setFilterSlug] = useState<string>("all")

  useEffect(() => {
    const responsesQuery = query(collection(db, "surveys"), orderBy("submittedAt", "desc"), limit(100))

    const unsubscribe = onSnapshot(responsesQuery, (snapshot) => {
      const responsesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        submittedAt: doc.data().submittedAt?.toDate() || new Date(),
      })) as SurveyResponse[]
      setAllResponses(responsesData)
    })

    return () => unsubscribe()
  }, [])

  const handleDelete = async (responseId: string) => {
    if (confirm("Czy na pewno chcesz usunąć tę odpowiedź?")) {
      const success = await deleteSurveyResponse(responseId)
      if (success && selectedResponse?.id === responseId) {
        setSelectedResponse(null)
      }
    }
  }

  const exportToCSV = (response: SurveyResponse) => {
    const rows = [["Pytanie", "Odpowiedź"]]
    Object.entries(response.answers).forEach(([question, answer]) => {
      rows.push([question, answer])
    })

    const csvContent = rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `ankieta-${response.companyName}-${response.id}.csv`
    link.click()
  }

  const uniqueSlugs = Array.from(new Set(allResponses.map((r) => r.surveySlug)))
  const filteredResponses =
    filterSlug === "all" ? allResponses : allResponses.filter((r) => r.surveySlug === filterSlug)

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 h-[calc(100vh-12rem)]">
      {/* Lista odpowiedzi */}
      <div className="flex-1 bg-neutral-900/50 rounded-xl border border-neutral-800 overflow-hidden flex flex-col">
        <div className="p-3 sm:p-4 border-b border-neutral-800 flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            Odpowiedzi ankiet ({filteredResponses.length})
          </h3>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-neutral-400" />
            <select
              value={filterSlug}
              onChange={(e) => setFilterSlug(e.target.value)}
              className="px-3 py-1.5 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Wszystkie ankiety</option>
              {uniqueSlugs.map((slug) => (
                <option key={slug} value={slug}>
                  {slug}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-2">
          {filteredResponses.length === 0 ? (
            <div className="text-center py-12 text-neutral-500">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Brak odpowiedzi</p>
            </div>
          ) : (
            filteredResponses.map((response) => (
              <motion.div
                key={response.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3 sm:p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedResponse?.id === response.id
                    ? "bg-blue-500/10 border-blue-500/50"
                    : "bg-neutral-800/50 border-neutral-700 hover:border-neutral-600"
                }`}
                onClick={() => setSelectedResponse(response)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white text-sm sm:text-base truncate">{response.companyName}</h4>
                    <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                      Slug: <span className="text-blue-400">{response.surveySlug}</span>
                    </p>
                    <p className="text-xs text-neutral-500 mt-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(response.submittedAt).toLocaleDateString("pl-PL", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(response.id)
                    }}
                    className="p-2 hover:bg-red-500/10 rounded-lg transition-colors group"
                  >
                    <Trash2 className="w-4 h-4 text-neutral-400 group-hover:text-red-400" />
                  </button>
                </div>
                <div className="mt-2 text-xs text-neutral-500">{Object.keys(response.answers).length} odpowiedzi</div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Panel szczegółów */}
      <AnimatePresence mode="wait">
        {selectedResponse && (
          <motion.div
            key={selectedResponse.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-full lg:w-96 bg-neutral-900/50 rounded-xl border border-neutral-800 overflow-hidden flex flex-col"
          >
            <div className="p-3 sm:p-4 border-b border-neutral-800 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                Szczegóły
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => exportToCSV(selectedResponse)}
                  className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                  title="Eksportuj do CSV"
                >
                  <Download className="w-4 h-4 text-neutral-400" />
                </button>
                <button
                  onClick={() => setSelectedResponse(null)}
                  className="p-2 hover:bg-neutral-800 rounded-lg transition-colors lg:hidden"
                >
                  <X className="w-4 h-4 text-neutral-400" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4">
              <div className="bg-neutral-800/50 rounded-lg p-3 sm:p-4 border border-neutral-700">
                <h4 className="text-sm font-semibold text-neutral-400 mb-2">Informacje</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-neutral-500">Firma:</span>
                    <span className="text-white ml-2 font-medium">{selectedResponse.companyName}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500">Slug:</span>
                    <span className="text-blue-400 ml-2">{selectedResponse.surveySlug}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500">Data:</span>
                    <span className="text-white ml-2">
                      {new Date(selectedResponse.submittedAt).toLocaleDateString("pl-PL", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-800/50 rounded-lg p-3 sm:p-4 border border-neutral-700">
                <h4 className="text-sm font-semibold text-neutral-400 mb-3">Odpowiedzi</h4>
                <div className="space-y-4">
                  {Object.entries(selectedResponse.answers).map(([questionId, answer]) => (
                    <div key={questionId} className="border-b border-neutral-700 pb-3 last:border-0 last:pb-0">
                      <p className="text-xs text-neutral-500 mb-1.5 font-mono">{questionId}</p>
                      <p className="text-sm text-white whitespace-pre-wrap">{answer || "(Brak odpowiedzi)"}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
