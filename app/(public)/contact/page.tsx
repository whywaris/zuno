import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Clock, ShieldCheck } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/utils";
import ContactForm from "@/components/public/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Zuno Clothing for article corrections, store review tips, partnerships, or copyright requests.",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-12 border-b border-neutral-100 pb-8">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-neutral-950 mt-2 mb-4">
          Contact Zuno Clothing
        </h1>
        <p className="text-lg text-neutral-600 leading-relaxed">
          Have a correction, store review tip, partnership inquiry, or copyright notice? Reach our editorial desk below.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-neutral-100 rounded-lg text-neutral-900 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
                Direct Email
              </h2>
              <p className="text-sm text-neutral-700 mt-1">
                Email address: <strong className="font-mono">{CONTACT_EMAIL}</strong>
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-xs font-semibold text-black underline underline-offset-4 inline-block mt-1"
              >
                Open in email app →
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-neutral-100 rounded-lg text-neutral-900 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
                Response Time
              </h2>
              <p className="text-sm text-neutral-600 mt-1">
                Typical response time: <strong>2-3 business days</strong>.
              </p>
            </div>
          </div>

          <div className="p-6 bg-neutral-50 rounded-xl border border-neutral-100 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900">
              <ShieldCheck className="w-4 h-4" />
              <h2 className="text-xs font-bold uppercase tracking-wider font-mono">
                What to Contact Us About
              </h2>
            </div>
            <ul className="list-disc pl-5 text-sm text-neutral-600 space-y-1.5">
              <li>
                <strong>Corrections:</strong> Outdated pricing, shipping rules, or broken store links.
              </li>
              <li>
                <strong>Partnerships:</strong> Media, brand samples, or editorial inquiries.
              </li>
              <li>
                <strong>Takedown / Copyright Requests:</strong> Image attribution or DMCA notices.
              </li>
            </ul>
            <p className="text-xs text-neutral-500 pt-2 border-t border-neutral-200/70">
              See our{" "}
              <Link href="/disclaimer" className="underline text-black font-semibold">
                Affiliate &amp; Ad Disclaimer
              </Link>{" "}
              for how advertising and store coverage work.
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
