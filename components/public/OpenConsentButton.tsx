"use client";

export default function OpenConsentButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("zuno:open-consent"))}
      className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-lg transition-colors cursor-pointer"
    >
      Open Privacy Settings
    </button>
  );
}
