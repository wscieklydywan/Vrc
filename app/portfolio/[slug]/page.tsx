"use client"

import type React from "react"

import { Work_Sans, Open_Sans, Inter } from "next/font/google"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, ChevronRight, Clock, Calendar, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Chatbot from "@/components/chatbot"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const workSans = Work_Sans({ subsets: ["latin"] })
const openSans = Open_Sans({ subsets: ["latin"] })
const interFont = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] })

const portfolioData = {
  "finedine-restaurant": {
    title: "Projekt strony",
    subtitle: "FineDine Restaurant - Elegancka strona internetowa z systemem rezerwacji",
    category: "Strony internetowe",
    tag: "Restauracja",
    image: "/elegant-restaurant-website-workspace.png",
    date: "15 grudnia 2023",
    readTime: "3 min czytania",
    sections: [
      {
        title: "Spis treści",
        items: ["1. Wyzwania projektu", "2. Proces projektowy", "3. Rozwiązania techniczne", "4. Analiza wyników"],
      },
    ],
    content: [
      {
        type: "text",
        content:
          "FineDine Restaurant to ekskluzywna restauracja w centrum miasta, która potrzebowała nowoczesnej strony internetowej odzwierciedlającej elegancki charakter lokalu. Głównym celem było stworzenie platformy, która nie tylko prezentuje menu i atmosferę restauracji, ale także umożliwia klientom łatwe dokonywanie rezerwacji online.",
      },
      {
        type: "text",
        content:
          "Największym wyzwaniem było zaprojektowanie systemu rezerwacji, który byłby intuicyjny dla użytkowników, a jednocześnie funkcjonalny dla personelu restauracji. Musieliśmy również zadbać o to, aby strona ładowała się szybko i wyglądała perfekcyjnie na wszystkich urządzeniach, szczególnie na smartfonach, z których korzysta większość potencjalnych gości.",
      },
      {
        type: "text",
        content:
          "Proces projektowy rozpoczęliśmy od dogłębnej analizy konkurencji i badania potrzeb użytkowników. Przeprowadziliśmy wywiady z właścicielami restauracji oraz potencjalnymi gośćmi, aby zrozumieć ich oczekiwania. Na tej podstawie stworzyliśmy wireframes i prototypy, które testowaliśmy z grupą fokusową.",
      },
      {
        type: "text",
        content:
          "W projekcie zastosowaliśmy elegancką kolorystykę opartą na ciemnych odcieniach z akcentami złota, która podkreśla ekskluzywny charakter restauracji. Typografia została dobrana tak, aby była czytelna i elegancka jednocześnie. System rezerwacji został zintegrowany z kalendarzem restauracji, umożliwiając zarządzanie dostępnością stolików w czasie rzeczywistym.",
      },
      {
        type: "text",
        content:
          "Strona została zbudowana z wykorzystaniem najnowszych technologii webowych, zapewniających szybkie ładowanie i płynne działanie. Zaimplementowaliśmy również system powiadomień SMS i email dla potwierdzenia rezerwacji, co znacznie poprawiło komunikację z gośćmi i zmniejszyło liczbę niestawiennictw.",
      },
      {
        type: "text",
        content:
          "Rezultaty przekroczyły oczekiwania - w ciągu pierwszych trzech miesięcy od uruchomienia strony liczba rezerwacji online wzrosła o 120%, a średni czas spędzony na stronie zwiększył się do prawie 4 minut. Współczynnik konwersji z odwiedzin na rezerwacje osiągnął 32%, co jest wynikiem znacznie powyżej średniej branżowej.",
      },
    ],
    workspace_image: "/modern-office-workspace-with-computer-showing-rest.png",
    results: {
      traffic: "+120%",
      reservations: "+45%",
      time_on_site: "3:45 min",
      conversion: "+32%",
    },
  },
  "speedgo-logistics": {
    title: "Cyfrowe rewolucje",
    subtitle: "SpeedGo Logistics - Kompleksowa identyfikacja wizualna",
    category: "Branding",
    tag: "Logistyka",
    image: "/cyfrowe-rewolucje-center.png",
    date: "28 listopada 2023",
    readTime: "4 min czytania",
    sections: [
      {
        title: "Spis treści",
        items: ["1. Analiza marki", "2. Proces rebrandingu", "3. Implementacja identyfikacji", "4. Wyniki i efekty"],
      },
    ],
    content: [
      {
        type: "text",
        content:
          "SpeedGo Logistics to dynamicznie rozwijająca się firma logistyczna, która po 10 latach działalności zdecydowała się na kompleksowy rebranding. Dotychczasowa identyfikacja wizualna nie odzwierciedlała już skali działalności firmy ani jej nowoczesnego podejścia do logistyki. Potrzebowali świeżego, profesjonalnego wizerunku, który budowałby zaufanie wśród klientów B2B.",
      },
      {
        type: "text",
        content:
          "Głównym wyzwaniem było stworzenie identyfikacji, która łączyłaby tradycyjne wartości niezawodności i bezpieczeństwa z nowoczesnością i innowacyjnością. Firma działała w bardzo konkurencyjnym środowisku, gdzie pierwsze wrażenie często decyduje o wyborze partnera logistycznego. Musieliśmy również zadbać o spójność wizualną na wszystkich nośnikach - od wizytówek po oklejenie floty pojazdów.",
      },
      {
        type: "text",
        content:
          "Proces rebrandingu rozpoczęliśmy od warsztatów strategicznych z zarządem firmy, podczas których zdefiniowaliśmy misję, wizję i wartości marki. Przeprowadziliśmy również badania wśród klientów, aby zrozumieć, jak postrzegają firmę i czego oczekują od partnera logistycznego. Na tej podstawie opracowaliśmy strategię marki i brief kreatywny.",
      },
      {
        type: "text",
        content:
          "Nowe logo łączy w sobie symbol strzałki symbolizującej ruch i dynamikę z geometryczną formą podkreślającą precyzję i niezawodność. Kolorystyka oparta na odcieniach niebieskiego i szarości buduje zaufanie i profesjonalizm, podczas gdy akcenty pomarańczowe dodają energii i wyróżniają markę na tle konkurencji. Typografia została dobrana tak, aby była czytelna w różnych rozmiarach - od wizytówek po billboardy.",
      },
      {
        type: "text",
        content:
          "Opracowaliśmy kompletny system identyfikacji wizualnej obejmujący logo, kolorystykę, typografię, wzorce graficzne oraz zasady ich stosowania. Stworzono również szablony dla wszystkich materiałów firmowych: wizytówek, papieru firmowego, prezentacji, ulotek, a także projekt oklejenia floty pojazdów. Każdy element został zaprojektowany z myślą o spójności i rozpoznawalności marki.",
      },
      {
        type: "text",
        content:
          "Nowa strona internetowa została zaprojektowana jako centralne narzędzie komunikacji z klientami. Zawiera szczegółowe informacje o usługach, kalkulator kosztów transportu, system śledzenia przesyłek oraz formularz kontaktowy. Responsywny design zapewnia optymalne działanie na wszystkich urządzeniach, a szybkie ładowanie poprawia doświadczenia użytkowników.",
      },
      {
        type: "text",
        content:
          "Efekty rebrandingu były widoczne niemal natychmiast. Rozpoznawalność marki wzrosła o 60%, a zaufanie klientów - mierzone badaniami satysfakcji - zwiększyło się o 35%. Liczba zapytań ofertowych wzrosła o 28%, a współczynnik konwersji z zapytań na podpisane kontrakty poprawił się o 42%. Firma zyskała również większą wiarygodność w oczach potencjalnych partnerów biznesowych.",
      },
    ],
    workspace_image: "/modern-office-workspace-with-computer-showing-logi.png",
    results: {
      brand_recognition: "+60%",
      client_trust: "+35%",
      inquiries: "+28%",
      conversion: "+42%",
    },
  },
  "beautyvibes-salon": {
    title: "Kampania reklamowa",
    subtitle: "BeautyVibes - Strategia Google Ads i kreacje reklamowe",
    category: "Marketing cyfrowy",
    tag: "Beauty",
    image: "/placeholder-eppri.png",
    date: "10 października 2023",
    readTime: "2 min czytania",
    sections: [
      {
        title: "Spis treści",
        items: [
          "1. Analiza rynku beauty",
          "2. Strategia kampanii PPC",
          "3. Kreacje i optymalizacja",
          "4. Analiza wyników",
        ],
      },
    ],
    content: [
      {
        type: "text",
        content:
          "BeautyVibes to nowoczesny salon kosmetyczny oferujący szeroki zakres usług beauty - od klasycznych zabiegów pielęgnacyjnych po nowoczesne terapie anti-aging. Salon działał już od dwóch lat, ale właścicielka zauważyła, że większość klientów to stali bywalcy, a pozyskiwanie nowych osób było wyzwaniem. Potrzebowała skutecznej strategii marketingowej, która zwiększy rozpoznawalność salonu i przyciągnie nowych klientów.",
      },
      {
        type: "text",
        content:
          "Branża beauty charakteryzuje się bardzo wysoką konkurencją, szczególnie w dużych miastach. Klienci mają do wyboru dziesiątki salonów, a ich decyzje często opierają się na rekomendacjach, lokalizacji i cenie. Wyzwaniem było wyróżnienie BeautyVibes na tle konkurencji i dotarcie do odpowiedniej grupy docelowej - kobiet w wieku 25-45 lat, ceniących jakość usług i gotowych zapłacić za profesjonalne zabiegi.",
      },
      {
        type: "text",
        content:
          "Rozpoczęliśmy od dogłębnej analizy konkurencji i badania słów kluczowych w branży beauty. Zidentyfikowaliśmy najpopularniejsze frazy wyszukiwane przez potencjalnych klientów oraz przeanalizowaliśmy strategie reklamowe głównych konkurentów. Na tej podstawie opracowaliśmy listę słów kluczowych podzielonych na kategorie: zabiegi na twarz, depilacja, manicure/pedicure, oraz zabiegi specjalistyczne.",
      },
      {
        type: "text",
        content:
          "Strategia kampanii opierała się na precyzyjnym targetowaniu geograficznym (promień 15 km od salonu) oraz demograficznym (kobiety 25-45 lat z odpowiednim poziomem dochodów). Utworzyliśmy oddzielne grupy reklamowe dla każdej kategorii usług, co pozwoliło na lepsze dopasowanie komunikatów i optymalizację budżetu. Kampanie uruchamialiśmy w godzinach, gdy grupa docelowa była najbardziej aktywna online.",
      },
      {
        type: "text",
        content:
          "Przygotowaliśmy różnorodne kreacje reklamowe - od klasycznych reklam tekstowych po bogate wizualnie reklamy displayowe i video. Każda kreacja była testowana pod kątem skuteczności, a najlepiej performujące warianty otrzymywały większy budżet. Szczególny nacisk położyliśmy na komunikaty podkreślające unikalność salonu: profesjonalny sprzęt, certyfikowane kosmetyki i doświadczony personel.",
      },
      {
        type: "text",
        content:
          "Kampania była stale monitorowana i optymalizowana. Regularnie analizowaliśmy wyniki, testowaliśmy nowe słowa kluczowe, dostosowywaliśmy stawki i modyfikowaliśmy kreacje. Wprowadziliśmy również remarketing dla osób, które odwiedziły stronę salonu, ale nie umówiły wizyty. Dzięki temu mogliśmy ponownie dotrzeć do zainteresowanych potencjalnych klientów z atrakcyjnymi ofertami.",
      },
      {
        type: "text",
        content:
          "Rezultaty kampanii przekroczyły oczekiwania. W ciągu pierwszych trzech miesięcy liczba kliknięć wzrosła o 180%, a co najważniejsze - konwersje (umówione wizyty) zwiększyły się o 65%. Udało się również obniżyć koszt za kliknięcie o 25% dzięki ciągłej optymalizacji. ROI kampanii osiągnął 140%, co oznacza, że każda złotówka wydana na reklamę przyniosła 2,40 zł przychodu.",
      },
    ],
    workspace_image: "/branding-workspace.png",
    results: {
      clicks: "+180%",
      conversions: "+65%",
      cost_per_click: "-25%",
      roi: "+140%",
    },
  },
  "techstart-graphics": {
    title: "Materiały promocyjne",
    subtitle: "TechStart - Kompleksowe projekty graficzne dla startupu",
    category: "Projekty graficzne",
    tag: "Technologia",
    image: "/modern-office-workspace.png",
    date: "5 stycznia 2024",
    readTime: "3 min czytania",
    sections: [
      {
        title: "Spis treści",
        items: ["1. Wyzwania startupu", "2. Strategia wizualna", "3. Projekty materiałów", "4. Implementacja i efekty"],
      },
    ],
    content: [
      {
        type: "text",
        content:
          "TechStart to młoda firma technologiczna specjalizująca się w rozwiązaniach AI dla małych i średnich przedsiębiorstw. Jako startup, firma potrzebowała profesjonalnych materiałów promocyjnych, które pomogłyby w budowaniu wiarygodności i pozyskiwaniu pierwszych klientów. Założyciele mieli ograniczony budżet, ale rozumieli wagę pierwszego wrażenia w kontaktach biznesowych.",
      },
      {
        type: "text",
        content:
          "Głównym wyzwaniem było stworzenie spójnej identyfikacji wizualnej, która przekonałaby potencjalnych klientów o profesjonalizmie młodej firmy. W branży technologicznej klienci często są sceptyczni wobec nowych graczy na rynku, dlatego każdy element komunikacji wizualnej musiał budować zaufanie. Dodatkowo, materiały musiały być uniwersalne - odpowiednie zarówno na spotkania z klientami, jak i na wydarzenia branżowe.",
      },
      {
        type: "text",
        content:
          "Proces projektowy rozpoczęliśmy od warsztatów z założycielami, podczas których zdefiniowaliśmy DNA marki TechStart. Firma pozycjonowała się jako ekspert w dziedzinie AI, ale z podejściem przyjaznym dla biznesu - bez zbędnego żargonu technicznego. Na tej podstawie opracowaliśmy strategię wizualną opartą na nowoczesności, przejrzystości i profesjonalizmie.",
      },
      {
        type: "text",
        content:
          "Zaprojektowaliśmy kompletny zestaw materiałów firmowych: wizytówki z eleganckim wykończeniem UV, papier firmowy, teczki prezentacyjne, roll-upy na targi oraz szablony prezentacji PowerPoint. Każdy element został zaprojektowany w spójnej stylistyce, wykorzystującej nowoczesną typografię, minimalistyczne ikony i przemyślaną kolorystykę opartą na odcieniach niebieskiego i szarości z akcentami zieleni.",
      },
      {
        type: "text",
        content:
          "Szczególną uwagę poświęciliśmy projektowi prezentacji korporacyjnej, która miała służyć do przedstawiania oferty potencjalnym klientom. Stworzyliśmy modułowy system slajdów, który pozwalał na łatwe dostosowywanie prezentacji do konkretnego odbiorcy. Każdy slajd został zaprojektowany z myślą o czytelności i profesjonalnym wyglądzie, z miejscem na infografiki i wykresy przedstawiające korzyści z wdrożenia rozwiązań AI.",
      },
      {
        type: "text",
        content:
          "Opracowaliśmy również system ikon i piktogramów, który mógł być wykorzystywany w różnych materiałach komunikacyjnych. Ikony zostały zaprojektowane w stylu line-art, co nadawało im nowoczesny, technologiczny charakter, ale jednocześnie zapewniało czytelność w różnych rozmiarach. Stworzono także bibliotekę zdjęć stockowych dopasowanych do stylistyki marki.",
      },
      {
        type: "text",
        content:
          "Efekty wdrożenia nowej identyfikacji wizualnej były widoczne niemal natychmiast. Spójność wizualna wszystkich materiałów zwiększyła się o 90%, co przełożyło się na lepsze postrzeganie firmy przez potencjalnych klientów. Rozpoznawalność marki wzrosła o 55%, a zaangażowanie w materiały prezentacyjne - mierzone czasem spędzonym na przeglądaniu prezentacji - zwiększyło się o 40%. Liczba leadów generowanych na wydarzeniach branżowych wzrosła o 30%.",
      },
    ],
    workspace_image: "/ai-neural-network.png",
    results: {
      brand_consistency: "+90%",
      recognition: "+55%",
      engagement: "+40%",
      leads: "+30%",
    },
  },
  "lifestyle-social": {
    title: "Kampania social media",
    subtitle: "LifeStyle Brand - Strategia i kreacje na Instagram i Facebook",
    category: "Social Media",
    tag: "Lifestyle",
    image: "/seo-analytics-dashboard.png",
    date: "20 lutego 2024",
    readTime: "4 min czytania",
    sections: [
      {
        title: "Spis treści",
        items: [
          "1. Analiza marki lifestyle",
          "2. Strategia contentu",
          "3. Kreacje i community management",
          "4. Wyniki kampanii",
        ],
      },
    ],
    content: [
      {
        type: "text",
        content:
          "LifeStyle Brand to marka odzieżowa skierowana do młodych, aktywnych kobiet ceniących komfort i styl. Firma istniała już od trzech lat, ale jej obecność w mediach społecznościowych była sporadyczna i niespójna. Właścicielka zauważyła, że konkurencja skutecznie wykorzystuje Instagram i Facebook do budowania społeczności wokół marki, podczas gdy LifeStyle Brand pozostawał w tyle. Potrzebowała kompleksowej strategii social media, która zwiększy rozpoznawalność marki i zaangażowanie klientów.",
      },
      {
        type: "text",
        content:
          "Branża fashion w mediach społecznościowych jest niezwykle konkurencyjna. Użytkownicy są bombardowani treściami od setek marek, a ich uwaga jest ograniczona. Wyzwaniem było wyróżnienie LifeStyle Brand na tle konkurencji i stworzenie autentycznej więzi z grupą docelową. Dodatkowo, algorytmy platform społecznościowych faworyzują treści generujące wysokie zaangażowanie, co wymaga stałego dostarczania wartościowego contentu.",
      },
      {
        type: "text",
        content:
          "Rozpoczęliśmy od dogłębnej analizy grupy docelowej i konkurencji. Przeprowadziliśmy badania wśród obecnych klientek marki, aby zrozumieć ich potrzeby, zainteresowania i sposób korzystania z mediów społecznościowych. Przeanalizowaliśmy również strategie najskuteczniejszych marek w branży lifestyle, identyfikując najlepsze praktyki i możliwości wyróżnienia się.",
      },
      {
        type: "text",
        content:
          "Opracowaliśmy strategię contentu opartą na trzech filarach: inspiracja (stylizacje i trendy), edukacja (porady dotyczące stylu i pielęgnacji ubrań) oraz społeczność (user-generated content i interakcje z followersami). Każdy post był planowany z myślą o dostarczeniu wartości odbiorcom, a nie tylko promocji produktów. Stworzyliśmy kalendarz contentu na 3 miesiące z różnorodnymi formatami: zdjęcia produktowe, stylizacje, behind-the-scenes, stories i reels.",
      },
      {
        type: "text",
        content:
          "Zaprojektowaliśmy spójną identyfikację wizualną dla mediów społecznościowych, opartą na jasnej, minimalistycznej estetyce z akcentami pastelowych kolorów. Każdy post był tworzony według ustalonych wytycznych dotyczących kolorystyki, typografii i kompozycji. Przygotowaliśmy również szablony dla różnych typów postów, co zapewniało spójność wizualną i przyspieszało proces tworzenia contentu.",
      },
      {
        type: "text",
        content:
          "Kluczowym elementem strategii było budowanie autentycznej społeczności wokół marki. Zachęcaliśmy klientki do dzielenia się zdjęciami w ubraniach LifeStyle Brand, organizowaliśmy konkursy i wyzwania, odpowiadaliśmy na każdy komentarz i wiadomość prywatną. Regularnie publikowaliśmy stories z codziennego życia marki, co humanizowało brand i budowało emocjonalną więź z followersami.",
      },
      {
        type: "text",
        content:
          "Wykorzystaliśmy również influencer marketing, współpracując z mikro-influencerkami (1-10k followersów), które reprezentowały wartości marki. Takie partnerstwa były bardziej autentyczne i generowały wyższe zaangażowanie niż współpraca z dużymi influencerkami. Każda współpraca była starannie dobrana pod kątem zgodności z DNA marki i grupą docelową.",
      },
      {
        type: "text",
        content:
          "Rezultaty kampanii przekroczyły wszystkie oczekiwania. W ciągu sześciu miesięcy liczba followersów wzrosła o 250%, a co najważniejsze - zaangażowanie (likes, komentarze, udostępnienia) zwiększyło się o 180%. Zasięg organiczny wzrósł o 300%, co oznaczało, że treści docierały do znacznie większej liczby osób. Konwersje z mediów społecznościowych na sprzedaż wzrosły o 85%, potwierdzając skuteczność strategii w generowaniu rzeczywistych rezultatów biznesowych.",
      },
    ],
    workspace_image: "/branding-workspace.png",
    results: {
      followers: "+250%",
      engagement: "+180%",
      reach: "+300%",
      conversions: "+85%",
    },
  },
  "foodie-app": {
    title: "Aplikacja mobilna",
    subtitle: "FoodieApp - Design UI/UX dla aplikacji kulinarnej",
    category: "Aplikacje mobilne",
    tag: "Kulinaria",
    image: "/ai-neural-network.png",
    date: "12 marca 2024",
    readTime: "5 min czytania",
    sections: [
      {
        title: "Spis treści",
        items: [
          "1. Research i analiza użytkowników",
          "2. Architektura informacji",
          "3. Proces projektowy UI/UX",
          "4. Testowanie i iteracje",
        ],
      },
    ],
    content: [
      {
        type: "text",
        content:
          "FoodieApp to innowacyjna aplikacja mobilna łącząca miłośników gotowania z inspirującymi przepisami, funkcjami planowania posiłków i listą zakupów. Pomysłodawcy aplikacji - zespół młodych przedsiębiorców - mieli wizję stworzenia platformy, która nie tylko udostępnia przepisy, ale także pomaga użytkownikom w codziennym planowaniu posiłków i zdrowym odżywianiu. Potrzebowali kompleksowego projektu UI/UX, który przekształci ich pomysł w intuicyjną i angażującą aplikację mobilną.",
      },
      {
        type: "text",
        content:
          "Rynek aplikacji kulinarnych jest bardzo nasycony - od prostych zbiorów przepisów po zaawansowane platformy z funkcjami AI. Wyzwaniem było stworzenie aplikacji, która wyróżni się na tle konkurencji i zaoferuje użytkownikom rzeczywistą wartość. Dodatkowo, aplikacja musiała być intuicyjna dla użytkowników o różnym poziomie umiejętności kulinarnych - od początkujących po doświadczonych kucharzy.",
      },
      {
        type: "text",
        content:
          "Rozpoczęliśmy od dogłębnej analizy użytkowników. Przeprowadziliśmy wywiady z 30 osobami o różnych nawykach kulinarnych, przeanalizowaliśmy istniejące aplikacje kulinarne i zidentyfikowaliśmy główne pain points użytkowników. Okazało się, że największymi problemami są: trudność w znajdowaniu przepisów dopasowanych do dostępnych składników, brak integracji z planowaniem posiłków oraz skomplikowane interfejsy, które utrudniają korzystanie z aplikacji podczas gotowania.",
      },
      {
        type: "text",
        content:
          "Na podstawie research'u stworzyliśmy persony użytkowników i mapę ich potrzeb. Zdefiniowaliśmy trzy główne grupy: 'Busy Professional' (zapracowani profesjonaliści szukający szybkich, zdrowych posiłków), 'Cooking Enthusiast' (pasjonaci gotowania poszukujący inspiracji) oraz 'Health-Conscious Parent' (rodzice dbający o zdrowe odżywianie rodziny). Dla każdej grupy opracowaliśmy odrębne user journey, identyfikując kluczowe momenty interakcji z aplikacją.",
      },
      {
        type: "text",
        content:
          "Zaprojektowaliśmy architekturę informacji aplikacji, organizując funkcje w logiczne kategorie: Odkrywaj (przeglądanie przepisów), Moje Przepisy (zapisane i własne przepisy), Planer Posiłków (planowanie tygodniowe), Lista Zakupów (automatycznie generowana na podstawie planów) oraz Profil (ustawienia i preferencje żywieniowe). Każda sekcja została zaprojektowana z myślą o łatwej nawigacji i szybkim dostępie do najważniejszych funkcji.",
      },
      {
        type: "text",
        content:
          "Proces projektowania UI rozpoczęliśmy od szkiców i wireframes, które testowaliśmy z potencjalnymi użytkownikami. Następnie stworzyliśmy interaktywne prototypy w Figma, pozwalające na realistyczne testowanie przepływów użytkownika. Szczególną uwagę poświęciliśmy projektowaniu interfejsu przepisu - musiał być czytelny podczas gotowania, z dużymi przyciskami i możliwością sterowania głosowego.",
      },
      {
        type: "text",
        content:
          "Design system aplikacji opierał się na ciepłej, przyjaznej kolorystyce inspirowanej naturalnymi składnikami. Wykorzystaliśmy odcienie zieleni, pomarańczy i beżu, które kojarzą się z świeżością i naturalnością. Typografia została dobrana pod kątem czytelności na małych ekranach, a ikony zaprojektowano w spójnym stylu line-art. Każdy element interfejsu został przetestowany pod kątem dostępności i użyteczności.",
      },
      {
        type: "text",
        content:
          "Przeprowadziliśmy trzy rundy testów użyteczności z grupami fokusowymi, iteracyjnie ulepszając design na podstawie feedbacku. Najważniejsze zmiany dotyczyły uproszczenia procesu dodawania przepisów do planera, poprawy wyszukiwarki składników oraz optymalizacji interfejsu dla użytkowników podczas gotowania. Każda iteracja była testowana z rzeczywistymi użytkownikami w ich domowych kuchniach.",
      },
      {
        type: "text",
        content:
          "Finalna aplikacja otrzymała bardzo pozytywne oceny podczas testów beta. Satysfakcja użytkowników osiągnęła 4.8/5, a 85% testerów deklarowało chęć dalszego korzystania z aplikacji. Po oficjalnym uruchomieniu aplikacja została pobrana ponad 50,000 razy w pierwszym miesiącu, osiągając 85% retention rate po tygodniu użytkowania. Średnia ocena w App Store wynosi 4.7/5, co potwierdza skuteczność zastosowanych rozwiązań UX.",
      },
    ],
    workspace_image: "/modern-office-workspace.png",
    results: {
      user_satisfaction: "4.8/5",
      downloads: "+500%",
      retention: "85%",
      ratings: "4.7/5",
    },
  },
}

