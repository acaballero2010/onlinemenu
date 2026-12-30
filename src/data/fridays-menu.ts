export type FridaysBadge = "signature" | "crowd" | "select-stores";

export interface PriceVariant {
  label: string;
  price: number;
}

export interface FridaysItem {
  id: string;
  name: string;
  description?: string;
  variants: PriceVariant[];
  badges?: FridaysBadge[];
  note?: string;
  subGroup?: string;
}

export interface FridaysAddOn {
  name: string;
  price: number;
}

export interface FridaysCategory {
  id: string;
  label: string;
  subtitle: string;
  theme?: "dark" | "light" | "crimson";
  items: FridaysItem[];
  addOnsTitle?: string;
  addOns?: FridaysAddOn[];
}

export const FRIDAYS_IMAGES = {
  heroRibs:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
  appetizers:
    "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1200&q=85",
  friedApps:
    "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=85",
  wings:
    "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1200&q=85",
  salads:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85",
  platters:
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85",
  whiskeyRibs:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
  steaks:
    "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=85",
  classics:
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85",
  burgers:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85",
  pasta:
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=85",
  pizza:
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85",
  pizzaAlt:
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85",
  desserts:
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=85",
  dessertsAlt:
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=85",
  mojitos:
    "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1200&q=85",
  cocktails:
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85",
  beer:
    "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=1200&q=85",
  wine:
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85",
  beverages:
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85",
  morning:
    "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=85",
} as const;

export function getFridaysCategoryImage(categoryId: string): string {
  switch (categoryId) {
    case "appetizers":
      return FRIDAYS_IMAGES.appetizers;
    case "wings":
      return FRIDAYS_IMAGES.wings;
    case "salads":
      return FRIDAYS_IMAGES.salads;
    case "platters":
      return FRIDAYS_IMAGES.platters;
    case "whiskey-ribs":
      return FRIDAYS_IMAGES.whiskeyRibs;
    case "steaks":
      return FRIDAYS_IMAGES.steaks;
    case "classics":
      return FRIDAYS_IMAGES.classics;
    case "burgers":
      return FRIDAYS_IMAGES.burgers;
    case "pasta":
      return FRIDAYS_IMAGES.pasta;
    case "pizza":
      return FRIDAYS_IMAGES.pizza;
    case "desserts":
      return FRIDAYS_IMAGES.desserts;
    case "cocktails":
      return FRIDAYS_IMAGES.mojitos;
    case "wines-beers":
      return FRIDAYS_IMAGES.beer;
    case "beverages":
      return FRIDAYS_IMAGES.beverages;
    case "morning-kids":
      return FRIDAYS_IMAGES.morning;
    default:
      return FRIDAYS_IMAGES.heroRibs;
  }
}

export function getFridaysItemImage(
  item: FridaysItem,
  categoryId?: string
): string {
  const n = item.name.toLowerCase();
  if (n.includes("mojito")) return FRIDAYS_IMAGES.mojitos;
  if (n.includes("margarita") || n.includes("sangria") || n.includes("spritzer") || n.includes("negroni") || n.includes("old fashioned") || n.includes("manhattan") || n.includes("long island") || n.includes("mudslide") || n.includes("flight"))
    return FRIDAYS_IMAGES.cocktails;
  if (n.includes("fizzy") || n.includes("lemonade") || n.includes("mango") || n.includes("watermelon") || n.includes("tea") || n.includes("water") || n.includes("soda"))
    return FRIDAYS_IMAGES.beverages;
  if (n.includes("merlot") || n.includes("cabernet") || n.includes("pinot") || n.includes("chardonnay") || n.includes("sauvignon") || n.includes("scotch") || n.includes("gin"))
    return FRIDAYS_IMAGES.wine;
  if (n.includes("beer") || n.includes("san mig") || n.includes("carabao") || n.includes("corona"))
    return FRIDAYS_IMAGES.beer;
  if (n.includes("wing") || n.includes("buffalo")) return FRIDAYS_IMAGES.wings;
  if (n.includes("burger") || n.includes("slider") || n.includes("sandwich") || n.includes("clubhouse"))
    return FRIDAYS_IMAGES.burgers;
  if (n.includes("pizza") || n.includes("margherita") || n.includes("pepperoni") || n.includes("four cheese") || n.includes("bacon and spinach") || n.includes("truffle bacon"))
    return n.includes("margherita") || n.includes("pepperoni")
      ? FRIDAYS_IMAGES.pizza
      : FRIDAYS_IMAGES.pizzaAlt;
  if (n.includes("pasta") || n.includes("spaghetti") || n.includes("rigatoni") || n.includes("carbonara") || n.includes("scampi") || n.includes("cioppino") || n.includes("mac & cheese") || n.includes("cajun shrimp"))
    return FRIDAYS_IMAGES.pasta;
  if (n.includes("salad") || n.includes("vinaigrette")) return FRIDAYS_IMAGES.salads;
  if (n.includes("steak") || n.includes("t-bone") || n.includes("ribeye") || n.includes("sirloin") || n.includes("new york"))
    return FRIDAYS_IMAGES.steaks;
  if (n.includes("ribs") || n.includes("whiskey")) return FRIDAYS_IMAGES.whiskeyRibs;
  if (n.includes("brownie") || n.includes("pie") || n.includes("cookie") || n.includes("cake") || n.includes("brûlée") || n.includes("ice cream"))
    return n.includes("brûlée") || n.includes("cake")
      ? FRIDAYS_IMAGES.dessertsAlt
      : FRIDAYS_IMAGES.desserts;
  if (n.includes("nacho") || n.includes("tostada")) return FRIDAYS_IMAGES.appetizers;
  if (n.includes("fries") || n.includes("calamari") || n.includes("mozzarella") || n.includes("potato") || n.includes("crisps") || n.includes("fingers") || n.includes("fish"))
    return FRIDAYS_IMAGES.friedApps;
  if (n.includes("egg") || n.includes("tocino") || n.includes("omelette") || n.includes("sausage") || n.includes("kids"))
    return FRIDAYS_IMAGES.morning;
  return getFridaysCategoryImage(categoryId ?? "platters");
}

export const WING_SAUCES = [
  { name: "Whiskey Glaze", tag: "The Classic", badge: "signature" as const },
  { name: "Garlic Parmesan", tag: "All Time Fave", badge: "signature" as const },
  { name: "Spicy Buffalo", tag: "Rich & Spicy", badge: "crowd" as const },
  { name: "Smoky BBQ", tag: "Sweet & Smoky" },
  { name: "Cajun Style Dry Rub", tag: "Savory & Smoky" },
  { name: "6 Spice Blend", tag: "Bold & Balanced" },
];

