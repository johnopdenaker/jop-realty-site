import Script from "next/script";
import { AnalyticsClicks } from "@/components/AnalyticsClicks";
import { GoogleAnalyticsLoader } from "@/components/GoogleAnalyticsLoader";
import { GA_MEASUREMENT_ID } from "@/lib/ga";

/**
 * GA4 for every page. The inline bootstrap uses next/script afterInteractive.
 * gtag.js itself is injected after hydration so the browser does not preload it
 * ahead of the hero image. gtag('config') sends page_view.
 * History page views are already enabled on this measurement ID.
 */
export function GoogleAnalytics() {
  return (
    <>
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
      <GoogleAnalyticsLoader />
      <AnalyticsClicks />
    </>
  );
}
