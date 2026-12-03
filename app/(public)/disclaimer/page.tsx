import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED, SITE_LAUNCH_DATE } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Affiliate & Advertising Disclaimer | Zuno Clothing" },
  description:
    "How Zuno Clothing funds the site through Google AdSense advertising, our editorial independence, and our affiliate disclosure policy.",
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-12 border-b border-neutral-100 pb-8">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-neutral-950 mt-2 mb-4">
          Affiliate &amp; Ad Disclaimer
        </h1>
        <p className="text-sm font-mono text-neutral-500">
          Effective Date: {SITE_LAUNCH_DATE} • Last updated: {LEGAL_LAST_UPDATED}
        </p>
      </header>

      <div className="prose-content space-y-8 text-neutral-700 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            1. Google AdSense &amp; Display Advertising
          </h2>
          <p>
            To keep <strong>zunoclothing.com</strong> free for readers, we display advertisements through{" "}
            <strong>Google AdSense</strong>. Advertisers and ad networks have no control over our editorial topics, store scores, or recommendations. Automated ads are clearly separated from editorial content.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            2. Affiliate Links &amp; FTC Disclosure
          </h2>
          <p>
            In accordance with Federal Trade Commission (FTC) endorsement guidelines, we disclose how links on this site are monetized. Currently, Zuno Clothing does not use paid affiliate links on its guides or store breakdowns. If we add affiliate links to an article in the future—meaning we may earn a small commission at no extra cost to you if you purchase through a link—that article will display a clear disclosure at the top.
          </p>
          <p>
            No store pays to be featured, and neither display advertising nor any potential affiliate relationship changes our ratings, pros and cons, or verdicts.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            3. Store Policies, Prices &amp; Garment Care
          </h2>
          <p>
            Retailer shipping windows, return rules, licensing details, and prices change frequently. Always verify current terms directly on the retailer&apos;s website before placing an order. Likewise, our fabric and washing guides are general informational advice—always check the sewn-in care label on your garment first.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            4. Questions or Corrections
          </h2>
          <p>
            Questions about this disclosure or a store listing? Email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline text-black font-semibold"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="underline text-black font-semibold">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
