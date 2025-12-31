"use client"

import { motion } from "framer-motion"
import { Activity, FolderOpen, MessageSquare, Shield, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function FunkcjePage() {
  const features = [
    {
      icon: Activity,
      title: "Postęp w czasie rzeczywistym",
      description: "Śledź aktualny status każdego etapu projektu",
      color: "text-blue-600 bg-blue-100",
    },
    {
      icon: FolderOpen,
      title: "Centrum plików",
      description: "Dostęp do wszystkich materiałów projektowych",
      color: "text-purple-600 bg-purple-100",
    },
    {
      icon: MessageSquare,
      title: "Komunikacja z zespołem",
      description: "Bezpośredni kontakt i historia rozmów",
      color: "text-green-600 bg-green-100",
    },
    {
      icon: Shield,
      title: "Bezpieczeństwo",
      description: "Najwyższe standardy ochrony danych",
      color: "text-orange-600 bg-orange-100",
    },
  ]

  const benefits = [
    "Pełna transparentność procesu realizacji",
    "Dostęp 24/7 z dowolnego urządzenia",
    "Automatyczne powiadomienia o zmianach",
    "Historia wszystkich modyfikacji",
    "Bezpieczne udostępnianie materiałów",
    "Profesjonalne raportowanie postępów",
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Co znajdziesz w panelu?</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Wszystkie narzędzia potrzebne do monitorowania Twojego projektu
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Główne korzyści</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gray-900 rounded-2xl p-8 text-center text-white"
          >
            <h3 className="text-2xl font-bold mb-4">Masz pytania o Panel Klienta?</h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Skontaktuj się z nami, aby otrzymać więcej informacji lub zostać powiadomionym o uruchomieniu panelu.
            </p>
            <Button asChild className="bg-orange-500 hover:bg-orange-600">
              <Link href="#kontakt">Skontaktuj się z nami →</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
