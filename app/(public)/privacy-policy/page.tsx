import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_LAST_UPDATED, PRIVACY_EMAIL, SITE_LAUNCH_DATE } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Zuno Clothing" },
  description:
    "How Zuno Clothing collects and uses information, including cookies, Google AdSense, Google Analytics, consent controls, and your privacy rights.",
};

const H2 = "text-xl font-bold text-neutral-900 mb-3";
const LINK = "underline text-black font-semibold";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-12 border-b border-neutral-100 pb-8">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-neutral-950 mt-2 mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm font-mono text-neutral-500">
          Effective Date: {SITE_LAUNCH_DATE} • Last updated: {LEGAL_LAST_UPDATED}
        </p>
      </header>

      <div className="prose-content space-y-8 text-neutral-700 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className={H2}>1. Introduction</h2>
          <p>
            This Privacy Policy explains how <strong>Zuno Clothing</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects, uses, and safeguards information when you visit <strong>zunoclothing.com</strong>. By using the site, you agree to the practices described here.
          </p>
        </section>

        <section>
          <h2 className={H2}>2. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Information you send us.</strong> The site has no reader accounts or public comments. If you contact us through our{" "}
              <Link href="/contact" className={LINK}>
                Contact page
              </Link>{" "}
              or by email, we receive your name, email address, subject, and message contents.
            </li>
            <li>
              <strong>Information collected automatically.</strong> Our hosting provider (Vercel), Google Tag Manager / Google Analytics, and Google AdSense may receive technical request data such as your IP address, browser type, device type, pages visited, referring URLs, and approximate city- or country-level location, subject to your consent choices where required.
            </li>
            <li>We do not knowingly collect sensitive personal information.</li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>3. How We Use Information</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To reply to reader questions, corrections, copyright inquiries, and feedback.</li>
            <li>To measure which guides are useful so we can maintain and improve editorial content.</li>
            <li>To display advertising through Google AdSense to fund hosting and operations.</li>
            <li>To protect the site against spam, automated abuse, and security threats.</li>
          </ul>
          <p className="mt-3">We do not sell your personal information.</p>
        </section>

        <section>
          <h2 className={H2}>4. Cookies &amp; Consent Management</h2>
          <p>
            Cookies and local storage are small files saved by your browser. Essential storage keeps the site and your privacy preferences working; analytics and advertising cookies help measure traffic and serve relevant ads. For visitors in the EEA, UK, and Switzerland, non-essential analytics and personalized advertising cookies remain blocked until you grant consent via our consent banner or the{" "}
            <strong>Privacy settings</strong> link in the footer. You can change or withdraw consent at any time, or read our full{" "}
            <Link href="/cookies" className={LINK}>
              Cookie Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={H2}>5. Google AdSense &amp; Third-Party Advertising</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
            <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</li>
            <li>
              You may opt out of personalized advertising by visiting{" "}
              <Ext href="https://www.google.com/settings/ads">Google Ads Settings</Ext> or{" "}
              <Ext href="https://www.aboutads.info">www.aboutads.info</Ext>.
            </li>
            <li>
              Review Google&apos;s general privacy practices at{" "}
              <Ext href="https://policies.google.com/privacy">Google Privacy &amp; Terms</Ext>.
            </li>
            <li>If you decline or opt out of personalized ads, you may still see non-personalized contextual ads based on the page you are reading rather than your browsing history.</li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>6. How Google Uses Information From Sites or Apps That Use Its Services</h2>
          <p>
            When you visit websites that use Google AdSense or Google Analytics, Google collects and processes data to provide, measure, and personalize advertising and site metrics. To learn exactly how Google handles this information, read{" "}
            <Ext href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites or apps that use our services
            </Ext>
            .
          </p>
        </section>

        <section>
          <h2 className={H2}>7. Analytics Tools Used</h2>
          <p>
            We use <strong>Google Analytics</strong> (loaded via <strong>Google Tag Manager</strong>) to understand aggregate page readership and referral sources, and <strong>Google Search Console</strong> to monitor search indexing performance (Search Console does not set cookies on visitors&apos; devices). You can also opt out of Google Analytics across sites with the{" "}
            <Ext href="https://tools.google.com/dlpage/gaoptout">Google Analytics Opt-out Browser Add-on</Ext>.
          </p>
        </section>

        <section>
          <h2 className={H2}>8. Affiliate Disclosure Reference</h2>
          <p>
            We currently do not use affiliate links. If affiliate links are introduced in the future, they will be clearly disclosed in our{" "}
            <Link href="/disclaimer" className={LINK}>
              Affiliate &amp; Ad Disclaimer
            </Link>{" "}
            and at the top of any applicable guide.
          </p>
        </section>

        <section>
          <h2 className={H2}>9. Third-Party Websites</h2>
          <p>
            Our guides link to third-party anime clothing stores and external resources we do not operate. Their privacy practices are governed by their own policies.
          </p>
        </section>

        <section>
          <h2 className={H2}>10. Data Retention &amp; Security</h2>
          <p>
            Contact messages and email correspondence are kept only as long as needed to resolve your inquiry or maintain records of corrections. Analytics and advertising data processed by Google are retained according to Google&apos;s published retention controls. We protect site traffic with HTTPS and restrict admin access, though no online system can guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className={H2}>11. Your Privacy Rights (GDPR, UK GDPR &amp; CCPA/CPRA)</h2>
          <p className="mb-3">
            <strong>EEA, UK &amp; Swiss visitors:</strong> Under GDPR and UK GDPR, you have the right to access, correct, or erase your personal data, restrict or object to processing, request portability, withdraw consent at any time (via the footer <strong>Privacy settings</strong> link), and lodge a complaint with your local supervisory authority.
          </p>
          <p className="mb-3">
            <strong>California residents:</strong> Under the CCPA/CPRA, you have the right to know what personal information we collect, request deletion or correction, and opt out of the sale or sharing of personal information. We do not sell personal information and do not discriminate against visitors who exercise these rights.
          </p>
          <p>
            To submit a privacy request, email our privacy contact at{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`} className={LINK}>
              {PRIVACY_EMAIL}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className={H2}>12. Children&apos;s Privacy (COPPA)</h2>
          <p>
            Zuno Clothing is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has submitted personal data to us, contact{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`} className={LINK}>
              {PRIVACY_EMAIL}
            </a>{" "}
            and we will promptly delete it.
          </p>
        </section>

        <section>
          <h2 className={H2}>13. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy as tools or regulations change. Updates take effect when published here, reflected by the &ldquo;Last updated&rdquo; date above.
          </p>
        </section>

        <section>
          <h2 className={H2}>14. Privacy Contact</h2>
          <p>
            For any privacy questions or data requests, email{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`} className={LINK}>
              {PRIVACY_EMAIL}
            </a>{" "}
            or reach us via our{" "}
            <Link href="/contact" className={LINK}>
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
