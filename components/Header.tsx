'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, products } from '@/lib/site';
import Photo from './Photo';

// RPC-style header: logo left, centred navy pill of links, separate navy "Contact us" pill on the right.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const path = usePathname();
  const links = nav.filter((n) => n.label !== 'Contact us');
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href.replace(/\/$/, '')));
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  // Pages whose top-left area is dark: show the white-text logo there until the user scrolls
  const darkTop = path === '/' || path === '/products/' || path === '/products' || ['/contact', '/products/steel', '/products/pipes'].some((p) => path.startsWith(p));
  const onProducts = path === '/products/' || path === '/products';
  const light = (darkTop && !scrolled) || onProducts;
  const pillShadow = 'shadow-[0_14px_30px_-14px_rgba(7,30,68,.6)]';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-4 py-2 transition-[background,box-shadow] duration-300 max-lg:!border-b max-lg:!border-white/10 max-lg:!bg-carbon/95 max-lg:shadow-[0_10px_30px_-18px_#000] max-lg:backdrop-blur-md sm:px-8 ${scrolled ? (onProducts ? 'border-b border-white/5 bg-carbon/90 shadow-[0_10px_30px_-18px_#000] backdrop-blur-md' : 'bg-ivory/90 shadow-[0_8px_24px_-18px_rgba(7,30,68,.4)] backdrop-blur-md') : 'bg-transparent'}`}>
      <div className="flex items-center justify-between gap-4">
        <Link href="/" aria-label="Booma Agencies home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light ? '/logo-nav.png' : '/logo.png'} alt="Booma Agencies" className="hidden h-[54px] w-auto lg:block" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-nav.png" alt="Booma Agencies" className="h-[46px] w-auto lg:hidden" />
        </Link>

        <div className="flex items-center gap-2">
        <div className={`hidden items-center gap-1 rounded-full bg-charcoal p-[5px] lg:flex ${pillShadow}`}>
        <nav aria-label="Main" className="hidden pl-1 lg:block">
          <ul className="flex items-center">
            {links.map((item) => (
              <li key={item.href} className="relative"
                onMouseEnter={() => item.label === 'Products' && setDrop(true)}
                onMouseLeave={() => item.label === 'Products' && setDrop(false)}>
                <Link href={item.href}
                  className={`block rounded-full px-3.5 py-2 font-head text-sm font-semibold text-white transition-colors hover:text-orange ${active(item.href) ? 'bg-white/10' : ''}`}
                  {...(item.label === 'Products' ? { 'aria-haspopup': true, 'aria-expanded': drop, onFocus: () => setDrop(true) } : {})}>
                  {item.label}
                </Link>
                {item.label === 'Products' && drop && (
                  <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4">
                    <ul className="grid grid-cols-5 gap-3 rounded-2xl bg-white p-5 shadow-[0_30px_60px_-30px_rgba(7,30,68,.45)]">
                      {products.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}/`} className="group block" onBlur={() => setDrop(false)}>
                            <Photo src={`/images/${p.slug}-thumb.webp`} alt={p.name} texture={p.texture} className="aspect-square rounded-lg" />
                            <span className="mt-2 block font-head text-sm font-semibold text-charcoal group-hover:text-orange">{p.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
          <Link href="/contact/" className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-orange py-1 pl-4 pr-1 font-head text-sm font-bold text-charcoal transition-colors hover:bg-white">
            Contact us <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-[#F5EEDF] text-charcoal">↗</span>
          </Link>
        </div>
          <button className={`flex h-[46px] w-[46px] flex-col items-start justify-center gap-[5px] rounded-[14px] px-[13px] shadow-[0_10px_20px_-10px_rgba(7,30,68,.7)] lg:hidden border border-white/20 bg-white/10`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="block h-0.5 w-5 rounded bg-white" /><span className="block h-0.5 w-3.5 rounded bg-white" /><span className="block h-0.5 w-5 rounded bg-orange" />
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="ml-auto mt-2 max-w-sm rounded-3xl bg-charcoal p-2.5 shadow-[0_30px_60px_-20px_rgba(7,30,68,.8)] lg:hidden">
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-head text-lg font-bold text-white hover:bg-white/10">{item.label}</Link>
              </li>
            ))}
            <li><Link href="/contact/" onClick={() => setOpen(false)} className="mt-1.5 block rounded-xl bg-orange px-4 py-3 text-center font-head text-lg font-bold text-charcoal">Contact us ↗</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
