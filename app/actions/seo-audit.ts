"use server"

import { load } from "cheerio"

export interface SEOAuditResult {
  url: string
  score: number
  timestamp: string

  // Basic SEO
  title: {
    present: boolean
    content: string
    length: number
    status: "good" | "warning" | "error"
    recommendation: string
  }
  metaDescription: {
    present: boolean
    content: string
    length: number
    status: "good" | "warning" | "error"
    recommendation: string
  }
  h1Tags: {
    count: number
    content: string[]
    status: "good" | "warning" | "error"
    recommendation: string
  }

  // Technical SEO
  viewport: {
    present: boolean
    status: "good" | "error"
    recommendation: string
  }
  canonical: {
    present: boolean
    url: string
    status: "good" | "warning" | "error"
    recommendation: string
  }
  metaRobots: {
    present: boolean
    content: string
    status: "good" | "warning"
    recommendation: string
  }
  ssl: {
    enabled: boolean
    status: "good" | "error"
    recommendation: string
  }

  // Content SEO
  images: {
    total: number
    withAlt: number
    percentage: number
    status: "good" | "warning" | "error"
    recommendation: string
  }
  links: {
    internal: number
    external: number
    status: "good" | "warning"
    recommendation: string
  }
  headingStructure: {
    h1: number
    h2: number
    h3: number
    h4: number
    h5: number
    h6: number
    status: "good" | "warning" | "error"
    recommendation: string
  }

  // Social Media & Rich Snippets
  openGraph: {
    title: boolean
    description: boolean
    image: boolean
    url: boolean
    type: boolean
    score: number
    status: "good" | "warning" | "error"
    recommendation: string
  }
  twitterCards: {
    card: boolean
    title: boolean
    description: boolean
    image: boolean
    score: number
    status: "good" | "warning" | "error"
    recommendation: string
  }
  schemaMarkup: {
    present: boolean
    types: string[]
    status: "good" | "warning" | "error"
    recommendation: string
  }

  // Performance & Accessibility
  favicon: {
    present: boolean
    status: "good" | "error"
    recommendation: string
  }
  language: {
    present: boolean
    lang: string
    status: "good" | "warning"
    recommendation: string
  }

  // External Resources
  googleAnalytics: {
    detected: boolean
    trackingId: string
    status: "good" | "warning"
    recommendation: string
  }

  // Overall categories scores
  categoryScores: {
    basicSEO: number
    technicalSEO: number
    contentSEO: number
    socialMedia: number
    performance: number
  }
}

function normalizeUrl(input: string): string {
  let url = input.trim()

  // Remove common prefixes that users might add
  url = url.replace(/^(https?:\/\/)/, "")
  url = url.replace(/^(www\.)/, "")

  // Remove trailing slash and paths
  url = url.split("/")[0]
  url = url.split("?")[0]
  url = url.split("#")[0]

  // Check if it looks like a domain (contains at least one dot and valid characters)
  const domainPattern = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/

  if (!domainPattern.test(url)) {
    throw new Error("Invalid domain format")
  }

  // Check if it has a valid TLD (at least 2 characters)
  const parts = url.split(".")
  if (parts.length < 2 || parts[parts.length - 1].length < 2) {
    throw new Error("Invalid domain format")
  }

  // Add www. if not present and it's not a subdomain
  if (!url.includes(".") || (!url.startsWith("www.") && parts.length === 2)) {
    url = `www.${url}`
  }

  // Add https://
  url = `https://${url}`

  return url
}

async function fetchWithRetry(url: string, maxRetries = 3): Promise<Response> {
  const userAgents = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0",
    "Mozilla/5.0 (compatible; SEO-Audit-Bot/1.0; +https://example.com/bot)",
  ]

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      console.log(`fetchWithRetry: Attempt ${attempt + 1} for ${url}`)
      const response = await fetch(url, {
        headers: {
          "User-Agent": userAgents[attempt % userAgents.length],
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.5",
          "Accept-Encoding": "gzip, deflate, br",
          Connection: "keep-alive",
          "Upgrade-Insecure-Requests": "1",
          "Sec-Fetch-Dest": "document",
          "Sec-Fetch-Mode": "navigate",
          "Sec-Fetch-Site": "none",
          "Cache-Control": "no-cache",
        },
        signal: AbortSignal.timeout(20000), // 20 second timeout
        redirect: "follow",
      })

      console.log(`fetchWithRetry: Response status for ${url}: ${response.status} ${response.statusText}`)

      if (response.ok) {
        return response
      }

      // If we get a 4xx or 5xx error, try with different user agent
      if (attempt === maxRetries - 1) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
    } catch (error) {
      console.error(`fetchWithRetry: Error on attempt ${attempt + 1} for ${url}:`, error)
      if (attempt === maxRetries - 1) {
        throw error
      }
      // Wait before retry
      await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)))
    }
  }

  throw new Error("Max retries exceeded")
}

