"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/lib/content";
import { track } from "@/lib/analytics";

/**
 * Loads the Google Tag Manager container (site.gtmId) after the page is interactive, so it never
 * slows the first paint. Also reports clicks on the directors' call / WhatsApp / email links as a
 * "contact_click" event (method: phone | whatsapp | email). Renders nothing while gtmId is empty.
 */
export default function Analytics() {
  const id = site.gtmId;

  useEffect(() => {
    if (!id) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const method = href.startsWith("tel:")
        ? "phone"
        : href.startsWith("mailto:")
          ? "email"
          : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)
            ? "whatsapp"
            : "";
      if (method) track("contact_click", { method, link_url: href });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [id]);

  if (!id) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
    </Script>
  );
}
