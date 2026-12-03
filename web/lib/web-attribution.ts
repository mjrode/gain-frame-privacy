import {
  getPosthogDistinctId,
  getWebAnalyticsContext,
  type WebAnalyticsContext,
} from "./analytics.ts";
import { APP_STORE_PROVIDER_TOKEN, SITE } from "./site.ts";
import { resolveLandingPage, type LandingAssignment } from "./landing-page-test.ts";

export const APPSFLYER_ONELINK_TEMPLATE_URL =
  process.env.NEXT_PUBLIC_APPSFLYER_ONELINK_URL?.trim() ||
    "https://go.gainframe.app/WufP";

const PRESERVED_QUERY_KEYS = [
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "ttclid",
  "twclid",
  "ScCid",
] as const;

const ACQUISITION_STORAGE_KEY = "gf_web_acquisition_v1";

export type WebAttributionPayload = {
  first_page: string;
  download_page: string;
  cta: string;
  original_source: string;
  campaign: string;
  web_click_id: string;
  web_posthog_id?: string;
  web_session_id?: string;
  medium?: string;
  clicked_at: string;
};

type BuildOptions = {
  campaign: string;
  cta: string;
  customProductPageId?: string;
};

type BuildRuntime = {
  context?: WebAnalyticsContext;
  currentUrl?: string;
  now?: Date;
  oneLinkUrl?: string;
  posthogDistinctId?: string | null;
  randomUUID?: () => string;
  preservedParams?: Record<string, string>;
};

export type WebAttributionLink = {
  href: string;
  payload: WebAttributionPayload | null;
  /** Set when the link took part in the `web_landing_page_v1` test. */
  landingTest?: LandingAssignment | null;
};

function validCustomProductPageId(value: unknown): string | undefined {
  const id = clean(value, 36);
  if (!id) return undefined;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  )
    ? id
    : undefined;
}

/**
 * Build the Apple fallback with its aggregate campaign token.
 *
 * The static Apple campaign and page identifiers are aggregate routing data,
 * not a per-person analytics payload. A CPP is routed only when explicitly
 * supplied by a surface whose creative has been approved.
 */
export function directAppStoreUrl(options: BuildOptions): string {
  const customProductPageId = validCustomProductPageId(
    resolveLandingPage(options.customProductPageId, undefined, { campaign: options.campaign }).pageId,
  );
  const url = new URL(SITE.appStoreUrl);
  url.searchParams.set("pt", APP_STORE_PROVIDER_TOKEN);
  url.searchParams.set("ct", options.campaign);
  url.searchParams.set("mt", "8");
  if (customProductPageId) url.searchParams.set("ppid", customProductPageId);
  return url.toString();
}

function clean(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const result = Array.from(value)
    .filter((character) => {
      const codePoint = character.codePointAt(0) ?? 0;
      return codePoint > 31 && codePoint !== 127;
    })
    .join("")
    .trim()
    .slice(0, maxLength);
  return result || undefined;
}

export function safeAnonymousPosthogId(value: unknown): string | undefined {
  const id = clean(value, 200);
  if (!id || id.includes("@") || /\s/.test(id)) return undefined;
  return /^[A-Za-z0-9._:$-]+$/.test(id) ? id : undefined;
}

function normalizedSource(value: string): string {
  return value
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[^a-z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 100) || "direct";
}

export function deriveOriginalSource(context: WebAnalyticsContext): string {
  if (context.utm_source) return normalizedSource(context.utm_source);

  const searchEngine = clean(context.search_engine, 80);
  if (searchEngine) return `${normalizedSource(searchEngine)}_organic`;

  const domain = normalizedSource(context.referring_domain || "direct");
  if (domain === "direct" || domain === "$direct") return "direct";
  if (domain.includes("google.")) return "google_organic";
  if (domain.includes("bing.")) return "bing_organic";
  if (domain.includes("duckduckgo.")) return "duckduckgo_organic";
  if (domain.includes("tiktok.")) return "tiktok";
  if (domain.includes("reddit.")) return "reddit";
  if (domain.includes("instagram.")) return "instagram";
  if (domain.includes("facebook.")) return "facebook";
  if (domain.includes("youtube.")) return "youtube";
  if (domain.includes("chatgpt.") || domain.includes("openai.")) {
    return "chatgpt";
  }
  return `referral_${domain}`.slice(0, 100);
}