export const CLASSIC_SIDES: FridaysAddOn[] = [
  { name: "White Rice", price: 75 },
  { name: "Garlic Rice", price: 100 },
  { name: "Corn and Carrots", price: 120 },
  { name: "Onion Rings", price: 140 },
  { name: "Potato Crisps", price: 140 },
  { name: "Coleslaw", price: 150 },
  { name: "Seasonal Vegetables", price: 150 },
  { name: "Cheddar Mashed Potatoes", price: 150 },
  { name: "French Fries", price: 160 },
  { name: "Caesar Salad", price: 175 },
  { name: "Mac & Cheese", price: 180 },
];

export const PREMIUM_SIDES: FridaysAddOn[] = [
  { name: "Nacho Rice", price: 195 },
  { name: "Truffle Spinach & Mushroom", price: 195 },
  { name: "Mac & Cheese with Buffalo Bites", price: 225 },
  { name: "Truffle Corn", price: 225 },
  { name: "Potato Au Gratin", price: 265 },
];

export const FRIDAYS_DEALS = {
  comboPick3: {
    title: "Classic Fridays™ Combo — Pick 3 Apps",
    price: 940,
    options: [
      { name: "Truffle Sweet Potato Crisps", upcharge: 0 },
      { name: "Mac & Cheese Bites (3pcs)", upcharge: 0 },
      { name: "Fridays™ Mozzarella (3pcs)", upcharge: 0 },
      { name: "Onion Rings", upcharge: 0 },
      { name: "Tostada Nachos", upcharge: 0 },
      { name: "Loaded Potato Skins", upcharge: 80 },
      { name: "Boneless Buffalo Chicken", upcharge: 80 },
      { name: "Fried Calamari", upcharge: 120 },
      { name: "Chicken Wings (5pcs)", upcharge: 190 },
    ],
  },
  bts: {
    title: "B.T.S.! Bistro To Share",
    subtitle: "1 Appetizer · 1 Salad · 2 Entrées · Good for 3–4 Persons (Save up to 40%)",
    price: 1450,
    permit: "Valid for dine-in only. DTI Fair Trade Permit No. FTEB-252599 Series of 2026.",
    appetizers: ["Tostada Nachos", "Truffle Sweet Potato Chips"],
    salads: ["Watermelon Cranberry", "Oriental Sesame", "Mango Vinaigrette (+₱50)"],
    entree1: [
      "Pepperoni Thin Crisps Crust",
      "Scallops Aglio Olio",
      "Creamy Tomato Rigatoni",
      "Chicken Fajita Tostada (+₱50)",
    ],
    entree2: [
      "Grilled BBQ Chicken",
      "Pacific Grilled Pork Loin (3pcs)",
      "Southern Baked Chicken* (+₱175)",
    ],
    addOns: ["Iced Tea Pitcher (+₱250)", "Classic Mojito Pitcher (+₱495)"],
  },
  allYours: {
    title: "All Yours All Day — Season 5",
    subtitle: "Starts at ₱375 · Choose 1 Appetizer, 1 Entrée & 1 Drink",
    price: 375,
    permit: "Valid for dine-in only. DTI Fair Trade Permit No. FTEB-251987 Series of 2026.",
    appetizers: [
      "Sweet Potato Chips",
      "Coleslaw Salad",
      "Cheese Tostada",
      "Fish Poppers (+₱30)",
      "Potato Croquettes (+₱30)",
      "Pumpkin Soup (+₱40)",
      "Loaded Potato Chips (+₱50)",
    ],
    entrees: [
      "Baked Truffle Penne",
      "6 Spice Pork Loin",
      "Fish with Chips",
      "Sizzling Pork Loin (+₱50)",
      "Salted Egg Chicken (+₱70)",
      "Cheesy Bacon Chicken Chunks (+₱85)",
      "Fridays™ Smokey Riblets (+₱110)",
    ],
    drinks: [
      "Iced Tea",
      "Bottomless Iced Tea (+₱50)",
      "Tropical Peach Punch (+₱80)",
      "Lychee Grape Refresher (+₱80)",
    ],
    upgrades: [
      "Fried Egg (+₱65)",
      "Bacon (+₱120)",
      "Ice Cream Scoop (+₱90)",
      "Solo Brownie Obsession (+₱90)",
      "Ice Cream Cookie Madness (+₱90)",
    ],
  },
  partyPackages: [
    {
      name: "Classic Party Package",
      price: 945,
      copy: "Cajun Chicken Pasta, Mac & Cheese Bites, Chicken Fingers, Grilled BBQ Chicken. Comes with Caesar Salad, Garlic Rice, refillable Iced Tea, Brownies & Randy's Rounds.",
    },
    {
      name: "Signature Party Package",
      price: 1100,
      copy: "Creamy Tomato Rigatoni, Fridays™ Mozzarella, Chicken Fingers, Filipino Pork Liempo. Comes with Caesar Salad, Garlic Rice, refillable Iced Tea, Brownies & Randy's Rounds.",
    },
    {
      name: "Ultimate Party Package",
      price: 1250,
      copy: "Scallops Aglio Olio Pasta, Fridays™ Mozzarella, Fried Cobbler, Fridays™ Riblets. Comes with Caesar Salad, Garlic Rice, refillable Iced Tea, Brownies & Randy's Rounds.",
    },
  ],
};

