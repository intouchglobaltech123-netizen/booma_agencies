'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { company, nav, products } from '@/lib/site';

// Letterhead-style footer: angled navy-and-gold edge, then a navy body.
export default function Footer() {
  const path = usePathname();
  if (path.startsWith('/contact')) return null; // no footer on the contact page
  const dark = path === '/products/' || path === '/products';

  return (
    <footer className="text-white">
      <div aria-hidden className={`h-[clamp(28px,4vw,56px)] ${dark ? 'bg-[linear-gradient(176deg,#071E44_46%,#C9982F_47%_61%,#0B2F66_62%)]' : 'bg-[linear-gradient(176deg,transparent_46%,#C9982F_47%_61%,#0B2F66_62%)]'}`} />
      <div className="bg-charcoal">
        <div className="wrap flex flex-col items-center gap-4 pb-4 pt-2.5 text-center sm:items-stretch sm:text-left sm:grid sm:grid-cols-2 sm:gap-8 sm:pb-6 sm:pt-4 lg:grid-cols-[2fr_1fr_1fr_1.6fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-light.png" alt="Booma Agencies" className="mx-auto h-[46px] w-auto sm:mx-0 sm:h-16" />
          </div>
          <div>
            <h2 className="label mb-3 hidden text-orange sm:block">Pages</h2>
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-white/80 sm:block sm:space-y-1.5">
              {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-orange">{n.label}</Link></li>)}
            </ul>
          </div>
          <div className="hidden sm:block">
            <h2 className="label mb-3 text-orange">Products</h2>
            <ul className="space-y-1.5 text-sm text-white/80">
              {products.map((p) => <li key={p.slug}><Link href={`/products/${p.slug}/`} className="hover:text-orange">{p.name}</Link></li>)}
            </ul>
          </div>
          <address className="not-italic text-sm leading-relaxed text-white/80">
            <h2 className="label mb-3 hidden text-orange sm:block">Address</h2>
            <p className="text-[13px] sm:text-sm">9A Chinna Veethi,<br className="hidden sm:inline" /> Pallipalayam – 638006,<br className="hidden sm:inline" /> Namakkal (Dt), Tamil Nadu</p>
            <p className="mt-2.5 text-white/55">
              {company.phone ? <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-orange">{company.phone}</a> : 'Phone: to be added'}
            </p>
          </address>
        </div>
        <div className="wrap flex flex-wrap justify-center gap-2.5 border-t sm:justify-between border-orange/30 py-3 text-[11px] text-white/50 sm:py-4 sm:text-xs">
          <span>© {new Date().getFullYear()} Booma Agencies. All rights reserved.</span>
          <span className="hidden sm:inline">Pallipalayam · Namakkal</span>
        </div>
      </div>
    </footer>
  );
}