function paramsFromSearch(search: string): Record<string, string> {
  const params = new URLSearchParams(search);
  return PRESERVED_QUERY_KEYS.reduce<Record<string, string>>((result, key) => {
    const value = clean(params.get(key), 300);
    if (value) result[key] = value;
    return result;
  }, {});
}

export function rememberAcquisitionParams(search: string): void {
  if (typeof window === "undefined") {
    return;
  }
  const current = paramsFromSearch(search);
  if (Object.keys(current).length === 0) return;

  try {
    const existingRaw = window.sessionStorage.getItem(ACQUISITION_STORAGE_KEY);
    const existing = existingRaw
      ? JSON.parse(existingRaw) as Record<string, string>
      : {};
    window.sessionStorage.setItem(
      ACQUISITION_STORAGE_KEY,
      JSON.stringify({ ...current, ...existing }),
    );
  } catch {
    // Attribution improves when storage works, but a blocked store must never
    // interfere with the download itself.
  }
}

function preservedAcquisitionParams(currentUrl: string): Record<string, string> {
  let stored: Record<string, string> = {};
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(ACQUISITION_STORAGE_KEY);
      if (raw) stored = JSON.parse(raw) as Record<string, string>;
    } catch {
      // Ignore malformed or unavailable session storage.
    }
  }

  try {
    return { ...stored, ...paramsFromSearch(new URL(currentUrl).search) };
  } catch {
    return stored;
  }
}

function browserUUID(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Build an AppsFlyer OneLink with bounded attribution for every download.
 * Fall back to the direct App Store URL when no OneLink is configured.
 */
export function buildWebAttributionLink(
  options: BuildOptions,
  runtime: BuildRuntime = {},
): WebAttributionLink {
  // Resolve the landing-page test arm once, so the direct fallback and the
  // OneLink open the same product page and the click event reports that arm.
  const landing = resolveLandingPage(options.customProductPageId, undefined, { campaign: options.campaign });
  options = { ...options, customProductPageId: landing.pageId };
  const directUrl = directAppStoreUrl(options);
  const context = runtime.context ?? getWebAnalyticsContext();
  const currentUrl = runtime.currentUrl ??
    (typeof window !== "undefined"
      ? window.location.href
      : "https://gainframe.app/");
  const currentPath = (() => {
    try {
      return new URL(currentUrl).pathname;
    } catch {
      return context.current_path;
    }
  })();
  const now = runtime.now ?? new Date();
  const clickId = (runtime.randomUUID ?? browserUUID)();
  const posthogId = safeAnonymousPosthogId(
    runtime.posthogDistinctId === undefined
      ? getPosthogDistinctId()
      : runtime.posthogDistinctId,
  );

  const payload: WebAttributionPayload = {
    first_page: clean(context.landing_path, 500) ?? "/",
    download_page: clean(currentPath || context.current_path, 500) ?? "/",
    cta: clean(options.cta, 120) ?? "link",
    original_source: deriveOriginalSource(context),
    campaign: clean(context.utm_campaign ?? options.campaign, 120) ??
      "owned_web",
    web_click_id: clean(clickId, 120) ?? browserUUID(),
    ...(posthogId ? { web_posthog_id: posthogId } : {}),
    ...(clean(context.session_id, 200)
      ? { web_session_id: clean(context.session_id, 200) }
      : {}),
    ...(clean(context.utm_medium, 120)
      ? { medium: clean(context.utm_medium, 120) }
      : {}),
    clicked_at: now.toISOString(),
  };

  const oneLinkUrl = clean(
    runtime.oneLinkUrl ?? APPSFLYER_ONELINK_TEMPLATE_URL,
    500,
  );
  if (!oneLinkUrl) {
    return {
      href: directUrl,
      payload: null,
      landingTest: landing.assignment,
    };
  }

  const url = new URL(oneLinkUrl);
  url.searchParams.set("ct", options.campaign);
  url.searchParams.set("pid", "owned_web");
  url.searchParams.set("c", payload.campaign);
  url.searchParams.set("af_channel", payload.original_source);
  url.searchParams.set("af_ad", payload.cta);
  url.searchParams.set("af_siteid", payload.download_page);
  url.searchParams.set("af_js_web", "true");
  const customProductPageId = validCustomProductPageId(
    options.customProductPageId,
  );
  if (customProductPageId) {
    // AppsFlyer's dedicated Apple CPP field ensures its redirect lands on the
    // same approved product-page variant as the direct privacy-safe fallback.
    url.searchParams.set("af_ios_store_cpp", customProductPageId);
  }
  url.searchParams.set("deep_link_value", "web_attribution");
  url.searchParams.set("deep_link_sub1", payload.first_page);
  url.searchParams.set("deep_link_sub2", payload.download_page);
  url.searchParams.set("deep_link_sub3", payload.cta);
  url.searchParams.set("deep_link_sub4", payload.original_source);
  url.searchParams.set("deep_link_sub5", payload.campaign);
  url.searchParams.set("deep_link_sub6", payload.web_click_id);
  if (payload.web_posthog_id) {
    url.searchParams.set("deep_link_sub7", payload.web_posthog_id);
  }
  if (payload.web_session_id) {
    url.searchParams.set("deep_link_sub8", payload.web_session_id);
  }
  if (payload.medium) url.searchParams.set("deep_link_sub9", payload.medium);
  url.searchParams.set("deep_link_sub10", payload.clicked_at);

  const preserved = runtime.preservedParams ??
    preservedAcquisitionParams(currentUrl);
  for (const key of PRESERVED_QUERY_KEYS) {
    const value = clean(preserved[key], 300);
    if (value) url.searchParams.set(key, value);
  }

  return { href: url.toString(), payload, landingTest: landing.assignment };
}

type PageViewLinkRuntime = BuildRuntime & {
  /** PostHog page view id; null before the SDK loads or when it is blocked. */
  pageViewId?: string | null;
  /** Current path; defaults to `window.location.pathname`. */
  path?: string;
};

type PageViewLinkEntry = { pageViewId: string | null; link: WebAttributionLink };

const pageViewLinks = new Map<string, PageViewLinkEntry>();

function currentPageViewId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const id = window.posthog?.getPageViewId?.();
    return typeof id === "string" && id ? id : null;
  } catch {
    return null;
  }
}

