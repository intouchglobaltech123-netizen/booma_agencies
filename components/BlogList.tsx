'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import Photo from './Photo';
import type { Post } from '@/lib/posts';

const cats = ['All', 'Cement', 'Bricks', 'Steel', 'Jallis', 'Pipes'];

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
  const [open, setOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ddRef.current && !ddRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);
  const needle = q.trim().toLowerCase();
  const shown = posts.filter((p) => (cat === 'All' || p.tag === cat) && (!needle || `${p.title} ${p.excerpt} ${p.tag}`.toLowerCase().includes(needle)));
  const lead = undefined as Post | undefined;
  const rest = shown;

  return (
    <>
      <div className="-mt-2 mb-8 flex items-center rounded-full border-[1.5px] border-charcoal/10 bg-white p-[3px] shadow-[0_12px_26px_-20px_rgba(7,30,68,.4)] focus-within:border-orange md:justify-between md:gap-3 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
      <label className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full bg-white px-3 md:order-2 md:h-[46px] md:w-[340px] md:flex-none md:border-[1.5px] md:border-charcoal/10 md:px-4 md:transition md:focus-within:border-orange md:focus-within:ring-4 md:focus-within:ring-orange/15">
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-none fill-none stroke-charcoal/60 stroke-2 [stroke-linecap:round]" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <input type="search" value={q} onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" className="w-full border-0 bg-transparent text-[15px] outline-none focus:ring-0" />
      </label>
      <div className="relative border-l border-charcoal/10 pl-[3px] md:hidden" ref={ddRef}>
        <button type="button" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open}
          className={`flex h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors ${open ? 'bg-charcoal text-white [&_path]:stroke-white [&>span]:border-white' : 'bg-charcoal/5'}`}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-charcoal stroke-2 [stroke-linecap:round]" aria-hidden><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          {cat}
          <span aria-hidden className={`ml-0.5 h-2 w-2 border-b-2 border-r-2 border-charcoal transition-transform ${open ? '-rotate-[135deg]' : 'rotate-45 -translate-y-0.5'}`} />
        </button>
        {open && (
          <ul role="listbox" className="absolute right-0 top-[calc(100%+8px)] z-20 min-w-[180px] rounded-2xl border border-charcoal/10 bg-white p-1.5 shadow-[0_24px_50px_-20px_rgba(7,30,68,.4)]">
            {cats.map((c) => (
              <li key={c} role="option" aria-selected={cat === c} onClick={() => { setCat(c); setOpen(false); }}
                className={`flex cursor-pointer items-center justify-between rounded-[11px] px-3.5 py-2.5 text-[15px] ${cat === c ? 'bg-charcoal font-semibold text-white' : 'hover:bg-charcoal/5'}`}>
                {c}{cat === c && <span className="text-orange">✓</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="hidden flex-wrap gap-2 md:flex" role="group" aria-label="Filter by category">
        {cats.map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`flex-none rounded-full border px-4 py-2 text-sm font-medium transition-colors ${cat === c ? 'border-charcoal bg-charcoal text-white' : 'border-charcoal/15 hover:border-orange'}`}>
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
        <ul className="grid grid-cols-2 gap-2.5 md:gap-6">
          {rest.map((p) => p && (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`} className="group flex h-full flex-col rounded-[22px] border border-charcoal/10 bg-white p-2.5 transition hover:-translate-y-[3px] hover:border-orange/50 hover:shadow-[0_26px_50px_-30px_rgba(7,30,68,.4)]">
                <div className="relative overflow-hidden rounded-[14px]">
                  <Photo src={`/images/blog-${p.slug}.webp`} alt={p.title} texture={p.texture} className="aspect-video" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-carbon/20" />
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-2 pt-3.5">
                  <Meta tag={p.tag} read={p.read} />
                  <h3 className="mb-2 mt-2 line-clamp-2 min-h-[2.6em] text-sm font-bold md:mt-3 md:text-lg leading-snug transition-colors group-hover:text-orange">{p.title}</h3>
                  <p className="mb-3.5 line-clamp-2 hidden flex-1 text-sm text-charcoal/65 md:block">{p.excerpt}</p>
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
