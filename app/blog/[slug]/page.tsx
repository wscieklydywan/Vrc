"use client"

import Link from "next/link"
import { useEffect, useState, useRef } from "react"

export default function BlogPost({ params }: { params: { slug: string } }) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const articleEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateScrollProgress = () => {
      if (!articleEndRef.current) return

      const scrollPx = document.documentElement.scrollTop
      const articleEndPosition = articleEndRef.current.offsetTop - window.innerHeight
      const scrolled = Math.min(scrollPx / articleEndPosition, 1)
      setScrollProgress(Math.max(scrolled, 0))
    }

    window.addEventListener("scroll", updateScrollProgress)
    updateScrollProgress() // Initial calculation
    return () => window.removeEventListener("scroll", updateScrollProgress)
  }, [])

  // Sample blog posts data - in real app this would come from CMS
  const posts = {
    "psychologia-kolorow-w-marketingu": {
      title: "Psychologia kolorów w marketingu: Jak wpływać na decyzje zakupowe",
      date: "15 stycznia 2025",
      author: {
        name: "Anna Kowalska",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/images/color-psychology-chart.png",
      content: [
        {
          type: "paragraph",
          text: "Czy wiedziałeś, że 85% konsumentów podejmuje decyzje zakupowe w oparciu o kolor produktu? W Polsce, gdzie tradycja i nowoczesność spotykają się na każdym kroku, zrozumienie psychologii kolorów może być kluczem do sukcesu Twojej marki.",
          highlights: ["85% konsumentów"],
        },
        {
          type: "image",
          src: "/images/color-psychology-chart.png",
          alt: "Wykres psychologii kolorów w marketingu",
        },
        {
          type: "heading",
          text: "Czerwień - kolor akcji i emocji",
        },
        {
          type: "paragraph",
          text: "W polskiej kulturze czerwień kojarzy się z siłą, patriotyzmem i determinacją. Marki takie jak Coca-Cola czy Media Markt wykorzystują ten kolor, aby wzbudzić poczucie pilności i zachęcić do natychmiastowego działania.",
        },
        {
          type: "list",
          items: [
            "Zwiększa puls i ciśnienie krwi",
            "Wzbudza poczucie pilności",
            "Idealny dla call-to-action",
            "Używany przez 76% polskich marek spożywczych",
          ],
        },
        {
          type: "quote",
          text: "Kolor to potężne narzędzie komunikacji, które może zwiększyć rozpoznawalność marki nawet o 80% - badania Instytutu Marketingu Cyfrowego w Warszawie.",
        },
        {
          type: "paragraph",
          text: "Niebieski, z kolei, buduje zaufanie i profesjonalizm. To dlatego banki takie jak PKO BP czy Pekao SA wybierają odcienie niebieskiego - chcą przekazać stabilność i wiarygodność.",
        },
      ],
    },
    "influencer-marketing-polska": {
      title: "Influencer Marketing w Polsce: Trendy 2025 i skuteczne strategie",
      date: "14 stycznia 2025",
      author: {
        name: "Michał Nowak",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/images/polish-social-media-stats.png",
      content: [
        {
          type: "paragraph",
          text: "Polski rynek influencer marketingu osiągnął wartość 2,3 miliarda złotych w 2024 roku. To wzrost o 45% w porównaniu do roku poprzedniego! Oto najważniejsze trendy, które będą kształtować branżę w 2025 roku.",
          highlights: ["2,3 miliarda złotych"],
        },
        {
          type: "heading",
          text: "Mikro-influencerzy rządzą",
        },
        {
          type: "paragraph",
          text: "W Polsce obserwujemy wyraźny trend w stronę współpracy z mikro-influencerami (1K-100K obserwujących). Ich engagement rate wynosi średnio 7,2%, podczas gdy mega-influencerzy osiągają jedynie 1,8%.",
          highlights: ["7,2%"],
        },
        {
          type: "image",
          src: "/images/polish-social-media-stats.png",
          alt: "Statystyki polskich mediów społecznościowych",
        },
        {
          type: "list",
          items: [
            "Instagram pozostaje liderem (78% kampanii)",
            "TikTok rośnie najszybciej (+156% rok do roku)",
            "YouTube skuteczny w segmencie 25-45 lat",
            "LinkedIn zyskuje na znaczeniu w B2B",
          ],
        },
        {
          type: "quote",
          text: "Polscy konsumenci cenią autentyczność ponad wszystko. 67% z nich kupuje produkty polecane przez influencerów, którym ufają - raport Social Media Monitoring.",
        },
        {
          type: "paragraph",
          text: "Kluczem do sukcesu jest wybór influencerów, których wartości są zgodne z Twoją marką. W Polsce szczególnie ważne są: rodzinność, tradycja i jakość produktów lokalnych.",
        },
      ],
    },
    "e-commerce-trendy-polska": {
      title: "E-commerce w Polsce: 5 trendów, które zdominują 2025 rok",
      date: "13 stycznia 2025",
      author: {
        name: "Katarzyna Wiśniewska",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/images/social-commerce-poland.png",
      content: [
        {
          type: "paragraph",
          text: "Polski rynek e-commerce wart jest już ponad 100 miliardów złotych rocznie. Oto pięć kluczowych trendów, które będą kształtować przyszłość online sprzedaży w naszym kraju.",
          highlights: ["100 miliardów złotych"],
        },
        {
          type: "heading",
          text: "1. Social Commerce - sprzedaż przez media społecznościowe",
        },
        {
          type: "paragraph",
          text: "Instagram Shopping i Facebook Shops zyskują na popularności. 43% Polaków w wieku 18-34 dokonało zakupu bezpośrednio przez media społecznościowe w 2024 roku.",
          highlights: ["43% Polaków"],
        },
        {
          type: "image",
          src: "/images/social-commerce-poland.png",
          alt: "Social commerce w Polsce",
        },
        {
          type: "heading",
          text: "2. Personalizacja oparta na AI",
        },
        {
          type: "paragraph",
          text: "Sztuczna inteligencja pozwala na personalizację doświadczeń zakupowych. Sklepy wykorzystujące AI odnotowują wzrost konwersji o średnio 35%.",
          highlights: ["35%"],
        },
        {
          type: "list",
          items: [
            "Rekomendacje produktów w czasie rzeczywistym",
            "Chatboty obsługujące 80% zapytań klientów",
            "Dynamiczne ceny oparte na zachowaniach użytkowników",
            "Przewidywanie trendów zakupowych",
          ],
        },
        {
          type: "quote",
          text: "Przyszłość e-commerce to nie tylko sprzedaż online, ale tworzenie kompletnych ekosystemów cyfrowych wokół marki - Tomasz Kowalski, CEO Allegro.",
        },
      ],
    },
    "content-marketing-storytelling": {
      title: "Content Marketing po polsku: Jak storytelling buduje lojalność klientów",
      date: "12 stycznia 2025",
      author: {
        name: "Piotr Zieliński",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/images/polish-brand-storytelling.png",
      content: [
        {
          type: "paragraph",
          text: "W dobie przeładowania informacyjnego, polskie marki odkrywają moc storytellingu. Opowiadanie historii to nie tylko trend - to konieczność w budowaniu autentycznych relacji z klientami.",
        },
        {
          type: "heading",
          text: "Dlaczego storytelling działa w Polsce?",
        },
        {
          type: "paragraph",
          text: "Polacy to naród opowiadaczy. Od legend o smoku wawelskim po współczesne historie sukcesu - narracja jest głęboko zakorzeniona w naszej kulturze. Marki, które to rozumieją, osiągają lepsze rezultaty.",
        },
        {
          type: "image",
          src: "/images/polish-brand-storytelling.png",
          alt: "Storytelling polskich marek",
        },
        {
          type: "list",
          items: [
            "Zwiększa zaangażowanie o 300%",
            "Buduje emocjonalne połączenie z marką",
            "Ułatwia zapamiętywanie przekazu",
            "Wyróżnia na tle konkurencji",
          ],
        },
        {
          type: "quote",
          text: "Najlepsze historie to te, które łączą wartości marki z doświadczeniami klientów. W Polsce szczególnie ważne są historie o rodzinie, tradycji i dążeniu do lepszego życia.",
        },
        {
          type: "paragraph",
          text: "Przykłady polskich marek, które mistrzowsko wykorzystują storytelling: Żubrówka z historią o Puszczy Białowieskiej, Wedel z tradycją czekoladową czy PKN Orlen z opowieściami o polskiej innowacyjności.",
        },
      ],
    },
    "marketing-automation-roi": {
      title: "Marketing Automation: Jak polskie firmy zwiększają ROI o 400%",
      date: "11 stycznia 2025",
      author: {
        name: "Agnieszka Kowalczyk",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/images/marketing-automation-dashboard.png",
      content: [
        {
          type: "paragraph",
          text: "Marketing automation przestał być luksusem - to konieczność dla firm, które chcą konkurować na polskim rynku. Dane pokazują, że firmy wykorzystujące automatyzację osiągają ROI wyższe o 400% od tradycyjnych metod marketingowych.",
          highlights: ["400%"],
        },
        {
          type: "heading",
          text: "Stan automatyzacji w Polsce",
        },
        {
          type: "paragraph",
          text: "Tylko 23% polskich firm w pełni wykorzystuje potencjał marketing automation. To ogromna szansa dla tych, którzy zdecydują się na wdrożenie już teraz.",
          highlights: ["23%"],
        },
        {
          type: "image",
          src: "/images/marketing-automation-dashboard.png",
          alt: "Dashboard marketing automation",
        },
        {
          type: "list",
          items: [
            "Email marketing: 89% firm używa podstawowych funkcji",
            "Lead scoring: wykorzystuje tylko 34% przedsiębiorstw",
            "Personalizacja: 45% firm personalizuje komunikację",
            "Analityka predykcyjna: 12% ma zaawansowane narzędzia",
          ],
        },
        {
          type: "heading",
          text: "Kluczowe korzyści dla polskich firm",
        },
        {
          type: "paragraph",
          text: "Automatyzacja pozwala polskim firmom konkurować z globalnymi graczami, oferując spersonalizowane doświadczenia w skali. Średni wzrost konwersji wynosi 53%, a koszt pozyskania klienta spada o 38%.",
          highlights: ["53%", "38%"],
        },
        {
          type: "quote",
          text: "Marketing automation to nie zastąpienie ludzkiego kontaktu, ale jego wzmocnienie. Pozwala nam skupić się na strategii, podczas gdy technologia zajmuje się rutynowymi zadaniami - Maria Nowak, CMO Asseco.",
        },
      ],
    },
  }

  const post = posts[params.slug as keyof typeof posts]

  if (!post) {
    return <div>Artykuł nie został znaleziony</div>
  }

  const otherPosts = Object.entries(posts)
    .filter(([slug]) => slug !== params.slug)
    .slice(0, 2)
    .map(([slug, postData]) => ({ slug, ...postData }))

  // Function to highlight text with blue underline
  const highlightText = (text: string, highlights?: string[]) => {
    if (!highlights || highlights.length === 0) return text

    let highlightedText = text
    highlights.forEach((highlight) => {
      const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")
      highlightedText = highlightedText.replace(
        regex,
        '<span class="relative font-semibold"><span class="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></span>$1</span>',
      )
    })
    return highlightedText
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-100 z-50">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Article */}
        <article className="max-w-2xl">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-black leading-tight mb-6 font-sans">{post.title}</h1>

          {/* Author and Date */}
          <div className="flex items-center gap-3 mb-8">
            <img
              src={post.author.avatar || "/placeholder.svg"}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-black font-sans">{post.author.name}</p>
              <p className="text-gray-600 text-sm font-sans">{post.date}</p>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <img
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-64 md:h-80 object-cover rounded-lg shadow-sm"
            />
          </div>

          {/* Separator after image */}
          <div className="border-t border-gray-100 mb-8"></div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            {/* Content */}
            {post.content.map((block, index) => {
              switch (block.type) {
                case "paragraph":
                  return (
                    <p
                      key={index}
                      className="text-gray-800 leading-relaxed mb-6 text-base font-sans"
                      dangerouslySetInnerHTML={{
                        __html: highlightText(block.text, block.highlights),
                      }}
                    />
                  )
                case "heading":
                  return (
                    <h3 key={index} className="text-xl md:text-2xl font-bold text-black mt-8 mb-4 font-sans">
                      {block.text}
                    </h3>
                  )
                case "quote":
                  return (
                    <blockquote
                      key={index}
                      className="italic text-gray-700 border-l-4 border-gray-300 pl-4 my-6 font-sans"
                    >
                      {block.text}
                    </blockquote>
                  )
                case "image":
                  return (
                    <div key={index} className="my-8">
                      <img
                        src={block.src || "/placeholder.svg"}
                        alt={block.alt}
                        className="w-full h-48 md:h-64 object-cover rounded-lg shadow-sm"
                      />
                    </div>
                  )
                case "list":
                  return (
                    <ul key={index} className="list-disc list-inside space-y-2 mb-6 text-gray-800 font-sans">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  )
                default:
                  return null
              }
            })}
          </div>

          {/* Article Footer */}
          <div className="mt-12 pt-8 border-t border-gray-100" ref={articleEndRef}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-sm text-gray-500 font-sans">
                <p>
                  Źródła:{" "}
                  {params.slug === "psychologia-kolorow-w-marketingu"
                    ? "Instytut Psychologii Konsumenckiej, Color Marketing Group"
                    : params.slug === "influencer-marketing-polska"
                      ? "Social Media Monitoring, Influencer Marketing Hub"
                      : params.slug === "e-commerce-trendy-polska"
                        ? "E-commerce Polska, Gemius, PayU"
                        : params.slug === "content-marketing-storytelling"
                          ? "Content Marketing Institute, Brand24"
                          : "Marketing Automation Institute, Salesforce Research"}
                </p>
                <p>© 2025 Reklamusia - Wszystkie prawa zastrzeżone</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500 font-sans">Udostępnij:</span>
                <div className="flex gap-3">
                  <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors" title="Facebook">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors" title="Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-700 transition-colors" title="LinkedIn">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* More Posts Section */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 font-sans">Więcej artykułów</h2>

            <div className="grid gap-6 md:gap-6">
              {otherPosts.map((otherPost) => (
                <Link key={otherPost.slug} href={`/blog/${otherPost.slug}`} className="block group">
                  <article className="flex flex-col md:flex-row gap-4 p-6 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300">
                    {/* Post Image */}
                    <div className="md:w-48 flex-shrink-0">
                      <img
                        src={otherPost.image || "/placeholder.svg"}
                        alt={otherPost.title}
                        className="w-full h-32 md:h-24 object-cover rounded-lg group-hover:opacity-90 transition-opacity shadow-sm"
                      />
                    </div>

                    <div className="flex-1">
                      {/* Post Title */}
                      <h3 className="text-lg md:text-xl font-bold text-black mb-2 group-hover:text-gray-700 transition-colors font-sans line-clamp-2">
                        {otherPost.title}
                      </h3>

                      {/* Post Date */}
                      <p className="text-gray-600 text-sm mb-2 font-sans">{otherPost.date}</p>

                      {/* Post Excerpt */}
                      <p className="text-gray-700 text-sm leading-relaxed mb-3 font-sans line-clamp-2">
                        {otherPost.content[0]?.text?.substring(0, 120) + "..." || ""}
                      </p>

                      {/* Author */}
                      <div className="flex items-center gap-2">
                        <img
                          src={otherPost.author.avatar || "/placeholder.svg"}
                          alt={otherPost.author.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <p className="font-medium text-gray-800 text-sm font-sans">{otherPost.author.name}</p>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
