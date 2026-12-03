"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const SUBJECT_OPTIONS = [
  "Correction or Fact Update",
  "Store Review Suggestion",
  "Partnership or Press",
  "Copyright or Takedown Request",
  "General Feedback",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="p-8 bg-neutral-50 border border-neutral-200 rounded-xl text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
        <h2 className="text-xl font-bold text-neutral-900">Message Received</h2>
        <p className="text-sm text-neutral-600 max-w-md mx-auto">
          Thank you for writing to Zuno Clothing. Our editorial team reviews inbox messages daily and typically replies within 2–3 business days.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 px-4 py-2 border border-neutral-300 rounded text-xs font-mono uppercase tracking-wider text-neutral-700 hover:bg-neutral-100"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-neutral-50 border border-neutral-200 rounded-xl p-6 sm:p-8">
      <h2 className="text-lg font-bold text-neutral-900">Send a Message</h2>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 mb-1.5">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          minLength={2}
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full px-3.5 py-2.5 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 mb-1.5">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-3.5 py-2.5 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 mb-1.5">
          Subject
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-neutral-900"
        >
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          minLength={15}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details, store URLs, or article corrections..."
          className="w-full px-3.5 py-2.5 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-neutral-900"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-black text-white rounded-lg text-xs uppercase font-mono tracking-wider font-semibold transition-colors disabled:opacity-50"
      >
        <Send className="w-4 h-4" />
        {submitting ? "Sending..." : "Submit Message"}
      </button>
    </form>
  );
}
