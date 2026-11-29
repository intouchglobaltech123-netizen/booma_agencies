'use client';
import { useEffect, useState } from 'react';

// Five-materials loading screen. Shows once per browser session, for about 1–1.5 seconds.
const items = [
  { slug: 'cement', label: 'Cement' },
  { slug: 'bricks', label: 'Bricks' },
  { slug: 'steel', label: 'Steel' },
  { slug: 'jallis', label: 'Jallis' },
  { slug: 'pipes', label: 'Pipes' },
];

export default function Loader() {
  const [state, setState] = useState<'show' | 'out' | 'gone'>('show');

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('bmLd') === '1';
      sessionStorage.setItem('bmLd', '1');
    } catch { /* storage unavailable */ }
    if (seen) { setState('gone'); return; }
    const hide = () => { setState('out'); setTimeout(() => setState('gone'), 600); };
    const t1 = setTimeout(hide, document.readyState === 'complete' ? 900 : 1400);
    const t2 = setTimeout(hide, 2500); // safety cap
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (state === 'gone') return null;
  return (
    <div aria-hidden className={`fixed inset-0 z-[999] grid place-items-center bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,#123a78,#071E44_70%)] transition-[opacity,visibility] duration-500 ${state === 'out' ? 'invisible opacity-0' : ''}`}>
      <div className="flex w-full max-w-[420px] flex-col items-center px-8 text-center">
        <img src="/logo-nav.png" alt="" className="h-14 w-auto sm:h-16" />
        <p className="mt-4 font-head text-xl font-extrabold tracking-[.14em] text-white sm:text-2xl">BOOMA AGENCIES</p>
        <ul className="mt-8 grid w-full grid-cols-5 gap-2 sm:gap-4">
          {items.map((it, i) => (
            <li key={it.slug} className="flex flex-col items-center gap-2">
              <span className="ld-bob aspect-square w-full max-w-[56px] rounded-full bg-cover bg-center shadow-[0_0_0_2px_#071E44,0_0_0_3.5px_#C9982F,0_10px_18px_-8px_#000]"
                style={{ backgroundImage: `url(/images/${it.slug}-thumb.webp)`, animationDelay: `${i * 0.12}s` }} />
              <span className="font-label text-[10px] uppercase tracking-[.12em] text-white/70 sm:text-[11px]">{it.label}</span>
            </li>
          ))}
        </ul>
        <span className="mt-8 block h-[2px] w-40 overflow-hidden rounded-full bg-white/15"><span className="ld-bar block h-full w-1/2 rounded-full bg-orange" /></span>
        <p className="label mt-5 !text-[10.5px] text-orange sm:!text-xs">One destination. Every construction need.</p>
      </div>
    </div>
  );
}
