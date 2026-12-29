/** Готовые размеры лежат в public/img: имя-ширина.avif и имя-ширина.webp. */
export function Picture({ name, widths, sizes, w, h, alt, className, priority }: {
  name: string; widths: number[]; sizes: string; w: number; h: number; alt: string; className?: string; priority?: boolean;
}) {
  const set = (ext: string) => widths.map((x) => `/img/${name}-${x}.${ext} ${x}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/img/${name}-${widths[widths.length - 1]}.webp`} srcSet={set("webp")} sizes={sizes} width={w} height={h} alt={alt}
        className={className} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
    </picture>
  );
}

/** Hero: на компьютере кадр сдвинут вправо от заголовка, для телефонов отдельный вертикальный кадр. */
export function HeroPicture() {
  const set = (n: string, ws: number[], ext: string) => ws.map((x) => `/img/${n}-${x}.${ext} ${x}w`).join(", ");
  const wide = [960, 1448], tall = [640, 828];
  return (
    <picture>
      <source media="(min-width: 768px)" type="image/avif" srcSet={set("serve", wide, "avif")} sizes="89vw" />
      <source media="(min-width: 768px)" type="image/webp" srcSet={set("serve", wide, "webp")} sizes="89vw" />
      <source type="image/avif" srcSet={set("serve-mob", tall, "avif")} sizes="100vw" />
      <img src="/img/serve-mob-828.webp" srcSet={set("serve-mob", tall, "webp")} sizes="100vw" width={828} height={1656} fetchPriority="high"
        alt="Теннисистка выполняет подачу на грунтовом корте" className="hero-img absolute inset-0 size-full object-cover object-bottom min-[480px]:max-md:left-auto min-[480px]:max-md:right-0 min-[480px]:max-md:w-[27rem] min-[480px]:max-md:[mask-image:linear-gradient(to_right,transparent,#000_45%)] md:left-auto md:right-0 md:w-[89%] md:object-[50%_12%] 2xl:w-[83%]" />
    </picture>
  );
}
