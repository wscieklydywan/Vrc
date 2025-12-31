"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  Phone,
  Shield,
  Share2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Globe,
  FileText,
  ImageIcon,
  BarChart3,
  Smartphone,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Eye,
  Calendar,
  ExternalLink,
  Download,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import type { SEOAuditResult } from "@/app/actions/seo-audit"
import { ContactDialog } from "./contact-dialog"
import { TriangleSeparator } from "./triangle-separator"

interface SEOReportProps {
  result: SEOAuditResult
  onNewAudit: () => void
}

export default function SEOReport({ result, onNewAudit }: SEOReportProps) {
  const [animateScore, setAnimateScore] = useState(0)
  const [animateNumber, setAnimateNumber] = useState(0)
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  const getElementText = (count: number) => {
    if (count === 1) return "element"
    if (count >= 2 && count <= 4) return "elementy"
    return "elementów"
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateScore(result.score)

      const duration = 2000
      const steps = 60
      const increment = result.score / steps
      let current = 0

      const numberTimer = setInterval(() => {
        current += increment
        if (current >= result.score) {
          setAnimateNumber(result.score)
          clearInterval(numberTimer)
        } else {
          setAnimateNumber(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(numberTimer)
    }, 500)

    return () => clearTimeout(timer)
  }, [result.score])

  const toggleExpanded = (itemName: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemName) ? prev.filter((name) => name !== itemName) : [...prev, itemName],
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "#10b981"
    if (score >= 60) return "#f59e0b"
    return "#ef4444"
  }

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-emerald-500 to-green-600"
    if (score >= 60) return "from-amber-500 to-orange-600"
    return "from-red-500 to-rose-600"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Wybitny"
    if (score >= 80) return "Bardzo dobry"
    if (score >= 60) return "Wymaga uwagi"
    if (score >= 40) return "Średni"
    return "Wymaga poprawy"
  }

  const generatePDFReport = () => {
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      const allChecks = [
        {
          name: "Tytuł",
          status: result.title.status,
          content: result.title.content,
          length: result.title.length,
          recommendation: result.title.recommendation,
        },
        {
          name: "Meta opis",
          status: result.metaDescription.status,
          content: result.metaDescription.content,
          length: result.metaDescription.length,
          recommendation: result.metaDescription.recommendation,
        },
        {
          name: "H1",
          status: result.h1Tags.status,
          content: result.h1Tags.content.join(", "),
          count: result.h1Tags.count,
          recommendation: result.h1Tags.recommendation,
        },
        {
          name: "HTTPS",
          status: result.ssl.status,
          enabled: result.ssl.enabled,
          recommendation: result.ssl.recommendation,
        },
        {
          name: "ALT obrazów",
          status: result.images.status,
          percentage: result.images.percentage,
          withAlt: result.images.withAlt,
          total: result.images.total,
          recommendation: result.images.recommendation,
        },
        {
          name: "Analytics",
          status: result.googleAnalytics.status,
          detected: result.googleAnalytics.detected,
          recommendation: result.googleAnalytics.recommendation,
        },
        {
          name: "Open Graph",
          status: result.openGraph.status,
          score: result.openGraph.score,
          recommendation: result.openGraph.recommendation,
        },
        {
          name: "Mobile",
          status: result.viewport.status,
          present: result.viewport.present,
          recommendation: result.viewport.recommendation,
        },
      ]

      const getStatusIcon = (status: string) => {
        switch (status) {
          case "good":
            return "✓"
          case "warning":
            return "⚠"
          case "error":
            return "✗"
          default:
            return "?"
        }
      }

      const getStatusColor = (status: string) => {
        switch (status) {
          case "good":
            return "#28a745" // Green
          case "warning":
            return "#ffc107" // Yellow
          case "error":
            return "#dc3545" // Red
          default:
            return "#6c757d" // Gray
        }
      }

      const getStatusBgColor = (status: string) => {
        switch (status) {
          case "good":
            return "#d4edda" // Light Green
          case "warning":
            return "#fff3cd" // Light Yellow
          case "error":
            return "#f8d7da" // Light Red
          default:
            return "#e9ecef" // Light Gray
        }
      }

      printWindow.document.write(`
   <html>
     <head>
       <title>Raport SEO - ${result.url}</title>
       <meta charset="UTF-8">
       <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
       <style>
         * { margin: 0; padding: 0; box-sizing: border-box; }
         body {
           font-family: 'Geist Sans', sans-serif;
           line-height: 1.6;
           color: #343a40; /* Dark gray text */
           background: #f8f9fa; /* Light gray background */
           font-size: 14px;
         }
         .container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }

         .header {
           text-align: center;
           margin-bottom: 40px;
           padding: 30px;
           background: #ffffff; /* White background */
           border: 1px solid #e9ecef; /* Light border */
           border-radius: 12px;
           box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
         }

         .logo {
           font-family: 'Space Grotesk', sans-serif;
           font-size: 32px;
           font-weight: bold;
           color: #212529; /* Darker gray for logo */
           margin-bottom: 15px;
           letter-spacing: -0.8px;
         }

         .url {
           font-size: 18px;
           color: #495057;
           margin: 10px 0;
           word-break: break-all;
           font-weight: 600;
         }

         .date {
           color: #6c757d;
           font-size: 12px;
           margin-bottom: 20px;
         }

         .score-container {
           display: inline-block;
           position: relative;
           margin: 25px 0;
           padding: 15px 30px;
           background: #ffffff;
           border-radius: 10px;
           box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
           border: 1px solid #e9ecef;
         }

         .score {
           font-family: 'Space Grotesk', sans-serif;
           font-size: 52px;
           font-weight: bold;
           color: ${getScoreColor(result.score)};
           text-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
         }

         .score-label {
           font-size: 16px;
           font-weight: 600;
           color: ${getScoreColor(result.score)};
           margin-top: 5px;
         }

         .summary {
           background: #ffffff;
           padding: 25px;
           border-radius: 8px;
           margin: 30px 0;
           border-left: 5px solid #007bff; /* Primary blue accent */
           box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
         }

         .summary h2 {
           font-family: 'Space Grotesk', sans-serif;
           color: #212529;
           margin-bottom: 15px;
           font-size: 22px;
           display: flex;
           align-items: center;
           gap: 10px;
         }
         .summary h2::before {
           content: '📊';
           font-size: 1.2em;
         }

         .summary-stats {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
           gap: 20px;
           margin-top: 20px;
         }

         .stat {
           text-align: center;
           padding: 18px;
           background: #f8f9fa; /* Lighter background for stats */
           border-radius: 8px;
           border: 1px solid #dee2e6;
           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
         }

         .stat-number {
           font-family: 'Space Grotesk', sans-serif;
           font-size: 28px;
           font-weight: bold;
           margin-bottom: 8px;
         }

         .stat-label {
           font-size: 13px;
           color: #555;
         }

         .stat-good { color: #28a745; }
         .stat-warning { color: #ffc107; }
         .stat-error { color: #dc3545; }

         .checks { margin: 40px 0; }

         .checks h2 {
           font-family: 'Space Grotesk', sans-serif;
           margin-bottom: 25px;
           color: #212529;
           font-size: 24px;
           text-align: center;
           position: relative;
           padding-bottom: 10px;
         }
         .checks h2::after {
           content: '';
           position: absolute;
           left: 50%;
           transform: translateX(-50%);
           bottom: 0;
           width: 60px;
           height: 3px;
           background-color: #007bff; /* Primary blue accent */
           border-radius: 2px;
         }

         .check-item {
           background: white;
           border: 1px solid #e9ecef;
           border-radius: 10px;
           margin-bottom: 20px;
           overflow: hidden;
           box-shadow: 0 3px 8px rgba(0, 0, 0, 0.05);
         }

         .check-header {
           padding: 20px;
           border-bottom: 1px solid #e9ecef;
           background: #f8f9fa;
           display: flex;
           align-items: center;
           justify-content: space-between;
         }

         .check-title {
           font-family: 'Space Grotesk', sans-serif;
           font-size: 18px;
           font-weight: bold;
           color: #212529;
           display: flex;
           align-items: center;
           gap: 12px;
         }

         .status-badge {
           padding: 6px 12px;
           border-radius: 20px;
           font-size: 12px;
           font-weight: 600;
           display: inline-flex;
           align-items: center;
           gap: 5px;
         }
         .status-badge.good { background-color: ${getStatusBgColor("good")}; color: ${getStatusColor("good")}; }
         .status-badge.warning { background-color: ${getStatusBgColor("warning")}; color: ${getStatusColor("warning")}; }
         .status-badge.error { background-color: ${getStatusBgColor("error")}; color: ${getStatusColor("error")}; }

         .check-content {
           padding: 20px;
           font-size: 13px;
           color: #495057;
         }

         .check-row {
           margin-bottom: 15px;
           padding-bottom: 15px;
           border-bottom: 1px dashed #e9ecef;
         }

         .check-row:last-child {
           border-bottom: none;
           margin-bottom: 0;
           padding-bottom: 0;
         }

         .check-label {
           font-weight: 600;
           color: #343a40;
           margin-bottom: 5px;
         }

         .check-value {
           word-break: break-word;
           background-color: #f1f3f5;
           padding: 8px 12px;
           border-radius: 5px;
           font-family: monospace;
           font-size: 12px;
           color: #495057;
         }

         .recommendation {
           background: #e6f7ff; /* Very light blue for recommendation */
           padding: 18px;
           border-radius: 8px;
           border-left: 5px solid #007bff; /* Primary blue accent */
           margin-top: 20px;
           box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
         }

         .recommendation-title {
           font-family: 'Space Grotesk', sans-serif;
           font-weight: 700;
           color: #007bff;
           margin-bottom: 10px;
           display: flex;
           align-items: center;
           gap: 8px;
         }
         .recommendation-title::before {
           content: '💡';
           font-size: 1.1em;
         }

         .footer {
           margin-top: 50px;
           padding-top: 30px;
           border-top: 1px solid #e9ecef;
           text-align: center;
           background: #ffffff;
           padding-bottom: 20px;
           border-radius: 12px;
           box-shadow: 0 4px 10px rgba(0, 0, 0, 0.03);
         }

         .contact-info {
           background: #f8f9fa; /* Light gray background for contact */
           padding: 25px;
           border-radius: 10px;
           margin-top: 20px;
           border: 1px solid #dee2e6;
           box-shadow: 0 2px 5px rgba(0, 0, 0, 0.03);
         }

         .contact-title {
           font-family: 'Space Grotesk', sans-serif;
           font-size: 20px;
           font-weight: bold;
           color: #212529;
           margin-bottom: 15px;
         }

         .contact-item {
           margin-bottom: 8px;
           color: #495057;
           font-size: 13px;
         }
         .contact-item strong {
           color: #343a40;
         }

         .powered-by {
           margin-top: 20px;
           color: #6c757d;
           font-size: 11px;
         }

         @media print {
           body { font-size: 11px; }
           .container { padding: 20px; }
           .header { padding: 20px; }
           .score { font-size: 40px; }
           .summary-stats { grid-template-columns: repeat(2, 1fr); }
           .logo { font-size: 28px; }
           .url { font-size: 16px; }
           .check-title { font-size: 16px; }
         }
       </style>
     </head>
     <body>
       <div class="container">
         <div class="header">
           <div class="logo">REKLAMOUR - Raport SEO</div>
           <div class="url"><strong>Strona:</strong> ${result.url}</div>
           <div class="date">Data analizy: ${new Date(result.timestamp).toLocaleDateString("pl-PL", {
             year: "numeric",
             month: "long",
             day: "numeric",
             hour: "2-digit",
             minute: "2-digit",
           })}</div>
           <div class="score-container">
             <div class="score">${result.score}/100</div>
             <div class="score-label">${getScoreLabel(result.score)}</div>
           </div>
         </div>

         <div class="summary">
           <h2>Podsumowanie analizy</h2>
           <p>Przeprowadziliśmy kompleksową analizę ${allChecks.length} kluczowych czynników SEO Twojej strony internetowej.</p>

           <div class="summary-stats">
             <div class="stat">
               <div class="stat-number stat-good">${allChecks.filter((c) => c.status === "good").length}</div>
               <div class="stat-label">Elementy OK</div>
             </div>
             <div class="stat">
               <div class="stat-number stat-warning">${allChecks.filter((c) => c.status === "warning").length}</div>
               <div class="stat-label">Do poprawy</div>
             </div>
             <div class="stat">
               <div class="stat-number stat-error">${allChecks.filter((c) => c.status === "error").length}</div>
               <div class="stat-label">Wymagają naprawy</div>
             </div>
           </div>
         </div>

         <div class="checks">
           <h2>Szczegółowe wyniki</h2>

           ${allChecks
             .map(
               (check) => `
             <div class="check-item">
               <div class="check-header">
                 <div class="check-title">
                   ${check.name}
                 </div>
                 <span class="status-badge ${check.status}">
                   ${getStatusIcon(check.status)} ${check.status === "good" ? "OK" : check.status === "warning" ? "Uwaga" : "Błąd"}
                 </span>
               </div>
               <div class="check-content">
                 ${
                   check.content
                     ? `
                   <div class="check-row">
                     <div class="check-label">Obecna zawartość:</div>
                     <div class="check-value">${check.content}</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.length
                     ? `
                   <div class="check-row">
                     <div class="check-label">Długość:</div>
                     <div class="check-value">${check.length} znaków</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.count !== undefined
                     ? `
                   <div class="check-row">
                     <div class="check-label">Liczba elementów:</div>
                     <div class="check-value">${check.count}</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.percentage !== undefined
                     ? `
                   <div class="check-row">
                     <div class="check-label">Pokrycie:</div>
                     <div class="check-value">${check.percentage}% (${check.withAlt}/${check.total})</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.enabled !== undefined
                     ? `
                   <div class="check-row">
                     <div class="check-label">Status:</div>
                     <div class="check-value">${check.enabled ? "Aktywne" : "Nieaktywne"}</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.detected !== undefined
                     ? `
                   <div class="check-row">
                     <div class="check-label">Wykryto:</div>
                     <div class="check-value">${check.detected ? "Tak" : "Nie"}</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.present !== undefined
                     ? `
                   <div class="check-row">
                     <div class="check-label">Responsywność:</div>
                     <div class="check-value">${check.present ? "Tak" : "Nie"}</div>
                   </div>
                 `
                     : ""
                 }
                 ${
                   check.score !== undefined
                     ? `
                   <div class="check-row">
                     <div class="check-label">Wynik:</div>
                     <div class="check-value">${check.score}/5 tagów</div>
                   </div>
                 `
                     : ""
                 }

                 <div class="recommendation">
                   <div class="recommendation-title">Rekomendacja:</div>
                   <div>${check.recommendation}</div>
                 </div>
               </div>
             </div>
           `,
             )
             .join("")}
         </div>

         <div class="footer">
           <div class="contact-info">
             <div class="contact-title">Potrzebujesz pomocy z SEO?</div>
             <div class="contact-item"><strong>Telefon:</strong> +48 796 646 442 / +48 786 941 511</div>
             <div class="contact-item"><strong>Email:</strong> biuro@reklamour.pl</div>
             <div class="contact-item"><strong>Adres:</strong> ul. Gruntowa 44SJ, 44-270 Rybnik</div>
             <div class="powered-by">
               Raport wygenerowany przez Reklamour - Agencja Marketingowa
             </div>
           </div>
         </div>
       </div>
     </body>
   </html>
 `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  const allChecks = [
    {
      name: "Tytuł",
      status: result.title.status,
      description: result.title.content ? `${result.title.content.slice(0, 80)}...` : "Brak tytułu strony",
      icon: FileText,
      details: {
        content: result.title.content,
        length: result.title.length,
        recommendation: result.title.recommendation,
        explanation:
          "Tytuł strony to pierwszy element, który widzą użytkownicy w wynikach wyszukiwania. Powinien być unikalny, opisowy i zawierać główne słowa kluczowe.",
      },
    },
    {
      name: "Meta opis",
      status: result.metaDescription.status,
      description: result.metaDescription.content
        ? `${result.metaDescription.content.slice(0, 80)}...`
        : "Brak meta opisu",
      icon: FileText,
      details: {
        content: result.metaDescription.content,
        length: result.metaDescription.length,
        recommendation: result.metaDescription.recommendation,
        explanation:
          "Meta opis to krótki tekst wyświetlany pod tytułem w wynikach wyszukiwania. Zachęca użytkowników do kliknięcia w Twoją stronę.",
      },
    },
    {
      name: "H1",
      status: result.h1Tags.status,
      description: `${result.h1Tags.count} ${result.h1Tags.count === 1 ? "nagłówek" : "nagłówków"}`,
      icon: FileText,
      details: {
        content: result.h1Tags.content.join(", "),
        count: result.h1Tags.count,
        recommendation: result.h1Tags.recommendation,
        explanation:
          "Nagłówek H1 to główny tytuł strony. Powinna być tylko jedna na stronie i zawierać najważniejsze słowa kluczowe.",
      },
    },
    {
      name: "HTTPS",
      status: result.ssl.status,
      description: result.ssl.enabled ? "Zabezpieczona" : "Niezabezpieczona",
      icon: Shield,
      details: {
        enabled: result.ssl.enabled,
        recommendation: result.ssl.recommendation,
        explanation:
          "HTTPS to protokół szyfrujący komunikację między przeglądarką a serwerem. Google preferuje bezpieczne strony w wynikach wyszukiwania.",
      },
    },
    {
      name: "ALT obrazów",
      status: result.images.status,
      description: `${result.images.percentage}% ma opisy`,
      icon: ImageIcon,
      details: {
        withAlt: result.images.withAlt,
        total: result.images.total,
        percentage: result.images.percentage,
        recommendation: result.images.recommendation,
        explanation:
          "Atrybuty ALT opisują obrazy dla osób niewidomych i pomagają wyszukiwarkom zrozumieć zawartość obrazów.",
      },
    },
    {
      name: "Analytics",
      status: result.googleAnalytics.status,
      description: result.googleAnalytics.detected ? "Wykryto GA" : "Brak GA",
      icon: BarChart3,
      details: {
        detected: result.googleAnalytics.detected,
        recommendation: result.googleAnalytics.recommendation,
        explanation:
          "Google Analytics pozwala śledzić ruch na stronie, zachowania użytkowników i mierzyć skuteczność SEO.",
      },
    },
    {
      name: "Open Graph",
      status: result.openGraph.status,
      description: `${result.openGraph.score}/5 tagów OG`,
      icon: Share2,
      details: {
        score: result.openGraph.score,
        recommendation: result.openGraph.recommendation,
        explanation:
          "Tagi Open Graph kontrolują jak Twoja strona wygląda gdy ktoś udostępnia ją w mediach społecznościowych.",
      },
    },
    {
      name: "Mobile",
      status: result.viewport.status,
      description: result.viewport.present ? "Responsywna" : "Nie responsywna",
      icon: Smartphone,
      details: {
        present: result.viewport.present,
        recommendation: result.viewport.recommendation,
        explanation:
          "Responsywność oznacza, że strona dostosowuje się do różnych rozmiarów ekranów. Google preferuje strony mobilne.",
      },
    },
  ]

  // Grupowanie według statusu
  const errorItems = allChecks.filter((item) => item.status === "error")
  const warningItems = allChecks.filter((item) => item.status === "warning")
  const goodItems = allChecks.filter((item) => item.status === "good")

  const renderGroup = (
    items: typeof allChecks,
    title: string,
    icon: React.ReactNode,
    colorClass: string,
    bgClass: string,
  ) => {
    if (items.length === 0) return null

    return (
      <div className={`mb-0`}>
        <div className="flex items-center gap-3 mb-6 px-1">
          <div className={`p-2.5 rounded-lg ${colorClass} shadow-md flex-shrink-0`}>{icon}</div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xl font-bold text-gray-900 font-space-grotesk mb-1">{title}</h4>
            <div className="flex items-center gap-3">
              <div className="h-1 bg-gray-200 rounded-full flex-1 max-w-24">
                <div
                  className={`h-full rounded-full ${colorClass.includes("red") ? "bg-red-500" : colorClass.includes("amber") ? "bg-amber-500" : "bg-emerald-500"}`}
                  style={{ width: `${(items.length / allChecks.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded font-poppins">
                {items.length} {getElementText(items.length)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {items.map((check, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white shadow-md hover:shadow-lg transition-all duration-300 rounded-2xl group"
            >
              <div className="overflow-hidden rounded-2xl">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 group-hover:bg-gray-100 group-hover:border-gray-300 transition-all duration-300 flex-shrink-0">
                        <check.icon className="h-4 w-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold text-gray-900 font-space-grotesk text-base mb-1">{check.name}</h5>
                        <p className="text-gray-600 font-poppins text-xs leading-relaxed">{check.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                      <div
                        className={`p-2 rounded-full shadow-sm ${
                          check.status === "good"
                            ? "bg-gradient-to-r from-emerald-500 to-green-600"
                            : check.status === "warning"
                              ? "bg-gradient-to-r from-amber-500 to-orange-600"
                              : "bg-red-500"
                        }`}
                      >
                        {check.status === "good" ? (
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        ) : check.status === "warning" ? (
                          <AlertCircle className="h-4 w-4 text-white" />
                        ) : (
                          <XCircle className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span
                        className={`text-xs font-bold font-space-grotesk ${
                          check.status === "good"
                            ? "text-emerald-700"
                            : check.status === "warning"
                              ? "text-amber-700"
                              : "text-red-700"
                        }`}
                      >
                        {check.status === "good" ? "OK" : check.status === "warning" ? "Uwaga" : "Błąd"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expand button at bottom */}
                <div
                  className="border-t border-gray-100 bg-gray-50/50 hover:bg-gray-100/50 transition-colors cursor-pointer"
                  onClick={() => toggleExpanded(check.name)}
                >
                  <div className="flex items-center justify-center py-3">
                    <div className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
                      <span className="text-xs font-medium font-poppins">
                        {expandedItems.includes(check.name) ? "Zwiń szczegóły" : "Zobacz szczegóły"}
                      </span>
                      {expandedItems.includes(check.name) ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {expandedItems.includes(check.name) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="border-t border-gray-200 bg-gray-100/50 overflow-hidden"
                >
                  <div className="p-6 space-y-6">
                    {/* Status */}
                    <div className="flex justify-start">
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium border shadow-sm ${
                          check.status === "good"
                            ? "bg-white text-green-700 border-green-400"
                            : check.status === "warning"
                              ? "bg-white text-amber-700 border-amber-400"
                              : "bg-white text-red-700 border-red-400"
                        }`}
                      >
                        {check.status === "good" ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : check.status === "warning" ? (
                          <AlertCircle className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        <span>
                          {check.status === "good"
                            ? "OK"
                            : check.status === "warning"
                              ? "Wymaga uwagi"
                              : "Wymaga naprawy"}
                        </span>
                      </div>
                    </div>

                    {/* Content Grid */}
                    <div className="grid gap-4 lg:grid-cols-2">
                      {/* Wyjaśnienie */}
                      <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <Eye className="h-4 w-4 text-gray-600" />
                          <h6 className="font-medium text-gray-900 font-space-grotesk text-sm">Wyjaśnienie</h6>
                        </div>
                        <p className="text-gray-700 font-poppins text-sm leading-relaxed">
                          {check.details.explanation}
                        </p>
                      </div>

                      {/* Rekomendacja */}
                      <div className="bg-white rounded-lg p-4 border border-blue-300 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <AlertCircle className="h-4 w-4 text-blue-600" />
                          <h6 className="font-medium text-gray-900 font-space-grotesk text-sm">Rekomendacja</h6>
                        </div>
                        <p className="text-gray-700 font-poppins text-sm leading-relaxed">
                          {check.details.recommendation}
                        </p>
                      </div>
                    </div>

                    {/* Obecna zawartość */}
                    {check.details.content && (
                      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-600" />
                            <h6 className="font-medium text-gray-900 font-space-grotesk text-sm">Obecna zawartość</h6>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="bg-gray-50 p-3 rounded border border-gray-200">
                            <code className="font-mono text-xs text-gray-800 break-all leading-relaxed block">
                              {check.details.content || "Brak zawartości"}
                            </code>
                          </div>
                          {check.details.length && (
                            <div className="mt-3 flex items-center gap-3">
                              <div className="flex items-center gap-1 text-xs text-gray-600">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                                <span>{check.details.length} znaków</span>
                              </div>
                              <div
                                className={`px-2 py-1 rounded text-xs font-medium ${
                                  check.details.length >= 50 && check.details.length <= 60
                                    ? "bg-green-100 text-green-700"
                                    : "bg-amber-100 text-amber-700"
                                }`}
                              >
                                {check.details.length >= 50 && check.details.length <= 60
                                  ? "Optymalna długość"
                                  : "Wymaga dostosowania"}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Statystyki - liczba elementów */}
                    {check.details.count !== undefined && (
                      <div className="bg-white rounded-lg border border-gray-200 p-4 text-center shadow-sm">
                        <div className="text-2xl font-bold text-gray-900 font-space-grotesk mb-1">
                          {check.details.count}
                        </div>
                        <p className="text-gray-600 font-poppins text-sm">
                          {check.details.count === 1
                            ? "element"
                            : check.details.count >= 2 && check.details.count <= 4
                              ? "elementy"
                              : "elementów"}
                        </p>
                      </div>
                    )}

                    {/* Statystyki - procenty */}
                    {check.details.percentage !== undefined && (
                      <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Pokrycie opisami ALT</span>
                            <span className="text-sm font-semibold text-gray-900">{check.details.percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <motion.div
                              className={`h-2 rounded-full ${
                                check.details.percentage >= 80
                                  ? "bg-green-500"
                                  : check.details.percentage >= 60
                                    ? "bg-amber-500"
                                    : "bg-red-500"
                              }`}
                              initial={{ width: 0 }}
                              animate={{ width: `${check.details.percentage}%` }}
                              transition={{ duration: 1.2, delay: 0.3 }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 bg-gray-50 rounded border border-gray-200">
                            <div className="text-lg font-bold text-gray-900 font-space-grotesk mb-1">
                              {check.details.withAlt}
                            </div>
                            <div className="text-xs text-gray-600">Z opisem</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded border border-gray-200">
                            <div className="text-lg font-bold text-gray-900 font-space-grotesk mb-1">
                              {check.details.total}
                            </div>
                            <div className="text-xs text-gray-600">Wszystkich</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Boolean status */}
                    {(check.details.enabled !== undefined ||
                      check.details.detected !== undefined ||
                      check.details.present !== undefined) && (
                      <div className="bg-white rounded-lg border border-gray-200 p-4 text-center shadow-sm">
                        <div
                          className={`text-2xl font-bold font-space-grotesk mb-1 ${
                            check.details.enabled || check.details.detected || check.details.present
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {check.details.enabled || check.details.detected || check.details.present ? "✓" : "✗"}
                        </div>
                        <p className="text-gray-600 font-poppins text-sm">
                          {check.details.enabled || check.details.detected || check.details.present
                            ? "Aktywne"
                            : "Nieaktywne"}
                        </p>
                      </div>
                    )}
                  </div>
                  {/* Prosta strzałka w górę na końcu */}
                  <div className="flex justify-center py-2">
                    <button
                      onClick={() => toggleExpanded(check.name)}
                      className="p-3 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  const scrollToSEOSection = () => {
    const section = document.getElementById("seo-audit")
    if (section) {
      // Get navbar height for offset
      const navbar = document.querySelector("header")
      const headerHeight = navbar?.offsetHeight || 54
      const yOffset = -headerHeight - 20
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset

      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  const handleNewAudit = (e: React.MouseEvent) => {
    e.preventDefault()

    if (isHomePage) {
      // If already on homepage, scroll directly to section
      scrollToSEOSection()
    } else {
      // If on different page, navigate to homepage first, then scroll
      router.push("/")

      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        scrollToSEOSection()
      }, 500) // Increased timeout to ensure page is fully loaded
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full flex-grow">
        {/* Main Score Section - teraz zawiera tytuł, link i dymek uwagi */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="px-6 py-16 pt-40 md:pt-36 bg-gradient-to-br from-white via-gray-50 to-blue-50/30"
        >
          <div className="max-w-5xl mx-auto text-center">
            {/* Nagłówek z linkiem i datą - PRZENIESIONY NA GÓRĘ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-4 mb-16"
            >
              <h1 className="text-4xl font-bold font-space-grotesk text-gray-900 mb-2">Raport SEO dla</h1>
              <div className="flex flex-col items-center gap-1.5 mb-4">
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors text-lg font-semibold font-space-grotesk break-all"
                >
                  <Globe className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate max-w-[250px] sm:max-w-none">
                    {result.url.replace(/^https?:\/\//, "").replace(/^www\./, "www.")}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
                </a>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 font-poppins">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>
                    {new Date(result.timestamp).toLocaleDateString("pl-PL", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </motion.div>

            {result.score < 50 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative mb-8 max-w-xs mx-auto"
              >
                <div className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-3 rounded-xl shadow-md">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <AlertTriangle className="h-4 w-4 text-white" />
                    </div>
                    <p className="font-bold font-space-grotesk text-sm mb-1">Uwaga!</p>
                    <p className="text-xs font-poppins opacity-95 leading-tight">Wymaga natychmiastowej uwagi</p>
                  </div>
                </div>
                {/* Strzałka */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-red-500"></div>
                </div>
              </motion.div>
            )}

            <div className="relative inline-block mb-8">
              <svg className="w-40 h-40 relative z-10" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={getScoreColor(result.score)}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${animateScore * 2.83} 283`}
                  strokeDashoffset="0"
                  transform="rotate(-90 50 50)"
                  initial={{ strokeDasharray: "0 283" }}
                  animate={{ strokeDasharray: `${animateScore * 2.83} 283` }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <text
                  x="50"
                  y="50"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="24"
                  fontWeight="bold"
                  fill="#1f2937"
                  className="font-space-grotesk"
                >
                  {animateNumber}
                </text>
              </svg>
              {/* Subtelne tło dla licznika */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white rounded-full shadow-lg border border-gray-100/50 -z-10"
              ></motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-4"
            >
              <div
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-bold font-space-grotesk text-lg shadow-lg bg-gradient-to-r ${getScoreGradient(result.score)}`}
              >
                <span>{getScoreLabel(result.score)}</span>
              </div>
              <p className="text-gray-600 font-poppins text-lg max-w-2xl mx-auto leading-relaxed">
                Kompleksowa analiza {allChecks.length} kluczowych czynników SEO Twojej strony internetowej
              </p>
            </motion.div>
            {/* Strzałka w dół - Zwiększona animacja i przesunięcie w dół */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 30 }} // Przesunięto strzałkę bardziej w dół
              transition={{
                duration: 1.2,
                delay: 1.0,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="mt-8 flex justify-center"
            >
              <ChevronDown className="h-6 w-6 text-gray-400" />
            </motion.div>
          </div>
        </motion.div>
        {/* Details Section */}
        <div className="px-6 pt-4 pb-12 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-5xl mx-auto">
            {/* Render groups in order: errors, warnings, good */}
            {errorItems.length > 0 && (
              <>
                {renderGroup(
                  errorItems,
                  "Wymaga natychmiastowej naprawy",
                  <XCircle className="h-5 w-5 text-white" />,
                  "bg-gradient-to-r from-red-500 to-rose-600",
                  "bg-red-50",
                )}
              </>
            )}

            {warningItems.length > 0 && (
              <>
                {/* Dodano separator tylko jeśli są poprzednie grupy lub to nie jest pierwsza grupa */}
                {errorItems.length > 0 && <TriangleSeparator />}
                {renderGroup(
                  warningItems,
                  "Do poprawy",
                  <AlertCircle className="h-5 w-5 text-white" />,
                  "bg-gradient-to-r from-amber-500 to-orange-600",
                  "bg-amber-50",
                )}
              </>
            )}

            {goodItems.length > 0 && (
              <>
                {/* Dodano separator tylko jeśli są poprzednie grupy lub to nie jest pierwsza grupa */}
                {(errorItems.length > 0 || warningItems.length > 0) && <TriangleSeparator />}
                {renderGroup(
                  goodItems,
                  "Wszystko w porządku",
                  <CheckCircle2 className="h-5 w-5 text-white" />,
                  "bg-gradient-to-r from-emerald-500 to-green-600",
                  "bg-green-50",
                )}
              </>
            )}

            {/* Przyciski "Pobierz raport PDF" i link "Nowa analiza" */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-8"
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 max-w-md mx-auto">
                <Button
                  onClick={generatePDFReport}
                  variant="secondary"
                  className="w-auto px-5 py-2.5 text-sm shadow-sm hover:shadow-md transition-all duration-300"
                  style={{ borderRadius: "3rem" }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Pobierz raport PDF
                </Button>
              </div>
              {/* Nowa analiza jako link tekstowy, poniżej przycisku */}
              <a
                onClick={handleNewAudit}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm cursor-pointer flex items-center justify-center gap-1.5 mt-4"
              >
                <Globe className="h-4 w-4" />
                Wykonaj nową analizę
              </a>
            </motion.div>

            {/* Render a simple hr separator before the contact section */}
            {(errorItems.length > 0 || warningItems.length > 0 || goodItems.length > 0) && (
              <hr className="my-10 border-t border-gray-200" />
            )}

            {/* Sekcja kontaktowa */}
            <div className="text-center mb-10 pt-10">
              <h3 className="text-2xl font-bold font-space-grotesk text-gray-900 mb-3">Potrzebujesz pomocy z SEO?</h3>
              <p className="font-poppins text-base max-w-xl mx-auto text-gray-600 mb-6">
                Skontaktuj się z naszymi ekspertami i zwiększ widoczność swojej strony w wyszukiwarkach.
              </p>
              <Button
                onClick={() => setIsContactDialogOpen(true)}
                className="w-full max-w-xs text-white font-medium py-3 transition-all duration-300 flex items-center justify-center gap-2 font-poppins mx-auto"
                style={{ backgroundColor: "#1e293b", borderRadius: "3rem" }}
              >
                <Phone className="w-4 h-4" />
                Skontaktuj się
              </Button>
            </div>

            {/* Linki nawigacyjne */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <a href="/uslugi/web-dev" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Strony internetowe
              </a>
              <span className="text-gray-300">|</span>
              <a href="/portfolio" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
      <ContactDialog isOpen={isContactDialogOpen} onClose={() => setIsContactDialogOpen(false)} />
    </div>
  )
}
