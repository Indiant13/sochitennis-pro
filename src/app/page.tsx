import Link from "next/link";
import { homeFaq, landings } from "@/config/pages";
import { isDraft, site } from "@/config/site";
import { ContactButtons } from "@/components/contact-buttons";
import { Gap, PhotoSlot, Price } from "@/components/gap";
import { JsonLd } from "@/components/json-ld";
import { HeroPicture } from "@/components/picture";
import { FaqList, FinalCta, FormatCard } from "@/components/sections";
import { businessLd, faqLd, meta } from "./seo";

export const metadata = meta("/", "Тренер по теннису в Сочи: персональные тренировки | SochiTennis.pro",
  "Персональный тренер по большому теннису в Сочи, корт «Юность». Индивидуальные и сплит-тренировки, организация теннисных кэмпов. Запись в Telegram, WhatsApp, MAX и по телефону.");

const [individual, split, adults] = landings;

const goals = [
  { t: "Начать с нуля", d: "Хват, стойка, первые розыгрыши", href: `/${adults.slug}/` },
  { t: "Вернуться после перерыва", d: "Вспомнить удары и снова играть на счёт", href: `/${adults.slug}/` },
  { t: "Исправить подачу или удар", d: "Одна проблема, подробный разбор", href: `/${individual.slug}/` },
  { t: "Подготовиться к турниру", d: "Тактика, приём, важные розыгрыши", href: `/${individual.slug}/` },
  { t: "Играть вдвоём", d: "С партнёром, другом или ребёнком", href: `/${split.slug}/` },
];

const steps = [
  { t: "Вы пишете или звоните", d: "Два слова об опыте и цели, удобные дни. Новичку достаточно написать «хочу попробовать»." },
  { t: "Договариваемся о времени", d: "Выбираем формат, подтверждаем час на корте «Юность» и стоимость." },
  { t: "Играем", d: "Первое занятие показывает, что уже получается и над чем работать в первую очередь." },
  { t: "Составляем план", d: "Темы и частота под вашу цель. Продолжать или нет, решаете вы." },
];

