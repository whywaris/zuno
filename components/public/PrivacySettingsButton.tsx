"use client";

export default function PrivacySettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("zuno:open-consent"))}
      className="hover:text-white transition-colors text-left cursor-pointer"
    >
      Privacy settings
    </button>
  );
}
