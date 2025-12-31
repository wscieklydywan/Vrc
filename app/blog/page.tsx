import Link from "next/link"

export default function Blog() {
  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 pt-24 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-sans text-black mb-2">Blog.</h1>
          <p className="text-gray-600 text-sm font-sans">Blog o marketingu cyfrowym i trendach w Polsce</p>
        </div>

        {/* Hero Post */}
        <article className="mb-16">
          <Link href="/blog/psychologia-kolorow-w-marketingu" className="block mb-6">
            <img
              src="/placeholder.svg?height=400&width=600"
              alt="Psychologia kolorów w marketingu"
              className="w-full h-64 md:h-80 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            />
          </Link>
          <Link href="/blog/psychologia-kolorow-w-marketingu">
            <h2 className="text-2xl md:text-3xl font-bold font-sans text-black mb-3 hover:text-gray-700 transition-colors cursor-pointer">
              Psychologia kolorów w marketingu: Jak wpływać na decyzje zakupowe
            </h2>
          </Link>
          <p className="text-gray-500 text-sm mb-4 font-sans">12 stycznia 2025</p>
          <p className="text-gray-700 mb-6 leading-relaxed font-sans">
            Czy wiedziałeś, że 85% konsumentów podejmuje decyzje zakupowe w oparciu o kolor produktu? W Polsce, gdzie
            tradycja i nowoczesność spotykają się na każdym kroku, zrozumienie psychologii kolorów może być kluczem do
            sukcesu Twojej marki.
          </p>
          <div className="flex items-center">
            <img
              src="/placeholder.svg?height=40&width=40"
              alt="Anna Kowalska"
              className="w-10 h-10 rounded-full mr-3"
            />
            <span className="text-black font-semibold font-sans">Anna Kowalska</span>
          </div>
        </article>

        {/* More Posts */}
        <section>
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-black mb-8">Więcej artykułów</h2>

          <article className="mb-12">
            <Link href="/blog/influencer-marketing-polska" className="block mb-4">
              <img
                src="/placeholder.svg?height=300&width=500"
                alt="Influencer marketing w Polsce"
                className="w-full h-48 md:h-56 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
              />
            </Link>
            <Link href="/blog/influencer-marketing-polska">
              <h3 className="text-xl md:text-2xl font-bold font-sans text-black mb-2 hover:text-gray-700 transition-colors cursor-pointer">
                Influencer Marketing w Polsce: Trendy 2025 i skuteczne strategie
              </h3>
            </Link>
            <p className="text-gray-500 text-sm mb-3 font-sans">8 stycznia 2025</p>
            <p className="text-gray-700 mb-4 leading-relaxed font-sans">
              Polski rynek influencer marketingu osiągnął wartość 2,3 miliarda złotych w 2024 roku. To wzrost o 45% w
              porównaniu do roku poprzedniego! Oto najważniejsze trendy, które będą kształtować branżę w 2025 roku.
            </p>
            <div className="flex items-center">
              <img
                src="/placeholder.svg?height=40&width=40"
                alt="Michał Nowak"
                className="w-10 h-10 rounded-full mr-3"
              />
              <span className="text-black font-semibold font-sans">Michał Nowak</span>
            </div>
          </article>

          <article className="mb-12">
            <Link href="/blog/e-commerce-trendy-polska" className="block mb-4">
              <img
                src="/placeholder.svg?height=300&width=500"
                alt="E-commerce trendy w Polsce"
                className="w-full h-48 md:h-56 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
              />
            </Link>
            <Link href="/blog/e-commerce-trendy-polska">
              <h3 className="text-xl md:text-2xl font-bold font-sans text-black mb-2 hover:text-gray-700 transition-colors cursor-pointer">
                E-commerce w Polsce: 5 trendów, które zdominują 2025 rok
              </h3>
            </Link>
            <p className="text-gray-500 text-sm mb-3 font-sans">5 stycznia 2025</p>
            <p className="text-gray-700 mb-4 leading-relaxed font-sans">
              Polski rynek e-commerce wart jest już ponad 100 miliardów złotych rocznie. Oto pięć kluczowych trendów,
              które będą kształtować przyszłość online sprzedaży w naszym kraju.
            </p>
            <div className="flex items-center">
              <img
                src="/placeholder.svg?height=40&width=40"
                alt="Katarzyna Wiśniewska"
                className="w-10 h-10 rounded-full mr-3"
              />
              <span className="text-black font-semibold font-sans">Katarzyna Wiśniewska</span>
            </div>
          </article>

          <article className="mb-12">
            <Link href="/blog/content-marketing-storytelling" className="block mb-4">
              <img
                src="/placeholder.svg?height=300&width=500"
                alt="Content marketing i storytelling"
                className="w-full h-48 md:h-56 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
              />
            </Link>
            <Link href="/blog/content-marketing-storytelling">
              <h3 className="text-xl md:text-2xl font-bold font-sans text-black mb-2 hover:text-gray-700 transition-colors cursor-pointer">
                Content Marketing po polsku: Jak storytelling buduje lojalność klientów
              </h3>
            </Link>
            <p className="text-gray-500 text-sm mb-3 font-sans">2 stycznia 2025</p>
            <p className="text-gray-700 mb-4 leading-relaxed font-sans">
              W dobie przeładowania informacyjnego, polskie marki odkrywają moc storytellingu. Opowiadanie historii to
              nie tylko trend - to konieczność w budowaniu autentycznych relacji z klientami.
            </p>
            <div className="flex items-center">
              <img
                src="/placeholder.svg?height=40&width=40"
                alt="Piotr Zieliński"
                className="w-10 h-10 rounded-full mr-3"
              />
              <span className="text-black font-semibold font-sans">Piotr Zieliński</span>
            </div>
          </article>

          <article className="mb-12">
            <Link href="/blog/marketing-automation-roi" className="block mb-4">
              <img
                src="/placeholder.svg?height=300&width=500"
                alt="Marketing automation"
                className="w-full h-48 md:h-56 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
              />
            </Link>
            <Link href="/blog/marketing-automation-roi">
              <h3 className="text-xl md:text-2xl font-bold font-sans text-black mb-2 hover:text-gray-700 transition-colors cursor-pointer">
                Marketing Automation: Jak polskie firmy zwiększają ROI o 400%
              </h3>
            </Link>
            <p className="text-gray-500 text-sm mb-3 font-sans">28 grudnia 2024</p>
            <p className="text-gray-700 mb-4 leading-relaxed font-sans">
              Marketing automation przestał być luksusem - to konieczność dla firm, które chcą konkurować na polskim
              rynku. Dane pokazują, że firmy wykorzystujące automatyzację osiągają ROI wyższe o 400% od tradycyjnych
              metod marketingowych.
            </p>
            <div className="flex items-center">
              <img
                src="/placeholder.svg?height=40&width=40"
                alt="Agnieszka Kowalczyk"
                className="w-10 h-10 rounded-full mr-3"
              />
              <span className="text-black font-semibold font-sans">Agnieszka Kowalczyk</span>
            </div>
          </article>
        </section>
      </div>
    </main>
  )
}
