"use client";

import { useEffect } from "react";
import { sendGaEvent } from "@/lib/ga";

/** Listen for tel and mailto clicks without changing the links. */
export function AnalyticsClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href.startsWith("tel:")) {
        sendGaEvent("phone_click", { link_url: href });
        return;
      }

      if (href.startsWith("mailto:")) {
        const address = href.slice("mailto:".length).split("?")[0];
        sendGaEvent("email_click", { link_url: `mailto:${address}` });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
