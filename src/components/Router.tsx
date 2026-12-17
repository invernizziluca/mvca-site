import type { ComponentType, ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, StaticRouter, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ScrollToTop } from '@/lib/scroll-to-top';
import HomePage from '@/components/pages/HomePage';
import ServiziPage from '@/components/pages/ServiziPage';
import FinanziamentiPage from '@/components/pages/FinanziamentiPage';
import StoriaPage from '@/components/pages/StoriaPage';
import ContattiPage from '@/components/pages/ContattiPage';
import PrivacyPage from '@/components/pages/PrivacyPage';
import CookiePolicyPage from '@/components/pages/CookiePolicyPage';
import LegalInfoPage from '@/components/pages/LegalInfoPage';
import ClientInfoPage from '@/components/pages/ClientInfoPage';
import LanguageSync from '@/components/LanguageSync';
import { allRoutes, type RouteKey } from '@/lib/locale';
import { BASE } from '@/lib/base';

const pages: Record<RouteKey, ComponentType> = {
  home: HomePage,
  services: ServiziPage,
  mortgages: FinanziamentiPage,
  about: StoriaPage,
  contacts: ContattiPage,
  privacy: PrivacyPage,
  cookies: CookiePolicyPage,
  'legal-info': LegalInfoPage,
  'client-info': ClientInfoPage,
};

function PageFrame({ children }: { children: ReactNode }) {
  const location = useLocation();
  const reduce = useReducedMotion();

  return (
    <>
      <ScrollToTop />
      <LanguageSync />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname + location.search}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {allRoutes().map(({ path, key }) => {
        const Page = pages[key];
        return <Route key={path} path={path} element={<PageFrame><Page /></PageFrame>} />;
      })}
      {/* Old addresses from the previous site (also redirected by public/_redirects). */}
      <Route path="/finanziamenti" element={<Navigate to="/crediti-ipotecari/" replace />} />
      <Route path="/ipoteche" element={<Navigate to="/crediti-ipotecari/" replace />} />
      <Route path="/storia" element={<Navigate to="/about-us/" replace />} />
      <Route path="/chi-siamo" element={<Navigate to="/about-us/" replace />} />
      <Route path="/servizi-privati" element={<Navigate to="/servizi/?tipo=privati" replace />} />
      <Route path="/servizi-aziende" element={<Navigate to="/servizi/?tipo=aziende" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/**
 * The whole site is a React app. Each URL is pre-rendered to static HTML at
 * build time (StaticRouter) and then hydrated in the browser (BrowserRouter),
 * so navigation between pages stays instant.
 */
export default function AppRouter({ path = "/" }: { path?: string }) {
  if (import.meta.env.SSR) {
    return <StaticRouter basename={BASE || undefined} location={`${BASE}${path}`}><AppRoutes /></StaticRouter>;
  }
  return <BrowserRouter basename={BASE || undefined}><AppRoutes /></BrowserRouter>;
}
