import Image from "next/image";
import type { FirstHandNote } from "@/lib/first-hand-notes";

export default function FirstHandNotes({
  notes,
}: {
  notes: FirstHandNote | null;
}) {
  // Never render placeholder or unverified testing blocks on live pages.
  if (!notes) return null;

  return (
    <section
      aria-label="First-hand order and garment test notes"
      className="my-8 p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-5"
    >
      <div className="border-b border-neutral-200 pb-3">
        <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
          Verified Order &amp; Wear Log
        </span>
        <h2 className="text-xl font-bold text-neutral-950 mt-1">
          First-Hand Purchase &amp; Garment Notes
        </h2>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div>
          <dt className="text-xs font-mono uppercase text-neutral-500">Order Date</dt>
          <dd className="font-semibold text-neutral-900 mt-0.5">{notes.orderDate}</dd>
        </div>
        <div>
          <dt className="text-xs font-mono uppercase text-neutral-500">Item Bought</dt>
          <dd className="font-semibold text-neutral-900 mt-0.5">{notes.itemBought}</dd>
        </div>
        <div>
          <dt className="text-xs font-mono uppercase text-neutral-500">Delivery Time</dt>
          <dd className="font-semibold text-neutral-900 mt-0.5">{notes.deliveryDays} days</dd>
        </div>
      </dl>

      <div className="space-y-2 text-sm text-neutral-700">
        <p>
          <strong>Fit check ({notes.fitResult.sizeOrdered}):</strong> Tester stats{" "}
          {notes.fitResult.height}, {notes.fitResult.weight} — {notes.fitResult.notes}
        </p>
        <p>
          <strong>Wash test:</strong> {notes.washTestResult}
        </p>
        {notes.supportTest && (
          <p>
            <strong>Customer support check ({notes.supportTest.contactDate}):</strong>{" "}
            Replied in {notes.supportTest.responseTime} — {notes.supportTest.notes}
          </p>
        )}
      </div>

      {notes.photos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {notes.photos.map((photo) => (
            <figure key={photo.src} className="space-y-1.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-neutral-200 bg-white">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs font-mono text-neutral-500">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
