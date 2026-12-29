import Link from "next/link";
import { notFound } from "next/navigation";
import { landings } from "@/config/pages";
import { ContactButtons } from "@/components/contact-buttons";
import { JsonLd } from "@/components/json-ld";
import { Picture } from "@/components/picture";
import { FaqList, FinalCta, PriceFacts } from "@/components/sections";
import { businessLd, crumbsLd, faqLd, meta } from "../seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => landings.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  return l ? meta(`/${l.slug}/`, l.title, l.description) : {};
}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) notFound();
  const kinds = l.priceKey === "both" ? (["individual", "split"] as const) : ([l.priceKey] as const);
  return (
    <>
      <JsonLd data={businessLd()} /><JsonLd data={crumbsLd(l.nav, `/${l.slug}/`)} /><JsonLd data={faqLd(l.faq)} />

      <section className="relative isolate overflow-hidden bg-clay-deep text-white">
        <Picture name={l.image} widths={l.image === "racket" ? [800, 1400] : [600, 1200]} sizes="100vw" w={1200} h={1032} alt="" priority className="hero-img absolute inset-x-0 bottom-0 -z-10 h-[78%] w-full object-cover md:left-auto md:h-full md:w-[78%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-clay-deep from-24% via-clay-deep/35 via-50% to-clay-deep/40 md:bg-gradient-to-r md:from-clay-deep md:from-24% md:via-clay-deep/45 md:via-55% md:to-transparent" />
        <div className="wrap flex min-h-[calc(100svh-64px)] flex-col justify-between gap-8 pt-24 pb-6 md:min-h-[min(100svh,820px)] md:pt-32 md:pb-12">
          <div>
            <nav aria-label="Хлебные крошки" className="text-[15px]"><Link href="/" className="underline underline-offset-4">Тренер по теннису в Сочи</Link></nav>
            <h1 className="mt-5 max-w-[15ch] text-[clamp(2.3rem,5.2vw,4.7rem)] leading-none">{l.h1.replace(" в Сочи", "\u00a0в\u00a0Сочи")}</h1>
            <p className="mt-5 max-w-[42ch] text-lg leading-snug md:text-xl">{l.lead}</p>
          </div>
          <div className="max-w-[560px] rounded-card border border-white/25 bg-clay-deep/60 p-5 backdrop-blur-xl md:p-6">
            <div className={`grid gap-5 ${kinds.length > 1 ? "grid-cols-2" : ""}`}>
              {kinds.map((k) => <div key={k}>{kinds.length > 1 && <p className="mb-2">{k === "individual" ? "Индивидуально" : "Сплит вдвоём"}</p>}<PriceFacts kind={k} stacked={kinds.length > 1} /></div>)}
            </div>
            <ContactButtons place={`${l.slug}_hero`} message={l.message} className="mt-5" />
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="h-big max-w-[16ch]">{l.forWhom.title}</h2>
        <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {l.forWhom.items.map((x) => <li key={x.t} className="border-t-2 border-clay pt-5"><h3 className="text-2xl">{x.t}</h3><p className="mt-2 max-w-[46ch] text-shade/75">{x.d}</p></li>)}
        </ul>
      </section>

      <section className="bg-shade py-20 text-white md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div><h2 className="h-big">{l.program.title}</h2><p className="mt-5 max-w-[36ch] text-lg text-white/75">{l.program.intro}</p></div>
          <ol className="border-t border-white/20">
            {l.program.items.map((x, i) => (
              <li key={x.t} className="grid grid-cols-[2.5rem_1fr] border-b border-white/20 py-6"><span className="pt-0.5 text-ball tabular-nums">{i + 1}</span><div><h3 className="text-2xl">{x.t}</h3><p className="mt-2 text-white/75">{x.d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList items={l.faq} />

      <section className="wrap pb-20 md:pb-28">
        <h2 className="text-3xl">Другие тренировки</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {landings.filter((x) => x !== l).map((x) => <Link key={x.slug} href={`/${x.slug}/`} className="rounded-card bg-line p-6 hover:bg-[#e8dfd8] md:p-8"><h3 className="text-2xl">{x.h1}</h3><p className="mt-3 text-shade/75">{x.lead}</p></Link>)}
        </div>
      </section>

      <FinalCta place={`${l.slug}_final`} message={l.message} />
    </>
  );
}