export const FRIDAYS_CATEGORIES: FridaysCategory[] = [
  {
    id: "appetizers",
    label: "Appetizers & Soups",
    subtitle: "Great for sharing... or not",
    theme: "dark",
    items: [
      {
        id: "tgif-truffle-fries",
        name: "Truffle Fries",
        description: "French fries, truffle, parmesan cheese",
        variants: [
          { label: "Regular", price: 320 },
          { label: "Share", price: 445 },
        ],
      },
      {
        id: "tgif-fried-calamari",
        name: "Fried Calamari",
        description: "Fried calamari, parmesan cheese, marinara sauce",
        variants: [
          { label: "Regular", price: 520 },
          { label: "Share", price: 675 },
        ],
      },
      {
        id: "tgif-mac-cheese-bites",
        name: "Mac & Cheese Bites",
        description: "Deep-fried breaded mac & cheese, marinara sauce",
        variants: [
          { label: "4 pcs", price: 415 },
          { label: "6 pcs", price: 605 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-loaded-potato-skins",
        name: "Loaded Potato Skins",
        description: "Potato, colby cheese, bacon bits, sour cream",
        variants: [
          { label: "Half", price: 520 },
          { label: "Full", price: 835 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-truffle-crisps",
        name: "Truffle Crisps",
        description: "Choice of freshly hand-cut sweet potato crisps or potato chips, truffle mayo",
        variants: [{ label: "Order", price: 340 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-mozzarella",
        name: "Fridays™ Mozzarella",
        description: "Mozzarella, Italian-style breading, marinara sauce",
        variants: [
          { label: "4 pcs", price: 475 },
          { label: "6 pcs", price: 625 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-flavored-mozzarella",
        name: "Fridays™ Flavored Mozzarella",
        description:
          "Choice of Signature Whiskey Glaze, Maple Butter, Cheese, 6 Spice, Pesto, Garlic Parmesan, BBQ, Truffle, Sour Cream",
        variants: [
          { label: "4 pcs (1 flavor)", price: 520 },
          { label: "6 pcs (2 flavors)", price: 760 },
          { label: "9 pcs (3 flavors)", price: 940 },
        ],
      },
      {
        id: "tgif-boneless-buffalo",
        name: "Boneless Buffalo Chicken",
        description: "Crispy chicken bites, spicy buffalo sauce, bleu cheese dressing",
        variants: [
          { label: "Regular", price: 360 },
          { label: "Share", price: 520 },
        ],
      },
      {
        id: "tgif-tostada-nachos",
        name: "Tostada Nachos",
        description:
          "Tostada nachos, nacho meat, mozzarella, colby cheese, jalapeño, shredded lettuce, pico de gallo, sour cream",
        variants: [
          { label: "4 pcs", price: 415 },
          { label: "8 pcs", price: 675 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-chicken-fajita-tostada",
        name: "Chicken Fajita Tostada",
        description:
          "Tostada, chicken bites, mozzarella, colby cheese, jalapeño, ranch dressing, shredded lettuce, pico de gallo, sour cream",
        variants: [{ label: "Order", price: 865 }],
      },
      {
        id: "tgif-chili-ball-park-nachos",
        name: "Fridays™ Chili Ball Park Nachos",
        description:
          "Tortilla chips, cheese sauce, chili meat, pico de gallo, fresh salsa, bechamel sauce, colby cheese, corn, jalapeño",
        variants: [
          { label: "Solo", price: 375 },
          { label: "Regular", price: 625 },
          { label: "Share", price: 940 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-french-onion-soup",
        name: "French Onion Soup",
        subGroup: "Soups",
        description: "Caramelized onions, croutons, mozzarella cheese",
        variants: [{ label: "Bowl", price: 360 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-soup-of-the-day",
        name: "Soup of the Day",
        subGroup: "Soups",
        description: "Freshly prepared kitchen soup served with toasted bread",
        variants: [{ label: "Bowl", price: 295 }],
      },
    ],
  },
  {
    id: "wings",
    label: "Wings & Chips",
    subtitle: "6 bold sauces — choose your glaze or dry rub",
    theme: "dark",
    items: [
      {
        id: "tgif-wings-half",
        name: "Half Pound Wings & Chips",
        description: "Choose 1 signature sauce or dry rub, served with potato crisps",
        variants: [{ label: "Half lb (1 flavor)", price: 525 }],
      },
      {
        id: "tgif-wings-one",
        name: "One Pound Wings & Chips",
        description: "Choose 1 signature sauce or dry rub, served with potato crisps",
        variants: [{ label: "1 lb (1 flavor)", price: 865 }],
      },
      {
        id: "tgif-wings-platter",
        name: "Wings Platter",
        description:
          "Choose 3 flavors: Signature Whiskey Glaze, Garlic Parmesan, Spicy Buffalo, Smoky BBQ, Cajun-style, or 6 Spice. Served with potato crisps, corn & carrots",
        variants: [{ label: "Platter (3 flavors)", price: 1360 }],
        badges: ["crowd"],
      },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    subtitle: "Best shared the Fridays™ way",
    theme: "light",
    items: [
      {
        id: "tgif-buffalo-bleu-salad",
        name: "Buffalo Chicken & Honey Bleu Cheese",
        description:
          "Romaine lettuce, Boneless Buffalo Chicken, celery, walnuts, honey, parmesan cheese, bleu cheese dressing",
        variants: [
          { label: "Solo", price: 445 },
          { label: "Regular", price: 675 },
          { label: "Share", price: 940 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-caesar-salad",
        name: "Caesar Salad",
        description: "Romaine lettuce, bacon, parmesan cheese, croutons, Caesar dressing",
        note: "Best served with Chicken",
        variants: [
          { label: "Solo", price: 415 },
          { label: "Regular", price: 520 },
          { label: "Share", price: 730 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-oriental-sesame",
        name: "Oriental Sesame Salad",
        description:
          "Romaine lettuce, mandarin orange, red radish, cashew mix, crispy vermicelli, roasted sesame dressing",
        variants: [
          { label: "Regular", price: 425 },
          { label: "Share", price: 675 },
        ],
      },
      {
        id: "tgif-house-salad",
        name: "House Salad",
        description:
          "Romaine lettuce, carrots, red onions, cucumber, croutons; choice of honey mustard, ranch, or balsamic vinaigrette",
        variants: [
          { label: "Solo", price: 295 },
          { label: "Regular", price: 450 },
          { label: "Share", price: 625 },
        ],
      },
      {
        id: "tgif-watermelon-cranberry",
        name: "Watermelon Cranberry Salad",
        description:
          "Romaine lettuce, watermelon, cranberry, pecans, bacon, colby cheese, balsamic vinaigrette",
        variants: [
          { label: "Regular", price: 595 },
          { label: "Share", price: 885 },
        ],
      },
      {
        id: "tgif-mango-vinaigrette",
        name: "Mango Vinaigrette Salad",
        description:
          "Romaine lettuce, ripe mango, roasted pumpkin, red onion, black olives, cucumber, carrots, sunflower seeds, parmesan, croutons, mango vinaigrette",
        variants: [
          { label: "Solo", price: 415 },
          { label: "Regular", price: 520 },
          { label: "Share", price: 675 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-calypso-salad",
        name: "Calypso Salad",
        description: "Romaine lettuce, pineapple, tomato, almonds, lime cilantro dressing",
        note: "Best served with Calamari",
        variants: [
          { label: "Regular", price: 425 },
          { label: "Share", price: 625 },
        ],
      },
    ],
    addOnsTitle: "Salad Add-Ons",
    addOns: [
      { name: "Chicken", price: 145 },
      { name: "Shrimp (2 pcs)", price: 125 },
      { name: "Shrimp (4 pcs)", price: 245 },
      { name: "Calamari", price: 295 },
    ],
  },
  {
    id: "platters",
    label: "Platters to Share",
    subtitle: "Built for barkadas, families & celebrations",
    theme: "dark",
    items: [
      {
        id: "tgif-signature-platter",
        name: "Signature Platter",
        description:
          "Fridays™ Signature Whiskey Glazed Baby Back Ribs, Signature Whiskey Glazed Chicken, Baked Mac & Cheese, onion rings, corn & carrots, cheddar mashed potato with bechamel & bacon bits",
        variants: [{ label: "Platter", price: 3310 }],
        badges: ["signature"],
      },
      {
        id: "tgif-southern-platter",
        name: "Southern Platter",
        description:
          "Fridays™ Signature Whiskey Glazed Baby Back Ribs, Grilled BBQ Chicken, grilled andouille, two garlic rice, ensalada, corn & carrots, smashed potatoes, grilled baguette",
        variants: [{ label: "Platter", price: 2860 }],
        badges: ["signature"],
      },
      {
        id: "tgif-three-meat-platter",
        name: "Three Meat Platter",
        description:
          "Grilled BBQ pork tenderloin, Filipino Pork Liempo, Grilled BBQ Chicken, two white rice, seasonal vegetables, ensalada, corn & carrots, garlic vinegar",
        variants: [{ label: "Platter", price: 2075 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-chicken-madness",
        name: "Chicken Madness Platter",
        description:
          "Buffalo Wings (half lb), crispy fried chicken leg quarter, BBQ chicken leg quarter, Signature Whiskey Glazed chicken, cheddar mashed potatoes, corn & carrots, coleslaw, fries, bleu cheese, BBQ sauce, mushroom gravy",
        variants: [{ label: "Platter", price: 1990 }],
      },
      {
        id: "tgif-appetizer-platter",
        name: "Appetizer Platter",
        description:
          "Chili Ball Park Nachos, chicken quesadilla, Buffalo Wings (half lb), boneless BBQ chicken, onion rings, bleu cheese dressing, sour cream, BBQ sauce",
        variants: [{ label: "Platter", price: 1885 }],
        badges: ["signature"],
      },
      {
        id: "tgif-seafood-platter",
        name: "Seafood Platter",
        description:
          "Fried Calamari, white fish fillet, shrimp, marinara sauce, tartar sauce, french fries",
        variants: [{ label: "Platter", price: 1810 }],
      },
    ],
  },
  {
    id: "whiskey-ribs",
    label: "Whiskey Glazed & Ribs",
    subtitle: "Fall-off-the-bone ribs & signature whiskey glaze made with Jack Daniel's®",
    theme: "crimson",
    items: [
      {
        id: "tgif-baby-back-ribs",
        name: "Fridays™ Baby Back Ribs",
        description: "Choice of Fridays™ BBQ sauce or Fridays™ Signature Whiskey Glazed",
        variants: [
          { label: "4 Bones (1 classic side)", price: 895 },
          { label: "8 Bones (2 classic sides)", price: 1495 },
          { label: "12 Bones (3 classic sides)", price: 2050 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-whiskey-salmon",
        name: "Signature Whiskey Glazed Salmon",
        description:
          "Norwegian salmon fillet, Signature Whiskey Glaze, seasonal vegetables, choice of cheddar mashed potatoes or garlic rice",
        variants: [{ label: "Order", price: 1045 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-whiskey-pork-chop",
        name: "Signature Whiskey Glazed Pork Chop",
        description:
          "Pork chop, Signature Whiskey Glaze, garlic rice, seasonal vegetables, corn & carrots",
        variants: [
          { label: "1 pc", price: 595 },
          { label: "2 pcs", price: 945 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-whiskey-chicken",
        name: "Signature Whiskey Glazed Chicken",
        description:
          "Grilled boneless chicken, Signature Whiskey Glaze, corn & carrots, choice of cheddar mashed potatoes or garlic rice",
        variants: [{ label: "Order", price: 720 }],
      },
      {
        id: "tgif-whiskey-pork-loin",
        name: "Signature Whiskey Glazed Pork Loin",
        description:
          "Pork loin, Signature Whiskey Glaze, garlic rice, seasonal vegetables, corn & carrots",
        variants: [
          { label: "2 pcs", price: 520 },
          { label: "3 pcs", price: 710 },
        ],
      },
    ],
    addOnsTitle: "Whiskey Glazed Add-Ons (or +₱145 to Upgrade to a Premium Side)",
    addOns: [
      { name: "Cajun-Spiced Fried Shrimp (2 pcs)", price: 145 },
      { name: "Cajun-Spiced Fried Shrimp (4 pcs)", price: 275 },
    ],
  },
  {
    id: "steaks",
    label: "Hand-Cut Steaks",
    subtitle: "USDA Choice cuts grilled to perfection",
    theme: "light",
    items: [
      {
        id: "tgif-tbone-18oz",
        name: "USDA Choice 18oz. T-Bone Steak",
        description:
          "28 days wet-aged T-Bone steak served with corn and carrots, potato crisps, and garlic rice. Add ₱145 per side to upgrade to a premium side.",
        variants: [{ label: "18 oz", price: 3995 }],
        badges: ["signature"],
      },
      {
        id: "tgif-ribeye-12oz",
        name: "Ribeye 12oz",
        description:
          "US beef ribeye lip-on boneless USDA Choice grade steak, cheddar mashed potatoes, corn & carrots, mushroom gravy",
        variants: [{ label: "12 oz", price: 3415 }],
      },
      {
        id: "tgif-ny-strip-8oz",
        name: "New York Strip 8oz*",
        description:
          "US beef striploin USDA Choice grade steak, cheddar mashed potatoes, corn & carrots, mushroom gravy",
        variants: [{ label: "8 oz", price: 1885 }],
        badges: ["crowd", "select-stores"],
      },
      {
        id: "tgif-sirloin-6oz",
        name: "Sirloin 6oz*",
        description:
          "US beef sirloin, cheddar mashed potatoes, seasonal vegetables, mushroom gravy",
        variants: [{ label: "6 oz", price: 1045 }],
        badges: ["select-stores"],
      },
    ],
  },
  {
    id: "classics",
    label: "Fridays™ Classics",
    subtitle: "Sizzlin' fajitas, comfort plates & Filipino favorites",
    theme: "dark",
    items: [
      {
        id: "tgif-sizzlin-steak-fajitas",
        name: "Sizzlin' Steak Fajitas*",
        description:
          "US beef sirloin, sautéed onions, red & green bell peppers, shredded lettuce, colby cheese, sour cream, pico de gallo, flour tortillas",
        variants: [{ label: "Order", price: 1045 }],
        badges: ["signature", "select-stores"],
      },
      {
        id: "tgif-sizzlin-chicken-fajitas",
        name: "Sizzlin' Chicken Fajitas",
        description:
          "Chicken breast, sautéed onions, red & green bell peppers, shredded lettuce, colby cheese, sour cream, pico de gallo, flour tortillas",
        variants: [{ label: "Order", price: 775 }],
      },
      {
        id: "tgif-filipino-pork-liempo",
        name: "Filipino Pork Liempo",
        description:
          "Pork belly marinated in garlic & sweet soy sauce, garlic rice, ensalada, corn & carrots, garlic vinegar",
        variants: [
          { label: "2 pcs", price: 625 },
          { label: "3 pcs", price: 795 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-6-spice-chicken",
        name: "6 Spice Chicken",
        description:
          "Country-style boneless quarter chicken, 6 spice, garlic rice, seasonal vegetables, fried egg, mushroom gravy",
        variants: [
          { label: "Solo", price: 475 },
          { label: "Full", price: 725 },
        ],
      },
      {
        id: "tgif-chipotle-chicken",
        name: "Chipotle Chicken",
        description:
          "Marinated chipotle boneless quarter chicken, penne pasta, pico de gallo, chipotle cheese sauce",
        variants: [
          { label: "Solo", price: 475 },
          { label: "Full", price: 790 },
        ],
      },
      {
        id: "tgif-chicken-fingers",
        name: "Chicken Fingers",
        description:
          "Choice of traditional or Cajun-style. Hand-battered chicken tenders, potato chips or french fries, honey mustard",
        variants: [
          { label: "4 pcs", price: 495 },
          { label: "6 pcs", price: 675 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-fish-and-chips",
        name: "Fish and Chips",
        description:
          "Choice of traditional or Cajun-style. White fish fillet, potato chips or french fries, garlic rice, tartar sauce",
        variants: [
          { label: "Solo", price: 495 },
          { label: "Full", price: 725 },
        ],
      },
      {
        id: "tgif-pacific-pork-loin",
        name: "Pacific Grilled Pork Loin",
        description: "Pork loin, sliced pineapple, corn & carrots, garlic rice, seasonal vegetables",
        variants: [
          { label: "2 pcs", price: 520 },
          { label: "3 pcs", price: 710 },
        ],
      },
      {
        id: "tgif-pacific-pork-chop",
        name: "Pacific Grilled Pork Chop",
        description: "Pork chop, sliced pineapple, corn & carrots, garlic rice, seasonal vegetables",
        variants: [
          { label: "1 pc", price: 595 },
          { label: "2 pcs", price: 945 },
        ],
      },
      {
        id: "tgif-mushroom-chicken",
        name: "Mushroom Chicken and Mushroom",
        description: "Chicken breast, mozzarella, fresh shiitake mushroom, garlic rice, radish cream",
        variants: [
          { label: "Solo", price: 495 },
          { label: "Full", price: 725 },
        ],
      },
      {
        id: "tgif-southern-baked-chicken",
        name: "Southern Baked Chicken*",
        description: "Sous vide chicken, garlic rice, seasonal vegetables, mushroom gravy",
        variants: [{ label: "Order", price: 920 }],
        badges: ["select-stores"],
      },
      {
        id: "tgif-grilled-bbq-chicken",
        name: "Grilled BBQ Chicken",
        description: "Grilled boneless quarter chicken, garlic rice, seasonal vegetables",
        variants: [{ label: "Order", price: 720 }],
      },
      {
        id: "tgif-creole-pork-tenderloin",
        name: "Creole Pork Tenderloin",
        description: "Pork tenderloin, creole mushroom sauce, garlic rice, Cajun marbled potato",
        variants: [
          { label: "1 pc", price: 425 },
          { label: "2 pcs", price: 625 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-salisbury-steak",
        name: "Salisbury Steak",
        description:
          "All-beef patty, mushroom gravy, choice of cheddar mashed potatoes or garlic rice, seasonal vegetables",
        variants: [{ label: "Order", price: 795 }],
        badges: ["crowd"],
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers & Sandwiches",
    subtitle: "Toasted brioche buns & Sizzling Queso Fundido (Fondue-It!)",
    theme: "dark",
    items: [
      {
        id: "tgif-signature-burger",
        name: "Fridays™ Signature Burger",
        description:
          "All-beef patty, Signature Whiskey Glaze, two strips of crispy bacon, American cheese, classic fixings, brioche bun, french fries",
        variants: [{ label: "Order", price: 795 }],
        badges: ["signature"],
      },
      {
        id: "tgif-shiitake-truffle-burger",
        name: "Shiitake Truffle Burger",
        description: "All-beef patty, creamy shiitake, truffle mayo, classic fixings, brioche bun, french fries",
        variants: [{ label: "Order", price: 780 }],
      },
      {
        id: "tgif-5-cheese-burger",
        name: "5 Cheese Burger",
        description:
          "All-beef patty, cheddar, colby, mozzarella, bleu cheese, cheese sauce, brioche bun, french fries",
        variants: [{ label: "Order", price: 780 }],
      },
      {
        id: "tgif-cheeseburger",
        name: "Fridays™ Cheeseburger",
        description: "All-beef patty, American cheese, classic fixings, brioche bun, french fries",
        variants: [{ label: "Order", price: 730 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-classic-burger",
        name: "Classic Burger",
        description: "All-beef patty, burger sauce, brioche bun",
        note: "Best served with Bacon · Add French Fries ₱160",
        variants: [{ label: "Order", price: 520 }],
      },
      {
        id: "tgif-smashed-burger",
        name: "Fridays™ Smashed Burger",
        description: "2 all-beef smashed patties, burger sauce, brioche bun, potato crisps",
        variants: [{ label: "Order", price: 425 }],
      },
      {
        id: "tgif-sliders",
        name: "Fridays™ Sliders",
        description: "All-beef patty, frizzled onions, burger sauce, mini brioche bun",
        variants: [
          { label: "2 pcs", price: 310 },
          { label: "4 pcs", price: 605 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-chicken-clubhouse",
        name: "Chicken Clubhouse Sandwich",
        description:
          "Grilled chicken breast, ham, mayonnaise, honey mustard, American cheese, tomato, lettuce, whole wheat bread, potato crisps",
        variants: [{ label: "Order", price: 625 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-grilled-cheese",
        name: "Grilled Cheese Sandwich",
        description: "American cheese, gouda cheese, cheese sauce, whole wheat bread, potato crisps",
        variants: [{ label: "Order", price: 340 }],
      },
    ],
    addOnsTitle: "Burger & Sandwich Add-Ons",
    addOns: [
      { name: "Fried Egg", price: 65 },
      { name: "Bacon", price: 120 },
      { name: "Sizzling Queso Fundido (FONDUE-IT!)", price: 125 },
      { name: "French Fries", price: 160 },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    subtitle: "Get saucy — to share the Fridays™ way",
    theme: "light",
    items: [
      {
        id: "tgif-cajun-shrimp-chicken",
        name: "Cajun Shrimp and Chicken",
        description: "Spaghetti, shrimp, chicken, red bell peppers, spicy alfredo sauce, parmesan cheese",
        variants: [
          { label: "Solo", price: 475 },
          { label: "Regular", price: 750 },
          { label: "Share", price: 925 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-truffle-pasta",
        name: "Truffle Pasta",
        description: "Spaghetti, andouille sausage, bacon, shiitake mushroom, truffle paste, parmesan cheese",
        variants: [
          { label: "Regular", price: 495 },
          { label: "Share", price: 895 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-seafood-cioppino",
        name: "Seafood Cioppino",
        description: "Spaghetti, clams, shrimps, scallops, squid, marinara sauce, parmesan cheese",
        variants: [
          { label: "Solo", price: 520 },
          { label: "Regular", price: 730 },
          { label: "Share", price: 940 },
        ],
      },
      {
        id: "tgif-classic-carbonara",
        name: "Classic Carbonara",
        description: "Spaghetti, bacon, cream, pecorino cheese, parmesan cheese",
        variants: [
          { label: "Solo", price: 465 },
          { label: "Regular", price: 730 },
          { label: "Share", price: 885 },
        ],
      },
      {
        id: "tgif-scallops-scampi",
        name: "Scallops and Scampi",
        description: "Spaghetti, scallops, blackened shrimps, pico de gallo, celery, garlic oil, parmesan cheese",
        variants: [
          { label: "Regular", price: 465 },
          { label: "Share", price: 730 },
        ],
      },
      {
        id: "tgif-creamy-tomato-rigatoni",
        name: "Creamy Tomato Rigatoni",
        description: "Rigatoni, peppers, marinara sauce, tomatoes, parmesan cheese, whipped cream",
        variants: [
          { label: "Regular", price: 415 },
          { label: "Share", price: 625 },
        ],
      },
      {
        id: "tgif-spaghetti-alfredo",
        name: "Spaghetti Alfredo",
        description: "Spaghetti, alfredo sauce, pecorino cheese, parmesan cheese",
        note: "Best served with Chicken",
        variants: [
          { label: "Regular", price: 415 },
          { label: "Share", price: 675 },
        ],
      },
      {
        id: "tgif-baked-mac-cheese",
        name: "Baked Mac & Cheese",
        description: "Elbow macaroni, creamy cheese sauce, mozzarella, toasted baguette bread",
        variants: [{ label: "Order", price: 520 }],
      },
    ],
    addOnsTitle: "Pasta Add-Ons",
    addOns: [
      { name: "Chicken", price: 145 },
      { name: "Shrimp (2 pcs)", price: 125 },
      { name: "Shrimp (4 pcs)", price: 245 },
    ],
  },
  {
    id: "pizza",
    label: '20" Thin Crisps Pizza',
    subtitle: '20-inch long artisan flatbread pizzas',
    theme: "dark",
    items: [
      {
        id: "tgif-pizza-truffle-bacon",
        name: "Truffle Bacon and Mushroom",
        description: "Fresh shiitake mushrooms, bacon bits, truffle paste, mozzarella, bechamel sauce, arugula",
        variants: [{ label: '20" Long', price: 750 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-pizza-bacon-spinach",
        name: "Bacon and Spinach",
        description: "Bacon, spinach garlic cream, mozzarella cheese",
        variants: [{ label: '20" Long', price: 750 }],
      },
      {
        id: "tgif-pizza-bacon-pepperoni",
        name: "Bacon Pepperoni and Sausage",
        description: "Pepperoni, andouille sausage, bacon under cheese blend",
        variants: [{ label: '20" Long', price: 725 }],
        badges: ["signature"],
      },
      {
        id: "tgif-pizza-four-cheese",
        name: "Four Cheese with Honey",
        description: "Pecorino, parmesan, mozzarella, bleu cheese dressing, honey, arugula",
        variants: [{ label: '20" Long', price: 725 }],
      },
      {
        id: "tgif-pizza-pepperoni",
        name: "Pepperoni Crisps",
        description: "Pepperoni, marinara sauce, mozzarella",
        variants: [{ label: '20" Long', price: 675 }],
      },
      {
        id: "tgif-pizza-margherita",
        name: "Margherita",
        description: "Tomato, basil, marinara sauce, mozzarella, pecorino cheese",
        variants: [{ label: '20" Long', price: 650 }],
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    subtitle: "Sweet finales & iconic Fridays™ mud pies",
    theme: "light",
    items: [
      {
        id: "tgif-mocha-mud-pie",
        name: "Mocha Mud Pie",
        description: "Mocha ice cream, Oreo® crust, chocolate ganache, toasted almond slice",
        variants: [
          { label: "Solo", price: 275 },
          { label: "Share", price: 465 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-brownie-obsession",
        name: "Brownie Obsession™",
        description: "Brownie, chocolate fudge, salted caramel ice cream, caramel sauce, pecan",
        variants: [
          { label: "1 pc", price: 255 },
          { label: "2 pcs", price: 395 },
        ],
        badges: ["signature"],
      },
      {
        id: "tgif-mango-mad-pie",
        name: "Mango Mad Pie",
        description: "Mango ice cream, dulce, graham crust, ripe mangoes, caramel fudge, cashew nuts",
        variants: [
          { label: "1 pc", price: 235 },
          { label: "2 pcs", price: 385 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-cookie-madness",
        name: "Ice Cream Cookie Madness",
        description: "Giant Oreo® cookies, vanilla ice cream, chocolate fudge, caramel sauce",
        variants: [
          { label: "1 pc", price: 225 },
          { label: "2 pcs", price: 360 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-choco-hazelnut",
        name: "Choco Hazelnut Cake*",
        description: "Chocolate and hazelnut spread",
        variants: [{ label: "Slice", price: 255 }],
        badges: ["select-stores"],
      },
      {
        id: "tgif-ice-cream-brulee",
        name: "Ice Cream Brûlée",
        description: "Hokkaido ice cream, caramelized muscovado sugar",
        variants: [{ label: "Order", price: 250 }],
      },
      {
        id: "tgif-cookies-cream-stack",
        name: "Ultimate Cookies and Cream Stack",
        description: "Hokkaido ice cream, chocolate ganache custard cream, cookie crumbs",
        variants: [{ label: "Order", price: 245 }],
      },
      {
        id: "tgif-sweet-potato-brulee",
        name: "Sweet Potato Cream Brûlée",
        description: "Baked sweet potato, custard cream, muscovado",
        variants: [{ label: "Order", price: 245 }],
      },
      {
        id: "tgif-artisanal-ice-cream",
        name: "Artisanal Ice Cream*",
        description: "Choice of vanilla, mango, mocha, salted caramel, vanilla (sugar-free), ube (sugar-free)",
        variants: [{ label: "Scoop", price: 125 }],
        badges: ["select-stores"],
      },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails & Bar",
    subtitle: "Bottomless mojitos, signature cocktails, frozen mojitos & fizzy pop",
    theme: "dark",
    items: [
      {
        id: "tgif-bottomless-mojito",
        name: "Bottomless Classic Mojito",
        subGroup: "Bar Specials",
        description: "Endless pours of our signature rum, mint & fresh sour mojito (not valid with BFF Card)",
        variants: [{ label: "Bottomless", price: 375 }],
        badges: ["signature"],
      },
      {
        id: "tgif-bottomless-flavored-mojito",
        name: "Bottomless Watermelon, Peach or Lychee Mojito",
        subGroup: "Bar Specials",
        description: "Endless pours of your choice of Watermelon, Peach, or Lychee Mojito",
        variants: [{ label: "Bottomless", price: 460 }],
      },
      {
        id: "tgif-cocktail-flights",
        name: "Cocktail Flights",
        subGroup: "Bar Specials",
        description: "Amaretto Sour, Tequila Sunrise, Melon Ball, or Electric Lemonade",
        variants: [{ label: "Glass", price: 150 }],
      },
      {
        id: "tgif-frozen-mojito",
        name: "Flavored Frozen Mojito",
        subGroup: "Bar Specials",
        description: "Pour → Stir → Sip → Repeat. Choice of Melon, Sweet Grape, Green Apple, Guyabano, or Tamarind",
        variants: [{ label: "Glass", price: 215 }],
      },
      {
        id: "tgif-classic-mojito",
        name: "Classic Mojito",
        subGroup: "Classic Cocktails",
        description: "House white rum, mint leaves, fresh sour, simple syrup, soda water",
        variants: [{ label: "Glass", price: 275 }],
        badges: ["signature"],
      },
      {
        id: "tgif-flavored-mojito",
        name: "Flavored Mojito (Watermelon / Peach / Lychee)",
        subGroup: "Classic Cocktails",
        description: "House white rum, mint leaves, fresh sour, simple syrup, soda water",
        variants: [{ label: "Glass", price: 295 }],
      },
      {
        id: "tgif-old-fashioned",
        name: "Old Fashioned",
        subGroup: "Classic Cocktails",
        description: "Bourbon, cherry, orange slice, simple syrup, dash of aromatic bitters",
        variants: [{ label: "Glass", price: 275 }],
      },
      {
        id: "tgif-margarita",
        name: "Margarita",
        subGroup: "Classic Cocktails",
        description: "Gold tequila, triple sec, fresh sour",
        variants: [
          { label: "On the Rocks", price: 280 },
          { label: "Frozen", price: 295 },
        ],
        badges: ["crowd"],
      },
      {
        id: "tgif-manhattan",
        name: "Manhattan",
        subGroup: "Classic Cocktails",
        description: "Bourbon, dry vermouth, dash of aromatic bitters",
        variants: [{ label: "Glass", price: 265 }],
      },
      {
        id: "tgif-red-sangria",
        name: "Red Sangria",
        subGroup: "Classic Cocktails",
        description: "Triple sec, brandy, house red wine, pomegranate syrup, orange juice, lemon-lime soda",
        variants: [{ label: "Glass", price: 280 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-white-sangria",
        name: "White Sangria",
        subGroup: "Classic Cocktails",
        description: "Triple sec, vodka, house white wine, Midori melon liqueur, pineapple juice, lemon-lime soda",
        variants: [{ label: "Glass", price: 295 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-negroni",
        name: "Negroni / Daiquiri / Martini / Gin & Tonic",
        subGroup: "Classic Cocktails",
        description: "Timeless bar classics crafted to order",
        variants: [{ label: "Glass", price: 295 }],
      },
      {
        id: "tgif-pomegranate-spritzer",
        name: "Pomegranate Spritzer",
        subGroup: "Signature Cocktails",
        description: "House vodka, pomegranate syrup, fresh sour, edible glitter, lemon-lime soda",
        variants: [{ label: "Carafe", price: 400 }],
        badges: ["signature"],
      },
      {
        id: "tgif-mudslide",
        name: "Mudslide",
        subGroup: "Signature Cocktails",
        description: "Bailey's Irish Cream, Kahlua, house vodka, vanilla ice cream",
        variants: [{ label: "Glass", price: 400 }],
      },
      {
        id: "tgif-pomegranate-margarita",
        name: "Pomegranate Margarita (Frozen / On the Rocks)",
        subGroup: "Signature Cocktails",
        description: "Gold tequila, triple sec, fresh sour, pomegranate syrup",
        variants: [{ label: "Glass", price: 320 }],
      },
      {
        id: "tgif-mango-lemonade",
        name: "Mango Lemonade",
        subGroup: "Signature Cocktails",
        description: "Vodka, coconut rum, fresh sour, mango purée",
        variants: [{ label: "Glass", price: 295 }],
      },
      {
        id: "tgif-long-island",
        name: "Long Island Iced Tea",
        subGroup: "Signature Cocktails",
        description: "Gin, vodka, white rum, triple sec, fresh sour, cola",
        variants: [{ label: "Glass", price: 275 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-fizzy-island-apple",
        name: "Fizzy Pop: Island Apple Breeze",
        subGroup: "Fizzy Pop! (Non-Alcoholic)",
        description: "Mango purée, pineapple juice, green apple syrup, soda water, fresh sour, edible silver glitter",
        variants: [{ label: "Glass", price: 195 }],
      },
      {
        id: "tgif-fizzy-golden-hour",
        name: "Fizzy Pop: Golden Hour Passion",
        subGroup: "Fizzy Pop! (Non-Alcoholic)",
        description: "Mango purée, orange juice, passion fruit syrup, lemon-lime soda, soda water, edible silver glitter",
        variants: [{ label: "Glass", price: 195 }],
      },
      {
        id: "tgif-fizzy-peach-please",
        name: "Fizzy Pop: Peach, Please!",
        subGroup: "Fizzy Pop! (Non-Alcoholic)",
        description: "Peach purée, pineapple juice, passion fruit syrup, lemon-lime soda, lime cordial, soda water, edible silver glitter",
        variants: [{ label: "Glass", price: 205 }],
      },
      {
        id: "tgif-fizzy-pretty-pink",
        name: "Fizzy Pop: Pretty in Pink",
        subGroup: "Fizzy Pop! (Non-Alcoholic)",
        description: "Lychee, watermelon, lychee syrup, soda water, edible silver glitter",
        variants: [{ label: "Glass", price: 205 }],
      },
    ],
  },
  {
    id: "wines-beers",
    label: "Wines, Beers & Spirits",
    subtitle: "Handcrafted beers, cellar wines & Now Pouring top-shelf spirits",
    theme: "light",
    items: [
      {
        id: "tgif-fridays-beer",
        name: "Fridays™ Handcrafted Beer",
        subGroup: "Local & Imported Beers",
        description: "Bar Fave signature lager brewed exclusively for TGI Fridays",
        variants: [{ label: "Bottle", price: 230 }],
        badges: ["signature"],
      },
      {
        id: "tgif-san-mig-light",
        name: "San Mig Light / San Miguel Pale Pilsen",
        subGroup: "Local & Imported Beers",
        variants: [
          { label: "Bottle", price: 145 },
          { label: "Draft Mug*", price: 160 },
          { label: "Draft Tall*", price: 295 },
        ],
      },
      {
        id: "tgif-crazy-carabao",
        name: "Crazy Carabao Pilsner / Pale Ale",
        subGroup: "Local & Imported Beers",
        variants: [
          { label: "Bottle", price: 205 },
          { label: "Draft*", price: 295 },
        ],
      },
      {
        id: "tgif-imported-beer",
        name: "Corona® / Stella Artois®",
        subGroup: "Local & Imported Beers",
        variants: [{ label: "Bottle", price: 290 }],
      },
      {
        id: "tgif-mondavi-merlot",
        name: "Robert Mondavi Woodbridge® Merlot",
        subGroup: "Wines (Red & White)",
        variants: [
          { label: "Glass", price: 385 },
          { label: "Bottle", price: 1835 },
        ],
      },
      {
        id: "tgif-cabaret-frank",
        name: "Cabaret Frank Cabernet Franc",
        subGroup: "Wines (Red & White)",
        variants: [
          { label: "Glass", price: 405 },
          { label: "Bottle", price: 1960 },
        ],
      },
      {
        id: "tgif-bread-butter-pinot",
        name: "Bread and Butter Pinot Noir",
        subGroup: "Wines (Red & White)",
        variants: [{ label: "Bottle", price: 2510 }],
      },
      {
        id: "tgif-camomi-merlot",
        name: "Ca'Momi Merlot",
        subGroup: "Wines (Red & White)",
        variants: [{ label: "Bottle", price: 2805 }],
      },
      {
        id: "tgif-mondavi-chardonnay",
        name: "Robert Mondavi Woodbridge® Chardonnay",
        subGroup: "Wines (Red & White)",
        variants: [
          { label: "Glass", price: 365 },
          { label: "Bottle", price: 1735 },
        ],
      },
      {
        id: "tgif-matua-sauvignon",
        name: "Matua Sauvignon Blanc",
        subGroup: "Wines (Red & White)",
        variants: [
          { label: "Glass", price: 405 },
          { label: "Bottle", price: 1860 },
        ],
      },
      {
        id: "tgif-scotch-highlights",
        name: "Scotch & Single Malt (Now Pouring)",
        subGroup: "Spirits by the Shot",
        description:
          "Monkey Shoulder (₱210) · Chivas 12 (₱265) · JW Black (₱315) · Macallan (₱555) · Glenfiddich 15 (₱570) · JW Blue (₱690) · Yamazaki 12 (₱1,500)",
        variants: [
          { label: "JW Black", price: 315 },
          { label: "Macallan", price: 555 },
          { label: "Yamazaki 12", price: 1500 },
        ],
      },
      {
        id: "tgif-gin-rum-tequila",
        name: "Gin, Rum & Tequila (Now Pouring)",
        subGroup: "Spirits by the Shot",
        description:
          "Don Papa Rum (₱230) · Jose Cuervo (₱215) · Patron Silver/Gold (₱260) · Bombay/Tanqueray (₱215) · Roku Gin (₱490) · ARC Botanical (₱520) · Don Julio Reposado (₱500)",
        variants: [
          { label: "Don Papa", price: 230 },
          { label: "Patron", price: 260 },
          { label: "ARC Botanical", price: 520 },
        ],
      },
    ],
  },
  {
    id: "beverages",
    label: "Beverages & Coffee",
    subtitle: "Refreshing fruit coolers, sodas, Tubig Kalinga & espresso",
    theme: "dark",
    items: [
      {
        id: "tgif-mango-tango",
        name: "Mango Tango",
        variants: [{ label: "Glass", price: 205 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-mango-delightchee",
        name: "Mango Delightchee",
        variants: [{ label: "Glass", price: 195 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-watermelon-swing",
        name: "Watermelon Swing / Seafoam Splasher",
        variants: [{ label: "Glass", price: 195 }],
      },
      {
        id: "tgif-fridays-lemonade",
        name: "Fridays™ Lemonade",
        variants: [{ label: "Glass", price: 190 }],
        badges: ["signature"],
      },
      {
        id: "tgif-bottomless-iced-tea",
        name: "Bottomless Classic Iced Tea",
        variants: [{ label: "Bottomless", price: 190 }],
      },
      {
        id: "tgif-fruit-coolers",
        name: "Pineapple Orange / Apple Orange / Watermelon Shake",
        variants: [{ label: "Glass", price: 190 }],
      },
      {
        id: "tgif-tubig-kalinga",
        name: "Tubig Kalinga Bottled Water",
        description:
          "For every bottle purchased, a portion is donated to the AJ Kalinga Foundation to help feed, bathe, and rebuild the lives of our homeless brothers.",
        variants: [{ label: "Bottle", price: 90 }],
      },
      {
        id: "tgif-san-pellegrino",
        name: "San Pellegrino Sparkling Water",
        variants: [{ label: "Bottle", price: 255 }],
      },
      {
        id: "tgif-soda-can",
        name: "Soda in Can (Coke, Coke Zero, Royal, Sprite)",
        variants: [{ label: "Can", price: 145 }],
      },
      {
        id: "tgif-coffee",
        name: "Coffee & Tea",
        description: "Hot Tea (₱125) · Brewed Coffee (₱145) · Cappuccino / Cafe Latte (₱160) · Nespresso Decaf (₱185)",
        variants: [
          { label: "Brewed", price: 145 },
          { label: "Latte / Capp", price: 160 },
          { label: "Nespresso Decaf", price: 185 },
        ],
      },
    ],
  },
  {
    id: "morning-kids",
    label: "Morning Comforts & Kids",
    subtitle: "Breakfast silogs (3am/7am–10am) & Kids Meals (12 & below)",
    theme: "dark",
    items: [
      {
        id: "tgif-morning-liempo",
        name: "Classic Liempo and Eggs",
        subGroup: "Morning Comforts (Unlimited Coffee 5am–10am)",
        description: "Filipino Pork Liempo, garlic rice, fried egg, ensalada, garlic vinegar",
        variants: [{ label: "Plate", price: 425 }],
      },
      {
        id: "tgif-morning-tocino",
        name: "Pork Tocino / Pork Longganisa / Pork Tenderloin Tapa / Spiced Ham (Spam)",
        subGroup: "Morning Comforts (Unlimited Coffee 5am–10am)",
        description: "Served with garlic rice, fried egg, ensalada, and garlic vinegar",
        variants: [{ label: "Plate", price: 425 }],
      },
      {
        id: "tgif-morning-omelette",
        name: "Truffle Mushroom Omelette",
        subGroup: "Morning Comforts (Unlimited Coffee 5am–10am)",
        description: "Scrambled egg stuffed with truffle paste, mushroom, onion, sliced bread",
        variants: [{ label: "Plate", price: 475 }],
      },
      {
        id: "tgif-morning-6spice",
        name: "6 Spice Chicken (Morning)",
        subGroup: "Morning Comforts (Unlimited Coffee 5am–10am)",
        description: "Country-style boneless quarter chicken, garlic rice, fried egg, ensalada, mushroom gravy",
        variants: [{ label: "Plate", price: 395 }],
        badges: ["crowd"],
      },
      {
        id: "tgif-morning-sausage",
        name: "Fridays™ Sausage",
        subGroup: "Morning Comforts (Unlimited Coffee 5am–10am)",
        description: "Smoky andouille sausage, garlic rice, fried egg, ensalada",
        variants: [{ label: "Plate", price: 345 }],
      },
      {
        id: "tgif-kids-spaghetti",
        name: "Kids Meal: Chicken Fingers with Spaghetti / Spaghetti Alfredo",
        subGroup: "Kids Menu (12 Years Old & Below)",
        variants: [{ label: "Kids Meal", price: 375 }],
      },
      {
        id: "tgif-kids-mac",
        name: "Kids Meal: Chicken Fingers with Mac & Cheese",
        subGroup: "Kids Menu (12 Years Old & Below)",
        variants: [{ label: "Kids Meal", price: 395 }],
      },
    ],
  },
];
