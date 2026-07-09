// Thin wrapper around window.fbq so event calls stay consistent and typed.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type StandardEvent =
  | "PageView"
  | "ViewContent"
  | "Contact"
  | "Lead"
  | "InitiateCheckout";

export function fbTrack(event: StandardEvent, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params ?? {});
}

export function fbTrackCustom(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("trackCustom", eventName, params ?? {});
}
