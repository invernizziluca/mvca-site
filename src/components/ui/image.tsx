import { forwardRef, type ImgHTMLAttributes } from 'react';
import { withBase } from '@/lib/base';

export type ImageProps = ImgHTMLAttributes<HTMLImageElement>;

/** Adds the base path to every URL of a srcset ("/a-640.webp 640w, /a-1200.webp 1200w"). */
export function srcSetWithBase(srcSet?: string) {
  return srcSet?.split(',').map(part => {
    const [url, descriptor] = part.trim().split(/\s+/);
    return descriptor ? `${withBase(url)} ${descriptor}` : withBase(url);
  }).join(', ');
}

/** Plain responsive image (lazy by default; pass loading="eager" for images at the top of the page). */
export const Image = forwardRef<HTMLImageElement, ImageProps>(({ src, srcSet, loading = 'lazy', decoding = 'async', ...props }, ref) => (
  <img ref={ref} src={src ? withBase(src) : src} srcSet={srcSetWithBase(srcSet)} loading={loading} decoding={decoding} {...props} />
));
Image.displayName = 'Image';
