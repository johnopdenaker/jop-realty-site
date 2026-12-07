export const GA_MEASUREMENT_ID = "G-SR3MG2PP4P";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Queue a GA4 event. The gtag snippet pushes Arguments objects, which gtag.js reads. */
export function sendGaEvent(name: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // gtag.js only treats Arguments objects (or objects with a callee) as commands.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  window.gtag("event", name, params);
}
