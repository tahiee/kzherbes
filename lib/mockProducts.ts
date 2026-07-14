// Temporary fallback catalogue shown whenever the real product API
// (server/, backed by DATABASE_URL) is unreachable or returns no data.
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
  product("mock-dried-neem-leaves", "Dried Neem Leaves", "herbs", 249, 4.5, 1, "dried-neem-leaves.png", "Sun-dried neem leaves, traditionally used for skin and everyday wellness routines."),
  product("mock-ajwain-seeds", "Ajwain Seeds (Carom Seeds)", "herbs", 199, 4.6, 1, "ajwain-seeds.png", "Aromatic ajwain seeds, a pansar-shelf staple for digestion and everyday cooking."),
  product("mock-moringa-powder", "Moringa Leaf Powder", "herbs", 349, 4.4, 1, "moringa-powder.png", "Finely ground moringa leaves, packed for freshness and daily nutrition."),

  product("mock-turmeric-powder", "Organic Turmeric Powder", "spices", 279, 4.8, 1, "turmeric-powder.png", "Rich, deep-colored turmeric powder ground from sun-dried root for everyday cooking and wellness."),
  product("mock-cinnamon-sticks", "Ceylon Cinnamon Sticks", "spices", 399, 4.7, 1, "cinnamon-sticks.png", "Fragrant Ceylon cinnamon sticks, perfect for tea, desserts, and traditional remedies."),

  product("mock-fenugreek-seeds", "Fenugreek Seeds (Methi Dana)", "seeds", 179, 4.5, 1, "fenugreek-seeds.png", "Whole fenugreek seeds, a pansar essential for cooking, tempering, and home remedies."),
  product("mock-flax-seeds", "Roasted Flax Seeds", "seeds", 229, 4.3, 1, "flax-seeds.png", "Lightly roasted flax seeds, a simple everyday addition to meals and smoothies."),

  product("mock-black-seed-oil", "Cold-Pressed Black Seed Oil", "oils", 899, 4.9, 1, "black-seed-oil.png", "Pure, cold-pressed black seed (kalonji) oil, bottled to preserve its natural potency."),
  product("mock-coconut-oil", "Virgin Coconut Oil", "oils", 649, 4.6, 1, "coconut-oil.png", "Unrefined virgin coconut oil, cold-pressed for cooking, skin, and hair care."),

  product("mock-turmeric-powder-fine", "Fine Ground Turmeric Powder", "powders", 259, 4.6, 1, "turmeric-powder.png", "Extra-fine turmeric powder, ideal for smooth blending into drinks and dishes."),
  product("mock-moringa-powder-fine", "Pure Moringa Powder", "powders", 329, 4.4, 0, "moringa-powder.png", "100% pure moringa powder, currently restocking due to high demand."),

  product("mock-chamomile-tea", "Chamomile Flower Tea", "herbal-teas", 449, 4.7, 1, "chamomile-tea.png", "Whole dried chamomile flowers for a calming, naturally caffeine-free cup."),
  product("mock-green-tea-leaves", "Loose Leaf Green Tea", "herbal-teas", 399, 4.5, 1, "green-tea-leaves.png", "Lightly oxidized loose-leaf green tea with a clean, fresh finish."),

  product("mock-raw-honey", "Raw Wildflower Honey", "honey", 999, 4.9, 1, "raw-honey.png", "Unprocessed raw honey harvested from wildflower blooms, bottled without additives."),
  product("mock-sidr-honey", "Sidr Honey", "honey", 1899, 5, 1, "sidr-honey.png", "Premium Sidr honey, prized for its rich flavor and traditional wellness use."),

  product("mock-wellness-turmeric-shot", "Turmeric Wellness Blend", "wellness", 549, 4.6, 1, "turmeric-powder.png", "A daily wellness blend built around turmeric, black pepper, and warming spices."),

  product("mock-almonds-premium", "Premium California Almonds", "dry-fruits", 1199, 4.8, 1, "almonds-premium.png", "Whole, premium-grade almonds, hand-sorted and packed fresh."),
  product("mock-walnuts-kernel", "Walnut Kernels", "dry-fruits", 1399, 4.7, 1, "walnuts-kernel.png", "Shelled walnut kernels, rich and fresh, ready to snack or bake with."),

  product("mock-pansar-mix-classic", "Classic Pansar Spice Mix", "pansar-mix", 349, 4.5, 1, "pansar-mix-classic.png", "Our signature everyday pansar blend, mixed the traditional way for home cooking."),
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
