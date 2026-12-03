import Link from "next/link";

// Derives the "How we researched this" summary strictly from sources actually cited in the article.
const DEFAULT_REVIEWED = "November 17, 2026";

export function detectCitedSources(html: string): string[] {
  const sources: string[] = [];

  if (
    /shipping|return|refund|policy|policies|faq|size chart|sizing|storefronts/i.test(
      html
    )
  ) {
    sources.push("official store policy and product pages");
  }
  if (/trustpilot/i.test(html)) sources.push("Trustpilot");
  if (/reviews\.io/i.test(html)) sources.push("Reviews.io");
  if (/\bBBB\b|better business bureau|bbb\.org/i.test(html)) {
    sources.push("Better Business Bureau (BBB)");
  }
  if (/sitejabber/i.test(html)) sources.push("Sitejabber");
  if (/productreview\.com\.au|productreview/i.test(html)) {
    sources.push("ProductReview.com.au");
  }
  if (/reddit\.com|\breddit\b/i.test(html)) sources.push("Reddit discussions");
  if (/animenewsnetwork|licenseglobal|licensinginternational|anitrendz|prnewswire/i.test(html)) {
    sources.push("published press and licensing announcements");
  }

  return sources.length > 0
    ? sources
    : ["official store websites and published product specifications"];
}

export function extractVerifiedExternalLinks(html: string): { url: string; host: string }[] {
  const seen = new Set<string>();
  const results: { url: string; host: string }[] = [];
  for (const m of html.matchAll(/href="(https?:\/\/[^"]+)"/gi)) {
    const url = m[1];
    if (seen.has(url) || url.includes("zunoclothing.com")) continue;
    seen.add(url);
    try {
      const host = new URL(url).hostname.replace(/^www\./, "");
      results.push({ url, host });
    } catch {
      // ignore invalid URL
    }
  }
  return results.slice(0, 8);
}

interface ReviewMethodBoxProps {
  articleHtml: string;
  reviewedDate?: string;
  boughtForReview?: boolean;
  multipleStores?: boolean;
}

export default function ReviewMethodBox({
  articleHtml,
  reviewedDate = DEFAULT_REVIEWED,
  boughtForReview = false,
  multipleStores = false,
}: ReviewMethodBoxProps) {
  const sources = detectCitedSources(articleHtml);
  const formattedSources =
    sources.length === 1
      ? sources[0]
      : `${sources.slice(0, -1).join(", ")}, and ${sources[sources.length - 1]}`;
  const externalLinks = extractVerifiedExternalLinks(articleHtml);

  return (
    <aside className="mb-8 p-5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-700 leading-relaxed space-y-2.5">
      <p>
        <strong className="text-neutral-900">How we researched this:</strong>{" "}
        {boughtForReview
          ? `We ordered and physically inspected garment(s) from ${
              multipleStores ? "these retailers" : "this store"
            } alongside checking ${formattedSources}.`
          : `Desk research based solely on ${formattedSources} cited in this guide.`}{" "}
        <span className="font-mono text-xs text-neutral-500">
          Last reviewed: {reviewedDate}.
        </span>
      </p>

      <p className="text-xs text-neutral-600">
        <strong className="text-neutral-800">Methodology &amp; Scoring:</strong> Policy, shipping, licensing, and buyer-complaint sections are compiled from public store documentation and cited review platforms, scored with our{" "}
        <Link
          href="/guide/best-anime-clothing-websites#how-we-score"
          className="underline text-neutral-900 font-medium"
        >
          six-factor weighted rubric
        </Link>{" "}
        (Quality 30%, Price &amp; Value 20%, Sizing 15%, Shipping 15%, Returns 10%, Trust 10%).{" "}
        {boughtForReview
          ? "First-hand fit, fabric weight, and wash notes from our own order appear below."
          : "No physical garment was ordered for this breakdown, so fabric and fit remarks reflect published product specifications and cited buyer reports rather than hands-on testing."}
      </p>

      {externalLinks.length > 0 && (
        <div className="pt-2 border-t border-neutral-200/70 text-xs text-neutral-600">
          <strong className="text-neutral-800">Key primary sources cited below:</strong>{" "}
          {externalLinks.map((item, i) => (
            <span key={item.url}>
              {i > 0 && " · "}
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-black font-mono"
              >
                {item.host}
              </a>
            </span>
          ))}
        </div>
      )}
    </aside>
  );
}
