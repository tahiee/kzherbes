// Temporary fallback catalogue shown whenever the real product API
// (server/, backed by DATABASE_URL) is unreachable or returns no data.
// Prices are illustrative PKR retail pack pricing for a Pakistani pansar store.
// Safe to delete once a real database/backend is wired up.

const categoryNames: Record<string, string> = {
  herbs: "Herbs",
  spices: "Spices",
  seeds: "Seeds",
  oils: "Oils",
  powders: "Powders",
  "herbal-teas": "Herbal Teas",
  honey: "Honey",
  wellness: "Wellness",
  "dry-fruits": "Dry Fruits",
  "pansar-mix": "Pansar Mix",
};

function product(
  id: string,
  title: string,
  categorySlug: string,
  price: number,
  rating: number,
  inStock: number,
  image: string,
  description: string,
): Product {
  return {
    id,
    slug: id,
    title,
    price,
    rating,
    description,
    mainImage: `mock-products/${image}`,
    manufacturer: "KZ Herbs & Pansar Store",
    categoryId: categorySlug,
    category: { name: categoryNames[categorySlug] },
    inStock,
  };
}

export const mockProducts: Product[] = [
  // Real product photography
  product("mock-gond-kikar", "Kikar Gond (Edible Gum) (200g)", "wellness", 449, 4.6, 1, "1.jpg", "Amber edible gum crystals, traditionally used in gond laddus and winter wellness recipes."),
  product("mock-gond-katira", "Gond Katira (Tragacanth Gum) (100g)", "wellness", 599, 4.7, 1, "2.jpg", "Cooling tragacanth gum crystals, soaked and used in summer drinks and desserts."),
  product("mock-kalonji-seeds", "Kalonji (Black Seeds) (250g)", "seeds", 349, 4.8, 1, "3.jpg", "Whole black seeds (nigella sativa), a pansar staple used daily in cooking and traditional remedies."),
  product("mock-safed-til", "Safed Til (White Sesame Seeds) (250g)", "seeds", 249, 4.5, 1, "4.jpg", "Clean, hulled white sesame seeds for cooking, baking, and garnishing."),
  product("mock-kesar-saffron", "Premium Kesar (Saffron) (1g)", "spices", 799, 4.9, 1, "5.jpg", "Hand-picked saffron threads with a rich aroma and deep color, packed in a sealed jar."),
  product("mock-kaddu-seeds", "Kaddu Ke Beej (Pumpkin Seeds) (250g)", "seeds", 429, 4.6, 1, "6.jpg", "Hulled pumpkin seeds, a nutritious everyday snack and cooking ingredient."),
  product("mock-sohanjna-moringa", "Sohanjna (Moringa) Powder (150g)", "herbs", 379, 4.5, 1, "7.jpg", "Finely ground moringa leaf powder alongside whole dried leaves, packed fresh for daily wellness."),
  product("mock-mulethi-root", "Mulethi (Licorice Root Sticks) (200g)", "herbs", 299, 4.6, 1, "8.jpg", "Whole licorice root sticks, a traditional pansar remedy for throat and everyday wellness."),
  product("mock-akarkara-root", "Akarkara Root (100g)", "herbs", 549, 4.4, 1, "9.jpg", "Dried akarkara root pieces, a well-known pansar shelf item used in traditional home remedies."),
  product("mock-makhana", "Makhana (Fox Nuts) (200g)", "dry-fruits", 649, 4.7, 1, "10.jpg", "Light, crunchy roasted fox nuts, a popular guilt-free everyday snack."),

  // Illustrated placeholders (no real photo available yet)
  product("mock-dried-neem-leaves", "Dried Neem Leaves (100g)", "herbs", 249, 4.5, 1, "dried-neem-leaves.png", "Sun-dried neem leaves, traditionally used for skin and everyday wellness routines."),
  product("mock-ajwain-seeds", "Ajwain Seeds (Carom Seeds) (250g)", "herbs", 199, 4.6, 1, "ajwain-seeds.png", "Aromatic ajwain seeds, a pansar-shelf staple for digestion and everyday cooking."),
  product("mock-turmeric-powder", "Organic Turmeric Powder (250g)", "spices", 279, 4.8, 1, "turmeric-powder.png", "Rich, deep-colored turmeric powder ground from sun-dried root for everyday cooking and wellness."),
  product("mock-cinnamon-sticks", "Ceylon Cinnamon Sticks (100g)", "spices", 399, 4.7, 1, "cinnamon-sticks.png", "Fragrant Ceylon cinnamon sticks, perfect for tea, desserts, and traditional remedies."),
  product("mock-fenugreek-seeds", "Fenugreek Seeds (Methi Dana) (250g)", "seeds", 179, 4.5, 1, "fenugreek-seeds.png", "Whole fenugreek seeds, a pansar essential for cooking, tempering, and home remedies."),
  product("mock-flax-seeds", "Roasted Flax Seeds (250g)", "seeds", 229, 4.3, 1, "flax-seeds.png", "Lightly roasted flax seeds, a simple everyday addition to meals and smoothies."),
  product("mock-black-seed-oil", "Cold-Pressed Black Seed Oil (250ml)", "oils", 899, 4.9, 1, "black-seed-oil.png", "Pure, cold-pressed black seed (kalonji) oil, bottled to preserve its natural potency."),
  product("mock-coconut-oil", "Virgin Coconut Oil (500ml)", "oils", 649, 4.6, 1, "coconut-oil.png", "Unrefined virgin coconut oil, cold-pressed for cooking, skin, and hair care."),
  product("mock-turmeric-powder-fine", "Fine Ground Turmeric Powder (400g)", "powders", 399, 4.6, 1, "turmeric-powder.png", "Extra-fine turmeric powder, ideal for smooth blending into drinks and dishes."),
  product("mock-moringa-powder-fine", "Pure Moringa Powder (200g)", "powders", 429, 4.4, 0, "moringa-powder.png", "100% pure moringa powder, currently restocking due to high demand."),
  product("mock-chamomile-tea", "Chamomile Flower Tea (100g)", "herbal-teas", 449, 4.7, 1, "chamomile-tea.png", "Whole dried chamomile flowers for a calming, naturally caffeine-free cup."),
  product("mock-green-tea-leaves", "Loose Leaf Green Tea (200g)", "herbal-teas", 399, 4.5, 1, "green-tea-leaves.png", "Lightly oxidized loose-leaf green tea with a clean, fresh finish."),
  product("mock-raw-honey", "Raw Wildflower Honey (500g)", "honey", 999, 4.9, 1, "raw-honey.png", "Unprocessed raw honey harvested from wildflower blooms, bottled without additives."),
  product("mock-sidr-honey", "Sidr Honey (500g)", "honey", 2499, 5, 1, "sidr-honey.png", "Premium Sidr honey, prized for its rich flavor and traditional wellness use."),
  product("mock-wellness-turmeric-shot", "Turmeric Wellness Blend (200g)", "wellness", 549, 4.6, 1, "turmeric-powder.png", "A daily wellness blend built around turmeric, black pepper, and warming spices."),
  product("mock-almonds-premium", "Premium California Almonds (250g)", "dry-fruits", 899, 4.8, 1, "almonds-premium.png", "Whole, premium-grade almonds, hand-sorted and packed fresh."),
  product("mock-walnuts-kernel", "Walnut Kernels (250g)", "dry-fruits", 849, 4.7, 1, "walnuts-kernel.png", "Shelled walnut kernels, rich and fresh, ready to snack or bake with."),
  product("mock-pansar-mix-classic", "Classic Pansar Spice Mix (250g)", "pansar-mix", 349, 4.5, 1, "pansar-mix-classic.png", "Our signature everyday pansar blend, mixed the traditional way for home cooking."),
];

