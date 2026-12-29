import Link from "next/link";
import { isDraft, metrikaId, site } from "@/config/site";
import { landings } from "@/config/pages";
import { channelName, channels, formatPhone } from "@/lib/contacts";
import { ContactLink } from "./contact-link";
import { ChannelIcon } from "./icons";
import { CookieSettingsButton } from "./analytics";
import { MobileMenu } from "./mobile-menu";

export function Logo() {
  return (
    <Link href="/" aria-label="SochiTennis.pro, на главную" className="flex min-h-11 items-center text-xl font-semibold tracking-[-0.04em]">
      Sochi<span aria-hidden="true" className="mx-[3px] mt-1 size-[9px] rounded-full bg-ball" />Tennis<span className="font-normal opacity-75">.pro</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 -mb-[72px] bg-clay-deep/90 text-white backdrop-blur-xl">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Разделы" className="hidden gap-7 text-[15px] whitespace-nowrap xl:flex">
          {landings.map((l) => <Link key={l.slug} href={`/${l.slug}/`} className="py-2 hover:underline hover:underline-offset-8">{l.nav}</Link>)}
          <Link href="/#ceny" className="py-2 hover:underline hover:underline-offset-8">Цены</Link>
          <Link href="/#kempy" className="py-2 hover:underline hover:underline-offset-8">Кэмпы</Link>
          <Link href="/#kort" className="py-2 hover:underline hover:underline-offset-8">Корт</Link>
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex xl:ml-0">
          {channels.filter((c) => c !== "phone").map((c) => (
            <ContactLink key={c} channel={c} place="header" label={`Написать в ${channelName[c]}`} className="glass grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/30">
              <ChannelIcon channel={c} />
            </ContactLink>
          ))}
          <ContactLink channel="phone" place="header" className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-shade hover:bg-line">
            <ChannelIcon channel="phone" className="size-4" />{site.contacts.phone ? formatPhone(site.contacts.phone) : "Позвонить"}
          </ContactLink>
        </div>
        <MobileMenu items={[...landings.map((l): [string, string] => [`/${l.slug}/`, l.nav]), ["/#ceny", "Цены"], ["/#kempy", "Кэмпы"], ["/#kort", "Корт «Юность»"], ["/#voprosy", "Вопросы"]]} />
      </div>
    </header>
  );
}

/** Постоянная панель связи на телефонах. */
export function MobileBar() {
  return (
    <nav aria-label="Связаться с тренером" className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] text-shade md:hidden">
      <div className="grid grid-cols-4">
        {channels.map((c) => (
          <ContactLink key={c} channel={c} place="mobile_bar" className={`flex h-16 cursor-pointer flex-col items-center justify-center gap-1 text-[13px] font-medium ${c === "phone" ? "bg-clay text-white" : "active:bg-line"}`}>
            <ChannelIcon channel={c} className="size-6" />{channelName[c]}
          </ContactLink>
        ))}
      </div>
    </nav>
  );
}

export function Footer() {
  const o = site.operator;
  return (
    <footer className="bg-shade pt-14 pb-28 text-[15px] text-white/75 md:pb-12">
      <div className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="text-white"><Logo /><p className="mt-3 max-w-sm text-white/75">Персональный тренер по большому теннису. Сочи, корт «Юность».</p></div>
        <nav aria-label="Тренировки" className="grid content-start gap-1">
          {landings.map((l) => <Link key={l.slug} href={`/${l.slug}/`} className="py-1.5 hover:text-white">{l.nav}</Link>)}
          <Link href="/#kempy" className="py-1.5 hover:text-white">Теннисные кэмпы</Link>
        </nav>
        <nav aria-label="Документы" className="grid content-start justify-items-start gap-1">
          <Link href="/politika/" className="py-1.5 hover:text-white">Политика обработки данных</Link>
          <Link href="/soglasie/" className="py-1.5 hover:text-white">Согласие на cookie и статистику</Link>
          {metrikaId && <CookieSettingsButton />}
        </nav>
        {(isDraft || o.name) && <p className="border-t border-white/15 pt-6 text-sm md:col-span-3">{o.name ? `${o.name}, ИНН ${o.inn}` : "Черновик: здесь появятся реквизиты (ФИО или название, ИНН)."}</p>}
      </div>
    </footer>
  );
}
