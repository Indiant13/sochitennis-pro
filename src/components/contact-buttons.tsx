import { channelName, channels } from "@/lib/contacts";
import { ContactLink } from "./contact-link";
import { ChannelIcon } from "./icons";

/** Четыре способа связи. tone: на тёмном фоне, на белом фоне. */
export function ContactButtons({ place, message, tone = "dark", className = "" }: { place: string; message?: string; tone?: "dark" | "light"; className?: string }) {
  const rest = tone === "dark" ? "glass text-white hover:bg-white/30" : "bg-line text-shade hover:bg-[#e8dfd8]";
  const first = tone === "dark" ? "bg-white text-shade hover:bg-line" : "bg-shade text-white hover:bg-shade-2";
  return (
    <div className={`grid grid-cols-2 gap-2.5 ${className}`}>
      {channels.map((c, i) => (
        <ContactLink key={c} channel={c} place={place} message={message}
          className={`flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-full px-3 font-medium whitespace-nowrap transition-colors ${i === 0 ? first : rest}`}>
          <ChannelIcon channel={c} />{channelName[c]}
        </ContactLink>
      ))}
    </div>
  );
}
