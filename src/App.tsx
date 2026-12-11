import { lazy, startTransition, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar, Footer, type Theme } from './site/Layout';
import { QuoteProvider, useQuote } from './site/quote';
import { Home } from './site/Home';
import { LANG_KEY, LangProvider } from './site/i18n';
import { LOGO, type Go, type PageId } from './site/data';
import { pathFor, parsePath, type Lang } from './site/route';
import { initAnalytics, trackPage } from './site/analytics';
import SEO from './site/seo.json';

// Everything except the home page is split into its own chunk and loaded on demand.
const About = lazy(() => import('./site/Pages').then((m) => ({ default: m.About })));
const Machines = lazy(() => import('./site/Pages').then((m) => ({ default: m.Machines })));
const Services = lazy(() => import('./site/Pages').then((m) => ({ default: m.Services })));
const Gallery = lazy(() => import('./site/Gallery').then((m) => ({ default: m.Gallery })));
const Contact = lazy(() => import('./site/Contact').then((m) => ({ default: m.Contact })));
const LegalPage = lazy(() => import('./site/Legal').then((m) => ({ default: m.LegalPage })));
const NotFound = lazy(() => import('./site/Legal').then((m) => ({ default: m.NotFound })));
const SearchPalette = lazy(() => import('./site/Search').then((m) => ({ default: m.SearchPalette })));
const preload = { about: () => import('./site/Pages'), machines: () => import('./site/Pages'), services: () => import('./site/Pages'), gallery: () => import('./site/Gallery'), contact: () => import('./site/Contact') };

type Loc = { lang: Lang; page: PageId };
const read = (): Loc => {
  const { lang, page } = parsePath(window.location.pathname);
  return { lang, page };
};

const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? '').replace(/\/$/, '');

function setMeta(sel: string, attr: string, val: string) {
  let el = document.head.querySelector<HTMLElement>(sel);
  if (!el) {
    el = document.createElement(sel.startsWith('link') ? 'link' : 'meta');
    const m = sel.match(/\[(\w+)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, val);
}

function getTheme(): Theme {
  try {  } catch { /* ignore */ }
  return 'light';
}

function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="min-h-screen-d bg-teal-950">
      <div className="mx-auto max-w-7xl px-6 pt-40 lg:px-10">
        <div className="shimmer h-3 w-28 rounded-full" />
        <div className="shimmer mt-6 h-14 w-3/4 max-w-2xl rounded-2xl sm:h-20" />
        <div className="shimmer mt-6 h-4 w-full max-w-xl rounded-full" />
        <div className="shimmer mt-3 h-4 w-2/3 max-w-md rounded-full" />
        <div className="mt-16 grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="shimmer h-56 rounded-3xl" />)}</div>
      </div>
    </div>
  );
}

