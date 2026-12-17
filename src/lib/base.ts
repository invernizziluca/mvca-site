/**
 * Base path of the site: '' on mvca.ch, '/mvca-site' on the provisional
 * GitHub Pages address (set at build time from the BASE_PATH variable).
 */
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefixes a root-relative URL ('/images/x.jpg') with the base path. */
export function withBase(url: string): string {
  return url.startsWith('/') && !url.startsWith('//') ? `${BASE}${url}` : url;
}
