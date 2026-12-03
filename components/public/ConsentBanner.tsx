"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "zuno-consent-v1";

interface ConsentState {
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __tcfapi?: (...args: unknown[]) => void;
  }
}

function pushConsentUpdate(analytics: boolean, advertising: boolean) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  gtag("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: advertising ? "granted" : "denied",
    ad_user_data: advertising ? "granted" : "denied",
    ad_personalization: advertising ? "granted" : "denied",
  });
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const debugMode = params.get("cmp_debug") === "1";

      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as ConsentState;
          setAnalytics(Boolean(parsed.analytics));
          setAdvertising(Boolean(parsed.advertising));
          pushConsentUpdate(Boolean(parsed.analytics), Boolean(parsed.advertising));
          if (debugMode) {
            setVisible(true);
          }
        } else {
          setVisible(true);
        }
      } catch {
        setVisible(true);
      }
    }, 0);

    const openHandler = () => {
      // If Google Funding Choices TCF CMP is active, trigger it; otherwise open our preferences panel.
      if (typeof window.__tcfapi === "function") {
        try {
          window.__tcfapi("displayConsentUi", 2, () => {});
          return;
        } catch {
          // Fall back to built-in preferences modal
        }
      }
      setManaging(true);
      setVisible(true);
    };

    window.addEventListener("zuno:open-consent", openHandler);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("zuno:open-consent", openHandler);
    };
  }, []);

  const saveChoice = (allowAnalytics: boolean, allowAdvertising: boolean) => {
    setAnalytics(allowAnalytics);
    setAdvertising(allowAdvertising);
    pushConsentUpdate(allowAnalytics, allowAdvertising);
    try {
      const payload: ConsentState = {
        analytics: allowAnalytics,
        advertising: allowAdvertising,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures
    }
    setManaging(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and privacy consent"
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 pointer-events-none"
    >
      <div className="max-w-3xl mx-auto bg-neutral-950 text-white border border-neutral-800 rounded-xl shadow-2xl p-5 sm:p-6 pointer-events-auto">
        {!managing ? (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
              <p className="font-semibold text-white text-sm">
                Your Privacy &amp; Cookie Choices
              </p>
              <p>
                We use essential storage for site functionality, plus optional cookies for Google Analytics and Google AdSense advertising. For EEA, UK, and Swiss visitors, optional cookies stay disabled until you consent. Read our{" "}
                <Link href="/cookies" className="underline text-white">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setManaging(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono uppercase tracking-wider border border-neutral-700 hover:border-neutral-500 text-neutral-200 rounded-lg transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Manage
              </button>
              <button
                type="button"
                onClick={() => saveChoice(false, false)}
                className="px-3.5 py-2 text-xs font-mono uppercase tracking-wider border border-neutral-700 hover:bg-neutral-900 text-white rounded-lg transition-colors"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => saveChoice(true, true)}
                className="px-4 py-2 text-xs font-mono uppercase tracking-wider font-semibold bg-white hover:bg-neutral-200 text-black rounded-lg transition-colors"
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h2 className="text-sm font-bold uppercase font-mono tracking-wider text-white">
                Manage Privacy Preferences
              </h2>
              <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Close privacy preferences"
                className="text-neutral-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-neutral-300">
              <div className="flex items-start justify-between gap-4 p-3 bg-neutral-900 rounded-lg border border-neutral-800">
                <div>
                  <p className="font-semibold text-white">Essential Storage</p>
                  <p className="text-neutral-400 mt-0.5">
                    Required to remember your consent settings and keep the site secure. Always active.
                  </p>
                </div>
                <span className="font-mono text-[11px] uppercase text-emerald-400 shrink-0">
                  Always On
                </span>
              </div>

              <label className="flex items-start justify-between gap-4 p-3 bg-neutral-900 rounded-lg border border-neutral-800 cursor-pointer">
                <div>
                  <p className="font-semibold text-white">Analytics (Google Analytics)</p>
                  <p className="text-neutral-400 mt-0.5">
                    Helps us understand which anime fashion guides and store breakdowns readers find helpful.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-white shrink-0"
                />
              </label>

              <label className="flex items-start justify-between gap-4 p-3 bg-neutral-900 rounded-lg border border-neutral-800 cursor-pointer">
                <div>
                  <p className="font-semibold text-white">Advertising (Google AdSense)</p>
                  <p className="text-neutral-400 mt-0.5">
                    Allows Google and its partners to serve personalized ads. Turning this off serves only non-personalized ads where supported.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-white shrink-0"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-neutral-800">
              <button
                type="button"
                onClick={() => saveChoice(false, false)}
                className="px-3.5 py-2 text-xs font-mono uppercase tracking-wider border border-neutral-700 hover:bg-neutral-900 text-white rounded-lg"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => saveChoice(analytics, advertising)}
                className="px-4 py-2 text-xs font-mono uppercase tracking-wider border border-neutral-500 hover:bg-neutral-800 text-white rounded-lg"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={() => saveChoice(true, true)}
                className="px-4 py-2 text-xs font-mono uppercase tracking-wider font-semibold bg-white hover:bg-neutral-200 text-black rounded-lg"
              >
                Accept All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
