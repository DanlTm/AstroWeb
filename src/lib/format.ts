// Same helpers as in FleetPulse (apps/landing/src/lib/format.ts), only the ones used here.
import type { GpsOption, SiteSetting } from "./types";

const APP_URL = "https://fleetpulse.systems/app/";

const SYMBOLS: Record<string, string> = { USD: "$", EUR: "€" };

/** 8 -> "$8", 12.5 -> "$12.50". */
export function formatMoney(value: number | string, currency: string | null | undefined = "USD"): string {
  const n = typeof value === "string" ? Number(value) : value;
  const symbol = SYMBOLS[(currency ?? "USD").toUpperCase()] ?? `${currency} `;
  if (!Number.isFinite(n)) return `${symbol}${value}`;
  return `${symbol}${Number.isInteger(n) ? n : n.toFixed(2)}`;
}

/** GPS option price as in Figma: "$0", "$79 once", "$6 / month". */
export function formatGpsPrice(option: Pick<GpsOption, "price" | "billing">): string {
  const money = formatMoney(option.price);
  if (option.billing === "once") return `${money} once`;
  if (option.billing === "monthly") return `${money} / month`;
  return money;
}

/** Links that leave the site open in a new tab. */
export function isExternal(url: string | null | undefined): boolean {
  return !!url && /^https?:\/\//i.test(url);
}

/** The content stores app links as paths (`/app/`); here they go to the published app. */
export function appLink(url: string): string {
  return safeUrl(url).replace(/^\/app\//, APP_URL);
}

export function signInUrl(site: Pick<SiteSetting, "signInUrl"> | null): string {
  return appLink(site?.signInUrl || "/app/");
}

export function apkUrl(site: Pick<SiteSetting, "androidDownloadUrl"> | null): string {
  return safeUrl(site?.androidDownloadUrl || "");
}

/** Link of a "Choose plan" button: the sign-up page of the app with the chosen plan. */
export function planUrl(slug: string): string {
  return appLink(`/app/signup?plan=${encodeURIComponent(slug)}`);
}

/** Only http(s), mailto, relative and anchor links are kept; anything else (javascript:) becomes "#". */
export function safeUrl(url: string): string {
  return /^(https?:|mailto:|\/|#)/i.test(url.trim()) ? url : "#";
}
