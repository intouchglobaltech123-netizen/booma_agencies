'use client';
import { useState, type CSSProperties } from 'react';

type Props = {
  src: string; // path under /public, e.g. /images/hero.webp
  alt: string;
  texture?: string; // placeholder texture class shown until the photo exists
  className?: string;
  priority?: boolean;
  caption?: string; // shown on placeholder to tell the client which photo goes here
  style?: CSSProperties;
};

/**
 * Lightweight responsive image. Renders the real photo from /public/images when present;
 * if the file is missing, falls back to a material texture with a label naming the shot needed.
 */
export default function Photo({ src, alt, texture = 'tx-cement', className = '', priority, caption, style }: Props) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={`${/(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className) ? '' : 'relative '}overflow-hidden ${texture} ${className}`} style={style}>
      {!missing && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setMissing(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {missing && caption && (
        <span className="label absolute bottom-3 left-3 bg-carbon/80 px-2 py-1 !text-[9px] text-ivory">
          Photo: {caption}
        </span>
      )}
    </div>
  );
}
