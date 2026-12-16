export const meta = {
  "name": "LostLoop",
  "tagline": "A campus lost-and-found that matches reports for you.",
  "singular": "report",
  "plural": "Reports",
  "fields": [
    {
      "key": "item",
      "label": "Item",
      "type": "text"
    },
    {
      "key": "kind",
      "label": "Kind",
      "type": "choice",
      "options": [
        "lost",
        "found"
      ]
    },
    {
      "key": "category",
      "label": "Category",
      "type": "choice",
      "options": [
        "electronics",
        "clothing",
        "documents",
        "keys",
        "other"
      ]
    },
    {
      "key": "color",
      "label": "Color",
      "type": "text"
    },
    {
      "key": "place",
      "label": "Place",
      "type": "text"
    },
    {
      "key": "seen",
      "label": "Date",
      "type": "date"
    }
  ]
};