export default function Home() {
  const { camps, court, reviews, tournaments, trainingPhotos } = site;
  const campRows: [string, string | null][] = [["Даты и длительность", camps.dates], ["Размер группы", camps.group], ["Что входит", camps.included], ["Стоимость", camps.price]];
  return (
    <>
      <JsonLd data={businessLd()} /><JsonLd data={faqLd(homeFaq)} />

      <section className="relative isolate overflow-hidden bg-clay-deep text-white">
        <HeroPicture />
        <div className="absolute inset-0 bg-gradient-to-b from-clay-deep/80 via-clay-deep/10 via-52% to-clay-deep/25 md:bg-gradient-to-r md:from-clay-deep md:from-12% md:via-clay-deep/15 md:via-44% md:to-transparent 2xl:from-18%" />
        <div className="wrap relative grid min-h-[max(calc(100svh-64px),clamp(780px,200vw,820px))] content-between gap-8 pt-24 pb-6 md:min-h-[min(100svh,900px)] md:grid-cols-[1fr_340px] md:content-stretch md:pt-32 md:pb-12">
          <div className="flex flex-col md:justify-between">
            <div>
              <p className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[15px]"><span aria-hidden="true" className="size-2 rounded-full bg-ball" />Сочи, корт «Юность»</p>
              <h1 className="mt-5 max-w-[16ch] text-[clamp(1.75rem,8.6vw,2.1rem)] md:text-[clamp(2.1rem,4.7vw,4.4rem)] leading-none">Профессиональные тренировки по&nbsp;большому теннису в&nbsp;Сочи</h1>
              <p className="mt-4 max-w-[40ch] md:max-w-[34ch] xl:max-w-[40ch] text-[clamp(1rem,4.36vw,1.0625rem)] leading-snug md:mt-5 md:text-xl">Учим играть с&nbsp;нуля, ставим технику, восстанавливаем после перерывов в&nbsp;игре, готовим к&nbsp;соревнованиям. Работаем с&nbsp;игроками NTRP&nbsp;1–6.</p>
            </div>
            <div className="mt-10 hidden md:block">
              <p className="mb-3 font-medium">Записаться на тренировку</p>
              <ContactButtons place="hero" className="max-w-[420px]" />
            </div>
          </div>

          <div className="grid content-end gap-3 md:content-end lg:content-between">
            <a href="#ceny" className="hidden rounded-card bg-white p-3 text-shade shadow-2xl shadow-clay-deep/40 lg:block">
              <img src="/img/igra-720.webp" alt="Игра на грунтовом корте в Сочи" width={720} height={432} loading="lazy" className="w-full rounded-[18px]" />
              <p className="mt-4 px-2 text-[1.6rem] leading-[1.12] font-medium tracking-[-0.035em]"><span className="text-shade/60">Индивидуальные и&nbsp;сплит&#8209;тренировки</span> у&nbsp;моря в&nbsp;самом центре Сочи</p>
              <span className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-line font-medium hover:bg-[#e8dfd8]">Сравнить форматы</span>
            </a>
            <div className="overflow-hidden rounded-card border border-white/25 bg-clay-deep/45 backdrop-blur-xl">
              <dl className="grid grid-cols-2 md:grid-cols-1">
                <div className="p-4 md:flex md:items-baseline md:justify-between md:p-5"><dt className="text-[15px]">Индивидуально</dt><dd className="text-2xl font-medium tracking-[-0.03em]"><Price value={site.prices.individual} /></dd></div>
                <div className="border-l border-white/20 p-4 md:flex md:items-baseline md:justify-between md:border-t md:border-l-0 md:p-5"><dt className="text-[15px]">Сплит, с пары</dt><dd className="text-2xl font-medium tracking-[-0.03em]"><Price value={site.prices.split} /></dd></div>
              </dl>
            </div>
            <a href="#ceny" className="flex min-h-14 items-center justify-center rounded-full bg-white text-lg font-medium text-shade md:hidden">Выбрать тренировку</a>
          </div>
        </div>
      </section>

      <section id="ceny" className="wrap py-20 md:py-28">
        <div className="mb-10 grid items-end gap-5 md:mb-14 lg:grid-cols-2">
          <h2 className="h-big max-w-[14ch]">Два формата и понятная цена</h2>
          <p className="max-w-[46ch] text-lg text-shade/75 lg:justify-self-end">Выберите формат занятий и напишите нам. Формат можно менять после любого занятия.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <FormatCard l={individual} kind="individual" image="one" title="Индивидуально" text="Один на один с тренером. Самый прямой путь к технике и совершенству в игре." />
          <FormatCard l={split} kind="split" image="two" title="Сплит вдвоём" text="Двое учеников и тренер." />
        </div>
      </section>

      <section className="bg-clay py-20 text-white md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="h-big">С чем можно прийти</h2>
          <ul className="border-t border-white/30">
            {goals.map((g) => (
              <li key={g.t} className="border-b border-white/30">
                <Link href={g.href} className="group grid gap-1 py-5 transition-[padding] hover:pl-3 md:grid-cols-[1.2fr_1fr] md:items-baseline md:gap-6">
                  <span className="text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight font-medium tracking-[-0.03em]">{g.t}</span>
                  <span className="text-white/90">{g.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kempy" className="wrap grid items-center gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <img src="/img/kiparisy-960.webp" alt="Кипарисы и небо над кортом «Юность» в Сочи" width={960} height={780} loading="lazy" className="aspect-[6/5] w-full rounded-card object-cover lg:aspect-square" />
        <div>
          <h2 className="h-big">Организация теннисных кэмпов</h2>
          <p className="mt-6 max-w-[48ch] text-lg">Приезжайте в&nbsp;Сочи компанией, клубом или семьёй. Соберём тренировки, корт и&nbsp;расписание в&nbsp;одну поездку: несколько дней тенниса на&nbsp;грунте, у&nbsp;моря.</p>
          {(isDraft || campRows.some(([, v]) => v)) && (
            <dl className="mt-8 border-t border-shade/15">
              {campRows.filter(([, v]) => v || isDraft).map(([t, v]) => (
                <div key={t} className="grid gap-1 border-b border-shade/15 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="text-shade/70">{t}</dt><dd className="font-medium">{v ?? <Gap>заполнить</Gap>}</dd>
                </div>
              ))}
            </dl>
          )}
          <ContactButtons place="camps" message="Здравствуйте! Хочу узнать про теннисный кэмп в Сочи." tone="light" className="mt-8 max-w-[440px]" />
        </div>
      </section>

      <section className="bg-shade py-20 text-white md:py-28">
        <div className="wrap">
          <h2 className="h-big max-w-[16ch]">От сообщения до первой игры</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t-2 border-clay pt-5">
                <span className="text-ball tabular-nums">{i + 1}</span>
                <h3 className="mt-2 text-2xl">{s.t}</h3>
                <p className="mt-3 text-white/75">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="kort" className="wrap py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <h2 className="h-big max-w-[12ch]">Тренируемся на корте «Юность» в Сочи</h2>
          <div className="self-end lg:justify-self-end">
            <p className="text-lg">{court.address ?? <Gap>точный адрес и как пройти</Gap>}</p>
            {court.mapUrl ? <a href={court.mapUrl} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-shade px-6 font-medium text-white hover:bg-shade-2">Открыть в Яндекс Картах</a> : isDraft && <p className="mt-3"><Gap>ссылка на корт в Яндекс Картах</Gap></p>}
          </div>
        </div>
        {[...court.photos, ...trainingPhotos].length > 0
          ? <div className="mt-10 grid auto-rows-[340px] gap-4 md:grid-cols-3 md:auto-rows-[480px]">{[...court.photos, ...trainingPhotos].slice(0, 5).map((p, i) => <img key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" className={`size-full rounded-card object-cover object-[50%_43%] ${i === 0 ? "md:col-span-2" : ""}`} />)}{isDraft && !trainingPhotos.length && <PhotoSlot label="Тренировка с учеником" className="min-h-72" />}</div>
          : isDraft && <div className="mt-10 grid gap-4 md:grid-cols-3"><PhotoSlot label="Общий вид корта «Юность»" className="min-h-72 md:col-span-2" /><PhotoSlot label="Тренировка с учеником" className="min-h-72" /></div>}
      </section>

      {(isDraft || reviews.length > 0 || tournaments.length > 0) && (
        <section id="otzyvy" className="bg-line py-20 md:py-28">
          <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr]">
            {(isDraft || reviews.length > 0) && <div>
              <h2 className="h-big">Отзывы учеников</h2>
              <div className="mt-8 grid gap-4">
                {reviews.map((r) => (
                  <figure key={r.text} className="rounded-card bg-white p-6 md:p-8">
                    <blockquote className="text-xl leading-snug tracking-[-0.015em]">{r.text}</blockquote>
                    <figcaption className="mt-5 text-[15px] text-shade/70">{r.author}{r.detail && `, ${r.detail}`}{r.sourceUrl && <> · <a href={r.sourceUrl} target="_blank" rel="noopener nofollow" className="underline">источник</a></>}</figcaption>
                  </figure>
                ))}
                {!reviews.length && <PhotoSlot label="Реальные отзывы с именем и согласием автора" className="min-h-48 bg-white" />}
              </div>
            </div>}
            {(isDraft || tournaments.length > 0) && <div>
              <h2 className="h-big">Турниры</h2>
              <ul className="mt-8 border-t border-shade/15">
                {tournaments.map((t) => <li key={t.title + t.date} className="border-b border-shade/15 py-4"><p className="text-xl font-medium">{t.url ? <a href={t.url} target="_blank" rel="noopener" className="underline">{t.title}</a> : t.title}</p><p className="text-shade/70">{t.date}{t.result && `, ${t.result}`}</p></li>)}
              </ul>
              {!tournaments.length && <PhotoSlot label="Название, дата и результат тренера или учеников" className="mt-4 min-h-48 bg-white" />}
            </div>}
          </div>
        </section>
      )}

      <FaqList items={homeFaq} title="Перед первым занятием" />
      <FinalCta place="final" />
    </>
  );
}
