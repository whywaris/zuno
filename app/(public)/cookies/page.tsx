import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED, SITE_LAUNCH_DATE } from "@/lib/utils";
import OpenConsentButton from "@/components/public/OpenConsentButton";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Which cookies zunoclothing.com uses for Google AdSense ads and Google Analytics, and how to manage or withdraw consent.",
};

export default function CookiePolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-12 border-b border-neutral-100 pb-8">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl font-black tracking-tight text-neutral-950 mt-2 mb-2">
          Cookie Policy
        </h1>
        <p className="text-xs text-neutral-500 font-mono">
          Effective Date: {SITE_LAUNCH_DATE} • Last updated: {LEGAL_LAST_UPDATED}
        </p>
      </header>

      <div className="prose-content space-y-8 text-neutral-700 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            1. What Cookies Are
          </h2>
          <p>
            Cookies and local storage entries are small text files stored in your browser. This page explains the categories of cookies used on{" "}
            <em>zunoclothing.com</em> and how you can manage or withdraw consent. For how we handle personal data in general, see our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            2. Essential Storage
          </h2>
          <p>
            We store your privacy consent preferences in browser storage (<code>zuno-consent-v1</code>) so the site respects your choices across page loads, alongside strictly necessary session cookies for site administration.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            3. Advertising Cookies (Google AdSense)
          </h2>
          <p>
            We display ads through Google AdSense. With your consent where required, Google and its partners may use advertising cookies to serve ads based on your visits to this and other websites, cap ad frequency, and measure ad performance. See{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              How Google uses information from sites or apps that use our services
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            4. Analytics Cookies (Google Analytics)
          </h2>
          <p>
            With your consent where required, Google Analytics (loaded through Google Tag Manager) measures which guides are read and how visitors find the site. You can also opt out with the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics opt-out browser add-on
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            5. Consent for EEA, UK &amp; Swiss Visitors (Consent Mode v2)
          </h2>
          <p className="mb-3">
            For visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland, Google Consent Mode v2 defaults{" "}
            <code>ad_storage</code>, <code>ad_user_data</code>,{" "}
            <code>ad_personalization</code>, and <code>analytics_storage</code> to{" "}
            <strong>denied</strong> until you accept via our consent banner (or Google Funding Choices in AdSense when enabled). You can change or withdraw your consent at any time using the{" "}
            <strong>Privacy settings</strong> link in the footer or the button below:
          </p>
          <OpenConsentButton />
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">
            6. Additional Opt-Out Controls
          </h2>
          <ul>
            <li>
              Manage personalized Google ads at{" "}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                google.com/settings/ads
              </a>
              .
            </li>
            <li>
              Opt out of interest-based advertising from participating networks at{" "}
              <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>{" "}
              (US) or{" "}
              <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">
                youronlinechoices.eu
              </a>{" "}
              (EEA/UK).
            </li>
            <li>
              Block or clear cookies directly in your browser settings at any time.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-neutral-900 mb-3">7. Contact</h2>
          <p>
            Questions about cookies or consent? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
