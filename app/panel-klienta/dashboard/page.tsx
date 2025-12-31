"use client"

import { motion } from "framer-motion"
import {
  ArrowLeft,
  Download,
  MessageCircle,
  Calendar,
  FileText,
  Users,
  Clock,
  CheckCircle,
  BarChart3,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const projects = [
    {
      id: 1,
      name: "Strona internetowa - Firma ABC",
      progress: 75,
      status: "W trakcie",
      nextDeadline: "15 stycznia 2024",
      lastUpdate: "2 dni temu",
    },
    {
      id: 2,
      name: "Kampania SEO - Sklep XYZ",
      progress: 45,
      status: "W trakcie",
      nextDeadline: "22 stycznia 2024",
      lastUpdate: "1 dzień temu",
    },
  ]

  const recentFiles = [
    { name: "Logo_final_v3.png", date: "Dzisiaj", size: "2.4 MB" },
    { name: "Mockup_strony_glownej.pdf", date: "Wczoraj", size: "5.1 MB" },
    { name: "Paleta_kolorow.ai", date: "3 dni temu", size: "1.8 MB" },
  ]

  const messages = [
    { from: "Zespół Reklamour", message: "Przesłaliśmy nową wersję logo do akceptacji", time: "2h temu" },
    { from: "Jan Kowalski", message: "Świetna robota! Możemy przejść do następnego etapu", time: "1 dzień temu" },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/panel-klienta">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Powrót
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Panel Klienta</h1>
              <p className="text-gray-600">Witaj ponownie, Jan!</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              2 aktywne projekty
            </Badge>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Projects Overview */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-orange-500" />
                    Twoje projekty
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{project.name}</h3>
                          <p className="text-sm text-gray-600">Ostatnia aktualizacja: {project.lastUpdate}</p>
                        </div>
                        <Badge variant={project.status === "W trakcie" ? "default" : "secondary"}>
                          {project.status}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Postęp</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          Następny termin: {project.nextDeadline}
                        </div>
                        <Button variant="outline" size="sm">
                          Zobacz szczegóły
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Files */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Najnowsze pliki
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentFiles.map((file, index) => (
                      <motion.div
                        key={file.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{file.name}</p>
                            <p className="text-sm text-gray-600">
                              {file.date} • {file.size}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Szybkie akcje</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Napisz wiadomość
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Pobierz wszystkie pliki
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Umów spotkanie
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Messages */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MessageCircle className="w-5 h-5 text-green-500" />
                    Wiadomości
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="border-l-4 border-orange-500 pl-4 py-2"
                    >
                      <p className="text-sm font-medium text-gray-900">{message.from}</p>
                      <p className="text-sm text-gray-600 mt-1">{message.message}</p>
                      <p className="text-xs text-gray-500 mt-2">{message.time}</p>
                    </motion.div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Zobacz wszystkie
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Status */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Status konta</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Konto aktywne</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span className="text-sm">2 projekty w realizacji</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Zespół przypisany</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
