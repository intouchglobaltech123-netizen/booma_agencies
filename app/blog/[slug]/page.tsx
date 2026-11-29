import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import { company } from '@/lib/site';
import { postBySlug, posts } from '@/lib/posts';

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = postBySlug(params.slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = postBySlug(params.slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <article className="bg-ivory pb-20 pt-28 lg:pt-32">
      <div className="wrap">
        <Link href="/blog/" className="text-sm font-semibold text-charcoal/65 hover:text-orange">← All articles</Link>

        <header className="mb-7 mt-6 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-charcoal/5 px-3 py-1 text-xs font-semibold">{p.tag}</span>
              <span className="text-sm font-medium text-charcoal/50">{p.read}</span>
            </div>
            <h1 className="mt-3.5 text-4xl font-extrabold leading-[1.08] lg:text-[52px]">{p.title}</h1>
          </div>
          <p className="text-lg text-charcoal/70">{p.excerpt}</p>
        </header>

        <Photo src={`/images/blog-${p.slug}.webp`} alt={p.title} texture={p.texture} className="mb-12 aspect-video rounded-[22px] lg:aspect-[21/8]" />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <div>
            {p.body.map(([h, t], i) => (
              <section key={h} id={`s${i}`} className="scroll-mt-24">
                <h2 className="mb-2 mt-8 flex items-baseline gap-3.5 text-2xl font-extrabold first:mt-0">
                  <span className="font-label text-sm font-medium text-orange">0{i + 1}</span>{h}
                </h2>
                <p className="text-[17px] leading-[1.75] text-charcoal/85">{t}</p>
              </section>
            ))}
            <p className="mt-7 border-l-[3px] border-orange pl-3 text-sm text-charcoal/50">General guidance only. Always follow your structural engineer&apos;s specifications.</p>
          </div>

          <aside className="grid gap-4 lg:sticky lg:top-24">
            <nav aria-label="In this article" className="rounded-[20px] border border-charcoal/10 bg-white p-5">
              <p className="label text-orange">In this article</p>
              <ul className="mt-3">
                {p.body.map(([h], i) => (
                  <li key={h} className="border-t border-charcoal/10">
                    <a href={`#s${i}`} className="flex gap-3 py-2.5 text-[15px] font-semibold hover:text-orange">
                      <span className="pt-0.5 font-label text-xs font-medium text-orange">0{i + 1}</span>{h}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0E3A80] to-carbon p-6 text-white shadow-[0_30px_50px_-30px_rgba(7,30,68,.8)]">
              <span aria-hidden className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(201,152,47,.25),transparent_70%)]" />
              <p className="label text-white/65">Need {p.tag.toLowerCase()}?</p>
              <h2 className="relative mb-4 mt-2 text-[22px] font-extrabold leading-tight">Get a clear quote from Booma.</h2>
              <Link href="/contact/" className="btn-primary relative w-full justify-center rounded-xl py-3.5">Get a Quote →</Link>
              <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="relative mt-2.5 flex items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-sm font-semibold hover:border-orange"><span className="text-orange">☎</span> or call {company.phone}</a>
            </div>
          </aside>
        </div>

        <p className="label mt-14 flex items-center gap-3.5 !text-[13px] text-orange"><span aria-hidden className="h-[1.5px] w-10 bg-orange" />More articles</p>
        <ul className="mt-5 grid grid-cols-2 gap-2.5 md:gap-5">
          {more.map((x) => (
            <li key={x.slug} className="flex">
              <Link href={`/blog/${x.slug}/`} className="group block h-full w-full rounded-[18px] border border-charcoal/10 bg-white p-1.5 md:rounded-[22px] md:p-2.5 transition hover:border-orange/50">
                <Photo src={`/images/blog-${x.slug}.webp`} alt={x.title} texture={x.texture} className="aspect-[16/10] rounded-[14px]" />
                <h3 className="px-1.5 pb-1.5 pt-2.5 text-sm font-bold leading-snug group-hover:text-orange md:px-2 md:pb-2 md:pt-3 md:text-base">{x.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
