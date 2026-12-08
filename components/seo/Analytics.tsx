import Script from "next/script";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

/** Vercel Analytics when deployed on Vercel; Google Analytics 4 only when NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  const raw = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const gaId = raw && /^G-[A-Z0-9]+$/i.test(raw) ? raw : undefined;
  return (
    <>
      {process.env.VERCEL && <VercelAnalytics />}
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
