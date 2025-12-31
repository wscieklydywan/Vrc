"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

interface NewsletterSignupProps {
  accentColor?: string
}

export default function NewsletterSignup({ accentColor = "#4F46E5" }: NewsletterSignupProps) {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Proszę podać poprawny adres email.")
      setIsSubmitting(false)
      return
    }

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setIsSubmitted(true)
      setEmail("")
    } catch (err) {
      setError("Wystąpił błąd. Spróbuj ponownie później.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-grow">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B7280] h-5 w-5" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Twój adres email"
              className="w-full pl-10 pr-3 py-3 rounded-lg bg-white border border-[#E0E0E0] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] text-[#111827]"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 bg-[#4F46E5] hover:bg-[#6366F1]"
          >
            {isSubmitting ? (
              <>
                <span className="mr-2">Zapisuję...</span>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
              </>
            ) : (
              "Zapisz się"
            )}
          </Button>
        </form>
      ) : (
        <div className="bg-white rounded-lg p-4 text-center shadow-sm">
          <p className="text-[#111827] font-medium">Dziękujemy za zapisanie się do newslettera!</p>
          <p className="text-sm text-[#6B7280] mt-2">Sprawdź swoją skrzynkę, aby potwierdzić subskrypcję.</p>
        </div>
      )}

      {error && <div className="mt-2 text-red-500 text-sm text-center">{error}</div>}
    </div>
  )
}
