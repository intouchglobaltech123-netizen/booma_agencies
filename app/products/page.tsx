import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { products } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Cement, bricks, steel, jallis and pipes: the Booma Agencies construction materials collection.',
};

// "Dark showroom": each product presented like an exhibit on a plinth under a soft spotlight.
const plinthHeights = ['h-12 sm:h-[70px]', 'h-16 sm:h-[95px]', 'h-[84px] sm:h-[125px]', 'h-16 sm:h-[95px]', 'h-12 sm:h-[70px]'];

export default function Products() {
  return (
    <div className="bg-carbon text-white">
      <section className="bg-[radial-gradient(ellipse_70%_60%_at_50%_0,#1A4690,transparent_70%)] pb-16 pt-32 text-center">
        <div className="wrap">
          <p className="label text-[#E2B654]">The collection</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-none lg:text-7xl">Five <span className="text-orange">essentials.</span></h1>
          <p className="mx-auto mt-3 text-lg text-white/90">Every material a structure needs, from foundation to finish.</p>
          <ul className="mx-auto mt-8 grid max-w-[980px] grid-cols-5 items-end gap-2 sm:mt-14 sm:gap-6">
            {products.map((p, i) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="group relative flex flex-col items-center transition-transform duration-300 hover:-translate-y-2.5">
                  <span aria-hidden className="pointer-events-none absolute -top-5 left-1/2 h-[150%] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_40%_45%_at_50%_40%,rgba(201,152,47,.25),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <Photo src={`/images/${p.slug}-thumb.webp`} alt={p.name} texture={p.texture} className={`float-slow w-full rounded-[10px] sm:w-[72%] sm:rounded-2xl shadow-[0_24px_30px_-18px_#000] outline outline-2 outline-offset-4 outline-transparent transition-[outline-color,box-shadow] duration-300 group-hover:shadow-[0_30px_40px_-18px_#000,0_0_40px_-6px_rgba(201,152,47,.5)] group-hover:outline-[#E2B654] ${plinthHeights[i]}`} style={{ animationDelay: `-${i}s` }} />
                  <span aria-hidden className="mt-3.5 h-[18px] w-[70%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.7)_0%,rgba(0,0,0,.25)_45%,transparent_72%)] transition duration-300 group-hover:scale-x-[.85] group-hover:bg-[radial-gradient(ellipse_at_center,rgba(201,152,47,.5)_0%,rgba(201,152,47,.15)_45%,transparent_72%)]" />
                  <span className="mt-2 font-label text-[10px] text-[#E2B654] sm:mt-3.5 sm:text-xs">{p.no}</span>
                  <span className="font-head text-[11.5px] font-bold text-white sm:text-[17px] [text-shadow:0_2px_10px_rgba(0,0,0,.6)] group-hover:text-orange">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {products.map((p, i) => (
        <section key={p.slug} id={p.slug} className={`group scroll-mt-20 py-2.5 sm:border-t sm:border-white/5 sm:py-20 lg:py-28 ${i % 2 === 0 ? 'sm:bg-gradient-to-b sm:from-[#0A2756] sm:to-carbon' : ''}`}>
          <div className="wrap grid items-center gap-10 max-sm:mx-4 max-sm:gap-0 max-sm:relative max-sm:rounded-[26px] max-sm:border max-sm:border-orange/30 max-sm:bg-gradient-to-br max-sm:from-[#0F3C84] max-sm:to-[#08214A] max-sm:!p-2.5 max-sm:shadow-[0_30px_50px_-30px_#000] lg:grid-cols-2 lg:gap-20">
            <div className={`relative flex flex-col items-center pt-10 max-sm:overflow-hidden max-sm:rounded-[18px] max-sm:pt-0 ${i % 2 ? 'lg:order-2' : ''}`}>
              <span aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent from-45% to-carbon/80 sm:hidden" />
              <div aria-hidden className="pointer-events-none absolute -top-10 max-sm:hidden left-1/2 h-[130%] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_45%_55%_at_50%_30%,rgba(255,255,255,.12),transparent_70%)]" />
              <Photo src={`/images/${p.slug}.webp`} alt={`${p.name} supplied by Booma Agencies`} texture={p.texture} caption={p.name.toLowerCase()} className="relative aspect-square w-3/5 rounded-2xl max-sm:aspect-[4/3] max-sm:w-full max-sm:rounded-[18px] max-sm:shadow-none shadow-[0_30px_40px_-20px_#000] transition-[transform,box-shadow] duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_40px_60px_-24px_#000,0_0_60px_-10px_rgba(201,152,47,.4)]" />
              <span aria-hidden className="relative mt-6 h-[34px] max-sm:hidden w-[62%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.8)_0%,rgba(201,152,47,.15)_50%,transparent_72%)]" />
            </div>
            <div className="max-sm:px-1.5 max-sm:pb-1.5 max-sm:pt-3.5">
              <span className="font-label text-6xl leading-none text-[#E2B654] max-sm:absolute max-sm:left-5 max-sm:top-5 max-sm:z-20 max-sm:rounded-full max-sm:border max-sm:border-orange/50 max-sm:bg-carbon/70 max-sm:px-2.5 max-sm:py-1 max-sm:text-xs max-sm:backdrop-blur">{p.no}</span>
              <h2 className="mb-2.5 mt-2 text-4xl font-extrabold uppercase leading-none max-sm:mb-1 max-sm:mt-0 max-sm:flex max-sm:items-center max-sm:gap-2.5 max-sm:text-[28px] lg:text-5xl">{p.name}<span aria-hidden className="h-[1.5px] flex-1 bg-gradient-to-r from-orange to-transparent sm:hidden" /></h2>
              <p className="mb-2.5 font-head text-lg font-semibold max-sm:text-[14.5px] max-sm:text-[#E2B654]">{p.line}</p>
              <p className="max-w-md text-[17px] text-white/85">{p.intro}</p>
              <p className="label mt-6 text-[#E2B654] max-sm:hidden">Common applications</p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {p.applications.map((a) => <li key={a} className="rounded-full border border-white/30 bg-white/5 px-3.5 py-1.5 text-sm text-white transition-colors max-sm:inline-flex max-sm:items-center max-sm:gap-1.5 max-sm:border-white/15 max-sm:px-2.5 max-sm:text-xs max-sm:before:h-[5px] max-sm:before:w-[5px] max-sm:before:rounded-full max-sm:before:bg-orange max-sm:before:content-[''] hover:border-orange hover:bg-orange hover:text-carbon">{a}</li>)}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                <Link href={`/contact/?product=${p.slug}#enquiry`} className="btn-primary justify-center whitespace-nowrap max-sm:rounded-xl max-sm:px-3 max-sm:text-[14px]">Get a Quote →</Link>
                <Link href={`/products/${p.slug}/`} className="btn-line-light justify-center whitespace-nowrap max-sm:rounded-xl max-sm:px-3 max-sm:text-[14px]">View details</Link>
              </div>
            </div>
          </div>
        </section>
      ))}

    </div>
  );
}
