import { site } from "@/config/site";

export type Channel = "telegram" | "whatsapp" | "max" | "phone";

/** Порядок кнопок на всём сайте. */
export const channels: Channel[] = ["telegram", "whatsapp", "max", "phone"];
export const channelName: Record<Channel, string> = { telegram: "Telegram", whatsapp: "WhatsApp", max: "MAX", phone: "Позвонить" };
export const DEFAULT_MESSAGE = "Здравствуйте! Хочу записаться на тренировку по теннису.";

export function channelHref(channel: Channel, message = DEFAULT_MESSAGE): string | null {
  const c = site.contacts;
  const text = encodeURIComponent(message);
  switch (channel) {
    case "telegram": return c.telegram && `https://t.me/${c.telegram.replace(/^@/, "")}?text=${text}`;
    case "whatsapp": return c.whatsapp && `https://wa.me/${c.whatsapp.replace(/\D/g, "")}?text=${text}`;
    case "max": return c.max;
    case "phone": return c.phone && `tel:${c.phone.replace(/[^\d+]/g, "")}`;
  }
}

export function formatPhone(phone: string): string {
  const m = phone.replace(/\D/g, "").match(/^[78](\d{3})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+7 ${m[1]} ${m[2]}-${m[3]}-${m[4]}` : phone;
}
export const rub = (n: number) => `${new Intl.NumberFormat("ru-RU").format(n)} ₽`;
