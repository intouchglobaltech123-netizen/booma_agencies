import type { Metadata } from 'next';
import Link from 'next/link';
import BlogList from '@/components/BlogList';
import { posts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides and updates on P sand, M sand, cement and aggregate from Booma Agencies.',
};

export default function Blog() {
  return (
    <section className="bg-ivory pb-16 pt-24 lg:pb-20 lg:pt-32">
      <div className="wrap">
        <div className="mb-6 lg:mb-8">
          <p className="label flex items-center gap-3.5 !text-[13px] text-orange"><span aria-hidden className="h-[1.5px] w-10 bg-orange" />Blog</p>
          <h1 className="mt-3 text-[34px] font-extrabold leading-[1.05] lg:text-6xl">Notes on <span className="text-orange">building right.</span></h1>
          <p className="mt-2 text-base text-charcoal/65 lg:text-lg">Practical guides on choosing and using construction materials.</p>
        </div>

        <BlogList posts={posts} />

        <div className="mt-8 flex flex-col items-start gap-5 rounded-3xl sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:mt-10 bg-charcoal bg-[radial-gradient(circle_at_90%_120%,rgba(201,152,47,.2),transparent_50%)] px-6 py-7 text-white sm:px-7 sm:py-8 lg:px-11">
          <div><p className="label text-white/65">Need help choosing?</p><h2 className="mt-1.5 text-2xl font-extrabold lg:text-3xl">Talk to us before you buy.</h2></div>
          <Link href="/contact/" className="btn-primary w-full justify-center whitespace-nowrap sm:w-auto">Get a Quote →</Link>
        </div>
      </div>
    </section>
  );
}
