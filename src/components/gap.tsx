import { isDraft } from "@/config/site";
import { rub } from "@/lib/contacts";

/** Пометка о недостающих данных. Видна только в черновике. */
export function Gap({ children }: { children: React.ReactNode }) {
  if (!isDraft) return null;
  return <span className="inline-block rounded-md border border-dashed border-current px-1.5 text-[0.85em] font-normal tracking-normal opacity-80">{children}</span>;
}

export function Price({ value }: { value: number | null }) {
  return value === null ? <Gap>цена, ₽</Gap> : <span className="whitespace-nowrap tabular-nums">{rub(value)}</span>;
}

/** Место под реальное фото. В рабочей сборке не показывается. */
export function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  if (!isDraft) return null;
  return (
    <div className={`grid place-items-center rounded-card border-2 border-dashed border-clay/40 bg-line p-6 text-center text-[15px] text-clay-deep ${className}`}>
      <span className="max-w-56">{label}</span>
    </div>
  );
}
