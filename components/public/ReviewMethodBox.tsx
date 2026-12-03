// The store breakdowns reflect policy and pricing checks in November 2026.
const DEFAULT_CHECKED = "November 2026";

interface ReviewMethodBoxProps {
  checked?: string;
  // Switch on when a physical garment was ordered and inspected in hand.
  showDidNotBuy?: boolean;
  // Guides covering several stores rather than one.
  multipleStores?: boolean;
}

export default function ReviewMethodBox({
  checked = DEFAULT_CHECKED,
  showDidNotBuy = true,
  multipleStores = false,
}: ReviewMethodBoxProps) {
  return (
    <aside className="mb-8 p-5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-700 leading-relaxed">
      <strong className="text-neutral-900">Editorial Research Note:</strong>{" "}
      {showDidNotBuy
        ? `This independent buyer's breakdown verifies ${
            multipleStores ? "each retailer's" : "the store's"
          } published shipping and return terms, licensing disclosures, garment sizing specs, and aggregated verified customer ratings across Trustpilot, Reviews.io, and the Better Business Bureau (verified ${checked}).`
        : `Physical garments from this retailer were ordered, worn, and wash-tested alongside full policy and licensing verification (checked ${checked}).`}
    </aside>
  );
}
