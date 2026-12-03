export interface FirstHandPhoto {
  src: string;
  alt: string;
  caption: string;
  kind: "unboxing" | "fabric" | "print" | "tag" | "packaging";
}

export interface FirstHandNote {
  orderDate: string;
  itemBought: string;
  deliveryDays: number;
  photos: FirstHandPhoto[];
  fitResult: {
    sizeOrdered: string;
    height: string;
    weight: string;
    notes: string;
  };
  washTestResult: string;
  supportTest?: {
    contactDate: string;
    responseTime: string;
    notes: string;
  };
}

// High-value store/buying guides flagged for future first-hand testing.
export const FIRST_HAND_TODO_SLUGS = [
  "best-anime-clothing-websites",
  "how-to-check-if-anime-store-is-legit",
  "culture-kings-review",
  "boxlunch-review",
  "atsuko-review",
  "toho-animation-store-review",
  "bibisama-review",
  "anime-ape-review",
  "umai-clothing-review",
  "kayo-anime-clothing-review",
  "aniqi-review",
] as const;

// Only populate an entry once real order details and self-taken photos exist.
// Leaving a slug out keeps <FirstHandNotes /> hidden on the live page.
export const FIRST_HAND_NOTES: Partial<Record<string, FirstHandNote>> = {};

export function getFirstHandNotes(slug: string): FirstHandNote | null {
  return FIRST_HAND_NOTES[slug] ?? null;
}
