import Script from "next/script";
import { AnalyticsClicks } from "@/components/AnalyticsClicks";
import { GA_MEASUREMENT_ID } from "@/lib/ga";

/**
 * GA4 gtag.js for every page. afterInteractive loads the library after hydration
 * so it does not compete with first-party scripts. gtag('config') sends page_view.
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
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <AnalyticsClicks />
    </>
  );
}
