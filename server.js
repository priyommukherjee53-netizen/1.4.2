const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory card collection
let cards = [
  { id: 1, suit: "hearts", value: "ace", collection: "vintage" },
  { id: 2, suit: "spades", value: "king", collection: "classic" }
];

// GET all cards
app.get("/api/cards", (req, res) => {
  res.json(cards);
});

// GET single card
app.get("/api/cards/:id", (req, res) => {
  const card = cards.find(c => c.id == req.params.id);

  if (!card) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json(card);
});

// POST add new card
app.post("/api/cards", (req, res) => {
  const { suit, value, collection } = req.body;

  if (!suit || !value || !collection) {
    return res.status(400).json({ message: "Missing card data" });
  }

  const newCard = {
    id: Date.now(),
    suit,
    value,
    collection
  };

  cards.push(newCard);

  res.status(201).json(newCard);
});

// PUT update card
app.put("/api/cards/:id", (req, res) => {
  const card = cards.find(c => c.id == req.params.id);

  if (!card) {
    return res.status(404).json({ message: "Card not found" });
  }

  const { suit, value, collection } = req.body;

  if (suit) card.suit = suit;
  if (value) card.value = value;
  if (collection) card.collection = collection;

  res.json(card);
});

// DELETE card
app.delete("/api/cards/:id", (req, res) => {
  const index = cards.findIndex(c => c.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Card not found" });
  }

  cards.splice(index, 1);

  res.json({ message: "Card deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});