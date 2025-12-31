"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Phone, Mail, Send, User, Building, Check, Loader2, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { BsFillTelephoneFill, BsFillEnvelopeFill, BsWhatsapp, BsGeoAltFill } from "react-icons/bs"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    service: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const successRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const isFormValid =
    formData.name.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.message.trim() !== "" &&
    formData.email.includes("@")

  const openLiveChat = () => {
    const chatButton = document.querySelector(".chatbot-button button") as HTMLButtonElement
    if (chatButton) {
      chatButton.click()
      setTimeout(() => {
        const liveChatTab = document.querySelector('[data-tab="live"]') as HTMLButtonElement
        if (liveChatTab) {
          liveChatTab.click()
        }
      }, 100)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Dynamiczny import Firebase - ładuje się tylko gdy użytkownik wysyła formularz
      const { db } = await import("@/lib/firebase")
      const { collection, addDoc, serverTimestamp, setDoc, doc } = await import("firebase/firestore")

      const formId = `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      await setDoc(doc(db, "contact_forms", formId), {
        userInfo: {
          contact: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          company: formData.company || null,
        },
        status: "waiting",
        createdAt: serverTimestamp(),
        lastActivity: serverTimestamp(),
        adminUnread: 1,
        source: "contact-section",
        service: formData.service,
      })

      await addDoc(collection(db, "contact_forms", formId, "messages"), {
        text: formData.message,
        sender: "user",
        createdAt: serverTimestamp(),
      })

      toast({
        title: "Wiadomość wysłana!",
        description: "Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.",
      })

      setIsSubmitted(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        service: "",
      })

      setTimeout(() => {
        successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      }, 100)
    } catch (error) {
      console.error("[v0] Error submitting contact section form:", error)
      toast({
        title: "Błąd wysyłania",
        description: "Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie później.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="kontakt" className="py-12 md:py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center mb-6 md:mb-8">
            <span className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-yellow-500"></span>
            <span className="text-xs font-medium tracking-wider text-yellow-600 mx-3 md:mx-4 uppercase">KONTAKT</span>
            <span className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-yellow-500"></span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-sans text-2xl md:text-4xl lg:text-5xl font-light leading-tight tracking-tight mb-8 md:mb-12 relative"
          >
            <span className="text-gray-900">ROZPOCZNIJ WSPÓŁPRACĘ</span>
            <motion.div
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-yellow-500/60 to-orange-500/60 rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "60%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed px-4"
          >
            Masz projekt? Potrzebujesz konsultacji? A może chcesz po prostu porozmawiać o marketingu? Jesteśmy tutaj dla
            Ciebie.
          </motion.p>
        </div>

        <div className="max-w-7xl mx-auto space-y-10 md:space-y-16">
          {/* Szybki kontakt - kafelki */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-sans text-lg md:text-xl font-semibold text-gray-900 mb-6 md:mb-8 text-center">
              Szybki kontakt
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-6">
              {/* Live Chat */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer"
                onClick={openLiveChat}
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100/80 border border-gray-200 rounded-2xl p-4 md:p-6 h-full hover:shadow-lg hover:shadow-[#3278f5]/20 hover:border-[#3278f5]/30 transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: "#3278f5" }}
                    >
                      <MessageCircle className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-1">Live Chat</h4>
                    <p className="text-xs md:text-sm text-gray-500 hidden sm:block">Rozmowa z konsultantem</p>
                  </div>
                </div>
              </motion.div>

              {/* Telefon */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer"
                onClick={() => window.open("tel:+48796646442")}
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100/80 border border-gray-200 rounded-2xl p-4 md:p-6 h-full hover:shadow-lg hover:shadow-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <BsFillTelephoneFill className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-1">Zadzwoń</h4>
                    <p className="text-xs md:text-sm text-gray-500 hidden sm:block">+48 796 646 442</p>
                  </div>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer"
                onClick={() => window.open("mailto:biuro@reklamour.pl")}
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100/80 border border-gray-200 rounded-2xl p-4 md:p-6 h-full hover:shadow-lg hover:shadow-rose-500/10 hover:border-rose-500/30 transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-rose-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <BsFillEnvelopeFill className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-1">Email</h4>
                    <p className="text-xs md:text-sm text-gray-500 hidden sm:block">biuro@reklamour.pl</p>
                  </div>
                </div>
              </motion.div>

              {/* WhatsApp */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer"
                onClick={() => window.open("https://wa.me/48796646442", "_blank")}
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100/80 border border-gray-200 rounded-2xl p-4 md:p-6 h-full hover:shadow-lg hover:shadow-green-500/10 hover:border-green-500/30 transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-green-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <BsWhatsapp className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-1">WhatsApp</h4>
                    <p className="text-xs md:text-sm text-gray-500 hidden sm:block">Napisz teraz</p>
                  </div>
                </div>
              </motion.div>

              {/* Lokalizacja */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer col-span-2 sm:col-span-1"
                onClick={() => window.open("https://maps.google.com/?q=Wrocław", "_blank")}
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100/80 border border-gray-200 rounded-2xl p-4 md:p-6 h-full hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/30 transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-amber-500 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <BsGeoAltFill className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-1">Lokalizacja</h4>
                    <p className="text-xs md:text-sm text-gray-500 hidden sm:block">Wrocław, Polska</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Formularz kontaktowy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Dekoracyjny gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 via-orange-500/5 to-red-500/5 rounded-3xl blur-xl" />

              <div className="relative bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden">
                {/* Header formularza */}
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-6 md:px-10 md:py-8">
                  <h3 className="font-sans text-xl md:text-2xl font-semibold text-white mb-2">Napisz do nas</h3>
                  <p className="text-slate-300 text-sm md:text-base">Odpowiadamy w ciągu 24 godzin</p>
                </div>

                <div className="p-6 md:p-10">
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                      {/* Imię i Email - zawsze w jednej linii na desktop */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Imię i nazwisko <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full h-12 md:h-14 pl-12 pr-4 bg-gray-50 border-gray-200 rounded-xl focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200"
                              placeholder="Jan Kowalski"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full h-12 md:h-14 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200"
                              placeholder="jan@firma.pl"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Telefon i Firma */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Telefon <span className="text-gray-400 text-xs">(opcjonalnie)</span>
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full h-12 md:h-14 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200"
                              placeholder="+48 123 456 789"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Firma <span className="text-gray-400 text-xs">(opcjonalnie)</span>
                          </label>
                          <div className="relative">
                            <Building className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full h-12 md:h-14 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200"
                              placeholder="Nazwa firmy"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Usługa */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Czego potrzebujesz?</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full h-12 md:h-14 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200 appearance-none cursor-pointer"
                        >
                          <option value="">Wybierz usługę</option>
                          <option value="web-development">Strona internetowa</option>
                          <option value="seo">SEO i pozycjonowanie</option>
                          <option value="social-media">Social Media</option>
                          <option value="branding">Branding i identyfikacja</option>
                          <option value="analytics">Analityka i raporty</option>
                          <option value="other">Inne / Nie wiem jeszcze</option>
                        </select>
                      </div>

                      {/* Wiadomość */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Wiadomość <span className="text-red-500">*</span>
                        </label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200 resize-none"
                          placeholder="Opowiedz nam o swoim projekcie, celach i oczekiwaniach..."
                        />
                      </div>

                      {/* Przycisk wysyłania */}
                      <Button
                        type="submit"
                        disabled={isSubmitting || !isFormValid}
                        className="w-full h-12 md:h-14 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:brightness-110"
                        style={{ backgroundColor: "#1e3a8a" }}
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

                      {/* Info o prywatności */}
                      <p className="text-xs text-gray-500 text-center">
                        Wysyłając formularz, akceptujesz naszą{" "}
                        <a href="/polityka-prywatnosci" className="text-yellow-600 hover:underline">
                          Politykę Prywatności
                        </a>
                      </p>
                    </form>
                  ) : (
                    /* Ekran sukcesu */
                    <motion.div
                      ref={successRef}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 md:py-16"
                    >
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
                        <Check className="h-10 w-10 md:h-12 md:w-12 text-white" />
                      </div>
                      <h4 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">Dziękujemy!</h4>
                      <p className="text-gray-600 mb-8 max-w-md mx-auto">
                        Twoja wiadomość została wysłana. Skontaktujemy się z Tobą najszybciej jak to możliwe.
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="h-12 px-8 rounded-xl border-2 border-emerald-500 bg-white text-emerald-600 font-semibold hover:bg-emerald-500 hover:text-white transition-all duration-200"
                      >
                        Wyślij kolejną wiadomość
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
