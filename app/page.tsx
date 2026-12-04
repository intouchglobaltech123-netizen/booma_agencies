import Link from 'next/link';
import Photo from '@/components/Photo';
import { Arrow } from '@/components/ui';
import { applications, products } from '@/lib/site';

// Build stages map each product to where it is used on site (RPC-style stage list)
const stages = [
  { n: '01', s: 'Foundation', p: 'Blue Metals · Cement' },
  { n: '02', s: 'Structure', p: 'Blue Metals · M Sand' },
  { n: '03', s: 'Walls', p: 'M Sand · Cement' },
  { n: '04', s: 'Finishing', p: 'P Sand · Cement' },
];

const appImg = ['app-residential', 'app-commercial', 'app-industrial', 'app-infrastructure'];
const stageImg = ['blue-metals', 'm-sand', 'cement', 'p-sand'];

const aboutCards = [
  { t: 'Based in Pallipalayam', d: '9A Chinna Veethi, Namakkal district.' },
  { t: 'Blue metal specialists', d: 'Blue metals, M sand, P sand and cement.' },
  { t: 'Foundation to finish', d: 'Materials for every stage of a build.' },
  { t: 'Simple enquiries', d: 'One enquiry, one clear quote.' },
];

function SecHead({ no, label, title, href, cta }: { no: string; label: string; title: React.ReactNode; href: string; cta: string }) {
  return (
    <div className="mb-11 grid items-end gap-x-10 gap-y-3.5 ">
      <p className="label flex items-center gap-3 text-charcoal/65">
        <span aria-hidden className="h-[1.5px] w-10 bg-orange" /><span className="text-orange">{no}</span> {label}
      </p>
      <h2 className="text-4xl font-extrabold leading-[1.02] lg:text-[56px]">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO: full-bleed photo */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-carbon text-white md:min-h-screen md:justify-center">
        <Photo src="/images/hero-materials.webp" alt="Blue metal stone, M sand, P sand and cement bags" texture="tx-arch-ind" priority className="absolute inset-0 hidden scale-[1.02] md:block" />
        {/* Phone hero: portrait image, shown full width at the bottom with the sky behind the text */}
        <div className="absolute inset-0 bg-[#032e60] md:hidden">
          <Photo src="/images/hero-mobile.webp" alt="Blue metal stone, M sand, P sand and cement bags" texture="tx-arch-ind" priority className="absolute inset-0 [&_img]:object-[center_70%]" />
        </div>
        <div aria-hidden className="absolute inset-0 max-md:bg-[linear-gradient(180deg,rgba(7,30,68,.96)_0%,rgba(7,30,68,.9)_42%,rgba(7,30,68,.55)_60%,rgba(7,30,68,.25)_74%,rgba(7,30,68,.92)_100%)] md:bg-[linear-gradient(90deg,rgba(7,30,68,.97)_0%,rgba(7,30,68,.9)_40%,rgba(7,30,68,.45)_70%,rgba(7,30,68,.15)),linear-gradient(0deg,rgba(7,30,68,.85),transparent_40%)]" />
        <div className="wrap relative z-10 w-full pb-6 pt-28 max-md:flex max-md:flex-1 max-md:flex-col [text-shadow:0_2px_18px_rgba(7,30,68,.6)] md:pb-40 md:pt-32">
          <p className="label flex items-center gap-3.5 whitespace-nowrap !text-[13px] text-orange max-sm:gap-2 max-sm:!text-[10.5px] max-sm:!tracking-[.12em]"><span aria-hidden className="h-[1.5px] w-10 flex-none bg-orange max-sm:w-5" />Blue Metals · M Sand · P Sand · Cement</p>
          <h1 className="my-[18px] max-w-[900px] text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-none tracking-[-.025em]">
            Everything you build with.<br /><span className="text-orange">Under one roof.</span>
          </h1>
          <p className="mb-8 max-w-[520px] text-lg font-medium text-white">Skip the supplier hopping. Get every essential material from one place in Pallipalayam, with one clear quote.</p>
          <div className="grid grid-cols-2 gap-2 max-md:mt-auto max-md:pt-8 sm:flex sm:flex-wrap sm:gap-3">
            <Link href="/contact/" className="btn-primary justify-center whitespace-nowrap rounded-full px-3 py-3.5 max-sm:text-[14px] sm:px-7 sm:py-4">Contact us <Arrow /></Link>
            <Link href="/products/" className="btn-line-light justify-center whitespace-nowrap rounded-full px-3 py-3.5 max-sm:text-[14px] sm:px-7 sm:py-4">Our products</Link>
          </div>
        </div>
        {/* Build stages, inside the hero */}
        <div className="relative z-10 w-full bg-gradient-to-t from-carbon/95 to-transparent md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:bg-gradient-to-b md:from-carbon/40 md:to-carbon/90">
          <ol className="wrap relative grid grid-cols-4">
            <span aria-hidden className="absolute inset-x-5 top-0 hidden h-0.5 md:block bg-gradient-to-r from-orange to-orange/20 sm:inset-x-8 lg:inset-x-12" />
            {stages.map((st, k) => (
              <li key={st.n} className="group relative flex flex-col items-center gap-1 py-3.5 text-center md:grid md:grid-cols-[56px_1fr] md:items-center md:gap-x-3.5 md:py-6 md:pr-4 md:text-left">
                <span aria-hidden className="absolute -top-[5px] left-0 hidden h-3 w-3 md:block rounded-full border-2 border-orange bg-carbon transition group-hover:bg-orange group-hover:shadow-[0_0_0_5px_rgba(201,152,47,.25)]" />
                <Photo src={`/images/${stageImg[k]}-thumb.webp`} alt="" texture="tx-cement" className="h-[46px] w-[46px] rounded-full md:h-14 md:w-14 shadow-[0_0_0_2px_#071E44,0_0_0_3px_rgba(201,152,47,.5),0_10px_20px_-8px_#000] transition group-hover:scale-[1.08] group-hover:shadow-[0_0_0_2px_#071E44,0_0_0_4px_#C9982F,0_12px_24px_-8px_#000]" />
                <div>
                  <p className="font-label text-[9px] text-orange md:text-xs">{st.n}</p>
                  <p className="font-head text-[11.5px] font-bold transition-colors group-hover:text-orange md:mt-1 md:text-lg">{st.s}</p>
                  <p className="hidden text-sm text-white/65 md:block">{st.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>


      {/* 01 ABOUT */}
      <section className="wrap py-24 lg:py-32">
        <SecHead no="01" label="About Booma" href="/about/" cta="About Booma Agencies"
          title={<>Strong foundations. <span className="text-orange">Stronger relationships.</span></>} />
        <div className="grid gap-8 lg:grid-cols-12">
          <ul className="grid grid-cols-2 gap-2 sm:gap-3.5 lg:col-span-7">
            {aboutCards.map((c, i) => (
              <li key={c.t} className="relative rounded-2xl border border-charcoal/10 bg-white p-3.5 transition sm:rounded-[20px] sm:p-6 hover:-translate-y-[3px] hover:border-orange/60 hover:shadow-[0_24px_40px_-30px_rgba(7,30,68,.4)]">
                <span className="absolute right-5 top-5 font-label text-xs text-charcoal/35">0{i + 1}</span>
                <span aria-hidden className="mb-3.5 block h-1 w-8 rounded-full bg-orange" />
                <h3 className="text-[14.5px] font-bold sm:text-xl">{c.t}</h3>
                <p className="mt-1 text-charcoal/65">{c.d}</p>
              </li>
            ))}
          </ul>
          <Photo src="/images/warehouse.webp" alt="Construction materials stocked at Booma Agencies" texture="tx-warehouse" caption="yard / stock" className="min-h-[320px] rounded-[22px] shadow-[0_30px_60px_-36px_rgba(7,30,68,.6)] lg:col-span-5" />
        </div>
      </section>

      {/* 02 PRODUCTS */}
      <section className="bg-[#EEF2F8] py-24 lg:py-32">
        <div className="wrap">
          <SecHead no="02" label="Products" href="/products/" cta="See all products"
            title={<>Four essentials. <span className="text-orange">One destination.</span></>} />
          <ul className="grid gap-2.5">
            {products.map((p) => (
              <li key={p.slug}>
                <a href={`/products/#${p.slug}`} className={`group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[20px] border ${p.featured ? 'border-orange/70 bg-orange/[.06] shadow-[0_20px_40px_-30px_rgba(201,152,47,.8)]' : 'border-charcoal/10 bg-white'} py-3.5 pl-6 pr-3.5 transition hover:translate-x-1 hover:border-orange/60 hover:shadow-[0_24px_40px_-30px_rgba(7,30,68,.4)] sm:grid-cols-[60px_1fr_auto] lg:grid-cols-[60px_1fr_1.6fr_150px_auto]`}>
                  <span className="font-label text-lg text-orange">{p.no}</span>
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-head text-2xl font-extrabold group-hover:text-orange lg:text-[32px]">{p.name}{p.featured && <span className="rounded-full bg-orange px-2.5 py-1 font-label text-[10px] font-bold uppercase tracking-[.1em] text-charcoal lg:text-xs">Speciality</span>}</span>
                  <span className="hidden text-charcoal/65 lg:block">{p.line}</span>
                  <Photo src={`/images/${p.slug}-thumb.webp`} alt={p.name} texture={p.texture} className="hidden aspect-[16/10] overflow-hidden rounded-[14px] lg:block" />
                  <span aria-label="View product" className="grid h-[46px] w-[46px] flex-none place-items-center rounded-full border-[1.5px] border-charcoal/15 bg-white transition-colors group-hover:border-orange group-hover:bg-orange"><svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-charcoal stroke-2 transition-transform duration-300 [stroke-linecap:round] [stroke-linejoin:round] group-hover:rotate-45" aria-hidden><path d="M7 17L17 7M9 7h8v8" /></svg></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 APPLICATIONS */}
      <section className="wrap py-24 lg:py-32">
        <SecHead no="03" label="Applications" href="/applications/" cta="See all applications"
          title={<>From a single home <span className="text-orange">to public works.</span></>} />
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {applications.map((a, i) => (
            <Link key={a.id} href={`/applications/#${a.id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-video sm:rounded-[22px]">
              <Photo src={`/images/${appImg[i]}.webp`} alt={a.name} texture={a.texture} className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/95 via-carbon/20 to-transparent" />
              <div className="absolute bottom-0 p-3 text-ivory sm:p-6 lg:p-7">
                <span className="font-label text-xs text-orange">0{i + 1}</span>
                <h3 className="mt-1 text-[15px] font-bold leading-tight sm:text-2xl">{a.name}</h3>
                <p className="mt-1 hidden max-w-sm text-sm text-ivory/75 sm:block">{a.text}</p>
                <span aria-hidden className="mt-2.5 block h-0.5 w-0 bg-orange transition-all duration-300 group-hover:w-14" />
              </div>
            </Link>
          ))}
        </div>
      </section>


    </>
  );
}
