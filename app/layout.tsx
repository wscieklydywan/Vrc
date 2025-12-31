import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import ClientLayout from "@/components/client-layout"

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  title: "Reklam - Agencja Reklamowa",
  description: "Profesjonalna agencja reklamowa oferująca kompleksowe usługi marketingowe",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" suppressHydrationWarning className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Reklamour",
              image: "https://reklamour.pl/og-image.jpg",
              url: "https://reklamour.pl",
              telephone: "+48796646442",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Gruntowa 44SJ",
                addressLocality: "Rybnik",
                postalCode: "44-270",
                addressCountry: "PL",
              },
              description:
                "Nowoczesna agencja marketingowa: SEO, strony www, reklama, grafika, wdrażanie technologii AI w marketingu.",
              areaServed: [
                "Rybnik",
                "Wodzisław Śląski",
                "Racibórz",
                "Rydułtowy",
                "Jejkowice",
                "Gaszowice",
                "Szczerbice",
                "Lyski",
                "Katowice",
                "Gliwice",
              ],
            }),
          }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