export default function PortfolioDetail() {
  const { slug } = useParams()
  const router = useRouter()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const handleAnchorNavigation = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    const sectionId = href.substring(2) // Remove "/#" from href

    // Navigate to homepage and scroll to section
    router.push("/")

    // Wait for navigation to complete, then scroll
    setTimeout(() => {
      const section = document.getElementById(sectionId)
      if (section) {
        const headerHeight = 54 // Approximate navbar height
        const yOffset = -headerHeight - 10
        const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset

        window.scrollTo({ top: y, behavior: "smooth" })
      }
    }, 300)
  }

  useEffect(() => {
    document.body.classList.add("portfolio-page")

    setTimeout(() => {
      if (typeof slug === "string" && portfolioData[slug]) {
        setProject(portfolioData[slug])
      }
      setLoading(false)
    }, 300)

    return () => {
      document.body.classList.remove("portfolio-page")
    }
  }, [slug])

  if (loading) {
    return (
      <main
        className={`${workSans.className} min-h-screen bg-background text-foreground flex items-center justify-center`}
      >
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
        <span className="ml-3">Ładowanie...</span>
      </main>
    )
  }

  if (!project) {
    return (
      <main className={`${workSans.className} min-h-screen bg-slate-900 text-white flex items-center justify-center`}>
        <div className="text-center px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">Projekt nie został znaleziony</h1>
          <p className="mb-6 text-gray-400">Przepraszamy, ale projekt o podanym identyfikatorze nie istnieje.</p>
          <Button className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">
            <Link href="/portfolio">Wróć do portfolio</Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className={`${workSans.className} min-h-screen`}>
      <div className="bg-slate-900 border-b border-gray-800">
        <div className="container mx-auto px-6 md:px-4 py-2 pt-20 md:pt-24">
          <div className="flex items-center flex-wrap gap-x-1 gap-y-1 text-xs text-gray-400">
            <div className="flex items-center space-x-1">
              <Link href="/portfolio" className="hover:text-white transition-colors whitespace-nowrap">
                Portfolio
              </Link>
              <ChevronRight className="h-3 w-3" />
            </div>
            <span className="text-blue-400">{project.title}</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white">
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#11172a] pt-24 pb-96 md:pt-16 md:pb-64">
          {/* Background decorative elements */}
          <div
            className="absolute left-0 top-20 h-[500px] w-[500px] rounded-full bg-[#f9fafc]/5 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute right-0 bottom-20 h-[400px] w-[400px] rounded-full bg-[#f9fafc]/3 blur-3xl"
            aria-hidden="true"
          />

          <div className="container mx-auto px-6 md:px-4 max-w-2xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mt-4" // Added small top margin to move content down slightly
            >
              <div className="flex items-center justify-center mb-8 md:mb-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <span className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-sm text-white/80 rounded-full text-xs md:text-sm font-medium border border-white/20">
                    {project.tag}
                  </span>
                </motion.div>
              </div>

              {/* Animated title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className={`${interFont.className} text-3xl md:text-5xl lg:text-6xl font-light leading-tight text-white mb-6`}
              >
                {project.title}
              </motion.h1>

              {/* Animated subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className={`${openSans.className} text-base md:text-lg text-white/70 mb-8 leading-relaxed max-w-3xl mx-auto`}
              >
                {project.subtitle}
              </motion.p>

              {/* Animated metadata */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex items-center justify-center space-x-4 md:space-x-6 text-xs md:text-sm text-white/60"
              >
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {project.date}
                </div>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {project.readTime}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>

      {(project.image || project.workspace_image) && (
        <section className="relative -mt-48 md:-mt-64 mb-8 z-10">
          <div className="container mx-auto px-6 md:px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-lg mx-auto"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={
                    project.image ||
                    project.workspace_image ||
                    "/placeholder.svg?height=450&width=600&query=modern workspace with computer showing project" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg" ||
                    "/placeholder.svg"
                  }
                  alt={project.title}
                  className="w-full h-[400px] md:h-[450px] object-cover"
                  onError={(e) => {
                    console.log("[v0] Image failed to load:", project.image || project.workspace_image)
                    e.currentTarget.src = "/professional-workspace-design.png"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <div className="bg-white text-gray-900 min-h-screen">
        {project.sections && (
          <section className="pt-12 pb-8">
            <div className="container mx-auto px-6 md:px-4 max-w-2xl">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Spis treści</h2>
                  <ChevronUp className="h-5 w-5 md:h-6 md:w-6 text-gray-500" />
                </div>
                <div className="space-y-3">
                  {project.sections[0].items.map((item, index) => (
                    <div
                      key={index}
                      className="text-gray-600 hover:text-gray-900 cursor-pointer transition-colors text-sm flex items-center"
                    >
                      <span className="text-blue-600 mr-3 font-medium">{index + 1}.</span>
                      <span>{item.replace(/^\d+\.\s*/, "")}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="container mx-auto px-6 md:px-4 max-w-2xl">
            <div className="space-y-12">
              {/* Context/Challenge Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Wyzwanie i kontekst projektu</h2>
                <div className="space-y-4">
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[0]?.content}
                  </p>
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[1]?.content}
                  </p>
                </div>
              </div>

              {/* Our Solution/Approach Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Nasze rozwiązanie i podejście</h2>
                <div className="space-y-4">
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[2]?.content}
                  </p>
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[3]?.content}
                  </p>
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[4]?.content}
                  </p>
                </div>
              </div>

              {/* Implementation Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Implementacja i realizacja</h2>
                <div className="space-y-4">
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[5]?.content}
                  </p>
                  {project.content[6] && (
                    <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                      {project.content[6].content}
                    </p>
                  )}
                </div>
              </div>

              {/* Results Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Efekty i wyniki</h2>
                <div className="space-y-4">
                  <p className={`${openSans.className} text-base md:text-lg leading-relaxed text-gray-700`}>
                    {project.content[project.content.length - 1]?.content.split(".").map((sentence, sentenceIndex) => {
                      if (sentence.trim() === "") return null

                      // Bold important keywords and highlight numbers
                      const formattedSentence = sentence
                        .replace(/(\d+%)/g, '<strong class="text-blue-600">$1</strong>')
                        .replace(
                          /(wzrost|zwiększenie|poprawa|rezultat)/gi,
                          '<strong class="text-green-600">$1</strong>',
                        )
                        .replace(
                          /(ROI|konwersja|engagement|reach|satysfakcja)/gi,
                          '<strong class="text-purple-600">$1</strong>',
                        )

                      return (
                        <span key={sentenceIndex}>
                          <span dangerouslySetInnerHTML={{ __html: formattedSentence }} />
                          {sentenceIndex < project.content[project.content.length - 1].content.split(".").length - 2 &&
                            ". "}
                        </span>
                      )
                    })}
                  </p>
                </div>
              </div>

              {/* Results Summary - Redesigned without box */}
              {project.results && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {Object.entries(project.results).map(([key, value], index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-green-600 mb-2">{value}</div>
                        <div className="text-sm md:text-base text-gray-600 font-medium leading-tight">
                          {key
                            .replace(/_/g, " ")
                            .replace(/([A-Z])/g, " $1")
                            .replace(/brand recognition/i, "rozpoznawalność marki")
                            .replace(/client trust/i, "zaufanie klientów")
                            .replace(/inquiries/i, "zapytania")
                            .replace(/conversion/i, "konwersja")
                            .replace(/clicks/i, "kliknięcia")
                            .replace(/conversions/i, "konwersje")
                            .replace(/cost per click/i, "koszt za klik")
                            .replace(/roi/i, "ROI")
                            .replace(/brand consistency/i, "spójność marki")
                            .replace(/recognition/i, "rozpoznawalność")
                            .replace(/engagement/i, "zaangażowanie")
                            .replace(/leads/i, "leady")
                            .replace(/followers/i, "obserwujący")
                            .replace(/reach/i, "zasięg")
                            .replace(/user satisfaction/i, "satysfakcja użytkowników")
                            .replace(/downloads/i, "pobrania")
                            .replace(/retention/i, "retencja")
                            .replace(/ratings/i, "oceny")
                            .replace(/traffic/i, "ruch")
                            .replace(/reservations/i, "rezerwacje")
                            .replace(/time on site/i, "czas na stronie")
                            .trim()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_50%)]"></div>

          <div className="container mx-auto px-6 md:px-4 text-center max-w-2xl relative z-10">
            <div className="space-y-3 md:space-y-4">
              <div className="space-y-1 md:space-y-2">
                <h2 className="text-xl md:text-3xl font-bold text-white leading-tight">Gotowy na podobny projekt?</h2>
                <p
                  className={`${openSans.className} text-sm md:text-lg text-slate-300 leading-relaxed max-w-md mx-auto`}
                >
                  Porozmawiajmy o Twoim projekcie i stwórzmy coś wyjątkowego razem
                </p>
              </div>

              <div className="pt-1 md:pt-2">
                <Link href="/#kontakt">
                  <button className="group relative bg-white text-slate-900 px-6 py-2 md:px-8 md:py-3 rounded-2xl font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-slate-500/25 hover:-translate-y-1 text-sm md:text-base">
                    <span className="relative z-10">Rozpocznij projekt</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 bg-white border-t border-gray-100">
          <div className="container mx-auto px-6 md:px-4 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Powrót do portfolio
            </Link>
          </div>
        </section>

        {/* Dribbble-style footer */}
        <footer className="bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
            <div className="text-center space-y-6 md:space-y-8">
              {/* Logo */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900">Reklamour</h3>
              </div>

              {/* Navigation Links */}
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm md:text-base">
                  <Link href="/portfolio" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Portfolio
                  </Link>
                  <a
                    href="/#uslugi"
                    onClick={(e) => handleAnchorNavigation("/#uslugi", e)}
                    className="text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    Usługi
                  </a>
                  <Link href="/blog" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Blog
                  </Link>
                  <a
                    href="/#kontakt"
                    onClick={(e) => handleAnchorNavigation("/#kontakt", e)}
                    className="text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    Kontakt
                  </a>
                </div>

                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm md:text-base">
                  <a
                    href="/#poznajmy-sie"
                    onClick={(e) => handleAnchorNavigation("/#poznajmy-sie", e)}
                    className="text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    O nas
                  </a>
                  <Link href="/polityka-cookies" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Polityka cookies
                  </Link>
                </div>
              </div>

              {/* Copyright and additional links */}
              <div className="space-y-2 md:space-y-3 pt-4 border-t border-gray-100">
                <p className="text-xs md:text-sm text-slate-400">&copy; 2025 Reklamour. Wszystkie prawa zastrzeżone.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <Chatbot />
    </main>
  )
}
