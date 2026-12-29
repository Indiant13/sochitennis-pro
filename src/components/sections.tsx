import type { Faq, Landing } from "@/config/pages";
import { site } from "@/config/site";
import { ContactButtons } from "./contact-buttons";
import { Gap, Price } from "./gap";
import { Picture } from "./picture";

export function FaqList({ items, title = "Частые вопросы" }: { items: Faq[]; title?: string }) {
  return (
    <section id="voprosy" className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.5fr]">
      <h2 className="h-big">{title}</h2>
      <div className="border-t border-shade/15">
        {items.map((f) => (
          <details key={f.q} className="border-b border-shade/15">
            <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-xl font-medium tracking-[-0.02em]">
              {f.q}<span aria-hidden="true" className="plus text-3xl leading-none font-light text-clay transition-transform">+</span>
            </summary>
            <p className="max-w-[62ch] pb-6 text-shade/80">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FinalCta({ place, message, title = "Напишите, когда вам удобно играть" }: { place: string; message?: string; title?: string }) {
  return (
    <section id="zapis" className="relative isolate overflow-hidden bg-clay-deep text-white">
      <Picture name="racket" widths={[800, 1400]} sizes="100vw" w={1400} h={1050} alt="" className="absolute inset-0 -z-10 size-full object-cover object-[55%_50%] md:left-auto md:right-0 md:w-[78%]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-clay-deep via-clay-deep/75 to-clay-deep/10 md:bg-gradient-to-r md:from-24% md:via-clay-deep/40 md:via-50% md:to-transparent" />
      <div className="wrap flex min-h-[640px] flex-col justify-end py-14 md:min-h-[600px] md:justify-center">
        <h2 className="h-big max-w-[13ch]">{title}</h2>
        <p className="mt-5 max-w-[42ch] text-lg">Ответит сам тренер. Подберём время на корте «Юность» и формат под вашу задачу.</p>
        <ContactButtons place={place} message={message} className="mt-8 max-w-[440px]" />
      </div>
    </section>
  );
}

export function PriceFacts({ kind, stacked }: { kind: "individual" | "split"; stacked?: boolean }) {
  const p = site.prices;
  return (
    <>
      <p className="text-[clamp(2.2rem,4vw,3.2rem)] leading-none font-medium tracking-[-0.04em]"><Price value={p[kind]} />{kind === "split" && <span className={`text-base font-normal tracking-normal ${stacked ? "mt-1.5 block" : "ml-2"}`}>с пары</span>}</p>
      <p className="mt-2.5 text-[15px]">
        {p.durationMin ? (p.durationMin === 60 ? "1 час" : `${p.durationMin} минут`) : <Gap>длительность</Gap>}
        {kind === "split" && p.split !== null && `, ${new Intl.NumberFormat("ru-RU").format(p.split / 2)} ₽ с человека`}
        {p.courtIncluded === true && ", корт включён"}
        {p.courtIncluded === false && ", аренда корта отдельно"}
        {p.courtIncluded === null && <> <Gap>включён ли корт</Gap></>}
      </p>
    </>
  );
}

export function FormatCard({ l, kind, image, title, text }: { l: Landing; kind: "individual" | "split"; image: string; title: string; text: string }) {
  return (
    <article className="relative isolate flex min-h-[620px] flex-col justify-between overflow-hidden rounded-card bg-clay text-white md:min-h-[680px]">
      <Picture name={image} widths={[600, 1200]} sizes="(min-width: 1024px) 50vw, 100vw" w={1200} h={1032} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-clay-deep/80 via-transparent to-clay-deep/50" />
      <div className="p-6 md:p-9">
        <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.035em]"><a href={`/${l.slug}/`} className="hover:underline hover:decoration-2 hover:underline-offset-8">{title}</a></h3>
        <p className="mt-3 max-w-[40ch]">{text}</p>
      </div>
      <div className="m-3 rounded-[22px] border border-white/25 bg-clay-deep/60 p-4 backdrop-blur-xl md:m-4 md:p-6">
        <PriceFacts kind={kind} />
        <ContactButtons place={`card_${kind}`} message={l.message} className="mt-5" />
      </div>
    </article>
  );
}
