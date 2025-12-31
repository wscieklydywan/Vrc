"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import SEOReport from "@/components/seo-report"
import Chatbot from "@/components/chatbot" // Przywrócono import Chatbot
import { Loader2 } from "lucide-react"
import type { SEOAuditResult } from "@/app/actions/seo-audit"

function SEOAuditContent() {
  const searchParams = useSearchParams()
  const resultData = searchParams.get("data")

  // Logowanie danych z URL
  console.log("SEOAuditContent: resultData from URL:", resultData)

  if (!resultData) {
    console.log("SEOAuditContent: resultData is null or empty, displaying 'Brak danych audytu'.")
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4 font-space-grotesk">Brak danych audytu</h1>
          <p className="text-gray-600 font-poppins">Nie znaleziono wyników analizy SEO.</p>
        </div>
      </div>
    )
  }

  // --------------------------------------------------
  // Bezpieczne dekodowanie i parsowanie parametru `data`
  // --------------------------------------------------
  let jsonText = resultData
  try {
    jsonText = decodeURIComponent(resultData)
  } catch (decodeErr) {
    console.warn("SEOAuditContent: decodeURIComponent failed, falling back to raw data:", decodeErr)
  }

  try {
    const result: SEOAuditResult = JSON.parse(jsonText)
    console.log("SEOAuditContent: Successfully parsed result:", result)

    const handleNewAudit = () => {
      window.location.href = "/#seo-audit"
    }

    return (
      <>
        <SEOReport result={result} onNewAudit={handleNewAudit} />
        <Chatbot /> {/* Przywrócono komponent Chatbot */}
      </>
    )
  } catch (parseErr) {
    console.error("SEOAuditContent: Error parsing result JSON:", parseErr)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4 font-space-grotesk">Błąd danych</h1>
          <p className="text-gray-600 font-poppins">Nie udało się wczytać wyników analizy SEO.</p>
        </div>
      </div>
    )
  }
}

export default function SEOAuditPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600 font-poppins">Ładowanie wyników...</p>
          </div>
        </div>
      }
    >
      <SEOAuditContent />
    </Suspense>
  )
}
