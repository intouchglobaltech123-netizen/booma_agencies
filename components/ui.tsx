import Link from 'next/link';
import type { ReactNode } from 'react';
import Photo from './Photo';

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`label flex items-center gap-3 ${light ? 'text-ivory/70' : 'text-charcoal/60'}`}>
      <span className="h-px w-8 bg-orange" aria-hidden /> {children}
    </p>
  );
}

export function Arrow() {
  return <span aria-hidden>→</span>;
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <section className="grid-lines border-b border-charcoal/10">
      <div className="wrap grid gap-10 pb-16 pt-32 md:pb-24 md:pt-40 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-lg text-charcoal/70">{intro}</p>}
        </div>
        {children && <div className="lg:col-span-5">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="grid md:grid-cols-2">
      <div className="bg-orange px-6 py-20 text-charcoal sm:px-12 lg:px-20">
        <p className="label text-charcoal/70">Product Enquiry</p>
        <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[1.02] lg:text-5xl">Your next project<br />starts here.</h2>
        <p className="mt-5 max-w-sm text-charcoal/80">Find the right construction materials for your requirements.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/contact/#enquiry" className="btn bg-carbon text-ivory hover:bg-ivory hover:text-carbon">Request a Quote <Arrow /></Link>
          <Link href="/contact/" className="btn border border-charcoal/60 hover:bg-charcoal hover:text-white">Contact Us</Link>
        </div>
      </div>
      <div className="relative min-h-[320px] bg-charcoal">
        <CtaPhoto />
      </div>
    </section>
  );
}

function CtaPhoto() {
  return <Photo src="/images/cta-materials.webp" alt="Stacked cement bags and steel bars ready for delivery" texture="tx-steel" caption="materials stacked for delivery" className="absolute inset-0" />;
}
