import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import { Arrow, CtaBand, Eyebrow } from '@/components/ui';
import { productBySlug, products } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = productBySlug(params.slug);
  if (!p) return {};
  return { title: `${p.name} — ${p.pageTitle}`, description: `${p.intro} Available at Booma Agencies, Pallipalayam, Namakkal.` };
}

// Per-category hero palette so each page has its own identity within the brand
const heroTone: Record<string, string> = {
  cement: 'bg-[#E4E1DB] text-charcoal',
  bricks: 'bg-[#EADFD2] text-charcoal',
  steel: 'bg-charcoal text-ivory',
  jallis: 'bg-ivory text-charcoal',
  pipes: 'bg-carbon text-ivory',
};

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = productBySlug(params.slug);
  if (!p) notFound();
  const dark = p.slug === 'steel' || p.slug === 'pipes';
  const others = products.filter((o) => o.slug !== p.slug);
  const [w1, w2] = p.pageTitle.split(' ').reduce<[string[], string[]]>((acc, w, i, arr) => {
    (i < Math.ceil(arr.length / 2) ? acc[0] : acc[1]).push(w);
    return acc;
  }, [[], []]);

  return (
    <>
      <section className={heroTone[p.slug]}>
        <div className="grid lg:grid-cols-12">
          <div className="wrap flex flex-col justify-center pb-16 pt-32 lg:col-span-5 lg:pb-24 lg:pt-36 lg:pr-0">
            <nav aria-label="Breadcrumb" className="label !text-[10px] opacity-60">
              <Link href="/products/" className="hover:text-orange">Products</Link> / {p.name}
            </nav>
            <p className="mt-10 font-label text-sm text-orange">{p.no} — {p.name}</p>
            <h1 className="mt-4 text-5xl font-extrabold uppercase leading-[0.98] lg:text-6xl">
              {w1.join(' ')}<br /><span className="text-orange">{w2.join(' ')}</span>
            </h1>
            <p className={`mt-6 max-w-md text-lg ${dark ? 'text-ivory/70' : 'text-charcoal/70'}`}>{p.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href={`/contact/?product=${p.slug}#enquiry`} className="btn-primary">Get a Quote <Arrow /></Link>
              <a href="#overview" className={dark ? 'btn-line-light' : 'btn-line'}>Overview</a>
            </div>
          </div>
          <Photo src={`/images/${p.slug}-hero.webp`} alt={`${p.name} product photograph`} texture={p.texture} priority caption={`${p.name.toLowerCase()} hero`}
            className="min-h-[380px] lg:col-span-7 lg:min-h-[640px]" />
        </div>
      </section>

      <section id="overview" className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-4"><Eyebrow>Product Overview</Eyebrow></div>
        <p className="font-head text-2xl font-semibold leading-snug lg:col-span-8 lg:text-3xl">{p.overview}</p>
      </section>

      <section className="grid gap-3 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <Photo src={`/images/${p.slug}-detail-1.webp`} alt={`${p.name} detail`} texture={p.texture} caption="detail 1" className="aspect-[4/3] lg:col-span-7" />
        <div className="grid gap-3 lg:col-span-5">
          <Photo src={`/images/${p.slug}-detail-2.webp`} alt={`${p.name} texture close-up`} texture={p.texture} caption="detail 2" className="aspect-[16/10]" />
          <Photo src={`/images/${p.slug}-detail-3.webp`} alt={`${p.name} in use on site`} texture="tx-arch-res" caption="in use on site" className="aspect-[16/10]" />
        </div>
      </section>

      <section className="wrap grid gap-16 py-24 lg:grid-cols-2 lg:py-32">
        <div>
          <Eyebrow>{p.typesLabel}</Eyebrow>
          {p.types.length > 0 ? (
            <ul className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {p.types.map((t, i) => (
                <li key={t} className="flex gap-6 py-4"><span className="font-label text-orange">{String(i + 1).padStart(2, '0')}</span>{t}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 max-w-md text-lg text-charcoal/70">
              Contact us for the {p.typesLabel.replace('Available ', '')} currently in stock. We&apos;ll match the right option to your requirement.
            </p>
          )}
        </div>
        <div>
          <Eyebrow>Applications</Eyebrow>
          <ul className="mt-8 grid grid-cols-2 gap-px bg-charcoal/10">
            {p.applications.map((a) => (
              <li key={a} className="bg-ivory p-6 font-head text-lg font-semibold">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="wrap flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
          <h2 className="text-3xl font-extrabold uppercase">Need {p.name.toLowerCase()} for your project?</h2>
          <div className="flex flex-wrap gap-3">
            <Link href={`/contact/?product=${p.slug}#enquiry`} className="btn-primary">Request a Quote</Link>
            <Link href="/contact/" className="btn-line-light">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <Eyebrow>Other Essentials</Eyebrow>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/products/${o.slug}/`} className="group block">
                <Photo src={`/images/${o.slug}.webp`} alt={o.name} texture={o.texture} className="aspect-[4/3]" />
                <p className="mt-3 font-head font-semibold group-hover:text-orange"><span className="font-label text-xs text-orange">{o.no}</span> {o.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
