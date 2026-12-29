"use client";

/** Меню на <details>: открывается и без JavaScript, закрывается после выбора пункта. */
export function MobileMenu({ items }: { items: [href: string, text: string][] }) {
  return (
    <details className="xl:hidden">
      <summary className="glass flex min-h-11 items-center rounded-full px-5 text-[15px]">Меню</summary>
      <nav aria-label="Меню" className="absolute inset-x-3 top-[72px] grid md:left-auto md:w-80 rounded-card bg-white p-3 text-shade shadow-2xl">
        {items.map(([href, t]) => (
          <a key={href} href={href} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className="rounded-2xl px-4 py-3 text-lg active:bg-line">{t}</a>
        ))}
      </nav>
    </details>
  );
}
