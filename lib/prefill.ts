/**
 * Lets any button on the page (hero part finder, product rows) pass a part
 * request to the quote form, then scrolls the visitor to it.
 */
export const PREFILL_EVENT = "zebu:prefill";

export type Prefill = { part?: string; category?: string };

export function quoteHref({ part, category }: Prefill = {}) {
  const params = new URLSearchParams();
  if (part?.trim()) params.set("part", part.trim());
  if (category) params.set("category", category);
  const qs = params.toString();
  return `/contact${qs ? `?${qs}` : ""}`;
}

export function requestPart(detail: Prefill) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("quote")
    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
