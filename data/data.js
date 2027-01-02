// Current Sweetilo menu. Prices and portions are confirmed with the baker.
// Persisted bags resolve products from this authoritative list by ID.
export const CATEGORIES = [
  { id: "cakes", slug: "cakes", name: "Cakes", kind: "sweet", tagline: "A little centrepiece for your happiest moments.", image: "/hero-lavender-cake.jpg" },
  { id: "chicken-bread", slug: "chicken-bread", name: "Chicken Bread", kind: "savoury", tagline: "Soft, golden bread with a comforting chicken filling.", image: "/images/chicken-bread.png" },
  { id: "nuggets", slug: "nuggets", name: "Nuggets", kind: "savoury", tagline: "Golden little bites for the whole table.", image: "/images/nuggets.png" },
  { id: "fries", slug: "fries", name: "Fries", kind: "savoury", tagline: "A crisp, golden companion to your favourite snacks.", image: "/images/fries.png" },
  { id: "brownies", slug: "brownies", name: "Brownies", kind: "sweet", tagline: "Rich chocolate, a fudgy centre, and a little everyday joy.", image: "/images/brownies.png" },
];

export const PRODUCTS = [
  {
    id: "cake-01", name: "Celebration Cake", category: "cakes", categoryName: "Cakes", kind: "sweet",
    description: "A beautiful homemade cake, made personal for your occasion. Tell us your favourite flavours and the design you have in mind.",
    shortDescription: "For moments worth celebrating.", image: "/hero-lavender-cake.jpg", badge: "Made for your moment",
    price: null, weight: "Made for your occasion", unit: "cake", keywords: ["birthday", "celebration", "custom", "cake"],
  },
  {
    id: "chicken-bread-01", name: "Chicken Bread", category: "chicken-bread", categoryName: "Chicken Bread", kind: "savoury",
    description: "Golden, soft bread wrapped around a savoury chicken filling. A comforting addition to tea time or a table shared with family.",
    shortDescription: "Golden outside. Comfort inside.", image: "/images/chicken-bread.png", badge: "Savoury comfort",
    price: null, weight: "Freshly baked", unit: "order", keywords: ["chicken", "bread", "savoury", "savory"],
  },
  {
    id: "nuggets-01", name: "Chicken Nuggets", category: "nuggets", categoryName: "Nuggets", kind: "savoury",
    description: "Golden chicken bites with a crisp coating. Just right for snack time, sharing, and a little extra happiness on the side.",
    shortDescription: "Little bites. Big smiles.", image: "/images/nuggets.png", badge: null,
    price: null, weight: "A little savoury joy", unit: "order", keywords: ["nuggets", "chicken", "snacks", "savoury", "savory"],
  },
  {
    id: "fries-01", name: "Golden Fries", category: "fries", categoryName: "Fries", kind: "savoury",
    description: "Crisp, golden fries to round out your snack spread. A familiar favourite that makes every little get-together feel complete.",
    shortDescription: "The side everyone reaches for.", image: "/images/fries.png", badge: null,
    price: null, weight: "Made for sharing", unit: "order", keywords: ["fries", "potato", "chips", "snacks", "savoury", "savory"],
  },
  {
    id: "brownies-01", name: "Fudgy Brownies", category: "brownies", categoryName: "Brownies", kind: "sweet",
    description: "Deeply chocolatey brownies with a delicate crackled top and a fudgy middle. A sweet little treat for yourself or someone you love.",
    shortDescription: "A little square of happiness.", image: "/images/brownies.png", badge: "Chocolate happiness",
    price: null, weight: "Rich & chocolatey", unit: "order", keywords: ["brownie", "brownies", "chocolate", "fudge", "sweet"],
  },
];

export const FAQS = [
  { question: "Is everything really homemade?", answer: "Yes. Sweetilo is a completely homemade bakery. Our menu brings together cakes, chicken bread, nuggets, fries, and brownies, all with the personal care of a home kitchen." },
  { question: "How do I place an order?", answer: "Choose your favourites, add them to your bag, and share a few details. Continue to WhatsApp to send your request to Sweetilo. We’ll confirm availability, portions, the final price, and collection or delivery before your order is agreed." },
  { question: "Can I order a custom cake?", answer: "Of course. Use our custom cake form to tell us about your occasion, date, servings, and design. Please allow at least three days for custom cakes. Your date and design are confirmed with the baker on WhatsApp." },
  { question: "Where can I receive my order?", answer: "Sweetilo is based in Lahore. Share your area and preferred date when you order, and we’ll confirm collection or delivery availability, timing, and any delivery charge with you." },
  { question: "What about allergies or dietary requirements?", answer: "Tell us about any allergies or dietary requirements before ordering so we can discuss the ingredients and preparation with you. We work in a home kitchen and cannot guarantee an allergen-free environment." },
];
