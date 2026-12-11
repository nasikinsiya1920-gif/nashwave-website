/**
 * Google Tag Manager helpers. The container (site.gtmId in content.ts) is loaded by <Analytics> in
 * the layout; GA4 and any other tags are configured inside GTM, not in this code.
 * `track()` pushes a custom event to the dataLayer. In GTM, make a "Custom Event" trigger with the
 * same event name and a GA4 Event tag to forward it to Google Analytics.
 */
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
