"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Lock, Mail, Eye, EyeOff, CheckCircle, Clock, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function PanelKlientaPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  // Check if form is valid
  const isFormValid = email.trim() !== "" && password.trim() !== ""

  // Animate progress bar on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(88)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid) return

    setIsLoading(true)

    // Simulate login process
    setTimeout(() => {
      setIsLoading(false)
      alert("Panel będzie dostępny wkrótce!")
    }, 2000)
  }

  const allFeatures = [
    "Śledzenie postępu projektów w czasie rzeczywistego",
    "Bezpośrednia komunikacja z zespołem",
    "Dostęp do wszystkich materiałów projektowych",
    "Powiadomienia o ważnych aktualizacjach",
    "Bezpieczne przechowywanie plików",
    "Historia zmian i wersji projektów",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 md:pt-40 relative overflow-hidden">
      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        {/* Hero Section - Smaller on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-16"
        >
          {/* Status Badge - Made more subtle and removed triangle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-slate-800/5 border border-slate-800/10 rounded-full mb-4 md:mb-8"
          >
            <span className="text-slate-800 text-xs font-medium">WKRÓTCE DOSTĘPNE</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-6xl lg:text-7xl font-black leading-tight mb-4 md:mb-6"
          >
            <span className="text-slate-900">Panel</span>
            <br />
            <span className="text-blue-600 drop-shadow-lg">Klienta</span>
          </motion.h1>

          {/* Subtitle - Smaller on mobile */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-base md:text-xl text-slate-600 max-w-xl md:max-w-2xl mx-auto leading-relaxed mb-6 md:mb-8"
          >
            Zarządzaj projektami, komunikuj się z zespołem i śledź postępy w jednym miejscu
          </motion.p>

          {/* Progress Section - Fixed height and changed to footer color with shine effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-xs md:max-w-sm mx-auto mb-8 md:mb-12"
          >
            <div className="flex justify-between items-center mb-2 md:mb-3">
              <span className="text-slate-700 font-medium text-sm">Postęp rozwoju</span>
              <span className="text-slate-800 font-bold text-lg md:text-xl drop-shadow-sm">{progress}%</span>
            </div>
            <div className="relative h-6 md:h-8 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 2, delay: 1, ease: "easeOut" }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg shadow-blue-500/30 relative overflow-hidden"
              >
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent w-full"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-16 lg:items-start">
          {/* Left Side - All Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-4 md:space-y-8"
          >
            {/* Features List */}
            <div className="space-y-4 md:space-y-4">
              <h2 className="text-xl md:text-3xl font-bold text-slate-900">Co znajdziesz w panelu</h2>
              <div className="space-y-2 md:space-y-4">
                {allFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-start gap-2 md:gap-3 group"
                  >
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-600 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform drop-shadow-sm" />
                    <span className="text-sm md:text-base text-slate-700 leading-relaxed group-hover:text-slate-900 transition-colors">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Timeline - Changed to footer color with shine effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0 }}
              className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg md:rounded-xl shadow-lg shadow-slate-800/20 relative overflow-hidden"
            >
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full"
              />
              <Clock className="w-4 h-4 md:w-5 md:h-5 text-white relative z-10" />
              <span className="text-white font-medium text-sm md:text-base relative z-10">
                Planowane uruchomienie: Q1 2024
              </span>
            </motion.div>
          </motion.div>

          {/* Right Side - Login Panel - Solid color background */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4 md:space-y-6"
          >
            {/* Login Panel - Solid #f9fafc background */}
            <div className="bg-[#f9fafc] border border-slate-200 rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg relative overflow-hidden max-w-sm md:max-w-none mx-auto">
              {/* Login Header */}
              <div className="text-center mb-4 md:mb-8 relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg shadow-blue-500/20">
                  <Lock className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-1 md:mb-2">Zaloguj się</h2>
                <p className="text-slate-600 text-sm md:text-base">Dostęp do panelu klienta</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 relative z-10">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 font-medium text-sm md:text-base">
                    Adres email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 md:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="twoj@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 md:pl-12 h-10 md:h-12 bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-lg md:rounded-xl focus:border-blue-500 focus:ring-blue-500/20 transition-all text-sm md:text-base"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-space-2">
                  <Label htmlFor="password" className="text-slate-700 font-medium text-sm md:text-base">
                    Hasło
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 md:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 md:pl-12 pr-10 md:pr-12 h-10 md:h-12 bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-lg md:rounded-xl focus:border-blue-500 focus:ring-blue-500/20 transition-all text-sm md:text-base"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 md:w-5 md:h-5" />
                      ) : (
                        <Eye className="w-4 h-4 md:w-5 md:h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                      className="border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 w-4 h-4"
                    />
                    <Label htmlFor="remember" className="text-slate-600 text-sm">
                      Zapamiętaj mnie
                    </Label>
                  </div>
                  <button type="button" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
                    Zapomniałeś hasła?
                  </button>
                </div>

                {/* Login Button */}
                <Button
                  type="submit"
                  className={`w-full h-10 md:h-12 font-semibold rounded-lg md:rounded-xl transition-all duration-300 text-sm md:text-base ${
                    isFormValid && !isLoading
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.02]"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                  disabled={!isFormValid || isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm md:text-base">Logowanie...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-sm md:text-base">Zaloguj się</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </Button>

                {/* Status Info */}
                <div className="p-3 md:p-4 bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl">
                  <div className="flex items-center gap-2 mb-1 md:mb-2">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-600 rounded-full animate-pulse shadow-sm shadow-blue-600/30" />
                    <span className="font-semibold text-blue-600 text-xs md:text-sm">Panel w fazie beta</span>
                  </div>
                  <p className="text-slate-700 text-xs md:text-sm leading-relaxed">
                    Dostęp zostanie udostępniony wszystkim klientom w pierwszym kwartale 2024
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white py-8 md:py-12 mt-12 md:mt-16 rounded-2xl mx-4 md:mx-8">
          <div className="px-6 md:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Masz pytania?</h3>
              <p className="text-slate-300 text-sm md:text-base mb-6 max-w-xl mx-auto">
                Skontaktuj się z nami już dziś i dowiedz się więcej o naszych usługach
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <a
                  href="tel:+48796646442"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-colors shadow-lg text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Zadzwoń teraz
                </a>
                <a
                  href="mailto:biuro@reklamour.pl"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-600 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  Napisz do nas
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
