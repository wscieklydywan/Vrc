"use client"

import { Montserrat } from "next/font/google"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"

const montserrat = Montserrat({ subsets: ["latin"] })

export default function PolitykaPrywatnosci() {
  return (
    <main className={`${montserrat.className} min-h-screen bg-gray-900 text-white pt-24 pb-12`}>
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold mb-8">Polityka Prywatności</h1>

          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-gray-300 mb-6">
              Administratorem danych osobowych jest Reklamour z siedzibą w Rybniku, ul. Gruntowa 44SJ. Dane przetwarzane
              są wyłącznie w celu realizacji usług marketingowych, kontaktu z klientem oraz przesyłania informacji
              handlowych.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">1. Informacje ogólne</h2>
            <p className="text-gray-300 mb-4">
              Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych przekazanych przez
              Użytkowników w związku z korzystaniem przez nich z usług oferowanych przez serwis Reklamour.
            </p>
            <p className="text-gray-300 mb-4">
              Administratorem danych osobowych zawartych w serwisie jest Reklamour z siedzibą w Rybniku, ul. Gruntowa
              44SJ, NIP: XXX-XXX-XX-XX, REGON: XXXXXXXXX.
            </p>
            <p className="text-gray-300 mb-4">
              W trosce o bezpieczeństwo powierzonych nam danych opracowaliśmy wewnętrzne procedury i zalecenia, które
              mają zapobiec udostępnieniu danych osobom nieupoważnionym. Kontrolujemy ich wykonywanie i stale sprawdzamy
              ich zgodność z odpowiednimi aktami prawnymi - ustawą o ochronie danych osobowych, ustawą o świadczeniu
              usług drogą elektroniczną, a także wszelkiego rodzaju aktach wykonawczych i aktach prawa wspólnotowego.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">2. Dane osobowe</h2>
            <p className="text-gray-300 mb-4">
              Dane osobowe przekazywane nam przez Użytkowników przetwarzamy w sposób zgodny z zakresem udzielonego przez
              Użytkownika zezwolenia oraz wymogami prawa, w szczególności zgodnie z Rozporządzeniem Parlamentu
              Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku
              z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy
              95/46/WE (RODO).
            </p>
            <p className="text-gray-300 mb-4">
              Dane osobowe Użytkowników przechowujemy na serwerach zapewniających ich pełne bezpieczeństwo. Dostęp do
              bazy danych posiadają jedynie uprawnieni pracownicy Reklamour.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">3. Cel i zakres zbierania danych</h2>
            <p className="text-gray-300 mb-4">Dane osobowe wykorzystywane są w celu:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>Realizacji usług marketingowych</li>
              <li>Kontaktu z klientem</li>
              <li>Przesyłania informacji handlowych (po uzyskaniu zgody)</li>
              <li>Prowadzenia działań marketingowych</li>
              <li>Dostosowania oferty do potrzeb klienta</li>
            </ul>
            <p className="text-gray-300 mb-4">Przetwarzamy następujące dane osobowe Użytkowników:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>Imię i nazwisko</li>
              <li>Adres e-mail</li>
              <li>Numer telefonu</li>
              <li>Nazwa firmy (w przypadku klientów biznesowych)</li>
              <li>Adres (w przypadku wystawienia faktury)</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">4. Prawa Użytkownika</h2>
            <p className="text-gray-300 mb-4">Użytkownik ma prawo do:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>Dostępu do swoich danych osobowych</li>
              <li>Sprostowania danych osobowych</li>
              <li>Usunięcia danych osobowych</li>
              <li>Ograniczenia przetwarzania danych osobowych</li>
              <li>Przenoszenia danych osobowych</li>
              <li>Wniesienia sprzeciwu wobec przetwarzania danych osobowych</li>
              <li>Cofnięcia zgody na przetwarzanie danych osobowych w dowolnym momencie</li>
            </ul>
            <p className="text-gray-300 mb-4">
              W celu realizacji powyższych praw należy skontaktować się z Administratorem danych poprzez adres e-mail:
              biuro@reklamour.pl lub pisemnie na adres siedziby.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">5. Okres przechowywania danych</h2>
            <p className="text-gray-300 mb-4">
              Dane osobowe Użytkowników przechowywane są przez okres niezbędny do realizacji wskazanych celów, tj. w
              zakresie realizacji zawartej z Reklamour umowy, przez okres do jej zakończenia, a następnie przez okres
              oraz w zakresie wymaganym przez przepisy prawa lub dla zabezpieczenia ewentualnych roszczeń.
            </p>
            <p className="text-gray-300 mb-4">
              W przypadku przetwarzania danych na podstawie zgody Użytkownika, dane te są przetwarzane do momentu
              wycofania tej zgody.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">6. Kontakt</h2>
            <p className="text-gray-300 mb-4">
              W sprawach związanych z ochroną danych osobowych można kontaktować się z Administratorem danych poprzez:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-300">
              <li>E-mail: biuro@reklamour.pl</li>
              <li>Telefon: +48 796 646 442</li>
              <li>Adres: Reklamour, Gruntowa 44SJ/5, 44-270 Rybnik</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">7. Zmiany Polityki Prywatności</h2>
            <p className="text-gray-300 mb-4">
              Reklamour zastrzega sobie prawo do zmiany Polityki Prywatności. O wszelkich zmianach Użytkownicy będą
              informowani poprzez zamieszczenie odpowiedniej informacji na stronie głównej serwisu.
            </p>
            <p className="text-gray-300 mb-4">
              W sprawach nieuregulowanych niniejszą Polityką Prywatności zastosowanie mają odpowiednie przepisy prawa
              polskiego i europejskiego, w szczególności Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 z
              dnia 27 kwietnia 2016 r. (RODO).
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
