import type { Channel } from "@/lib/contacts";

const paths: Record<Channel, React.ReactNode> = {
  telegram: <path fill="currentColor" d="M21.6 3.2 2.9 10.5c-1.1.4-1 1.9.1 2.3l4.6 1.5 1.8 5.5c.3.9 1.4 1.1 2 .4l2.5-2.6 4.7 3.5c.8.6 1.9.1 2.1-.8l3.2-15.4c.2-1.2-1-2.1-2.3-1.7ZM9.6 14.4l8.6-7.6-6.9 8.6-.3 2.9-1.4-3.9Z" />,
  whatsapp: <><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" d="M3.2 20.8 4.5 16A9 9 0 1 1 8 19.5l-4.8 1.3Z" /><path fill="currentColor" d="M8.9 7.4c.3-.3.9-.3 1.1.2l.7 1.6c.1.3 0 .6-.2.8l-.6.7c.7 1.5 1.8 2.6 3.4 3.3l.7-.8c.2-.2.5-.3.8-.2l1.6.8c.4.2.5.7.3 1.1-.5 1-1.5 1.5-2.6 1.3-3.2-.6-5.7-3-6.3-6.2-.2-1 .3-2 1.1-2.6Z" /></>,
  max: <path fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" d="M12.3 4.2a7.9 7.9 0 1 1-3.6 14.9c-1 .9-2.3 1.5-3.7 1.4-.7-2.4-.8-5.4-.7-8.3a8 8 0 0 1 8-8Z" />,
  phone: <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" d="M5 3.5h3.3l1.7 4.3-2.2 1.7a13 13 0 0 0 6.7 6.7l1.7-2.2 4.3 1.7V19a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5Z" />,
};

export function ChannelIcon({ channel, className = "size-5" }: { channel: Channel; className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>{paths[channel]}</svg>;
}
