"use client";

import { useEffect } from "react";
import { GA_MEASUREMENT_ID } from "@/lib/ga";

const GTAG_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

/**
 * Load gtag.js after hydration without a head preload.
 * next/script afterInteractive injects <link rel="preload"> for src scripts,
 * which competes with the hero image on first load.
 */
export function GoogleAnalyticsLoader() {
  useEffect(() => {
    if (document.querySelector(`script[data-ga4-gtag="true"]`)) return;

    const script = document.createElement("script");
    script.src = GTAG_SRC;
    script.async = true;
    script.dataset.ga4Gtag = "true";
    document.head.appendChild(script);
  }, []);

  return null;
}
