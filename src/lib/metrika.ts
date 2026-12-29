/**
 * Яндекс Метрика. До согласия посетителя не загружается ничего и ничего не сохраняется:
 * адрес входа с UTM-метками живёт только в памяти открытой вкладки.
 */
import { metrikaId } from "@/config/site";
import type { Channel } from "./contacts";

type Ym = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
declare global { interface Window { ym?: Ym } }

const KEY = "cookie-choice";
const YEAR = 365 * 24 * 60 * 60 * 1000;
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

let entry: { url: string; referrer: string; title: string } | null = null;
let lastUrl = "";
let started = false;

export type Choice = "granted" | "denied" | null;

export function readChoice(): Choice {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return saved && Date.now() - saved.at < YEAR ? saved.value : null;
  } catch { return null; }
}

export function saveChoice(value: "granted" | "denied") {
  try { localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() })); } catch { /* хранилище недоступно */ }
  if (value === "granted") return start();
  if (!started) return;
  // Отзыв согласия: удаляем cookie Метрики и перезагружаем страницу без счётчика.
  const root = location.hostname.split(".").slice(-2).join(".");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ym")) for (const d of ["", `;domain=.${root}`, `;domain=${location.hostname}`]) document.cookie = `${name}=;path=/;max-age=0${d}`;
  }
  try { Object.keys(localStorage).filter((k) => k.startsWith("_ym")).forEach((k) => localStorage.removeItem(k)); } catch { /* пусто */ }
  location.reload();
}

/** Запоминает первую страницу визита, чтобы источник рекламы не потерялся до согласия. */
export function rememberEntry() {
  entry ??= { url: location.href, referrer: document.referrer, title: document.title };
}

export function start() {
  if (!metrikaId || started) return;
  started = true;
  rememberEntry();
  const ym: Ym = (...args) => { (ym.a ??= []).push(args); };
  ym.l = Date.now();
  window.ym = ym;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.append(s);
  ym(metrikaId, "init", { defer: true, clickmap: false, trackLinks: true, accurateTrackBounce: true, webvisor: false });
  hit(entry!.url, entry!.referrer, entry!.title);
  if (location.href.split("#")[0] !== lastUrl) hit(location.href, lastUrl);
}

function hit(url: string, referer: string, title = document.title) {
  lastUrl = url.split("#")[0];
  window.ym?.(metrikaId, "hit", url, { referer, title });
}

export function pageView() {
  if (started && location.href.split("#")[0] !== lastUrl) hit(location.href, lastUrl);
}

/** Цели: click_telegram, click_whatsapp, click_max, click_phone. */
export function contactGoal(channel: Channel, place: string) {
  if (!started) return;
  const query = new URL(entry!.url).searchParams;
  const utm = Object.fromEntries(UTM.filter((k) => query.has(k)).map((k) => [k, query.get(k)]));
  window.ym?.(metrikaId, "reachGoal", `click_${channel}`, { place, page: location.pathname, ...utm });
}
