"use client";

export default function PrivacySettingsButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("sbmaa:open-privacy-settings"))}>
      Privacy settings
    </button>
  );
}
