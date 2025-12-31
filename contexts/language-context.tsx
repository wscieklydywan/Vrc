"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "pl" | "en"

interface Translations {
  [key: string]: {
    pl: string
    en: string
  }
}

// Basic translations
const translations: Translations = {
  "nav.home": {
    pl: "Strona główna",
    en: "Home",
  },
  "nav.about": {
    pl: "O nas",
    en: "About us",
  },
  "nav.services": {
    pl: "Usługi",
    en: "Services",
  },
  "nav.portfolio": {
    pl: "Portfolio",
    en: "Portfolio",
  },
  "nav.blog": {
    pl: "Blog",
    en: "Blog",
  },
  "nav.offer": {
    pl: "Oferta",
    en: "Offer",
  },
  "nav.contact": {
    pl: "Kontakt",
    en: "Contact",
  },
  "hero.title": {
    pl: "Twoja marka - Nasza technologia",
    en: "Your brand - Our technology",
  },
  "hero.subtitle": {
    pl: "Budujemy strategie marketingowe, które wyprzedzają trendy i wykorzystują nowoczesne technologie, aby Twój biznes zawsze był o krok przed konkurencją.",
    en: "We build marketing strategies that stay ahead of trends and use modern technologies to keep your business one step ahead of the competition.",
  },
  "hero.cta.primary": {
    pl: "Poznaj nasze podejście",
    en: "Discover our approach",
  },
  "hero.cta.secondary": {
    pl: "Porozmawiajmy o Twojej marce",
    en: "Let's talk about your brand",
  },
  "about.title": {
    pl: "O Nas",
    en: "About Us",
  },
  "about.subtitle": {
    pl: "Jesteśmy Twoim partnerem w marketingu",
    en: "We are your marketing partner",
  },
  "about.description1": {
    pl: "Reklamour to agencja marketingowa z pasją do tworzenia wyjątkowych strategii, które wyróżniają Twoją markę na tle konkurencji.",
    en: "Reklamour is a marketing agency with a passion for creating unique strategies that make your brand stand out from the competition.",
  },
  "about.description2": {
    pl: "Działamy na rynku od ponad 5 lat, realizując projekty dla klientów z różnych branż.",
    en: "We have been operating on the market for over 5 years, implementing projects for clients from various industries.",
  },
  "about.description3": {
    pl: "Nasz zespół składa się z ekspertów w dziedzinie marketingu cyfrowego, projektowania graficznego, social media i strategii biznesowych.",
    en: "Our team consists of experts in digital marketing, graphic design, social media, and business strategies.",
  },
  "about.cta": {
    pl: "Poznaj nasze usługi",
    en: "Discover our services",
  },
  "services.title": {
    pl: "Nasze Usługi",
    en: "Our Services",
  },
  "services.cta": {
    pl: "Zobacz pełną ofertę usług",
    en: "See our full service offering",
  },
  "services.pricing": {
    pl: "Każdy projekt wyceniamy indywidualnie – skontaktuj się z nami, aby uzyskać ofertę!",
    en: "We price each project individually - contact us to get an offer!",
  },
  "portfolio.title": {
    pl: "Nasze Realizacje",
    en: "Our Portfolio",
  },
  "portfolio.subtitle": {
    pl: "Poznaj przykłady naszych projektów i osiągnięte wyniki dla klientów z różnych branż",
    en: "See examples of our projects and results achieved for clients from various industries",
  },
  "portfolio.cta": {
    pl: "Zobacz więcej realizacji",
    en: "See more projects",
  },
  "why.title": {
    pl: "Dlaczego Reklamour?",
    en: "Why Reklamour?",
  },
  "blog.title": {
    pl: "Blog Marketingowy",
    en: "Marketing Blog",
  },
  "blog.subtitle": {
    pl: "Najnowsze trendy, porady i analizy z branży marketingowej",
    en: "Latest trends, tips and analysis from the marketing industry",
  },
  "blog.cta": {
    pl: "Zobacz wszystkie artykuły",
    en: "See all articles",
  },
  "blog.readmore": {
    pl: "Czytaj więcej",
    en: "Read more",
  },
  "faq.title": {
    pl: "Często zadawane pytania",
    en: "Frequently Asked Questions",
  },
  "newsletter.title": {
    pl: "Bądź na bieżąco",
    en: "Stay updated",
  },
  "newsletter.description": {
    pl: "Zapisz się do naszego newslettera, aby otrzymywać najnowsze porady marketingowe, trendy i oferty specjalne.",
    en: "Subscribe to our newsletter to receive the latest marketing tips, trends and special offers.",
  },
  "contact.title": {
    pl: "Skontaktuj się z Nami",
    en: "Contact Us",
  },
  "contact.info": {
    pl: "Dane kontaktowe",
    en: "Contact information",
  },
  "contact.hours": {
    pl: "Godziny pracy",
    en: "Working hours",
  },
  "contact.weekdays": {
    pl: "Poniedziałek - Piątek: 9:00 - 17:00",
    en: "Monday - Friday: 9:00 - 17:00",
  },
  "contact.weekend": {
    pl: "Sobota - Niedziela: Zamknięte",
    en: "Saturday - Sunday: Closed",
  },
  "contact.follow": {
    pl: "Obserwuj nas",
    en: "Follow us",
  },
  "contact.form.name": {
    pl: "Imię i nazwisko",
    en: "Full name",
  },
  "contact.form.email": {
    pl: "Email",
    en: "Email",
  },
  "contact.form.subject": {
    pl: "Temat",
    en: "Subject",
  },
  "contact.form.message": {
    pl: "Wiadomość",
    en: "Message",
  },
  "contact.form.submit": {
    pl: "Wyślij wiadomość",
    en: "Send message",
  },
  "contact.form.sending": {
    pl: "Wysyłanie...",
    en: "Sending...",
  },
  "contact.form.success": {
    pl: "Dziękujemy! Twoja wiadomość została wysłana. Odpowiemy najszybciej jak to możliwe.",
    en: "Thank you! Your message has been sent. We will respond as soon as possible.",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pl")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLanguage = localStorage.getItem("language") as Language
      if (savedLanguage && (savedLanguage === "pl" || savedLanguage === "en")) {
        setLanguage(savedLanguage)
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("language", language)
    }
  }, [language])

  // Translation function
  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language]
    }
    console.warn(`Translation missing for key: ${key}`)
    return key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
