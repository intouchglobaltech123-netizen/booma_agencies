'use client';
import { useState } from 'react';
import Photo from './Photo';
import { products } from '@/lib/site';

type Item = { src: string; cat: string; alt: string; tall?: boolean };

// Add real photos to /public/images/gallery/ and list them here.
const texture: Record<string, string> = Object.fromEntries(products.map((p) => [p.slug, p.texture]));
texture.stock = 'tx-warehouse';

const items: Item[] = [
  ...products.flatMap((p, i) => [
    { src: `/images/gallery/${p.slug}-1.webp`, cat: p.slug, alt: `${p.name} photograph 1`, tall: i % 2 === 0 },
    { src: `/images/gallery/${p.slug}-2.webp`, cat: p.slug, alt: `${p.name} photograph 2`, tall: i % 2 === 1 },
  ]),
  { src: '/images/gallery/stock-1.webp', cat: 'stock', alt: 'Product stock in the yard', tall: true },
  { src: '/images/gallery/stock-2.webp', cat: 'stock', alt: 'Warehouse and supply operations' },
];

const filters = [{ id: 'all', label: 'All' }, ...products.map((p) => ({ id: p.slug, label: p.name })), { id: 'stock', label: 'Stock & Yard' }];

export default function GalleryGrid() {
  const [f, setF] = useState('all');
  const shown = f === 'all' ? items : items.filter((i) => i.cat === f);
  return (
    <section className="wrap py-16 lg:py-24">
      <div role="toolbar" aria-label="Filter gallery by category" className="mb-10 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x.id} onClick={() => setF(x.id)} aria-pressed={f === x.id}
            className={`label border px-4 py-2.5 !text-[10px] transition-colors ${f === x.id ? 'border-charcoal bg-charcoal text-ivory' : 'border-charcoal/20 hover:border-orange hover:text-orange'}`}>
            {x.label}
          </button>
        ))}
      </div>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((it) => (
          <li key={it.src} className="mb-4 break-inside-avoid">
            <Photo src={it.src} alt={it.alt} texture={texture[it.cat]} caption={it.alt.toLowerCase()} className={it.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} />
          </li>
        ))}
      </ul>
    </section>
  );
}
