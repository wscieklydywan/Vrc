-- Example survey configuration for Yummy
-- This demonstrates how to structure survey configs in Firestore
-- You would add this document directly to Firestore collection "survey_configs"

-- Document ID: auto-generated or "yummy"
{
  "slug": "yummy",
  "companyName": "Yummy Burger",
  "logoUrl": "/yummy-burger-logo.webp",
  "primaryColor": "#f59e0b",
  "secondaryColor": "#ea580c",
  "active": true,
  "sections": [
    {
      "id": "sales",
      "title": "Sprzedaż i produkty",
      "icon": "ShoppingCart",
      "questions": [
        {
          "id": "q1_1",
          "question": "Jakie jest Twoje top 3 najlepiej sprzedających się pozycji w menu?",
          "type": "textarea",
          "required": true
        },
        {
          "id": "q1_2",
          "question": "Jaki jest średni paragon dla dostaw vs. na miejscu?",
          "type": "textarea",
          "required": false
        }
      ]
    },
    {
      "id": "hours",
      "title": "Godziny i ruch",
      "icon": "Clock",
      "questions": [
        {
          "id": "q2_1",
          "question": "W jakich godzinach masz największy ruch?",
          "type": "textarea",
          "required": true
        }
      ]
    }
  ],
  "createdAt": "2025-01-04T00:00:00Z",
  "updatedAt": "2025-01-04T00:00:00Z"
}
