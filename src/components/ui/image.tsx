import { forwardRef, type ImgHTMLAttributes } from 'react';

export type ImageProps = ImgHTMLAttributes<HTMLImageElement>;

/** Plain responsive image (replaces the former Wix image component). */
export const Image = forwardRef<HTMLImageElement, ImageProps>(({ loading = 'lazy', decoding = 'async', ...props }, ref) => (
  <img ref={ref} loading={loading} decoding={decoding} {...props} />
));
Image.displayName = 'Image';
