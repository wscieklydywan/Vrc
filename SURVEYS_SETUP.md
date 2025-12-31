# System Dynamicznych Ankiet - Instrukcja

## Struktura Systemu

System składa się z trzech głównych elementów:

### 1. Konfiguracje Ankiet (`survey_configs` w Firestore)
Każda ankieta to osobny dokument z:
- `slug` - unikalny URL (np. "yummy", "firma-abc")
- `companyName` - nazwa firmy
- `logoUrl` - ścieżka do logo (opcjonalne)
- `primaryColor` - kolor główny (hex)
- `sections` - tablica sekcji z pytaniami
- `active` - czy ankieta jest aktywna

### 2. Odpowiedzi (`surveys` w Firestore)
Wszystkie odpowiedzi trafiają do jednej kolekcji:
- `surveySlug` - identyfikator ankiety
- `companyName` - nazwa firmy
- `answers` - obiekt z odpowiedziami
- `submittedAt` - timestamp

### 3. URL struktura
- Wszystkie ankiety: `/surveys/[slug]`
- Przykłady:
  - `/surveys/yummy` - ankieta dla Yummy
  - `/surveys/firma-abc` - ankieta dla Firmy ABC

## Jak Dodać Nową Ankietę

### Opcja 1: Bezpośrednio w Firestore Console

1. Otwórz Firebase Console → Firestore Database
2. Znajdź/utwórz kolekcję `survey_configs`
3. Dodaj nowy dokument z polamiexample:

\`\`\`json
{
  "slug": "moja-firma",
  "companyName": "Moja Firma Sp. z o.o.",
  "logoUrl": "/logo-moja-firma.png",
  "primaryColor": "#3b82f6",
  "secondaryColor": "#1d4ed8",
  "active": true,
  "sections": [
    {
      "id": "podstawowe",
      "title": "Informacje podstawowe",
      "icon": "Users",
      "questions": [
        {
          "id": "q1",
          "question": "Jak długo działa Twoja firma?",
          "type": "textarea",
          "required": true
        },
        {
          "id": "q2",
          "question": "Ile osób zatrudniasz?",
          "type": "text",
          "required": true
        }
      ]
    }
  ],
  "createdAt": {"_seconds": 1704326400},
  "updatedAt": {"_seconds": 1704326400}
}
\`\`\`

4. Ankieta będzie dostępna pod: `/surveys/moja-firma`

### Opcja 2: Przez Panel Admina (TODO - do zaimplementowania)

W przyszłości można dodać zakładkę w panelu admina do zarządzania konfiguracjami.

## Dostępne Ikony

- `ShoppingCart`
- `Clock`
- `Users`
- `Megaphone`
- `Settings`
- `UserCheck`
- `Target`
- `DollarSign`
- `HelpCircle`

## Integracja z Aplikacją Natywną

Aplikacja natywna może:

1. **Pobrać listę dostępnych ankiet:**
\`\`\`typescript
import { getAllSurveyConfigs } from '@/lib/survey-db'
const surveys = await getAllSurveyConfigs()
\`\`\`

2. **Wyświetlić ankietę w WebView:**
\`\`\`
https://twoja-domena.pl/surveys/slug-ankiety
\`\`\`

3. **Wysłać odpowiedzi przez API:**
\`\`\`typescript
import { submitSurveyResponse } from '@/lib/survey-db'
await submitSurveyResponse(slug, companyName, answers, userInfo)
\`\`\`

## Bezpieczeństwo

- Ankiety są publiczne (każdy z linkiem może wypełnić)
- Odpowiedzi są chronione - dostęp tylko dla adminów
- Dodaj Firebase Security Rules:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Survey configs - read only for all
    match /survey_configs/{config} {
      allow read: if true;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Survey responses - write for all, read only for admins
    match /surveys/{response} {
      allow create: if true;
      allow read, update, delete: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
\`\`\`

## Przykłady Użycia

### Dla różnych firm
- `/surveys/yummy` - ankieta dla Yummy Burger
- `/surveys/pizzeria-mario` - ankieta dla Pizzerii Mario
- `/surveys/salon-fryzjerski` - ankieta dla salonu fryzjerskiego

Każda ankieta ma własny branding (logo, kolory) i pytania!
