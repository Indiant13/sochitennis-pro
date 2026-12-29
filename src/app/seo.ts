import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Faq } from "@/config/pages";

export function meta(path: string, title: string, description: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "SochiTennis.pro", locale: "ru_RU", type: "website", images: [{ url: "/img/og.jpg", width: 1200, height: 630 }] },
  };
}

/** В разметку попадают только заполненные данные. */
export function businessLd() {
  const { contacts: c, court, prices: p } = site;
  const offer = (name: string, price: number | null) => (price ? [{ "@type": "Offer", name, price, priceCurrency: "RUB" }] : []);
  const offers = [...offer("Индивидуальная тренировка", p.individual), ...offer("Сплит-тренировка, за двоих", p.split)];
  return {
    "@context": "https://schema.org", "@type": "SportsActivityLocation", "@id": `${site.url}/#business`,
    name: "SochiTennis.pro", description: "Персональный тренер по большому теннису в Сочи", url: site.url, image: `${site.url}/img/og.jpg`,
    areaServed: { "@type": "City", name: "Сочи" },
    ...(c.phone && { telephone: c.phone }),
    ...(court.address && { address: { "@type": "PostalAddress", addressLocality: "Сочи", addressCountry: "RU", streetAddress: court.address.replace(/^г\. Сочи, /, "") } }),
    ...(court.mapUrl && { hasMap: court.mapUrl }),
    ...(offers.length && { makesOffer: offers }),
  };
}

export const faqLd = (items: Faq[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const crumbsLd = (name: string, path: string) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: "Главная", item: `${site.url}/` }, { "@type": "ListItem", position: 2, name, item: site.url + path }],
});
