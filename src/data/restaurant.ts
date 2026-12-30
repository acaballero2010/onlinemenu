export type DietaryTag =
  | "Signature"
  | "Chef's Pick"
  | "Vegetarian"
  | "Vegan"
  | "Gluten-Free"
  | "Spicy";

export type MenuCategoryId =
  | "starters"
  | "mains"
  | "sides"
  | "desserts"
  | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  tastingNote?: string;
  winePairing?: string;
  allergens: string[];
  tags: DietaryTag[];
  image: string;
  featured?: boolean;
  bentoSpan?: "large" | "tall" | "standard";
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export const RESTAURANT_INFO = {
  name: "LIYAB",
  tagline: "Wood-Fired Filipino Kitchen & Craft Bar",
  neighborhood: "Salcedo Village, Makati",
  city: "Makati, Manila",
  addressLine1: "118 Leviste Street, Salcedo Village",
  addressLine2: "Makati City, 1227 Metro Manila",
  phone: "+63 (02) 8842-5190",
  email: "reservations@liyabmanila.ph",
  eventsEmail: "private@liyabmanila.ph",
  instagram: "@liyab.makati",
  mapsUrl:
    "https://maps.google.com/?q=118+Leviste+Street+Salcedo+Village+Makati+Metro+Manila",
  todaysHours: "5:30 PM – 10:30 PM",
  liveAvailability: "Tables at 6:30 PM & 8:30 PM",
  hours: [
    { days: "Tuesday – Thursday", time: "5:30 PM – 10:30 PM" },
    { days: "Friday – Saturday", time: "5:30 PM – 11:30 PM" },
    { days: "Sunday (Lunch & Dinner)", time: "11:30 AM – 9:30 PM" },
    { days: "Monday", time: "Closed (Resting the Hearth)" },
  ],
};

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=85";

export const STORY_IMAGES = {
  hearth:
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=85",
  diningRoom:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85",
  chef:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=85",
  table:
    "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=85",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "starters",
    label: "Pampagana",
    subtitle:
      "Kinilaw, ember-kissed vegetables, and vibrant first plates for the table",
  },
  {
    id: "mains",
    label: "Ulam sa Baga",
    subtitle:
      "Cooked over live sampaloc and santol wood embers in our open hearth",
  },
  {
    id: "sides",
    label: "Kanin at Pan",
    subtitle:
      "Heirloom Cordillera grains, wood-oven pandesal, and farm ensaladas",
  },
  {
    id: "desserts",
    label: "Panghimagas",
    subtitle:
      "Single-origin Davao cacao, banana-leaf bakes, and tropical finishes",
  },
  {
    id: "drinks",
    label: "Inumin & Cellar",
    subtitle:
      "Quezon lambanog cocktails, natural wines, and botanical zero-proof pours",
  },
];

export const DIETARY_FILTERS: Array<{ id: "All" | DietaryTag; label: string }> =
  [
    { id: "All", label: "All Dishes" },
    { id: "Chef's Pick", label: "Chef's Pick" },
    { id: "Vegetarian", label: "Vegetarian" },
    { id: "Vegan", label: "Vegan" },
    { id: "Gluten-Free", label: "Gluten-Free" },
  ];

