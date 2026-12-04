'use client';
import Link from 'next/link';
import { useState, type ChangeEvent } from 'react';
import Photo from './Photo';
import type { Post } from '@/lib/posts';

const cats = ['All', 'Aggregate', 'M Sand', 'P Sand', 'Cement'];

const Meta = ({ tag, read }: { tag: string; read: string }) => (
  <div className="flex items-center gap-3">
    <span className="rounded-full bg-charcoal/5 px-3 py-1 text-xs font-semibold">{tag}</span>
    <span className="text-sm font-medium text-charcoal/50">{read}</span>
  </div>
);
const Read = ({ label, size = 'h-8 w-8' }: { label: string; size?: string }) => (
  <span className="inline-flex items-center gap-2.5 font-head font-bold">
    {label}
    <span className={`grid ${size} place-items-center rounded-full bg-charcoal text-white transition-colors group-hover:bg-orange group-hover:text-charcoal`}>→</span>
  </span>
);

export default function BlogList({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const shown = posts.filter((p) => (cat === 'All' || p.tag === cat) && (!needle || `${p.title} ${p.excerpt} ${p.tag}`.toLowerCase().includes(needle)));
  const lead = undefined as Post | undefined;
  const rest = shown;

  return (
    <>
      <div className="mb-6 md:mb-8 md:flex md:items-center md:justify-between md:gap-3">
        <label className="flex h-12 items-center gap-2.5 rounded-2xl border-[1.5px] border-charcoal/10 bg-white px-4 shadow-[0_12px_26px_-20px_rgba(7,30,68,.4)] transition focus-within:border-orange focus-within:ring-4 focus-within:ring-orange/15 md:order-2 md:h-[46px] md:w-[340px] md:flex-none md:rounded-full md:shadow-none">
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-none fill-none stroke-charcoal/60 stroke-2 [stroke-linecap:round]" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input type="search" value={q} onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" className="w-full border-0 bg-transparent text-[15px] outline-none focus:ring-0" />
        </label>
        <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:mt-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`flex-none whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? 'border-charcoal bg-charcoal text-white' : 'border-charcoal/15 bg-white hover:border-orange'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {lead && (
        <Link href={`/blog/${lead.slug}/`} className="group grid overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-34px_rgba(7,30,68,.4)] transition hover:-translate-y-[3px] lg:grid-cols-[1.2fr_1fr]">
          <div className="relative min-h-[240px] lg:min-h-[340px]">
            <Photo src={`/images/blog-${lead.slug}.webp`} alt={lead.title} texture={lead.texture} className="absolute inset-0" />
            <span className="absolute left-4 top-4 rounded-full bg-orange px-3 py-1.5 font-head text-xs font-bold text-charcoal">Featured</span>
          </div>
          <div className="flex flex-col justify-center p-7 lg:p-11">
            <Meta tag={lead.tag} read={lead.read} />
            <h2 className="mb-3 mt-3.5 text-3xl font-extrabold leading-tight transition-colors group-hover:text-orange">{lead.title}</h2>
            <p className="mb-6 text-charcoal/70">{lead.excerpt}</p>
            <Read label="Read article" />
          </div>
        </Link>
      )}

      {shown.length === 0 && (
        <p className="rounded-[20px] border border-dashed border-charcoal/20 p-10 text-center text-charcoal/65">No matching articles yet. Try another search or category.</p>
      )}

      {rest.length > 0 && (
        <ul className="grid gap-3 md:grid-cols-2 md:gap-6">
          {rest.map((p, i) => (
            <li key={p.slug}>
              {/* Phone: first article large, the rest as compact rows */}
              <Link href={`/blog/${p.slug}/`} className={`group md:hidden ${i === 0 ? 'block overflow-hidden rounded-[22px] bg-white shadow-[0_24px_44px_-30px_rgba(7,30,68,.45)]' : 'grid grid-cols-[96px_1fr] items-center gap-3.5 rounded-[18px] border border-charcoal/10 bg-white p-2.5'}`}>
                {i === 0 ? (
                  <>
                    <div className="relative">
                      <Photo src={`/images/blog-${p.slug}.webp`} alt={p.title} texture={p.texture} className="aspect-[16/10]" />
                      <span className="absolute left-3 top-3 rounded-full bg-orange px-3 py-1 font-head text-[11px] font-bold text-charcoal">Latest</span>
                    </div>
                    <div className="p-4 pt-3.5">
                      <Meta tag={p.tag} read={p.read} />
                      <h3 className="mt-2.5 text-xl font-extrabold leading-snug">{p.title}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-charcoal/65 ![text-align:left]">{p.excerpt}</p>
                      <span className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-3.5"><Read label="Read article" /></span>
                    </div>
                  </>
                ) : (
                  <>
                    <Photo src={`/images/blog-${p.slug}.webp`} alt={p.title} texture={p.texture} className="aspect-square rounded-[12px]" />
                    <div className="min-w-0 pr-1">
                      <div className="flex items-center gap-2 text-[11px]"><span className="rounded-full bg-orange/15 px-2 py-0.5 font-semibold text-charcoal">{p.tag}</span><span className="text-charcoal/50">{p.read}</span></div>
                      <h3 className="mt-1.5 line-clamp-2 text-[15px] font-bold leading-snug">{p.title}</h3>
                      <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-orange">Read <span aria-hidden>→</span></span>
                    </div>
                  </>
                )}
              </Link>
              {/* Laptop card */}
              <Link href={`/blog/${p.slug}/`} className="group hidden h-full flex-col rounded-[22px] border border-charcoal/10 bg-white p-2.5 transition hover:-translate-y-[3px] hover:border-orange/50 hover:shadow-[0_26px_50px_-30px_rgba(7,30,68,.4)] md:flex">
                <div className="relative overflow-hidden rounded-[14px]">
                  <Photo src={`/images/blog-${p.slug}.webp`} alt={p.title} texture={p.texture} className="aspect-video" />
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-2 pt-3.5">
                  <Meta tag={p.tag} read={p.read} />
                  <h3 className="mb-2 mt-3 line-clamp-2 text-lg font-bold leading-snug transition-colors group-hover:text-orange">{p.title}</h3>
                  <p className="mb-3.5 line-clamp-2 flex-1 text-sm text-charcoal/65">{p.excerpt}</p>
                  <span className="flex items-center justify-between border-t border-charcoal/10 pt-3.5"><Read label="Read" size="h-7 w-7" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
