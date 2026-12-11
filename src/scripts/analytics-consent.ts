import frameUrl from "./analytics-frame.html?url&no-inline";

const measurementId = "G-P8SYZSY0R9";
const storageKey = "portfolioAnalyticsConsent";
const noticeVersion = 3;
const lifetimeSeconds = 180 * 24 * 60 * 60;

type Choice = "accepted" | "rejected";
interface Preference {
  choice: Choice;
  version: number;
  date: number;
}

declare global {
  interface Window {
    dataLayer?: IArguments[];
  }
}

function readPreference(): Preference | null {
  try {
    const record = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (record?.version !== noticeVersion || !Number.isSafeInteger(record.date)) return null;
    if (record.choice !== "accepted" && record.choice !== "rejected") return null;
    const age = Date.now() - record.date;
    return age >= 0 && age < lifetimeSeconds * 1000 ? record : null;
  } catch {
    return null;
  }
}

function clearAnalyticsCookies() {
  // Both this integration and the original GA4 snippet use the root path.
  const names = ["_ga", `_ga_${measurementId.slice(2)}`];
  const visible = document.cookie.split(";").map(cookie => cookie.trim().split("=")[0]);
  const labels = location.hostname.split(".");
  for (const name of names.filter(name => visible.includes(name))) {
    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;
    for (let i = 0; i < labels.length; i++) {
      document.cookie = `${expired}; Domain=${labels.slice(i).join(".")}`;
    }
  }
}

function configureTag(tagWindow: Window) {
  function gtag(..._args: unknown[]) {
    // Google consumes Arguments objects, not Arrays.
    (tagWindow.dataLayer ??= []).push(arguments);
  }
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false,
    cookie_expires: lifetimeSeconds,
    cookie_update: false,
    cookie_domain: location.hostname,
    cookie_path: "/",
    // The portfolio has one page. Its query, fragment and referrer aren't needed.
    page_location: `${location.origin}/`,
    page_title: document.title,
    page_referrer: "",
  });
}

export function initAnalyticsConsent(panel: HTMLDialogElement) {
  const preferences = document.getElementById("privacy-preferences")!;
  const title = document.getElementById("consent-title")!;
  const statuses = panel.querySelectorAll<HTMLElement>("[data-consent-status]");
  let deadline = 0;
  let timer: number | undefined;
  let frame: HTMLIFrameElement | null = null;
  let phase: "idle" | "loadingFrame" | "frameReady" | "loadingTag" | "tagReady" | "active" = "idle";
  let saveError: "consent.saveError" | "consent.rejectError" | null = null;
  let openedFromFooter = false;
  let dismissed = location.hash === "#privacidade";

  // Also deny events while a background tab's expiration timer is throttled.
  const optOut = {
    configurable: true,
    get: () => Date.now() >= deadline,
  };
  Object.defineProperty(window, `ga-disable-${measurementId}`, optOut);

  function enableAnalytics() {
    if (phase === "idle") {
      // Enhanced measurement installs listeners in the tag's document. Give it
      // a blank document, with no portfolio links, search terms or interactions.
      frame = document.createElement("iframe");
      frame.className = "sr-only pointer-events-none";
      frame.tabIndex = -1;
      frame.setAttribute("aria-hidden", "true");
      frame.referrerPolicy = "no-referrer";
      phase = "loadingFrame";
      frame.addEventListener("load", () => {
        phase = "frameReady";
        refresh();
      }, { once: true });
      frame.src = frameUrl;
      document.body.append(frame);
    } else if (phase === "frameReady") {
      const tagWindow = frame!.contentWindow!;
      Object.defineProperty(tagWindow, `ga-disable-${measurementId}`, optOut);
      phase = "loadingTag";
      const script = tagWindow.document.createElement("script");
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.onload = () => {
        phase = "tagReady";
        refresh(); // Consent may have changed while the request was in flight.
      };
      script.onerror = () => {
        frame?.remove();
        frame = null;
        phase = "idle";
      };
      tagWindow.document.head.append(script);
    } else if (phase === "tagReady") {
      phase = "active";
      configureTag(frame!.contentWindow!);
    }
  }

  function showPanel(show: boolean) {
    if (show && !panel.open) {
      panel.showModal();
      title.focus({ preventScroll: true });
    } else if (!show && panel.open) {
      panel.close();
    }
    preferences.setAttribute("aria-expanded", String(show));
  }

  function dismiss() {
    dismissed = true;
    openedFromFooter = false;
    showPanel(false);
  }

  function refresh() {
    window.clearTimeout(timer);
    const record = saveError ? null : readPreference();
    const expires = record ? record.date + lifetimeSeconds * 1000 : 0;
    deadline = record?.choice === "accepted" ? expires : 0;
    if (deadline) enableAnalytics();
    else {
      // Some privacy settings block cookie access as well as localStorage.
      try { clearAnalyticsCookies(); } catch { /* The opt-out is already in effect. */ }
    }
    if (record) {
      dismissed = false;
      // Browser timers accept at most a signed 32-bit delay.
      timer = window.setTimeout(refresh, Math.min(expires - Date.now(), 2_147_483_647));
    }
    const status = saveError ?? (record ? `consent.${record.choice}` : null);
    statuses.forEach(element => { element.hidden = element.dataset.i18n !== status; });
    showPanel(openedFromFooter || (!record && !dismissed));
  }

  function choose(choice: Choice) {
    if (choice === "rejected") deadline = 0;
    const date = Date.now();
    try {
      localStorage.setItem(storageKey, JSON.stringify({ choice, version: noticeVersion, date }));
      const saved = readPreference();
      if (saved?.choice !== choice || saved.date !== date) throw new Error("Choice unavailable");
      saveError = null;
    } catch {
      deadline = 0;
      saveError = choice === "accepted" ? "consent.saveError" : "consent.rejectError";
      try { localStorage.removeItem(storageKey); } catch { /* Keep this tab blocked. */ }
    }
    openedFromFooter = false;
    dismissed = false;
    refresh();
  }

  preferences.hidden = false;
  preferences.addEventListener("click", () => {
    openedFromFooter = true;
    refresh();
  });
  document.getElementById("consent-dismiss")!.addEventListener("click", dismiss);
  panel.querySelector("a[href='#privacidade']")!.addEventListener("click", dismiss);
  panel.addEventListener("cancel", event => {
    event.preventDefault();
    dismiss();
  });
  panel.addEventListener("click", event => {
    if (event.target === panel) dismiss();
  });
  document.getElementById("consent-accept")!.addEventListener("click", () => choose("accepted"));
  document.getElementById("consent-reject")!.addEventListener("click", () => choose("rejected"));
  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) refresh();
  });
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  refresh();
}
