declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type FranchiseEventName =
  | "franchise_form_started"
  | "franchise_form_submitted"
  | "franchise_form_success"
  | "franchise_form_error";

export function trackFranchiseEvent(
  eventName: FranchiseEventName,
  payload?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", eventName, payload ?? {});
  window.fbq?.("trackCustom", eventName, payload ?? {});
}
