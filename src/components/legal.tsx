import { isDraft, site } from "@/config/site";

export function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <div className="h-[72px] bg-clay-deep" />
      <article className="mx-auto max-w-[72ch] px-5 py-14 [&_a]:underline [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="text-[clamp(1.9rem,4.5vw,3rem)]">{title}</h1>
        {isDraft && <p className="rounded-2xl bg-line p-4 text-[15px]">Проект документа. Перед публикацией его нужно заполнить и показать юристу.</p>}
        {children}
      </article>
    </>
  );
}

export function Field({ k, label }: { k: keyof typeof site.operator; label: string }) {
  return <>{site.operator[k] ?? `[${label}]`}</>;
}
