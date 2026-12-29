import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-clay px-6 pt-24 text-center text-white">
      <div><h1 className="h-big">Мяч ушёл в аут</h1><p className="mt-4 text-lg">Такой страницы нет.</p><Link href="/" className="mt-8 inline-flex min-h-13 items-center rounded-full bg-white px-7 font-medium text-shade">На главную</Link></div>
    </section>
  );
}
