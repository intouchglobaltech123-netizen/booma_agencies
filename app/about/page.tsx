import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { products } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Booma Agencies brings cement, bricks, steel, jallis and pipes together in one destination in Pallipalayam, Namakkal.',
};

// TODO: founder name, photo (/public/images/founder.webp) and quote.
const founder = {
  name: 'Founder name',
  role: 'Founder, Booma Agencies',
  quote: 'We started Booma Agencies so builders could find every essential material in one place they trust.',
};
const values = [
  { t: 'Reliability', d: 'Materials and information you can depend on.' },
  { t: 'Transparency', d: 'Clear communication on products and quotes.' },
  { t: 'Quality', d: 'The right material for each requirement.' },
  { t: 'Partnership', d: 'Relationships beyond a single project.' },
];

export default function About() {
  return (
    <section className="bg-ivory pb-24 pt-28 lg:pt-32">
      <div className="wrap grid items-end gap-x-14 gap-y-5 ">
        <p className="label flex items-center gap-3.5 !text-[13px] text-orange"><span aria-hidden className="h-[1.5px] w-10 bg-orange" />About us</p>
        <h1 className="text-4xl font-extrabold leading-[1.05] lg:text-6xl">Every great structure begins<br className="hidden md:block" /> with the <span className="text-orange">right materials.</span></h1>
      </div>

      <div className="wrap">
        <figure className="relative mb-16 mt-10">
          <span aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[22px] border-[1.5px] border-orange/80" />
          <div className="relative overflow-hidden rounded-[20px] shadow-[0_40px_70px_-40px_rgba(7,30,68,.6)]">
            <Photo src="/images/warehouse.webp" alt="Construction materials stocked at Booma Agencies" texture="tx-warehouse" className="aspect-[16/10] md:aspect-[21/8]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent to-45%" />
          </div>
          <figcaption className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full bg-white/90 px-3.5 py-1.5 font-head text-[13px] font-semibold backdrop-blur">
            <span aria-hidden className="h-2 w-2 rounded-full bg-orange shadow-[0_0_0_4px_rgba(201,152,47,.2)]" />Cement · Bricks · Steel · Jallis · Pipes
          </figcaption>
          <div className="absolute right-4 top-4 hidden sm:flex items-center gap-2.5 rounded-[14px] bg-charcoal px-3.5 py-2.5 text-white shadow-[0_20px_40px_-20px_rgba(7,30,68,.8)]">
            <b className="font-head text-[28px] leading-none text-orange">5</b><span className="text-xs leading-tight text-white/80">essential materials<br />under one roof</span>
          </div>
        </figure>
      </div>

      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="border-t-2 border-orange pt-4">
            <p className="label text-orange">Vision</p>
            <p className="mt-2.5 font-head text-xl font-bold leading-snug lg:text-[23px]">To be the trusted single destination for construction materials in our region.</p>
          </div>
          <div className="border-t-2 border-orange pt-4">
            <p className="label text-orange">Mission</p>
            <p className="mt-2.5 font-head text-xl font-bold leading-snug lg:text-[23px]">To make sourcing construction materials simple, clear and dependable for every customer.</p>
          </div>
        </div>

        <p className="label mt-16 text-orange">Values</p>
        <ul className="mt-3.5 grid grid-cols-2 gap-2 sm:gap-3.5 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.t} className="rounded-[14px] border border-charcoal/10 bg-white p-3.5 sm:rounded-[18px] sm:p-5">
              <b className="mb-1.5 block font-head text-lg">{v.t}</b>
              <span className="text-[12.5px] text-charcoal/70 sm:text-base">{v.d}</span>
            </li>
          ))}
        </ul>

        <p className="label mt-16 text-orange">What we supply</p>
        <ul className="mt-3.5 grid grid-cols-5 gap-1.5 md:gap-3">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}/`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                <Photo src={`/images/${p.slug}-texture.webp`} alt={p.name} texture={p.texture} className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.08]" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-carbon/85 to-transparent to-55%" />
                <span className="absolute bottom-1.5 left-1.5 font-head text-[10.5px] font-bold text-white group-hover:text-orange sm:bottom-2.5 sm:left-3 sm:text-base">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="label mt-16 text-orange">How we work</p>
        <ol className="mt-3.5 grid gap-3.5 md:grid-cols-3">
          {[['Tell us your requirement', 'Product, quantity and delivery location.'], ['We recommend the right material', 'Matched to your stage of work.'], ['Get a clear quote', 'Itemised, with no surprises.']].map(([t, d], i) => (
            <li key={t} className="max-md:grid max-md:grid-cols-[52px_1fr] max-md:items-center max-md:gap-x-4 rounded-[20px] border border-charcoal/10 bg-white p-5 transition hover:-translate-y-[3px] hover:border-orange/60 hover:shadow-[0_24px_40px_-30px_rgba(7,30,68,.4)]">
              <span className="font-label text-sm text-orange max-md:row-span-2 max-md:grid max-md:h-[52px] max-md:w-[52px] max-md:place-items-center max-md:rounded-full max-md:bg-orange/10 max-md:text-base">0{i + 1}</span>
              <b className="mb-1 mt-2.5 block font-head text-[17px] max-md:mt-0">{t}</b>
              <p className="text-sm text-charcoal/65">{d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">
          <Photo src="/images/founder.webp" alt={founder.name} texture="tx-cement" className="h-[72px] w-[72px] flex-none rounded-full ring-2 ring-orange ring-offset-[3px] ring-offset-ivory" />
          <div>
            <p className="font-head text-lg font-semibold leading-relaxed">&ldquo;{founder.quote}&rdquo;</p>
            <p className="mt-1.5 font-bold">{founder.name} <span className="font-normal text-charcoal/60">· {founder.role}</span></p>
          </div>
        </div>

        <Link href="/contact/" className="group mt-14 inline-flex items-center gap-3 font-head text-lg font-bold">
          Start your project with us
          <span className="grid h-10 w-10 place-items-center rounded-full bg-charcoal text-white transition-colors group-hover:bg-orange group-hover:text-charcoal">→</span>
        </Link>
        <p className="mt-6 text-xs text-charcoal/50">Founder name, photo and quote are placeholders.</p>
      </div>
    </section>
  );
}