export function getMockProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug);
}

export function getMockProducts(filters?: {
  categorySlug?: string;
  maxPrice?: number;
  minRating?: number;
  inStockMode?: "equals" | "lt" | "lte" | "gt";
  sort?: string;
  search?: string;
}): Product[] {
  let results = [...mockProducts];

  if (filters?.categorySlug) {
    results = results.filter((p) => p.categoryId === filters.categorySlug);
  }

  if (typeof filters?.maxPrice === "number") {
    results = results.filter((p) => p.price <= filters.maxPrice!);
  }

  if (typeof filters?.minRating === "number") {
    results = results.filter((p) => p.rating >= filters.minRating!);
  }

  if (filters?.inStockMode) {
    switch (filters.inStockMode) {
      case "equals":
        results = results.filter((p) => p.inStock === 1);
        break;
      case "lt":
        results = results.filter((p) => p.inStock < 1);
        break;
      case "gt":
        results = results.filter((p) => p.inStock > 0);
        break;
      // "lte" means no stock filter applied (show both in stock and out of stock)
    }
  }

  if (filters?.search) {
    const term = filters.search.toLowerCase();
    results = results.filter((p) => p.title.toLowerCase().includes(term));
  }

  switch (filters?.sort) {
    case "newestSort":
      results = [...results].reverse();
      break;
    case "lowestPriceSort":
      results = [...results].sort((a, b) => a.price - b.price);
      break;
    case "highPriceSort":
      results = [...results].sort((a, b) => b.price - a.price);
      break;
  }

  return results;
}
