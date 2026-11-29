import type { Metadata } from 'next';
import Link from 'next/link';
import BlogList from '@/components/BlogList';
import { posts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides and updates on cement, bricks, steel, jallis and pipes from Booma Agencies.',
};

export default function Blog() {
  return (
    <section className="bg-ivory pb-20 pt-28 lg:pt-32">
      <div className="wrap">
        <div className="mb-8">
          <p className="label flex items-center gap-3.5 !text-[13px] text-orange"><span aria-hidden className="h-[1.5px] w-10 bg-orange" />Blog</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.03] lg:text-6xl">Notes on <span className="text-orange">building right.</span></h1>
          <p className="mt-2 text-lg text-charcoal/65">Practical guides on choosing and using construction materials.</p>
        </div>

        <BlogList posts={posts} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-charcoal bg-[radial-gradient(circle_at_90%_120%,rgba(201,152,47,.2),transparent_50%)] px-7 py-8 text-white lg:px-11">
          <div><p className="label text-white/65">Need help choosing?</p><h2 className="mt-1.5 text-2xl font-extrabold lg:text-3xl">Talk to us before you buy.</h2></div>
          <Link href="/contact/" className="btn-primary">Get a Quote →</Link>
        </div>
        <p className="mt-8 text-xs text-charcoal/50">Example article topics. Full posts coming soon.</p>
      </div>
    </section>
  );
}
