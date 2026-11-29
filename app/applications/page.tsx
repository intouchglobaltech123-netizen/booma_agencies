import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { CtaBand, PageHero } from '@/components/ui';
import { applications, productBySlug } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Applications',
  description: 'Construction materials for residential, commercial, industrial and infrastructure projects.',
};

export default function Applications() {
  return (
    <>
      <PageHero eyebrow="Applications" title={<>Materials for every<br /><span className="text-orange">kind of structure.</span></>}
        intro="Where cement, bricks, steel, jallis and pipes come together. These are typical applications for our products." />

      {applications.map((a, i) => (
        <section key={a.id} id={a.id} className="scroll-mt-20">
          <Photo src={`/images/app-${a.id}.webp`} alt={`${a.name}: example construction`} texture={a.texture} caption={a.name.toLowerCase()}
            className="h-[50vh] min-h-[320px] w-full lg:h-[70vh]" />
          <div className={`wrap -mt-24 relative grid pb-24 lg:grid-cols-12 ${i % 2 ? '' : ''}`}>
            <div className={`bg-ivory p-8 sm:p-12 lg:col-span-7 ${i % 2 ? 'lg:col-start-6' : ''}`}>
              <p className="font-label text-sm text-orange">0{i + 1} — Application</p>
              <h2 className="mt-3 text-3xl font-extrabold uppercase lg:text-5xl">{a.name}</h2>
              <p className="mt-5 max-w-lg text-lg text-charcoal/70">{a.text}</p>
              <p className="label mt-8 text-charcoal/50">Relevant products</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {a.products.map((s) => {
                  const p = productBySlug(s)!;
                  return (
                    <li key={s}>
                      <Link href={`/products/${s}/`} className="inline-block border border-charcoal/20 px-4 py-2 text-sm transition-colors hover:border-orange hover:text-orange">
                        {p.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  );
}