const BLOCKED_DOMAINS = [
  "facebook.com",
  "google.com",
  "twitter.com",
  "x.com",
  "instagram.com",
  "youtube.com",
  "wikipedia.org",
  "amazon.com",
  "microsoft.com",
  "apple.com",
  "vercel.com",
  "github.com",
  "reddit.com",
  "linkedin.com",
  "samsung.com", // Dodano samsung.com
]

export async function performSEOAudit(
  url: string,
): Promise<{ success: boolean; data?: SEOAuditResult; error?: string }> {
  try {
    // Validate and normalize URL
    let validUrl: URL
    try {
      const normalizedUrl = normalizeUrl(url)
      validUrl = new URL(normalizedUrl)
      console.log("performSEOAudit: Normalized URL:", validUrl.toString())
    } catch (error) {
      console.error("performSEOAudit: URL normalization error:", error)
      return {
        success: false,
        error: "Nieprawidłowy adres strony. Wprowadź poprawną domenę (np. example.com, facebook.com, google.pl)",
      }
    }

    // Check if the domain is blocked
    const hostname = validUrl.hostname.replace(/^www\./, "")
    const isBlocked = BLOCKED_DOMAINS.some((blockedDomain) => hostname.endsWith(blockedDomain))

    console.log(`performSEOAudit: Hostname: ${hostname}, Is blocked: ${isBlocked}`)

    if (isBlocked) {
      return {
        success: false,
        error: "Analiza tej strony jest niedostępna ze względu na politykę bezpieczeństwa lub ograniczenia techniczne.",
      }
    }

    // Try to fetch the webpage with retry logic
    let response: Response
    try {
      response = await fetchWithRetry(validUrl.toString())
    } catch (error: any) {
      // Handle specific error cases
      console.error(`performSEOAudit: Fetch error for ${validUrl.toString()}:`, error)
      if (error.name === "AbortError" || error.message.includes("timeout")) {
        return {
          success: false,
          error: "Przekroczono limit czasu połączenia. Strona może być niedostępna lub zbyt wolna.",
        }
      }

      if (error.message.includes("403") || error.message.includes("Forbidden")) {
        return {
          success: false,
          error: "Dostęp do strony został zablokowany. Strona może blokować automatyczne analizy.",
        }
      }

      if (error.message.includes("404") || error.message.includes("Not Found")) {
        return {
          success: false,
          error: "Strona nie została znaleziona. Sprawdź czy adres jest poprawny.",
        }
      }

      if (error.message.includes("500") || error.message.includes("502") || error.message.includes("503")) {
        return {
          success: false,
          error: "Serwer strony jest obecnie niedostępny. Spróbuj ponownie później.",
        }
      }

      return {
        success: false,
        error: `Nie można pobrać strony: ${error.message}. Sprawdź czy adres jest poprawny i strona jest dostępna.`,
      }
    }

    const html = await response.text()
    console.log(`performSEOAudit: Received HTML content length: ${html.length}`)

    // Check if we got actual HTML content
    if (!html || html.length < 100) {
      console.error(`performSEOAudit: Received empty or too short HTML for ${validUrl.toString()}`)
      return {
        success: false,
        error: "Otrzymano nieprawidłową lub pustą odpowiedź ze strony. Strona może być niedostępna lub blokuje dostęp.",
      }
    }

    const $ = load(html)

    // Basic SEO Analysis
    const titleElement = $("title").first()
    const title = {
      present: titleElement.length > 0,
      content: titleElement.text().trim(),
      length: titleElement.text().trim().length,
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (title.present) {
      if (title.length >= 30 && title.length <= 60) {
        title.status = "good"
        title.recommendation = "Tytuł ma optymalną długość"
      } else if (title.length > 0 && title.length < 30) {
        title.status = "warning"
        title.recommendation = "Tytuł jest za krótki. Dodaj więcej słów kluczowych"
      } else if (title.length > 60) {
        title.status = "warning"
        title.recommendation = "Tytuł jest za długi. Skróć do 60 znaków"
      }
    } else {
      title.recommendation = "Dodaj tytuł strony w tagu <title>"
    }

    const metaDescElement = $('meta[name="description"]').first()
    const metaDescription = {
      present: metaDescElement.length > 0,
      content: metaDescElement.attr("content") || "",
      length: (metaDescElement.attr("content") || "").length,
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (metaDescription.present) {
      if (metaDescription.length >= 120 && metaDescription.length <= 160) {
        metaDescription.status = "good"
        metaDescription.recommendation = "Meta opis ma optymalną długość"
      } else if (metaDescription.length > 0 && metaDescription.length < 120) {
        metaDescription.status = "warning"
        metaDescription.recommendation = "Meta opis jest za krótki. Rozszerz do 120-160 znaków"
      } else if (metaDescription.length > 160) {
        metaDescription.status = "warning"
        metaDescription.recommendation = "Meta opis jest za długi. Skróć do 160 znaków"
      }
    } else {
      metaDescription.recommendation = 'Dodaj meta opis w tagu <meta name="description">'
    }

    // H1 Analysis
    const h1Elements = $("h1")
    const h1Tags = {
      count: h1Elements.length,
      content: h1Elements.map((_, el) => $(el).text().trim()).get(),
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (h1Tags.count === 1) {
      h1Tags.status = "good"
      h1Tags.recommendation = "Strona ma dokładnie jeden nagłówek H1"
    } else if (h1Tags.count > 1) {
      h1Tags.status = "warning"
      h1Tags.recommendation = `Strona ma ${h1Tags.count} nagłówków H1. Zostaw tylko jeden`
    } else {
      h1Tags.recommendation = "Dodaj nagłówek H1 na stronie"
    }

    // Technical SEO
    const viewportElement = $('meta[name="viewport"]')
    const viewport = {
      present: viewportElement.length > 0,
      status: viewportElement.length > 0 ? ("good" as const) : ("error" as const),
      recommendation:
        viewportElement.length > 0
          ? "Strona ma poprawnie skonfigurowany viewport"
          : "Dodaj meta viewport dla responsywności",
    }

    const canonicalElement = $('link[rel="canonical"]')
    const canonical = {
      present: canonicalElement.length > 0,
      url: canonicalElement.attr("href") || "",
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (canonical.present) {
      if (canonical.url === validUrl.toString()) {
        canonical.status = "good"
        canonical.recommendation = "Canonical URL jest poprawny"
      } else {
        canonical.status = "warning"
        canonical.recommendation = "Sprawdź czy canonical URL jest poprawny"
      }
    } else {
      canonical.recommendation = "Dodaj canonical URL aby uniknąć duplikacji treści"
    }

    const metaRobotsElement = $('meta[name="robots"]')
    const metaRobots = {
      present: metaRobotsElement.length > 0,
      content: metaRobotsElement.attr("content") || "",
      status: "good" as "good" | "warning",
      recommendation:
        metaRobotsElement.length > 0
          ? "Meta robots jest skonfigurowany"
          : "Rozważ dodanie meta robots dla kontroli indeksowania",
    }

    const ssl = {
      enabled: validUrl.protocol === "https:",
      status: validUrl.protocol === "https:" ? ("good" as const) : ("error" as const),
      recommendation:
        validUrl.protocol === "https:"
          ? "Strona używa bezpiecznego połączenia HTTPS"
          : "Przejdź na HTTPS dla bezpieczeństwa i SEO",
    }

    // Content Analysis
    const allImages = $("img")
    const imagesWithAlt = $("img[alt]").filter((_, el) => $(el).attr("alt")?.trim() !== "")
    const images = {
      total: allImages.length,
      withAlt: imagesWithAlt.length,
      percentage: allImages.length > 0 ? Math.round((imagesWithAlt.length / allImages.length) * 100) : 0,
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (images.percentage >= 90) {
      images.status = "good"
      images.recommendation = "Większość obrazów ma opisy ALT"
    } else if (images.percentage >= 50) {
      images.status = "warning"
      images.recommendation = `${images.percentage}% obrazów ma ALT. Dodaj opisy do pozostałych`
    } else {
      images.recommendation = "Dodaj opisy ALT do wszystkich obrazów"
    }

    // Links Analysis
    const allLinks = $("a[href]")
    const baseUrl = validUrl.origin
    let internalLinks = 0
    let externalLinks = 0

    allLinks.each((_, el) => {
      const href = $(el).attr("href")
      if (href) {
        if (href.startsWith("/") || href.startsWith(baseUrl)) {
          internalLinks++
        } else if (href.startsWith("http")) {
          externalLinks++
        }
      }
    })

    const links = {
      internal: internalLinks,
      external: externalLinks,
      status: "good" as "good" | "warning",
      recommendation: "",
    }

    if (externalLinks > internalLinks * 2) {
      links.status = "warning"
      links.recommendation = "Za dużo linków zewnętrznych. Dodaj więcej linków wewnętrznych"
    } else {
      links.recommendation = "Dobry balans linków wewnętrznych i zewnętrznych"
    }

    // Heading Structure
    const headingStructure = {
      h1: $("h1").length,
      h2: $("h2").length,
      h3: $("h3").length,
      h4: $("h4").length,
      h5: $("h5").length,
      h6: $("h6").length,
      status: "good" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (headingStructure.h1 === 1 && headingStructure.h2 > 0) {
      headingStructure.status = "good"
      headingStructure.recommendation = "Dobra hierarchia nagłówków"
    } else if (headingStructure.h1 === 0) {
      headingStructure.status = "error"
      headingStructure.recommendation = "Brak nagłówka H1"
    } else {
      headingStructure.status = "warning"
      headingStructure.recommendation = "Popraw hierarchię nagłówków"
    }

    // Open Graph Analysis
    const ogTitle = $('meta[property="og:title"]').length > 0
    const ogDescription = $('meta[property="og:description"]').length > 0
    const ogImage = $('meta[property="og:image"]').length > 0
    const ogUrl = $('meta[property="og:url"]').length > 0
    const ogType = $('meta[property="og:type"]').length > 0

    const openGraph = {
      title: ogTitle,
      description: ogDescription,
      image: ogImage,
      url: ogUrl,
      type: ogType,
      score: [ogTitle, ogDescription, ogImage, ogUrl, ogType].filter(Boolean).length,
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (openGraph.score >= 4) {
      openGraph.status = "good"
      openGraph.recommendation = "Open Graph jest dobrze skonfigurowany"
    } else if (openGraph.score >= 2) {
      openGraph.status = "warning"
      openGraph.recommendation = "Dodaj brakujące tagi Open Graph"
    } else {
      openGraph.recommendation = "Dodaj tagi Open Graph dla mediów społecznościowych"
    }

    // Twitter Cards
    const twitterCard = $('meta[name="twitter:card"]').length > 0
    const twitterTitle = $('meta[name="twitter:title"]').length > 0
    const twitterDescription = $('meta[name="twitter:description"]').length > 0
    const twitterImage = $('meta[name="twitter:image"]').length > 0

    const twitterCards = {
      card: twitterCard,
      title: twitterTitle,
      description: twitterDescription,
      image: twitterImage,
      score: [twitterCard, twitterTitle, twitterDescription, twitterImage].filter(Boolean).length,
      status: "error" as "good" | "warning" | "error",
      recommendation: "",
    }

    if (twitterCards.score >= 3) {
      twitterCards.status = "good"
      twitterCards.recommendation = "Twitter Cards są dobrze skonfigurowane"
    } else if (twitterCards.score >= 1) {
      twitterCards.status = "warning"
      twitterCards.recommendation = "Dodaj brakujące Twitter Cards"
    } else {
      twitterCards.recommendation = "Dodaj Twitter Cards dla lepszego wyglądu na Twitterze"
    }

    // Schema Markup
    const schemaScripts = $('script[type="application/ld+json"]')
    const schemaTypes: string[] = []

    schemaScripts.each((_, el) => {
      try {
        const schema = JSON.parse($(el).html() || "")
        if (schema["@type"]) {
          schemaTypes.push(schema["@type"])
        }
      } catch (e) {
        // Invalid JSON
      }
    })

    const schemaMarkup = {
      present: schemaTypes.length > 0,
      types: schemaTypes,
      status: schemaTypes.length > 0 ? ("good" as const) : ("warning" as const),
      recommendation:
        schemaTypes.length > 0
          ? `Znaleziono schema markup: ${schemaTypes.join(", ")}`
          : "Dodaj structured data (schema markup) dla lepszej widoczności",
    }

    // Favicon
    const faviconElement = $('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]')
    const favicon = {
      present: faviconElement.length > 0,
      status: faviconElement.length > 0 ? ("good" as const) : ("error" as const),
      recommendation: faviconElement.length > 0 ? "Favicon jest obecny" : "Dodaj favicon dla lepszego brandingu",
    }

    // Language
    const langAttribute = $("html").attr("lang")
    const language = {
      present: !!langAttribute,
      lang: langAttribute || "",
      status: langAttribute ? ("good" as const) : ("warning" as const),
      recommendation: langAttribute ? `Język strony: ${langAttribute}` : "Dodaj atrybut lang do tagu <html>",
    }

    // Google Analytics Detection
    const gaScript = $("script").filter((_, el) => {
      const src = $(el).attr("src") || ""
      const content = $(el).html() || ""
      return (
        src.includes("googletagmanager.com") ||
        src.includes("google-analytics.com") ||
        content.includes("gtag") ||
        content.includes("ga(")
      )
    })

    const gaTrackingId =
      $("script")
        .map((_, el) => {
          const content = $(el).html() || ""
          const match = content.match(/G-[A-Z0-9]+|UA-[0-9]+-[0-9]+|GT-[A-Z0-9]+/)
          return match ? match[0] : null
        })
        .get()
        .filter(Boolean)[0] || ""

    const googleAnalytics = {
      detected: gaScript.length > 0,
      trackingId: gaTrackingId,
      status: gaScript.length > 0 ? ("good" as const) : ("warning" as const),
      recommendation:
        gaScript.length > 0 ? "Google Analytics jest zainstalowany" : "Zainstaluj Google Analytics do śledzenia ruchu",
    }

    // Calculate category scores
    const basicSEOScore = Math.round(
      ([title.status, metaDescription.status, h1Tags.status].filter((s) => s === "good").length / 3) * 100,
    )

    const technicalSEOScore = Math.round(
      ([viewport.status, canonical.status, ssl.status, favicon.status].filter((s) => s === "good").length / 4) * 100,
    )

    const contentSEOScore = Math.round(
      ([images.status, links.status, headingStructure.status].filter((s) => s === "good").length / 3) * 100,
    )

    const socialMediaScore = Math.round(
      ([openGraph.status, twitterCards.status, schemaMarkup.status].filter((s) => s === "good").length / 3) * 100,
    )

    const performanceScore = Math.round(
      ([ssl.status, favicon.status, language.status, googleAnalytics.status].filter((s) => s === "good").length / 4) *
        100,
    )

    // Calculate overall score
    const overallScore = Math.round(
      (basicSEOScore + technicalSEOScore + contentSEOScore + socialMediaScore + performanceScore) / 5,
    )

    const result: SEOAuditResult = {
      url: validUrl.toString(),
      score: overallScore,
      timestamp: new Date().toISOString(),
      title,
      metaDescription,
      h1Tags,
      viewport,
      canonical,
      metaRobots,
      ssl,
      images,
      links,
      headingStructure,
      openGraph,
      twitterCards,
      schemaMarkup,
      favicon,
      language,
      googleAnalytics,
      categoryScores: {
        basicSEO: basicSEOScore,
        technicalSEO: technicalSEOScore,
        contentSEO: contentSEOScore,
        socialMedia: socialMediaScore,
        performance: performanceScore,
      },
    }

    console.log("performSEOAudit: Successfully generated audit result:", result)
    return { success: true, data: result }
  } catch (error) {
    console.error("performSEOAudit: General SEO Audit Error:", error)
    return {
      success: false,
      error: "Wystąpił błąd podczas analizy strony. Sprawdź czy adres jest poprawny i strona jest dostępna.",
    }
  }
}
