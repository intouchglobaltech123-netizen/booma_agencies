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
      <div className="text-center">
        <p className="font-head text-2xl font-extrabold tracking-[.08em] text-white lg:text-3xl">BOOMA AGENCIES</p>
        <div className="mt-6 flex justify-center gap-3">
          {items.map((it, i) => (
            <span key={it.slug} className="ld-bob h-11 w-11 rounded-full bg-cover bg-center shadow-[0_0_0_2px_#071E44,0_0_0_3.5px_#C9982F,0_10px_18px_-8px_#000]"
              style={{ backgroundImage: `url(/images/${it.slug}-thumb.webp)`, animationDelay: `${i * 0.12}s` }} />
          ))}
        </div>
        <p className="label mt-5 text-orange">One destination. Every construction need.</p>
      </div>
    </div>
  );
}
