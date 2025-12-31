"use client"

import { useState, useEffect, useRef } from "react"
import { db } from "@/lib/firebase"
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, limit, getDocs } from "firebase/firestore"
import { ArrowLeft, Mail, Phone, User, Building, MessageSquare, Calendar, Tag, Check, Trash2 } from "lucide-react"
import type { ChatWithId } from "@/lib/chat-types"

interface ContactFormsPanelProps {
  onBack: () => void
}

export default function ContactFormsPanel({ onBack }: ContactFormsPanelProps) {
  const [allForms, setAllForms] = useState<ChatWithId[]>([])
  const [selectedForm, setSelectedForm] = useState<ChatWithId | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const unsubscribeRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    loadForms()

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current()
      }
    }
  }, [])

  const loadForms = () => {
    try {
      const formsQuery = query(collection(db, "contact_forms"), orderBy("createdAt", "desc"), limit(100))

      const unsub = onSnapshot(
        formsQuery,
        (snapshot) => {
          const formsData = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as ChatWithId[]

          setAllForms(formsData)
          setError(null)
        },
        (error) => {
          console.error("[v0] Error loading contact forms:", error)
          setError("Błąd ładowania formularzy: " + error.message)
        },
      )

      unsubscribeRef.current = unsub
    } catch (error: any) {
      console.error("[v0] Error setting up forms listener:", error)
      setError("Błąd inicjalizacji: " + error.message)
    }
  }

  const handleFormSelect = async (formId: string) => {
    setIsLoading(true)
    const form = allForms.find((f) => f.id === formId)

    if (form) {
      try {
        const messagesQuery = query(collection(db, "contact_forms", formId, "messages"), orderBy("createdAt", "asc"))
        const messagesSnapshot = await getDocs(messagesQuery)
        const messages = messagesSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))

        setSelectedForm({
          ...form,
          messages: messages as any[],
        })
      } catch (error) {
        console.error("[v0] Error loading messages:", error)
        setSelectedForm(form)
      }

      if (form.adminUnread && form.adminUnread > 0) {
        try {
          await updateDoc(doc(db, "contact_forms", formId), {
            adminUnread: 0,
          })
        } catch (error) {
          console.error("[v0] Error marking form as read:", error)
        }
      }
    }

    setIsLoading(false)
  }

  const handleMarkAsProcessed = async (formId: string) => {
    try {
      await updateDoc(doc(db, "contact_forms", formId), {
        status: "closed",
        closedBy: "admin",
      })
      setSelectedForm(null)
    } catch (error) {
      console.error("[v0] Error marking form as processed:", error)
    }
  }

  const handleDeleteForm = async (formId: string) => {
    if (!confirm("Czy na pewno chcesz usunąć ten formularz? Ta operacja jest nieodwracalna.")) {
      return
    }

    try {
      // 1. Usuń wszystkie wiadomości z subkolekcji
      const messagesQuery = query(collection(db, "contact_forms", formId, "messages"))
      const messagesSnapshot = await getDocs(messagesQuery)

      const deletePromises = messagesSnapshot.docs.map((messageDoc) =>
        deleteDoc(doc(db, "contact_forms", formId, "messages", messageDoc.id)),
      )
      await Promise.all(deletePromises)

      // 2. Usuń główny dokument formularza
      await deleteDoc(doc(db, "contact_forms", formId))

      // 3. Wróć do listy
      setSelectedForm(null)
    } catch (error) {
      console.error("[v0] Error deleting form:", error)
      setError("Błąd podczas usuwania formularza")
    }
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "Brak daty"
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return new Intl.DateTimeFormat("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  const getSourceLabel = (source: string) => {
    if (source === "contact-form") return "Formularz kontaktowy"
    if (source === "contact-section") return "Sekcja kontaktowa"
    return source
  }

  const getCategoryLabel = (category?: string) => {
    const categories: Record<string, string> = {
      "web-dev": "Strony WWW",
      seo: "SEO",
      "social-media": "Social Media",
      branding: "Branding",
      print: "Druk",
      analytics: "Analityka",
      "web-apps": "Aplikacje webowe",
      ai: "AI",
      other: "Inne",
    }
    return categories[category || ""] || category || "Nie wybrano"
  }

  const getServiceLabel = (service?: string) => {
    const services: Record<string, string> = {
      "web-development": "Tworzenie stron internetowych",
      seo: "SEO i pozycjonowanie",
      "social-media": "Social Media",
      branding: "Branding",
      analytics: "Analityka",
      other: "Inne",
    }
    return services[service || ""] || service || "Nie wybrano"
  }

  if (!selectedForm) {
    return (
      <div className="flex flex-col h-full bg-gradient-to-br from-purple-50 via-white to-purple-50/30">
        <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-purple-50 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-purple-600" />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Formularze kontaktowe</h2>
              <p className="text-sm text-gray-500">{allForms.length} zgłoszeń</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="mx-4 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">{error}</div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {allForms.length === 0 ? (
            <div className="text-center py-12">
              <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Brak zgłoszeń z formularzy</p>
            </div>
          ) : (
            allForms.map((form) => (
              <button
                key={form.id}
                onClick={() => handleFormSelect(form.id)}
                className="w-full text-left p-4 bg-white hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-lg transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-600" />
                    <span className="font-semibold text-gray-900">{form.userInfo?.contact || "Brak nazwiska"}</span>
                    {form.adminUnread && form.adminUnread > 0 && (
                      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">NOWE</span>
                    )}
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      form.status === "closed" ? "bg-gray-100 text-gray-600" : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {form.status === "closed" ? "Przetworzone" : "Nowe"}
                  </span>
                </div>

                <div className="space-y-1 text-sm text-gray-600">
                  {form.userInfo?.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      <span>{form.userInfo.email}</span>
                    </div>
                  )}
                  {form.userInfo?.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3 h-3" />
                      <span>{form.userInfo.phone}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(form.createdAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {getSourceLabel(form.source || "")}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-purple-50 via-white to-purple-50/30">
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedForm(null)} className="p-2 hover:bg-purple-50 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-purple-600" />
          </button>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{selectedForm.userInfo?.contact || "Brak nazwiska"}</h2>
            <p className="text-sm text-gray-500">
              {getSourceLabel(selectedForm.source || "")} • {formatDate(selectedForm.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedForm.status !== "closed" && (
            <button
              onClick={() => handleMarkAsProcessed(selectedForm.id)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <Check className="w-4 h-4" />
              Oznacz jako przetworzone
            </button>
          )}

          <button
            onClick={() => handleDeleteForm(selectedForm.id)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Usuń
          </button>
        </div>
      </div>

      {error && (
        <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">{error}</div>
      )}

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Dane kontaktowe */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Dane kontaktowe</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Imię i nazwisko</p>
                  <p className="text-gray-900 font-medium">{selectedForm.userInfo?.contact || "Brak danych"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a
                    href={`mailto:${selectedForm.userInfo?.email}`}
                    className="text-purple-600 hover:text-purple-700 font-medium"
                  >
                    {selectedForm.userInfo?.email || "Brak danych"}
                  </a>
                </div>
              </div>

              {selectedForm.userInfo?.phone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Telefon</p>
                    <a
                      href={`tel:${selectedForm.userInfo.phone}`}
                      className="text-purple-600 hover:text-purple-700 font-medium"
                    >
                      {selectedForm.userInfo.phone}
                    </a>
                  </div>
                </div>
              )}

              {selectedForm.userInfo?.company && (
                <div className="flex items-start gap-3">
                  <Building className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Firma</p>
                    <p className="text-gray-900 font-medium">{selectedForm.userInfo.company}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Kategoria lub usługa */}
          {(selectedForm.category || selectedForm.service) && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedForm.category ? "Kategoria" : "Usługa"}
              </h3>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-purple-600" />
                <span className="text-gray-900 font-medium">
                  {selectedForm.category
                    ? getCategoryLabel(selectedForm.category)
                    : getServiceLabel(selectedForm.service)}
                </span>
              </div>
            </div>
          )}

          {/* Wiadomość */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Wiadomość</h3>
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {selectedForm.messages && selectedForm.messages.length > 0
                  ? selectedForm.messages[0]?.text || "Brak wiadomości"
                  : "Ładowanie wiadomości..."}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status</h3>
            <div className="flex items-center gap-2">
              {selectedForm.status === "closed" ? (
                <>
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-green-600 font-medium">Przetworzone</span>
                </>
              ) : (
                <>
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-600 font-medium">Oczekuje na przetworzenie</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
