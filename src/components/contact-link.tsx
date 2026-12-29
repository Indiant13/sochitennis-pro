"use client";

import { channelHref, channelName, type Channel } from "@/lib/contacts";
import { contactGoal } from "@/lib/metrika";

type Props = { channel: Channel; place: string; message?: string; className?: string; label?: string; children: React.ReactNode };

/** Единственная точка выхода на контакт: здесь же отправляется цель в Метрику. */
export function ContactLink({ channel, place, message, className, label, children }: Props) {
  const href = channelHref(channel, message);
  if (!href) {
    return <span role="link" aria-disabled="true" title={`${channelName[channel]}: ссылка ещё не указана`} className={className}>{children}</span>;
  }
  const external = channel !== "phone" ? { target: "_blank", rel: "noopener" } : {};
  return <a href={href} aria-label={label} className={className} onClick={() => contactGoal(channel, place)} {...external}>{children}</a>;
}
