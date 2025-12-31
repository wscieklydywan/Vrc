"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Send, User, Mail, MessageSquare, ChevronDown, Check, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null) // dodaję ref dla sukcesu
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCategorySelect = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value }))
    setDropdownOpen(false)
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      setIsSubmitting(true)
      setError("")

      try {
        // Dynamically import Firebase only when needed
        const { db } = await import("@/lib/firebase")
        const { collection, addDoc, serverTimestamp, setDoc, doc } = await import("firebase/firestore")

        const formId = `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

        await setDoc(doc(db, "contact_forms", formId), {
          userInfo: {
            contact: formData.name,
            email: formData.email,
          },
          status: "waiting",
          createdAt: serverTimestamp(),
          lastActivity: serverTimestamp(),
          adminUnread: 1,
          source: "contact-form",
          category: formData.category,
        })

        await addDoc(collection(db, "contact_forms", formId, "messages"), {
          text: formData.message,
          sender: "user",
          createdAt: serverTimestamp(),
        })

        setIsSubmitted(true)
        setFormData({ name: "", email: "", category: "", message: "" })

        setTimeout(() => {
          successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
        }, 100)

        toast({
          title: "Wiadomość wysłana!",
          description: "Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.",
          variant: "default",
        })
      } catch (err) {
        console.error("[v0] Error submitting contact form:", err)
        const errorMessage = "Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie później."
        setError(errorMessage)
        toast({
          title: "Błąd wysyłania",
          description: errorMessage,
          variant: "destructive",
        })
      } finally {
        setIsSubmitting(false)
      }
    },
    [formData, toast],
  )

  const serviceCategories = [
    { value: "web-dev", label: "Strony WWW", icon: "🌐" },
    { value: "seo", label: "SEO", icon: "📈" },
    { value: "social-media", label: "Social Media", icon: "📱" },
    { value: "branding", label: "Branding", icon: "🎨" },
    { value: "print", label: "Druk", icon: "🖨️" },
    { value: "analytics", label: "Analityka", icon: "📊" },
    { value: "web-apps", label: "Aplikacje webowe", icon: "💻" },
    { value: "ai", label: "AI", icon: "🤖" },
    { value: "other", label: "Inne", icon: "✨" },
  ]

  const selectedCategory = serviceCategories.find((cat) => cat.value === formData.category)
  const isFormValid = formData.name && formData.email && formData.message && formData.category

  if (isSubmitted) {
    return (
      <div className="w-full max-w-2xl mx-auto" ref={successRef}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-8 md:p-12 text-center shadow-2xl border border-emerald-100">
          {/* Success animation background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-teal-200/30 rounded-full blur-3xl animate-pulse delay-500" />
          </div>

          <div className="relative z-10">
            <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200">
              <Check className="w-10 h-10 md:w-12 md:h-12 text-white" strokeWidth={3} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900">Dziękujemy!</h3>
            <p className="text-gray-600 mb-6 text-base md:text-lg max-w-md mx-auto">
              Twoja wiadomość została wysłana. Skontaktujemy się z Tobą najszybciej jak to możliwe.
            </p>
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-emerald-500 text-emerald-600 font-semibold shadow-md hover:bg-emerald-500 hover:text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Send className="w-4 h-4" />
              Wyślij kolejną wiadomość
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto" ref={formRef} id="contact-form">
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl shadow-gray-200/50">
        {/* Decorative gradient border */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-400 via-orange-400 to-blue-500 p-[1px]">
          <div className="h-full w-full rounded-3xl bg-white" />
        </div>

        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-100/50 to-orange-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-100/50 to-cyan-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <form onSubmit={handleSubmit} className="relative z-10 p-6 md:p-10 space-y-5 md:space-y-6">
          {/* Header */}
          <div className="text-center mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 text-xs font-medium mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Bezpłatna konsultacja
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Porozmawiajmy o Twoim projekcie</h3>
            <p className="text-gray-500 text-sm md:text-base">Odpowiadamy w ciągu 24 godzin</p>
          </div>

          {/* Name & Email row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {/* Name field */}
            <div className="space-y-2">
              <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <User className="h-4 w-4 text-gray-400" />
                Imię i nazwisko
              </label>
              <div className={`relative transition-all duration-200 ${focusedField === "name" ? "scale-[1.02]" : ""}`}>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-12 md:h-14 px-4 rounded-xl bg-gray-50 border-2 border-gray-100 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100 text-gray-900 text-base transition-all duration-200 placeholder:text-gray-400"
                  placeholder="Jan Kowalski"
                  required
                />
              </div>
            </div>

            {/* Email field */}
            <div className="space-y-2">
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Mail className="h-4 w-4 text-gray-400" />
                Email
              </label>
              <div className={`relative transition-all duration-200 ${focusedField === "email" ? "scale-[1.02]" : ""}`}>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-12 md:h-14 px-4 rounded-xl bg-gray-50 border-2 border-gray-100 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100 text-gray-900 text-base transition-all duration-200 placeholder:text-gray-400"
                  placeholder="jan@firma.pl"
                  required
                />
              </div>
            </div>
          </div>

          {/* Category dropdown */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              Czego dotyczy zapytanie?
            </label>
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`w-full h-12 md:h-14 px-4 rounded-xl bg-gray-50 border-2 text-left flex items-center justify-between transition-all duration-200 ${
                  dropdownOpen
                    ? "border-yellow-400 bg-white ring-4 ring-yellow-100"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <span className={selectedCategory ? "text-gray-900" : "text-gray-400"}>
                  {selectedCategory ? (
                    <span className="flex items-center gap-2">
                      <span>{selectedCategory.icon}</span>
                      <span>{selectedCategory.label}</span>
                    </span>
                  ) : (
                    "Wybierz kategorię"
                  )}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute z-50 mt-2 w-full bg-white border-2 border-gray-100 rounded-2xl shadow-xl shadow-gray-200/50 overflow-hidden">
                  <div className="p-2 max-h-64 overflow-y-auto">
                    {serviceCategories.map((category) => (
                      <button
                        key={category.value}
                        type="button"
                        onClick={() => handleCategorySelect(category.value)}
                        className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-150 ${
                          formData.category === category.value
                            ? "bg-gradient-to-r from-yellow-50 to-orange-50 text-orange-700"
                            : "hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <span className="text-lg">{category.icon}</span>
                        <span className="font-medium">{category.label}</span>
                        {formData.category === category.value && <Check className="h-4 w-4 ml-auto text-orange-500" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <input type="hidden" name="category" value={formData.category} required />
            </div>
          </div>

          {/* Message textarea */}
          <div className="space-y-2">
            <label htmlFor="message" className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              Twoja wiadomość
            </label>
            <div className={`relative transition-all duration-200 ${focusedField === "message" ? "scale-[1.01]" : ""}`}>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                rows={4}
                className="w-full p-4 rounded-xl bg-gray-50 border-2 border-gray-100 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100 text-gray-900 text-base resize-none transition-all duration-200 placeholder:text-gray-400"
                placeholder="Opisz swój projekt lub zadaj pytanie..."
                required
              />
            </div>
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            disabled={isSubmitting || !isFormValid}
            className={`w-full h-14 md:h-16 rounded-xl font-semibold text-base md:text-lg transition-all duration-300 ${
              isFormValid
                ? "bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500 hover:from-yellow-500 hover:via-orange-500 hover:to-orange-600 text-white shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 hover:scale-[1.02] active:scale-[0.98]"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Wysyłanie...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Send className="h-5 w-5" />
                Wyślij wiadomość
              </span>
            )}
          </Button>

          {/* Error message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-500 text-xs">!</span>
              </div>
              {error}
            </div>
          )}

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Odpowiadamy w 24h
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Bezpłatna wycena
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Bez zobowiązań
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}
