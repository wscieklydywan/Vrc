"use client"

import { Montserrat } from "next/font/google"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"

const montserrat = Montserrat({ subsets: ["latin"] })

export default function Regulamin() {
  return (
    <main className={`${montserrat.className} min-h-screen bg-gray-900 text-white pt-24 pb-12`}>
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold mb-8">Regulamin Świadczenia Usług</h1>

          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-gray-300 mb-6">
              Niniejszy Regulamin określa ogólne warunki, zasady oraz sposób świadczenia usług przez Reklamour z
              siedzibą w Rybniku, ul. Gruntowa 44SJ.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§1. Definicje</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                <strong className="text-white">Reklamour</strong> - Reklamour z siedzibą w Rybniku, ul. Gruntowa 44SJ,
                NIP: XXX-XXX-XX-XX, REGON: XXXXXXXXX.
              </li>
              <li className="mb-2">
                <strong className="text-white">Klient</strong> - osoba fizyczna, osoba prawna lub jednostka
                organizacyjna nieposiadająca osobowości prawnej, która korzysta z usług świadczonych przez Reklamour.
              </li>
              <li className="mb-2">
                <strong className="text-white">Usługi</strong> - usługi marketingowe świadczone przez Reklamour, w
                szczególności:
                <ul className="list-disc pl-6 mt-2 mb-2">
                  <li>
                    <strong className="text-white">Social Media</strong>: Obejmuje tworzenie i zarządzanie profilami na
                    platformach społecznościowych, planowanie treści, realizację kampanii reklamowych oraz analizę ich
                    efektywności.
                  </li>
                  <li>
                    <strong className="text-white">SEO (pozycjonowanie)</strong>: Obejmuje optymalizację stron
                    internetowych pod kątem wyszukiwarek – audyt SEO, dobór słów kluczowych, optymalizację treści oraz
                    budowę linków.
                  </li>
                  <li>
                    <strong className="text-white">Tworzenie stron WWW</strong>: Projektowanie i wdrażanie nowoczesnych
                    stron internetowych, sklepów online oraz serwisów firmowych, z responsywnym layoutem i dbałością o
                    UX/UI.
                  </li>
                  <li>
                    <strong className="text-white">Druk</strong>: Obejmuje projektowanie materiałów drukowanych takich
                    jak ulotki, plakaty, katalogi, wizytówki oraz koordynację produkcji u zewnętrznych drukarni.
                  </li>
                </ul>
              </li>
              <li className="mb-2">
                <strong className="text-white">Umowa</strong> - umowa zawarta pomiędzy Reklamour a Klientem, której
                przedmiotem jest świadczenie Usług.
              </li>
              <li className="mb-2">
                <strong className="text-white">Zamówienie</strong> - oświadczenie woli Klienta, zmierzające bezpośrednio
                do zawarcia Umowy, określające w szczególności rodzaj i zakres Usług.
              </li>
            </ol>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§2. Postanowienia ogólne</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                Niniejszy Regulamin określa zasady świadczenia Usług przez Reklamour, prawa i obowiązki Reklamour oraz
                Klienta, a także tryb postępowania reklamacyjnego.
              </li>
              <li className="mb-2">
                Reklamour świadczy Usługi na rzecz Klienta na podstawie Umowy zawartej zgodnie z postanowieniami
                niniejszego Regulaminu.
              </li>
              <li className="mb-2">
                Klient zobowiązany jest do przestrzegania postanowień Regulaminu od momentu podjęcia czynności
                zmierzających do skorzystania z Usług.
              </li>
              <li className="mb-2">
                Reklamour zastrzega sobie prawo do zmiany Regulaminu w dowolnym czasie. Zmiany Regulaminu obowiązują od
                momentu ich opublikowania na stronie internetowej Reklamour.
              </li>
            </ol>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§3. Zasady realizacji zamówień</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                <strong className="text-white">Proces zamówienia</strong>: Klient składa zamówienie poprzez formularz
                kontaktowy dostępny na stronie internetowej Reklamour, e-mail lub podczas spotkania. Po zebraniu wymagań
                Reklamour przedstawia ofertę lub wycenę.
              </li>
              <li className="mb-2">
                Złożenie Zamówienia przez Klienta jest równoznaczne z akceptacją niniejszego Regulaminu.
              </li>
              <li className="mb-2">
                Umowa zostaje zawarta z chwilą potwierdzenia przez Reklamour przyjęcia Zamówienia do realizacji.
              </li>
              <li className="mb-2">
                <strong className="text-white">Terminy realizacji</strong>: Czas realizacji ustalany jest indywidualnie
                w Umowie. Standardowe projekty stron WWW czy materiałów reklamowych realizowane są zazwyczaj w ciągu
                kilku tygodni.
              </li>
              <li className="mb-2">
                Reklamour zastrzega sobie prawo do zmiany terminu realizacji Zamówienia w przypadku wystąpienia
                okoliczności, za które nie ponosi odpowiedzialności, po uprzednim poinformowaniu Klienta.
              </li>
              <li className="mb-2">
                <strong className="text-white">Płatności</strong>: Reklamour przyjmuje płatności przelewem bankowym.
                Zwykle wymagana jest zaliczka przed rozpoczęciem prac (np. 50%), a pozostała część po finalnym
                zatwierdzeniu projektu. Dokładne warunki płatności zawarte są w Umowie z Klientem.
              </li>
              <li className="mb-2">
                W przypadku opóźnienia w płatności, Reklamour ma prawo wstrzymać realizację Zamówienia do czasu
                uregulowania należności przez Klienta.
              </li>
            </ol>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§4. Prawa i obowiązki stron</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                <strong className="text-white">Obowiązki Reklamour</strong>:
                <ul className="list-disc pl-6 mt-2 mb-2">
                  <li>Świadczenie Usług z należytą starannością i zgodnie z najlepszymi praktykami branżowymi.</li>
                  <li>Zachowanie poufności informacji przekazanych przez Klienta.</li>
                  <li>Informowanie Klienta o postępach w realizacji Zamówienia.</li>
                  <li>Uwzględnianie uzasadnionych uwag i sugestii Klienta dotyczących realizacji Zamówienia.</li>
                </ul>
              </li>
              <li className="mb-2">
                <strong className="text-white">Obowiązki Klienta</strong>:
                <ul className="list-disc pl-6 mt-2 mb-2">
                  <li>
                    Dostarczenie materiałów i informacji niezbędnych do realizacji Zamówienia w uzgodnionym terminie.
                  </li>
                  <li>Terminowe dokonywanie płatności zgodnie z warunkami określonymi w Umowie.</li>
                  <li>Współpraca z Reklamour w zakresie niezbędnym do prawidłowej realizacji Zamówienia.</li>
                  <li>Przestrzeganie praw autorskich i praw własności intelektualnej.</li>
                </ul>
              </li>
            </ol>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§5. Reklamacje i odpowiedzialność</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                <strong className="text-white">Reklamacje</strong>: Klient ma prawo zgłosić reklamację z tytułu
                niewykonania lub nienależytego wykonania Usługi w terminie 14 dni od zakończenia Usługi. Zgłoszenie
                reklamacji powinno nastąpić na piśmie lub drogą e-mail.
              </li>
              <li className="mb-2">
                Reklamacja powinna zawierać dane Klienta, opis przedmiotu reklamacji oraz oczekiwania Klienta dotyczące
                sposobu rozpatrzenia reklamacji.
              </li>
              <li className="mb-2">Reklamour rozpatruje reklamację w terminie 14 dni od daty jej otrzymania.</li>
              <li className="mb-2">
                <strong className="text-white">Odpowiedzialność</strong>: Reklamour dokłada wszelkich starań, aby Usługi
                były realizowane na najwyższym poziomie. Firma nie ponosi odpowiedzialności za opóźnienia spowodowane
                przez działania osób trzecich (np. opóźnienia w dostawie materiałów przez drukarnię) ani za szkody
                pośrednie.
              </li>
              <li className="mb-2">
                Reklamour nie ponosi odpowiedzialności za treści dostarczone przez Klienta, w szczególności za ich
                zgodność z prawem, dobrymi obyczajami oraz za naruszenie praw osób trzecich.
              </li>
              <li className="mb-2">
                Odpowiedzialność Reklamour z tytułu niewykonania lub nienależytego wykonania Umowy ograniczona jest do
                wysokości wynagrodzenia otrzymanego z tytułu realizacji Zamówienia.
              </li>
            </ol>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§6. Prawa autorskie</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                Wszelkie prawa autorskie do utworów powstałych w wyniku realizacji Zamówienia przechodzą na Klienta z
                chwilą zapłaty całości wynagrodzenia, chyba że Umowa stanowi inaczej.
              </li>
              <li className="mb-2">
                Reklamour zastrzega sobie prawo do umieszczania informacji o wykonaniu projektu w swoim portfolio, chyba
                że Umowa stanowi inaczej.
              </li>
              <li className="mb-2">
                Klient oświadcza, że przysługują mu prawa autorskie lub licencje do materiałów przekazanych Reklamour w
                celu realizacji Zamówienia.
              </li>
            </ol>

            <h2 className="text-2xl font-semibold mt-8 mb-4 text-emerald-400">§7. Postanowienia końcowe</h2>
            <ol className="list-decimal pl-6 mb-4 text-gray-300">
              <li className="mb-2">
                Regulamin obowiązuje od momentu jego opublikowania na stronie internetowej Reklamour.
              </li>
              <li className="mb-2">
                Wszelkie zmiany Regulaminu będą komunikowane na stronie internetowej oraz przekazywane Klientom przed
                zawarciem kolejnych Umów.
              </li>
              <li className="mb-2">
                <strong className="text-white">Kontakt z biurem Reklamour</strong>: Gruntowa 44SJ/5, 44-270 Rybnik,
                e-mail: biuro@reklamour.pl, tel. +48 796 646 442 lub +48 786 941 511 (w godzinach pracy biura).
              </li>
              <li className="mb-2">
                W sprawach nieuregulowanych niniejszym Regulaminem mają zastosowanie obowiązujące przepisy prawa
                polskiego.
              </li>
              <li className="mb-2">
                Wszelkie spory wynikające z realizacji Umowy będą rozstrzygane polubownie, a w przypadku braku
                porozumienia przez sąd właściwy dla siedziby Reklamour.
              </li>
            </ol>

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
