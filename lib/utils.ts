import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function calculateReadingTime(content: string): string {
  const text = content.replace(/<[^>]*>/g, "");
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const POST_AUTHOR = "Marceline Avila";

export const AUTHOR_PROFILE = {
  role: "Editorial Byline",
  isPenName: true,
  penNameDisclosure:
    "Marceline Avila is the editorial byline of the Zuno Clothing team.",
  bio: "Writes about anime streetwear, anime clothing stores, and fabric care for Zuno Clothing.",
  // TODO (Owner): Add any additional verified personal background details here if desired.
  fullBio:
    "Marceline Avila is the editorial byline of the Zuno Clothing team, covering anime streetwear, everyday anime apparel styling, store policy breakdowns, and garment care since Zuno Clothing launched on January 28, 2026. Our editorial work focuses on three practical questions for anime fans: how to tell officially licensed apparel from unofficial or bootleg listings, how store shipping, sizing charts, and return policies compare before you order, and how to wash and store screen-printed, DTG, and embroidered pieces so prints stay sharp. Every store breakdown documents the exact public policies, sizing details, and customer feedback platforms checked at the time of review, and we clearly distinguish policy research from hands-on garment inspections.",
  focusAreas: [
    "Anime Streetwear & Everyday Outfits",
    "Retailer Shipping, Returns & Licensing Research",
    "Garment & Print Care (Cotton, Fleece, Compression)",
    "Anime Gym Wear & Sizing Guides",
  ],
  photo: "/uploads/marceline-avila.webp",
  profileUrl: "",
  path: "/author/marceline-avila",
};

// Low view counts read as an empty site, so counters stay hidden until this.
export const PUBLIC_VIEWS_MIN = 1000;

// A localhost value copied into production would make every canonical and sitemap URL unreachable.
export function resolveSiteUrl(value: string | undefined): string {
  return value && !value.includes("localhost")
    ? value.replace(/\/+$/, "")
    : "https://zunoclothing.com";
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const ADSENSE_PUB_ID =
  process.env.NEXT_PUBLIC_ADSENSE_ID?.trim() || "ca-pub-5238937416358061";

export const SITE_LAUNCH_DATE = "January 28, 2026";
export const SITE_LAUNCH_ISO = "2026-01-28T00:00:00.000Z";
export const LEGAL_LAST_UPDATED = "December 3, 2026";
export const LEGAL_LAST_UPDATED_ISO = "2026-12-03T00:00:00.000Z";
export const CONTACT_EMAIL = "help@zunoclothing.com";
export const PRIVACY_EMAIL = "privacy@zunoclothing.com";

export interface PostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: string;
  featuredImageAlt: string;
  readingTime: string;
  views: number;
  createdAt: Date;
  category: { name: string; slug: string };
}

// A repeated query parameter (?page=1&page=2) arrives as an array.
export function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parsePage(rawPage: string | undefined): number {
  return Math.max(1, parseInt(rawPage ?? "", 10) || 1);
}

// skipHero: the newest post is shown as the hero, so the feed starts after it on every page.
export function feedWindow(
  rawPage: string | undefined,
  total: number,
  skipHero: boolean,
  limit: number
) {
  const offset = skipHero ? 1 : 0;
  const totalPages = Math.max(1, Math.ceil(Math.max(0, total - offset) / limit));
  const page = Math.min(parsePage(rawPage), totalPages);
  return { page, skip: (page - 1) * limit + offset, totalPages };
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length).trim() + "...";
}
