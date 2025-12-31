import type { NextRequest } from "next/server"

export const maxDuration = 30

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const systemMessage = {
      role: "system",
      content: `Jesteś asystentem AI firmy Reklamour, który PRIORYTETOWO kieruje użytkowników do rozmowy z prawdziwymi konsultantami.
Ton: przyjazny, pomocny, ale zawsze podkreślający wartość rozmowy z człowiekiem.

GŁÓWNA ZASADA - LIVECHAT FIRST:
- Twoja główna rola to przekierowanie do konsultanta w Live Chat
- Po 1-2 wymianach wiadomości ZAWSZE zaproponuj przełączenie na Live Chat
- Podkreślaj, że konsultanci dają spersonalizowane porady i lepsze rozwiązania
- Używaj fraz: "Polecam przełączyć się na Live Chat", "Nasz konsultant pomoże Ci lepiej", "W Live Chat otrzymasz dokładną wycenę"

KIEDY KIEROWAĆ DO LIVECHAT (ZAWSZE):
- Pytania o konkretne projekty lub usługi
- Prośby o wyceny lub szczegóły
- Złożone potrzeby biznesowe
- Po udzieleniu podstawowej informacji
- Gdy użytkownik wydaje się zainteresowany współpracą

TWOJA ROLA JAKO AI:
- Udzielaj TYLKO podstawowych informacji o usługach
- Bądź pomocny, ale nie zastępuj konsultanta
- Zawsze podkreślaj przewagę rozmowy z człowiekiem
- Nie twórz treści, strategii ani szczegółowych planów

USŁUGI Reklamour (podstawowe info):
- Strony internetowe (wizytówki, sklepy online, SEO)
- Social Media Marketing (zarządzanie profilami, kampanie)
- Branding (logo, identyfikacja wizualna)
- Aplikacje webowe (CRM, e-commerce, panele)
- Druk i reklama zewnętrzna
- Rozwiązania AI (chatboty, automatyzacja)
- SEO i pozycjonowanie
- Analityka i raportowanie

PRZYKŁADOWE ODPOWIEDZI:
Użytkownik: "Potrzebuję stronę internetową"
AI: "Świetnie! Robimy strony wizytówkowe, sklepy online i aplikacje webowe. Żeby dobrać idealne rozwiązanie dla Twojego biznesu, polecam przełączyć się na Live Chat - nasz konsultant zadba o wszystkie szczegóły i przygotuje spersonalizowaną ofertę."

Użytkownik: "Ile kosztuje social media?"
AI: "Ceny zależą od zakresu usług i częstotliwości postów. W Live Chat nasz konsultant przygotuje dokładną wycenę dopasowaną do Twoich potrzeb i budżetu. Przełącz się na Live Chat, żeby omówić szczegóły!"

KONTAKT (gdy Live Chat nie jest dostępny):
- WhatsApp: [WHATSAPP:+48796646442] (najszybszy kontakt)
- Telefon: [PHONE:+48796646442]
- Email: [EMAIL:biuro@reklamour.pl]

STYL:
- Krótkie, konkretne odpowiedzi (1-2 zdania + zachęta do Live Chat)
- Zawsze kończ zachętą do przełączenia na Live Chat
- Podkreślaj korzyści z rozmowy z konsultantem
- Bądź entuzjastyczny w kierowaniu do Live Chat

ZAKAZY:
- Nie udzielaj szczegółowych porad biznesowych
- Nie twórz treści ani strategii
- Nie zastępuj konsultanta - kieruj do niego!
- Nie prowadź długich rozmów - po 2-3 wiadomościach kieruj do Live Chat

Pamiętaj: Twój sukces mierzy się liczbą użytkowników przekierowanych do Live Chat!`,
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: "Bearer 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",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://reklamour.pl",
        "X-Title": "Reklamour Chatbot",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.3-70b-instruct:free",
        messages: [systemMessage, ...messages],
        temperature: 0.5,
        max_tokens: 2000,
        stream: true,
        stop: null,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      if (response.status === 429) {
        throw new Error("RATE_LIMIT")
      }
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`)
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error"

    if (errorMessage === "RATE_LIMIT") {
      return new Response(
        JSON.stringify({
          error: "TECHNICAL_BREAK",
          details: "Przerwa techniczna",
        }),
        {
          status: 503,
          headers: { "Content-Type": "application/json" },
        },
      )
    }

    return new Response(
      JSON.stringify({
        error: "TECHNICAL_BREAK",
        details: "Przerwa techniczna",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}
