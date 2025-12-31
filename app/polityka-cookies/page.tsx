"use client"

import { Montserrat } from "next/font/google"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"

const montserrat = Montserrat({ subsets: ["latin"] })

export default function PolitykaCookies() {
  return (
    <main className={`${montserrat.className} min-h-screen bg-gray-900 text-white pt-24 pb-12`}>
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold mb-8">Polityka Cookies</h1>

          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-gray-300 mb-6">
              Strona internetowa Reklamour wykorzystuje pliki cookies w celu zapewnienia prawidłowego działania serwisu,
              analizy ruchu użytkowników oraz personalizacji wyświetlanych treści. Korzystając ze strony, wyrażasz zgodę
              na używanie plików cookies zgodnie z bieżącymi ustawieniami przeglądarki.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">1. Czym są pliki cookies?</h2>
            <p className="text-gray-300 mb-4">
              Pliki cookies (tzw. "ciasteczka") to niewielkie pliki tekstowe, które są zapisywane na urządzeniu końcowym
              Użytkownika podczas korzystania ze stron internetowych. Pliki te zawierają różne informacje, które są
              często niezbędne do prawidłowego funkcjonowania strony internetowej. Pliki cookies są odczytywane przez
              system teleinformatyczny za każdym razem, gdy Użytkownik łączy się ze stroną.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">2. Rodzaje plików cookies</h2>
            <p className="text-gray-300 mb-4">
              Na stronie Reklamour wykorzystujemy następujące rodzaje plików cookies:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>
                <strong className="text-white">Cookies niezbędne</strong> - pliki cookies, które są niezbędne do
                prawidłowego funkcjonowania strony internetowej. Bez tych plików strona nie mogłaby działać poprawnie.
              </li>
              <li>
                <strong className="text-white">Cookies analityczne</strong> - pliki cookies, które zbierają informacje o
                tym, w jaki sposób Użytkownicy korzystają ze strony internetowej, np. które podstrony odwiedzają
                najczęściej i czy napotykają błędy. Te pliki nie zbierają informacji identyfikujących Użytkownika.
              </li>
              <li>
                <strong className="text-white">Cookies funkcjonalne</strong> - pliki cookies, które zapamiętują wybory
                dokonane przez Użytkownika (np. nazwa użytkownika, preferencje językowe) i dostarczają ulepszone,
                spersonalizowane funkcje.
              </li>
              <li>
                <strong className="text-white">Cookies reklamowe</strong> - pliki cookies, które są wykorzystywane do
                dostarczania Użytkownikom reklam odpowiadających ich zainteresowaniom. Mogą być również wykorzystywane
                do ograniczenia liczby wyświetleń danej reklamy oraz do mierzenia skuteczności kampanii reklamowych.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">3. Cel wykorzystania plików cookies</h2>
            <p className="text-gray-300 mb-4">Pliki cookies wykorzystywane są w następujących celach:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>Zapewnienie prawidłowego działania strony internetowej</li>
              <li>Dostosowanie zawartości strony do preferencji Użytkownika</li>
              <li>Optymalizacja korzystania ze strony internetowej</li>
              <li>Tworzenie statystyk, które pomagają zrozumieć, w jaki sposób Użytkownicy korzystają ze strony</li>
              <li>Utrzymanie sesji Użytkownika (po zalogowaniu)</li>
              <li>Dostarczanie Użytkownikom treści reklamowych bardziej dostosowanych do ich zainteresowań</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">4. Zarządzanie plikami cookies</h2>
            <p className="text-gray-300 mb-4">
              Każdy Użytkownik może zarządzać plikami cookies poprzez ustawienia swojej przeglądarki internetowej.
              Większość przeglądarek domyślnie akceptuje pliki cookies, ale Użytkownik może zmienić te ustawienia.
            </p>
            <p className="text-gray-300 mb-4">
              Szczegółowe informacje o możliwości i sposobach obsługi plików cookies dostępne są w ustawieniach
              przeglądarki internetowej, z której korzysta Użytkownik.
            </p>
            <p className="text-gray-300 mb-4">
              Ograniczenie stosowania plików cookies może wpłynąć na niektóre funkcjonalności dostępne na stronie
              internetowej.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">5. Zewnętrzne pliki cookies</h2>
            <p className="text-gray-300 mb-4">
              Na stronie Reklamour mogą być również wykorzystywane pliki cookies umieszczane przez podmioty trzecie,
              takie jak:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>Google Analytics - do analizy ruchu na stronie</li>
              <li>Google AdSense - do wyświetlania spersonalizowanych reklam</li>
              <li>Facebook - do integracji z serwisem społecznościowym</li>
              <li>YouTube - do osadzania materiałów wideo</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">6. Zmiany w Polityce Cookies</h2>
            <p className="text-gray-300 mb-4">
              Reklamour zastrzega sobie prawo do zmiany niniejszej Polityki Cookies. Wszelkie zmiany będą publikowane na
              tej stronie.
            </p>

            <p className="text-gray-300 mt-8">Data ostatniej aktualizacji: 01.05.2023</p>
          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Powrót do strony głównej
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
