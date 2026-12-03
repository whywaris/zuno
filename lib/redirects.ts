// Merged articles: the weaker URL permanently redirects (308) to the canonical pillar guide.
export const MERGE_REDIRECTS_ENABLED = true;

export const MERGE_REDIRECTS = [
  { from: "best-anime-stores-buy-clothes-online", to: "best-anime-clothing-websites" },
  { from: "best-budget-anime-clothing-websites", to: "anime-clothes-on-a-budget" },
  { from: "official-vs-bootleg-anime-merch", to: "how-to-check-if-anime-store-is-legit" },
  { from: "anime-fashion-for-beginners", to: "anime-streetwear-beginners-guide" },
  { from: "oversized-anime-hoodie-styling-guide", to: "how-to-wear-anime-hoodies" },
  { from: "mix-anime-pieces-normal-clothes", to: "anime-inspired-wardrobe" },
  { from: "prevent-print-fading-anime-clothing", to: "how-to-wash-graphic-tees" },
  { from: "fold-store-graphic-hoodies", to: "anime-hoodie-care" },
  { from: "breathable-fabrics-anime-workout-wear", to: "anime-gym-clothes-buying-guide" },
  { from: "anime-gym-outfit-ideas-men", to: "anime-gym-clothes-buying-guide" },
  { from: "anime-gym-clothes-women", to: "anime-gym-clothes-buying-guide" },
  { from: "anime-streetwear-outfit-ideas-men", to: "cool-anime-clothes-for-men" },
  { from: "anime-streetwear-outfit-ideas-women", to: "cool-anime-clothes-for-women" },
];

export const REDIRECTED_SLUGS = new Set(
  MERGE_REDIRECTS_ENABLED ? MERGE_REDIRECTS.map((r) => r.from) : []
);
