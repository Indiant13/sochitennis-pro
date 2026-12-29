/**
 * Все факты о занятиях хранятся здесь.
 * null или пустой список = данных ещё нет. В черновике на их месте видна пометка,
 * в рабочей сборке необязательный блок скрывается, а обязательный останавливает сборку.
 */

export type Photo = { src: string; alt: string; width: number; height: number };
export type Review = { text: string; author: string; detail?: string; sourceUrl?: string };
export type Tournament = { title: string; date: string; result?: string; url?: string };

type SiteConfig = {
  url: string;
  /** Теннисные кэмпы: короткие строки, например dates: "5 дней, с апреля по октябрь" */
  camps: { dates: string | null; group: string | null; included: string | null; price: string | null };
  contacts: {
    /** Имя пользователя без @ */ telegram: string | null;
    /** Только цифры, например 79181234567 */ whatsapp: string | null;
    /** Полная ссылка из приложения MAX: Профиль → Поделиться */ max: string | null;
    /** В формате +79181234567 */ phone: string | null;
  };
  court: { address: string | null; mapUrl: string | null; photos: Photo[] };
  /** Цена в рублях за одно занятие. split: цена за двоих, за человека считается сама */
  prices: { individual: number | null; split: number | null; durationMin: number | null; courtIncluded: boolean | null };
  trainingPhotos: Photo[];
  reviews: Review[];
  tournaments: Tournament[];
  operator: {
    /** Например: Индивидуальный предприниматель Фамилия Имя Отчество */ name: string | null;
    inn: string | null;
    email: string | null;
    address: string | null;
    /** Дата, с которой действует политика, например «1 февраля 2027 года» */ policyDate: string | null;
  };
};

export const site: SiteConfig = {
  url: "https://sochitennis.pro",
  camps: { dates: null, group: null, included: null, price: null },
  contacts: { telegram: "toxatennis", whatsapp: "79529774455", max: null, phone: "+79529774455" },
  court: { address: "г. Сочи, ул. Виноградная, 33А", mapUrl: "https://yandex.ru/maps/-/CXx0eR8C", photos: [{ src: "/img/kort-960.webp", alt: "Грунтовый корт «Юность» в Сочи среди кипарисов", width: 960, height: 1280 }] },
  prices: { individual: 4000, split: 5000, durationMin: 60, courtIncluded: true },
  trainingPhotos: [{ src: "/img/igra-kort-720.webp", alt: "Игра на грунтовом корте в Сочи", width: 720, height: 864 }],
  reviews: [],
  tournaments: [],
  operator: { name: null, inn: null, email: null, address: null, policyDate: null },
};

/** Чего не хватает для рабочей сборки. */
export function missingRequired(s: SiteConfig = site): string[] {
  const list: [unknown, string][] = [
    [s.contacts.telegram, "contacts.telegram: имя пользователя Telegram"],
    [s.contacts.whatsapp, "contacts.whatsapp: номер WhatsApp"],
    [s.contacts.max, "contacts.max: ссылка на профиль или чат MAX"],
    [s.contacts.phone, "contacts.phone: телефон"],
    [s.court.address, "court.address: адрес корта «Юность»"],
    [s.prices.individual, "prices.individual: цена индивидуальной тренировки"],
    [s.prices.split, "prices.split: цена сплита за двоих"],
    [s.prices.durationMin, "prices.durationMin: длительность занятия"],
    [s.operator.name, "operator.name: ИП, самозанятый или организация"],
    [s.operator.inn, "operator.inn: ИНН"],
    [s.operator.email, "operator.email: почта для обращений о данных"],
    [s.operator.address, "operator.address: адрес для обращений"],
    [s.operator.policyDate, "operator.policyDate: дата политики"],
  ];
  return list.filter(([v]) => v === null || v === "").map(([, name]) => name);
}

export const isDraft = process.env.NEXT_PUBLIC_SITE_MODE !== "production";

/** Метрика возможна только при трёх условиях сразу: номер, реквизиты, юридическая готовность. */
const { name, inn, email, address, policyDate } = site.operator;
export const metrikaId =
  process.env.NEXT_PUBLIC_LEGAL_READY === "true" && name && inn && email && address && policyDate && /^\d+$/.test(process.env.NEXT_PUBLIC_METRIKA_ID ?? "")
    ? Number(process.env.NEXT_PUBLIC_METRIKA_ID)
    : null;
