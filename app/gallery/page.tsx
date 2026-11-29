import type { Metadata } from 'next';
import GalleryGrid from '@/components/GalleryGrid';
import { PageHero } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photographs of cement, bricks, steel, jallis, pipes and stock at Booma Agencies.',
};

export default function Gallery() {
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>Materials,<br /><span className="text-orange">up close.</span></>} />
      <GalleryGrid />
    </>
  );
}