/**
 * One attribution link per page view and placement. A QR that remounts (the
 * Body Visualizer result re-renders ~4.6 times per page) keeps the same
 * `web_click_id`, so the app joins the ID the visitor actually scanned and the
 * shown event fires once instead of once per mount (2026-11 PostHog volume
 * cut). An id first built before the SDK loaded carries over to the page view
 * id; a later page view of the same path gets a new link.
 */
export function getPageViewAttributionLink(
  options: BuildOptions,
  runtime: PageViewLinkRuntime = {},
): WebAttributionLink {
  const path = runtime.path ??
    (typeof window !== "undefined" ? window.location.pathname : "/");
  const pageViewId = runtime.pageViewId === undefined
    ? currentPageViewId()
    : runtime.pageViewId;
  const key = [
    path,
    options.campaign,
    options.cta,
    options.customProductPageId ?? "",
  ].join("|");
  const cached = pageViewLinks.get(key);
  const samePageView = cached &&
    (cached.pageViewId === null || pageViewId === null ||
      cached.pageViewId === pageViewId);

  if (cached && samePageView) {
    if (cached.pageViewId === null && pageViewId) {
      cached.pageViewId = pageViewId;
    }
    const clickId = cached.link.payload?.web_click_id;
    if (clickId && !cached.link.payload?.web_posthog_id) {
      // The SDK may have loaded since the first mount: add its anonymous id
      // (used to merge the web visitor into the app person), same click id.
      const refreshed = buildWebAttributionLink(options, {
        ...runtime,
        randomUUID: () => clickId,
      });
      if (refreshed.payload?.web_posthog_id) cached.link = refreshed;
    }
    return cached.link;
  }

  const link = buildWebAttributionLink(options, runtime);
  pageViewLinks.set(key, { pageViewId, link });
  return link;
}

export function isGainFrameDownloadUrl(href: string): boolean {
  try {
    const url = new URL(href, "https://gainframe.app");
    return (
      (url.hostname === "apps.apple.com" &&
        url.pathname.includes("6759252082")) ||
      (url.hostname === "gainframe.onelink.me" &&
        url.pathname.startsWith("/WufP")) ||
      (url.hostname === "go.gainframe.app" && url.pathname.startsWith("/WufP"))
    );
  } catch {
    return false;
  }
}
