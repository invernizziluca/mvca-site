import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { localeFromPath, pageMeta, routeKeyFromPath } from '@/lib/locale';

/** Keeps <html lang> and <title> in sync during client-side navigation. */
export default function LanguageSync() {
  const location = useLocation();
  useEffect(() => {
    const locale = localeFromPath(location.pathname);
    const key = routeKeyFromPath(location.pathname);
    document.documentElement.lang = locale;
    document.title = pageMeta[locale].titles[key];
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageMeta[locale].description);
  }, [location.pathname]);
  return null;
}