/** First-visit hint when the browser language differs from the page language. */
function LangSuggest({ lang, onSwitch }: { lang: Lang; onSwitch: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_KEY) || localStorage.getItem('tp-lang-hint')) return;
      const pref = (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
      if (pref !== lang) { const t = setTimeout(() => setShow(true), 1800); return () => clearTimeout(t); }
    } catch { /* ignore */ }
  }, [lang]);
  const dismiss = () => { setShow(false); try { localStorage.setItem('tp-lang-hint', '1'); } catch { /* ignore */ } };
  const fr = lang === 'en';
  return (
    <AnimatePresence>
      {show && (
        <motion.div role="region" aria-label="Language" lang={fr ? 'fr' : 'en'} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -80, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="safe-top fixed inset-x-0 top-[4.75rem] z-[55] flex justify-center px-3 sm:top-[5.5rem]">
          <div className="flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm text-slate-900 shadow-2xl ring-1 ring-black/10">
            <span>{fr ? 'Voir ce site en français?' : 'View this site in English?'}</span>
            <button onClick={() => { dismiss(); onSwitch(); }} className="rounded-full bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark cursor-pointer">{fr ? 'Oui' : 'Yes'}</button>
            <button onClick={dismiss} aria-label={fr ? 'Non merci' : 'No thanks'} className="rounded-full px-3 py-2 font-medium text-slate-500 hover:bg-slate-100 cursor-pointer">{fr ? 'Non merci' : 'No thanks'}</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return <QuoteProvider><AppInner /></QuoteProvider>;
}

function AppInner() {
  const quote = useQuote();
  const [searchOpen, setSearchOpen] = useState(false);
  const [loc, setLoc] = useState<Loc>(read);
  const [theme, setTheme] = useState<Theme>(getTheme);
  const { lang, page } = loc;

  // Legacy hash links (#/about) → clean paths
  useEffect(() => {
    const h = window.location.hash;
    if (h.startsWith('#/')) {
      const legacy = parsePath(h.slice(1));
      window.history.replaceState(null, '', pathFor(legacy.lang, legacy.page));
      setLoc(read());
    }
  }, []);

  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('machine');
    if (m) { quote.add(m); window.history.replaceState(null, '', window.location.pathname); }
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen((v) => !v); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const on = () => { setLoc(read()); window.scrollTo({ top: 0 }); };
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);

  const go: Go = useCallback((p) => {
    window.history.pushState(null, '', pathFor(lang, p));
    startTransition(() => setLoc({ lang, page: p }));
    window.scrollTo({ top: 0 });
  }, [lang, quote]);

  const onLang = useCallback(() => {
    const next: Lang = lang === 'en' ? 'fr' : 'en';
    try { localStorage.setItem(LANG_KEY, next); } catch { /* ignore */ }
    window.history.pushState(null, '', pathFor(next, page));
    setLoc({ lang: next, page });
  }, [lang, page]);

  const onTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0a1226');
    try { localStorage.setItem('tp-theme', theme); } catch { /* ignore */ }
  }, [theme]);

  // SEO: title, description, canonical, hreflang, Open Graph
  useEffect(() => {
    const m = SEO[lang][page];
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
    document.title = m.title;
    setMeta('meta[name="description"]', 'content', m.desc);
    setMeta('meta[property="og:title"]', 'content', m.title);
    setMeta('meta[property="og:description"]', 'content', m.desc);
    setMeta('meta[property="og:locale"]', 'content', lang === 'fr' ? 'fr_CA' : 'en_CA');
    const base = SITE_URL || window.location.origin;
    setMeta('link[rel="canonical"]', 'href', base + pathFor(lang, page));
    setMeta('meta[property="og:url"]', 'content', base + pathFor(lang, page));
    setMeta('link[hreflang="en"]', 'href', base + pathFor('en', page));
    setMeta('link[hreflang="fr"]', 'href', base + pathFor('fr', page));
    trackPage(pathFor(lang, page), m.title);
  }, [lang, page]);

  useEffect(() => {
    initAnalytics();
    // Warm up the other page chunks when the browser is idle so navigation feels instant.
    const warm = () => Object.values(preload).forEach((f) => f());
    'requestIdleCallback' in window ? (window as unknown as { requestIdleCallback: (f: () => void) => void }).requestIdleCallback(warm) : setTimeout(warm, 3000);
  }, []);

  return (
    <LangProvider lang={lang}>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-white">{lang === 'fr' ? 'Passer au contenu' : 'Skip to content'}</a>
        <Navbar page={page} go={go} chrome={{ onLang, theme, onTheme, onSearch: () => setSearchOpen(true) }} />
        <main id="main">
          <div key={`${lang}-${page}`}>
            <Suspense fallback={<PageSkeleton />}>
              {page === 'home' && <Home go={go} />}
              {page === 'about' && <About go={go} />}
              {page === 'machines' && <Machines go={go} />}
              {page === 'services' && <Services go={go} />}
              {page === 'gallery' && <Gallery />}
              {page === 'contact' && <Contact />}
              {(page === 'privacy' || page === 'terms') && <LegalPage kind={page} />}
              {page === 'notfound' && <NotFound go={go} />}
            </Suspense>
          </div>
        </main>
        <Footer go={go} />
      </MotionConfig>
    </LangProvider>
  );
}
