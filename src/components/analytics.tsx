"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { metrikaId } from "@/config/site";
import { pageView, readChoice, rememberEntry, saveChoice, start } from "@/lib/metrika";

const OPEN = "open-cookie-settings";

export function CookieSettingsButton() {
  return <button type="button" className="cursor-pointer py-1.5 hover:text-white" onClick={() => window.dispatchEvent(new Event(OPEN))}>Настройки cookie</button>;
}

/** Без номера счётчика и юридической готовности не делает ничего. */
export function Analytics() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!metrikaId) return;
    rememberEntry();
    const choice = readChoice();
    if (choice === "granted") start();
    if (choice === null) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  useEffect(() => { if (metrikaId) pageView(); }, [path]);

  if (!open) return null;
  const choose = (v: "granted" | "denied") => { setOpen(false); saveChoice(v); };
  return (
    <section aria-label="Согласие на cookie" className="fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-50 rounded-3xl bg-white p-4 text-[15px] leading-snug text-shade shadow-2xl md:inset-x-auto md:right-6 md:bottom-6 md:w-[400px] md:p-6">
      <p>Можно включить Яндекс Метрику? Она использует cookie и помогает понять, какая реклама работает. <Link href="/soglasie/" className="underline underline-offset-2">Подробнее</Link></p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => choose("denied")} className="min-h-11 cursor-pointer rounded-full bg-line font-medium hover:bg-[#e8dfd8]">Не включать</button>
        <button type="button" onClick={() => choose("granted")} className="min-h-11 cursor-pointer rounded-full bg-shade font-medium text-white hover:bg-shade-2">Разрешить</button>
      </div>
    </section>
  );
}
