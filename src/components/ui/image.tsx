import { forwardRef, type ImgHTMLAttributes } from 'react';
import { withBase } from '@/lib/base';

export type ImageProps = ImgHTMLAttributes<HTMLImageElement>;

/** Plain responsive image (replaces the former Wix image component). */
export const Image = forwardRef<HTMLImageElement, ImageProps>(({ src, loading = 'lazy', decoding = 'async', ...props }, ref) => (
  <img ref={ref} src={src ? withBase(src) : src} loading={loading} decoding={decoding} {...props} />
));
Image.displayName = 'Image';
