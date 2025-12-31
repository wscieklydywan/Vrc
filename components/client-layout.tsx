"use client"
import { usePathname } from "next/navigation"
import type React from "react"
import { ThemeProvider } from "./theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import CookiesBanner from "@/components/cookies-banner"
import Script from "next/script"
import { LanguageProvider } from "@/contexts/language-context"
import { Toaster } from "@/components/ui/toaster"

interface ClientLayoutProps {
  children: React.ReactNode
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const pathname = usePathname()

  const hideFooter =
    pathname === "/seo-audit" ||
    pathname === "/uslugi/web-dev" ||
    pathname === "/uslugi/social-media" ||
    pathname === "/uslugi/branding" ||
    pathname === "/uslugi/web-apps" ||
    pathname === "/uslugi/print" ||
    pathname === "/uslugi/ai" ||
    pathname === "/funzone" ||
    pathname === "/portfolio" ||
    pathname === "/admin" ||
    pathname.startsWith("/portfolio/")

  const hideNavbar = pathname === "/admin"

  const hideCookieBanner = false

  return (
    <div className="font-sans">
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
        <LanguageProvider>
          {!hideNavbar && <Navbar />}
          {children}
          {!hideFooter && <Footer />}
          {!hideCookieBanner && <CookiesBanner />}
          <Toaster />
        </LanguageProvider>

        {/* Google reCAPTCHA */}
        <Script src="https://www.google.com/recaptcha/api.js" strategy="lazyOnload" />

        {/* Google Analytics */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=YOUR_MEASUREMENT_ID`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'YOUR_MEASUREMENT_ID');
          `}
        </Script>
      </ThemeProvider>
    </div>
  )
}
