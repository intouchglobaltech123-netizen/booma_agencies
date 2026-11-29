import type { Metadata } from 'next';
import { Suspense } from 'react';
import EnquiryForm from '@/components/EnquiryForm';
import { company } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Request a quote for cement, bricks, steel, jallis or pipes from Booma Agencies, Pallipalayam, Namakkal.',
};

const icons = {
  ph: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  wa: 'M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z',
  pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
};

export default function Contact() {
  const rows: { k: keyof typeof icons; t: string; v: string; href?: string }[] = [
    { k: 'ph', t: 'Call', v: company.phone, href: `tel:${company.phone.replace(/\s/g, '')}` },
    { k: 'wa', t: 'WhatsApp', v: company.whatsapp ? `+${company.whatsapp}` : 'Coming soon', href: company.whatsapp ? `https://wa.me/${company.whatsapp}` : undefined },
    { k: 'pin', t: 'Visit', v: '9A Chinna Veethi, Pallipalayam', href: company.mapsUrl || undefined },
  ];

  return (
    // On phones the whole page fits one screen: compact contact strip on top, form below.
    <section className="grid bg-ivory max-[700px]:flex max-[700px]:h-[100svh] max-[700px]:flex-col max-[700px]:overflow-hidden md:min-h-screen lg:grid-cols-[1fr_1.15fr]">
      <aside className="flex flex-col bg-charcoal px-6 pb-10 pt-28 text-white max-[700px]:flex-none max-[700px]:px-4 max-[700px]:pb-4 max-[700px]:pt-[74px] lg:px-16 lg:pt-32">
        <h1 className="text-5xl font-extrabold leading-none max-[700px]:text-[34px] lg:text-7xl">Let&apos;s <span className="text-orange">talk.</span></h1>
        <p className="mb-9 mt-3.5 max-w-sm text-lg text-white/70 max-[700px]:hidden">Tell us what you need. We&apos;ll reply with a clear quote.</p>
        <ul className="grid gap-2.5 max-[700px]:mt-2.5 max-[700px]:grid-cols-3 max-[700px]:gap-1.5">
          {rows.map((r) => {
            const inner = (
              <>
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-orange/15 max-[700px]:h-[30px] max-[700px]:w-[30px] max-[700px]:rounded-[9px]">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-orange" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden><path d={icons[r.k]} /></svg>
                </span>
                <span>
                  <span className="block text-xs text-white/55 max-[700px]:text-[10px]">{r.t}</span>
                  <span className="font-head text-[15px] font-semibold max-[700px]:block max-[700px]:text-[10.5px] max-[700px]:leading-tight">{r.v}</span>
                </span>
              </>
            );
            const cls = 'flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 transition-colors hover:border-orange/50 hover:bg-white/10 max-[700px]:flex-col max-[700px]:gap-1 max-[700px]:px-1 max-[700px]:py-2 max-[700px]:text-center max-[700px]:h-full max-[700px]:justify-start';
            return <li key={r.t} className="max-[700px]:flex max-[700px]:[&>*]:w-full">{r.href ? <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener" className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
          })}
        </ul>
        <p className="mt-auto pt-7 text-sm text-white/50 max-[700px]:hidden">Open {company.hours} · Namakkal (Dt), Tamil Nadu – 638006</p>
      </aside>

      <div id="enquiry" className="flex scroll-mt-28 flex-col justify-center px-6 pb-10 pt-10 max-[700px]:min-h-0 max-[700px]:flex-1 max-[700px]:justify-center max-[700px]:px-4 max-[700px]:overflow-hidden max-[700px]:py-[18px] lg:px-16 lg:pt-32">
        <div className="w-full max-w-[640px]">
          <h2 className="mb-5 text-3xl font-extrabold max-[700px]:mb-4 max-[700px]:text-[26px] lg:text-4xl">Request a quote</h2>
          <Suspense><EnquiryForm /></Suspense>
        </div>
      </div>
    </section>
  );
}
