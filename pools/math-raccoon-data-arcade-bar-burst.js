/*
 * Pool: Bar Builder (Data · Arcade)
 * =================================
 * Click category buttons to stack up a bar to the correct height.
 * Practices scaled bar graphs (3.MD.3).
 *
 * FORMAT:
 *   {
 *     "kind": "barGraph",
 *     "prompt": "...",
 *     "categories": ["Dogs","Cats","Birds"],
 *     "scale":  { "max": 10, "step": 1, "unit": "things" },
 *     "answer": { "Dogs": 5, "Cats": 3, "Birds": 7 },
 *     "hint":   "..."
 *   }
 */
MR.Pools.register({
  "id": "dat-arcade-bar-burst",
  "title": "Bar Builder",
  "askedPerRound": 5,
  "questions": [
    { "kind": "barGraph",
      "prompt": "Build the pet graph: 5 dogs, 3 cats, 7 birds.",
      "categories": ["Dogs", "Cats", "Birds"],
      "scale": { "max": 10, "step": 1, "unit": "pets" },
      "answer": { "Dogs": 5, "Cats": 3, "Birds": 7 },
      "hint":   "Start with dogs. Find the 5 at the side. Tap the dogs column at that line." },

    { "kind": "barGraph",
      "prompt": "Fruit sold today: 4 apples, 6 bananas, 2 pears.",
      "categories": ["Apples", "Bananas", "Pears"],
      "scale": { "max": 10, "step": 1, "unit": "sold" },
      "answer": { "Apples": 4, "Bananas": 6, "Pears": 2 },
      "hint":   "Start with apples. Find the 4 at the side. Tap the apples column at that line." },

    { "kind": "barGraph",
      "prompt": "Show the sports votes: 8 soccer, 5 basketball, 3 tennis.",
      "categories": ["Soccer", "Basketball", "Tennis"],
      "scale": { "max": 10, "step": 1, "unit": "votes" },
      "answer": { "Soccer": 8, "Basketball": 5, "Tennis": 3 },
      "hint":   "Start with soccer. Find the 8 at the side. Tap the soccer column at that line." },

    { "kind": "barGraph",
      "prompt": "Weather days last month: 10 sunny, 6 cloudy, 4 rainy.",
      "categories": ["Sunny", "Cloudy", "Rainy"],
      "scale": { "max": 12, "step": 1, "unit": "days" },
      "answer": { "Sunny": 10, "Cloudy": 6, "Rainy": 4 },
      "hint":   "Start with sunny. Find the 10 at the side. Tap the sunny column at that line." },

    { "kind": "barGraph",
      "prompt": "Ice-cream scoops: 7 chocolate, 9 vanilla, 2 mint, 4 strawberry.",
      "categories": ["Chocolate", "Vanilla", "Mint", "Strawberry"],
      "scale": { "max": 10, "step": 1, "unit": "scoops" },
      "answer": { "Chocolate": 7, "Vanilla": 9, "Mint": 2, "Strawberry": 4 },
      "hint":   "Start with chocolate. Find the 7 at the side. Tap the chocolate column at that line." },

    { "kind": "barGraph",
      "prompt": "Book count by genre: 5 mystery, 8 fantasy, 3 biography.",
      "categories": ["Mystery", "Fantasy", "Biography"],
      "scale": { "max": 10, "step": 1, "unit": "books" },
      "answer": { "Mystery": 5, "Fantasy": 8, "Biography": 3 },
      "hint":   "Start with mystery. Find the 5 at the side. Tap the mystery column at that line." },

    { "kind": "barGraph",
      "prompt": "In the lost and found box: 6 hats, 6 scarves, 9 mittens.",
      "categories": ["Hats", "Scarves", "Mittens"],
      "scale": { "max": 10, "step": 1, "unit": "things" },
      "answer": { "Hats": 6, "Scarves": 6, "Mittens": 9 },
      "hint":   "Start with hats. Find the 6 at the side. Tap the hats column at that line." },

    { "kind": "barGraph",
      "prompt": "Pizza slices eaten: 12 cheese, 8 pepperoni, 4 veggie.",
      "categories": ["Cheese", "Pepperoni", "Veggie"],
      "scale": { "max": 15, "step": 1, "unit": "slices" },
      "answer": { "Cheese": 12, "Pepperoni": 8, "Veggie": 4 },
      "hint":   "Start with cheese. Find the 12 at the side. Tap the cheese column at that line." },

    { "kind": "barGraph",
      "prompt": "Show this class's pets: 3 dogs, 7 cats, 0 fish, 2 birds.",
      "categories": ["Dogs", "Cats", "Fish", "Birds"],
      "scale": { "max": 10, "step": 1, "unit": "pets" },
      "answer": { "Dogs": 3, "Cats": 7, "Fish": 0, "Birds": 2 },
      "hint":   "0 fish means no bar. Leave that column empty." },

    { "kind": "barGraph",
      "prompt": "Lunch orders: 11 pizza, 7 salad, 5 soup.",
      "categories": ["Pizza", "Salad", "Soup"],
      "scale": { "max": 15, "step": 1, "unit": "orders" },
      "answer": { "Pizza": 11, "Salad": 7, "Soup": 5 },
      "hint":   "Start with pizza. Find the 11 at the side. Tap the pizza column at that line." },
  ],
});
