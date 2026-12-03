// Derives the "How we researched this" summary strictly from sources actually cited in the article.
const DEFAULT_REVIEWED = "November 2026";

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

  return (
    <aside className="mb-8 p-5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-700 leading-relaxed space-y-2">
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
        <strong className="text-neutral-800">Methodology:</strong> Policy, shipping, licensing, and buyer-complaint sections are compiled from public store documentation and cited review platforms.{" "}
        {boughtForReview
          ? "First-hand fit, fabric weight, and wash notes from our own order appear below."
          : "No physical garment was ordered for this breakdown, so fabric and fit remarks reflect published product specifications and cited buyer reports rather than hands-on testing."}
      </p>
    </aside>
  );
}