export const MENU_ITEMS: MenuItem[] = [
  // PAMPAGANA (STARTERS)
  {
    id: "tuna-kinilaw",
    name: "GenSan Yellowfin & Pomelo Kinilaw",
    category: "starters",
    price: 580,
    description:
      "Smoked sukang tuba, Davao pink pomelo, charred siling haba oil, coconut cream, and crispy adlai.",
    tastingNote:
      "Bright coconut-vinegar acidity lifted by sweet pomelo and gentle wood smoke.",
    winePairing: "2023 Domaine de la Pépière Muscadet, Loire",
    allergens: ["Fish"],
    tags: ["Signature", "Chef's Pick", "Gluten-Free", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85",
    featured: true,
    bentoSpan: "standard",
  },
  {
    id: "charred-talong",
    name: "Ember-Charred Talong & Black Garlic",
    category: "starters",
    price: 460,
    description:
      "Wood-roasted heirloom eggplant, fermented black garlic & cashew bagoong, Tagaytay tomato ensalada, and crispy shallot.",
    tastingNote:
      "Silky, blistered eggplant layered with deeply savory plant-based umami.",
    winePairing: "Bignay & Hibiscus Natural Spritz",
    allergens: ["Tree Nuts"],
    tags: ["Signature", "Vegan", "Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85",
    featured: true,
    bentoSpan: "standard",
  },
  {
    id: "kesong-puti",
    name: "Sta. Maria Kesong Puti & Wild Honey",
    category: "starters",
    price: 520,
    description:
      "Warm carabao's milk cheese, Batangas raw honey, toasted Bicol pili nuts, calamansi zest, and grilled sourdough.",
    allergens: ["Dairy", "Tree Nuts", "Gluten"],
    tags: ["Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "sinamak-sisig",
    name: "Crispy Heritage Pork & Sinamak Sisig",
    category: "starters",
    price: 540,
    description:
      "Sizzling cast-iron jowl and ear, Negros spiced cane vinegar, charred red shallot, calamansi, and cured farm egg yolk.",
    allergens: ["Egg", "Soy"],
    tags: ["Chef's Pick", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "batangas-tartare",
    name: "Batangas Beef Kilawin Tartare",
    category: "starters",
    price: 620,
    description:
      "Hand-cut grass-fed beef, smoked bone marrow emulsion, pickled green papaya, and warm cassava crisps.",
    allergens: ["Egg"],
    tags: ["Chef's Pick", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "blistered-sigarilyas",
    name: "Hearth-Blistered Sigarilyas & Sitaw",
    category: "starters",
    price: 420,
    description:
      "Smoked coconut-turmeric gata glaze, toasted niyog crunch, and labuyo chili oil.",
    allergens: [],
    tags: ["Vegan", "Vegetarian", "Gluten-Free", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85",
  },

  // ULAM SA BAGA (WOOD-FIRED MAINS)
  {
    id: "dry-aged-bistek",
    name: "45-Day Dry-Aged Bistek Ribeye",
    category: "mains",
    price: 2850,
    description:
      "Seared over live sampaloc wood, aged toyomansi jus, charred Tagaytay red onion rings, and smoked bone marrow butter.",
    tastingNote:
      "Crisp ember-seared crust giving way to nutty dry-aged richness and bright calamansi-soy depth.",
    winePairing: "2020 Domaine Jamet Côte-Rôtie, Rhône",
    allergens: ["Dairy", "Soy"],
    tags: ["Signature", "Chef's Pick", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
    featured: true,
    bentoSpan: "large",
  },
  {
    id: "inasal-lapu-lapu",
    name: "Inasal-Glazed Palawan Lapu-Lapu",
    category: "mains",
    price: 1380,
    description:
      "Annatto and lemongrass baste, charred pechay, sinigang beurre blanc, and toasted native garlic chips.",
    tastingNote:
      "Delicate reef grouper lacquered with aromatic tanglad and tamarind-butter richness.",
    winePairing: "2021 Sandhi Chardonnay, Sta. Rita Hills",
    allergens: ["Fish", "Dairy"],
    tags: ["Signature", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=85",
    featured: true,
    bentoSpan: "tall",
  },
  {
    id: "negros-lechon-belly",
    name: "Slow-Roasted Negros Lechon Belly",
    category: "mains",
    price: 1180,
    description:
      "24-hour tanglad and batuan brined heritage pork, glass-crisp skin, spiced liver-tamarind jus, and house atchara.",
    allergens: [],
    tags: ["Chef's Pick", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "smoked-kare-kare",
    name: "Smoked Beef Short Rib Kare-Kare",
    category: "mains",
    price: 1450,
    description:
      "14-hour braised beef short rib, stone-ground heirloom peanut and toasted rice sauce, charred bok choy, and house alamang.",
    allergens: ["Peanuts", "Shellfish"],
    tags: ["Chef's Pick"],
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "bicol-express-prawns",
    name: "Bicol Express Mindoro Tiger Prawns",
    category: "mains",
    price: 1290,
    description:
      "Charcoal-grilled giant prawns, smoked first-press coconut cream, sautéed alamang, and blistered siling haba.",
    allergens: ["Shellfish"],
    tags: ["Gluten-Free", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "kalabasa-tinawon",
    name: "Smoked Kalabasa & Malunggay Risotto",
    category: "mains",
    price: 790,
    description:
      "Heirloom Cordillera tinawon red rice, ember-roasted squash purée, crispy malunggay leaves, and aged kesong puti.",
    allergens: ["Dairy"],
    tags: ["Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=85",
  },

  // KANIN AT PAN (HEARTH BREADS & SIDES)
  {
    id: "pandesal-sourdough",
    name: "48-Hour Wood-Oven Pandesal Sourdough",
    category: "sides",
    price: 260,
    description:
      "Naturally leavened warm pandesal loaf with whipped cultured butter, Bohol asin tibuok, and roasted native garlic.",
    allergens: ["Gluten", "Dairy"],
    tags: ["Vegetarian", "Chef's Pick"],
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "aligue-fried-rice",
    name: "Pampanga Aligue & Garlic Fried Rice",
    category: "sides",
    price: 340,
    description:
      "Heirloom white rice wok-tossed in rich crab fat, crispy Ilocos garlic, scallions, and fresh calamansi.",
    allergens: ["Shellfish"],
    tags: ["Chef's Pick", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ensaladang-pako",
    name: "Wild Pako & Salted Duck Egg Salad",
    category: "sides",
    price: 320,
    description:
      "Crisp fiddlehead fern, heirloom cherry tomatoes, red onion, Pateros itlog na maalat, and spiced coconut vinegar.",
    allergens: ["Egg"],
    tags: ["Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "cordillera-tinawon-rice",
    name: "Steamed Cordillera Tinawon Rice",
    category: "sides",
    price: 180,
    description:
      "Aromatic mountain heirloom rice finished with toasted garlic oil and pandan leaf.",
    allergens: [],
    tags: ["Vegan", "Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85",
  },

  // PANGHIMAGAS (DESSERTS)
  {
    id: "bibingka-cheesecake",
    name: "Burnt Bibingka Basque Cheesecake",
    category: "desserts",
    price: 420,
    description:
      "Baked in charred banana leaf with custard center, salted duck egg crumble, toasted niyog, and Negros muscovado syrup.",
    tastingNote:
      "Smoky banana-leaf aroma with nostalgic bibingka warmth and silky caramelized cream.",
    winePairing: "Smoked Mango & Lambanog Negroni",
    allergens: ["Dairy", "Egg"],
    tags: ["Signature", "Chef's Pick", "Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    bentoSpan: "standard",
  },
  {
    id: "davao-tablea-torte",
    name: "72% Davao Tablea & Asin Tibuok Torte",
    category: "desserts",
    price: 440,
    description:
      "Single-origin Malagos cacao mousse, toasted pinipig praline crunch, and smoky Bohol sea salt caramel.",
    allergens: ["Tree Nuts"],
    tags: ["Vegan", "Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "turon-mille-feuille",
    name: "Warm Saba Turon Mille-Feuille",
    category: "desserts",
    price: 380,
    description:
      "Caramelized saba banana, sweet langka compote, crisp lumpia shards, and toasted coconut latik gelato.",
    allergens: ["Gluten", "Dairy"],
    tags: ["Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "calamansi-pandan-sorbet",
    name: "Mindoro Calamansi & Pandan Sorbet",
    category: "desserts",
    price: 320,
    description:
      "Freshly pressed calamansi sorbet, pandan-infused coconut cream, and crisp Bicol pili nut tuile.",
    allergens: ["Tree Nuts"],
    tags: ["Vegan", "Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=85",
  },

  // INUMIN & CELLAR (CRAFT BAR & WINES)
  {
    id: "mango-lambanog-negroni",
    name: "Smoked Mango & Lambanog Negroni",
    category: "drinks",
    price: 480,
    description:
      "Quezon artisanal coconut lambanog, botanical gin, Campari, and dried Guimaras mango sweet vermouth.",
    allergens: [],
    tags: ["Chef's Pick", "Vegan", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "calamansi-paloma",
    name: "Calamansi & Siling Labuyo Paloma",
    category: "drinks",
    price: 450,
    description:
      "Reposado tequila, fresh Mindoro calamansi, charred Davao pomelo soda, and Pangasinan chili-salt rim.",
    allergens: [],
    tags: ["Vegan", "Gluten-Free", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "bignay-spritz",
    name: "Cordillera Bignay & Hibiscus Spritz",
    category: "drinks",
    price: 420,
    description:
      "Small-batch fermented bignay berry wine, calamansi blossom, and chilled sparkling mineral water.",
    allergens: ["Sulfites"],
    tags: ["Chef's Pick", "Vegan", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "salabat-cooler",
    name: "Charred Salabat & Tanglad Cooler (Zero-Proof)",
    category: "drinks",
    price: 280,
    description:
      "Hearth-roasted native ginger, bruised lemongrass, Batangas wild honey, and sparkling water.",
    allergens: [],
    tags: ["Vegan", "Vegetarian", "Gluten-Free"],
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85",
  },
];

export const SIGNATURE_DISHES = MENU_ITEMS.filter((item) => item.featured);

export const TIME_SLOTS = {
  early: ["5:30 PM", "6:00 PM", "6:30 PM"],
  prime: ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"],
  late: ["9:00 PM", "9:30 PM", "10:00 PM"],
};

export const SEATING_OPTIONS = [
  {
    id: "indoor",
    label: "Main Dining Room",
    note: "Warm narra timber & views of the live-fire hearth",
  },
  {
    id: "bar",
    label: "Chef's Counter Bar",
    note: "Front-row seats to open-fire plating & craft pours",
  },
  {
    id: "patio",
    label: "Narra Garden Patio",
    note: "Breezy tropical courtyard with candlelight",
  },
] as const;

export type SeatingOptionId = (typeof SEATING_OPTIONS)[number]["id"];
