import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { LayoutGrid, Menu, X, Phone, MapPin, Mail, Linkedin, ArrowUpRight, ArrowUp, Sun, Moon, Search, ClipboardList } from 'lucide-react';
import { LOGO, NAV, SITE, img, type Go, type PageId } from './data';
import { ease } from './ui';
import { useI18n } from './i18n';
import { useQuote } from './quote';

export type Theme = 'light' | 'dark';
type Chrome = { onLang: () => void; theme: Theme; onTheme: () => void; onSearch: () => void };

function Controls({ onLang, theme, onTheme, onSearch, className = '' }: Chrome & { className?: string }) {
  const { lang, t } = useI18n();
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <button onClick={onSearch} aria-label={t('Search the site')} title={`${t('Search the site')} (Ctrl K)`} className="flex h-10 w-10 items-center justify-center bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"><Search className="h-4 w-4" /></button>
      <button onClick={onLang} lang={lang === 'en' ? 'fr' : 'en'} aria-label={lang === 'en' ? 'Passer au français' : 'Switch to English'} title={lang === 'en' ? 'Français' : 'English'} className="mono flex h-10 min-w-10 items-center justify-center rounded-full bg-white/10 px-3 text-[11px] font-bold text-white transition-colors hover:bg-white/20 cursor-pointer">{lang === 'en' ? 'FR' : 'EN'}</button>
      <button onClick={onTheme} aria-label={theme === 'dark' ? t('Switch to light mode') : t('Switch to dark mode')} title={theme === 'dark' ? t('Light mode') : t('Dark mode')} className="flex h-10 w-10 items-center justify-center bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer">{theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
    </div>
  );
}

export function Navbar({ page, go, chrome }: { page: PageId; go: Go; chrome: Chrome }) {
  const { t } = useI18n();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    setHidden(y > prev && y > 500 && !open);
  });
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  // Lets sticky filter bars slide up to the top when the navbar hides while scrolling down.
  useEffect(() => { document.documentElement.style.setProperty('--sticky-top', hidden ? '0px' : window.innerWidth >= 640 ? '96px' : '84px'); }, [hidden]);
  const nav = (p: PageId) => { setOpen(false); go(p); };

  return (
    <>
      <motion.header animate={{ y: hidden ? '-130%' : 0 }} transition={{ duration: 0.35, ease }} className="safe-top fixed inset-x-0 top-0 z-50 bg-teal-950 shadow-lg shadow-black/20">
        <div className="flex h-20 items-stretch justify-between px-4 sm:h-24 sm:px-8 xl:h-[7.4rem] xl:px-[5%]">
          <div className="flex items-center">
            <button onClick={() => nav('home')} aria-label={t('TechPro Industries home')} className="cursor-pointer pr-0 xl:pr-10">
              <img src={LOGO} alt="TechPro Industries Inc." className="h-14 w-auto sm:h-16 xl:h-[5.75rem]" />
            </button>
            <span className="my-4 hidden w-px self-stretch bg-white/15 xl:block" />
          </div>

          <nav className="hidden flex-1 items-stretch pl-4 lg:flex xl:pl-6" aria-label={t('Primary')}>
            {NAV.map((n) => (
              <button key={n.id} onClick={() => nav(n.id)} className={`relative px-4 text-[15px] font-medium transition-colors cursor-pointer xl:px-[26px] xl:text-lg ${page === n.id ? 'text-[#ee0d08]' : 'text-white hover:text-white/70'}`}>
                {page === n.id && <span className="absolute left-1/2 top-2 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent border-t-[#ee0d08]" />}
                {t(n.label)}
              </button>
            ))}
          </nav>

          <div className="flex items-center">
            <span className="my-4 mr-6 hidden w-px self-stretch bg-white/15 xl:block" />
            <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="hidden pr-6 text-base font-medium text-white md:block">Tel. {SITE.phone}</a>
            <span className="my-4 hidden w-px self-stretch bg-white/15 xl:block" />
            <button onClick={() => nav('contact')} aria-label={t('Contact')} className="ml-4 hidden h-11 w-11 items-center justify-center text-white transition-colors hover:text-[#ee0d08] xl:flex cursor-pointer"><LayoutGrid className="h-7 w-7" strokeWidth={1.75} /></button>
            <button onClick={() => setOpen(true)} aria-label={t('Open menu')} title={t('Menu')} className="flex h-11 w-11 items-center justify-center text-white lg:hidden cursor-pointer"><Menu className="h-6 w-6" /></button>
          </div>
        </div>
        <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }} transition={{ duration: 0.7, ease }}
            className="safe-top safe-bottom fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-teal-950 px-6 py-5 text-white">
            <div className="aurora"><i /><i /><i /></div>
            <div className="relative flex items-center justify-between">
              <img src={LOGO} alt="" className="h-12 w-auto" />
              <button onClick={() => setOpen(false)} aria-label={t('Close menu')} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 cursor-pointer"><X className="h-5 w-5" /></button>
            </div>
            <nav className="relative mt-10 flex flex-1 flex-col" aria-label={t('Mobile')}>
              {[{ id: 'home' as PageId, label: 'Home' }, ...NAV].map((n, i) => (
                <motion.button key={n.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.55, ease }} onClick={() => nav(n.id)}
                  className={`flex items-center justify-between border-b border-white/10 py-4 text-left font-display text-3xl font-bold cursor-pointer sm:text-4xl ${page === n.id ? 'text-brand' : ''}`}>
                  {t(n.label)}<ArrowUpRight className="h-6 w-6 opacity-50" />
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer({ go }: { go: Go }) {
  const { t } = useI18n();
  return (
    <footer className="relative isolate overflow-hidden bg-[#142340] text-white">
      <img src="/orig/footerbg.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
            <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10 lg:pt-20">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src={LOGO} alt="TechPro Industries Inc." className="h-16 w-auto" />
            <p className="mt-5 text-sm leading-relaxed text-white/60">{t(SITE.tagline)}</p>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white">{t('Useful Links')}</h4>
            <ul className="mt-4 space-y-1 text-sm">
              {[{ id: 'home' as PageId, label: 'Home' }, ...NAV].map((n) => (
                <li key={n.id}><button onClick={() => go(n.id)} className="inline-block py-1.5 text-white/75 transition-all hover:translate-x-1.5 hover:text-white cursor-pointer">{t(n.label)}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white">{t('Office Address')}</h4>
            <p className="mt-5 flex gap-3 text-sm leading-relaxed text-white/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{SITE.address}</p>
            <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="mt-2 flex gap-3 py-1.5 text-base font-semibold text-white hover:text-brand"><Phone className="h-4 w-4 text-brand" />{SITE.phone}</a>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white">{t('Email Address')}</h4>
            <p className="mt-5 text-sm text-white/60">{t('Interested in working with us?')}</p>
            <a href={`mailto:${SITE.email}`} className="mt-1 flex gap-3 py-1.5 text-base font-semibold text-white hover:text-brand"><Mail className="h-4 w-4 text-brand" />{SITE.email}</a>
            <h4 className="mt-8 text-xl font-bold text-white">{t('Follow Us')}</h4>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label={t('TechPro Industries on LinkedIn')} className="mt-4 inline-flex h-10 w-10 items-center justify-center bg-white/10 transition-colors hover:bg-brand"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 border-t border-white/10 px-6 py-5 pb-8 text-center text-xs text-white sm:flex-row lg:px-10">
        <p>© 2026 TechPro Industries Inc. {t('Developed By')} <a href="https://handysolver.com/" target="_blank" rel="noreferrer" className="font-semibold text-brand underline-offset-4 transition-colors hover:text-brand hover:underline">handysolver.</a></p>
              </div>
    </footer>
  );
}

export function MobileBar({ page, go }: { page: PageId; go: Go }) {
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 280));
  if (page === 'contact') return null;
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }} transition={{ duration: 0.5, ease }} className="safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-3 lg:hidden">
          <div className="glass pointer-events-auto mx-auto grid max-w-md grid-cols-2 gap-1 rounded-full bg-teal-950/80 p-1.5 shadow-2xl shadow-black/40">
            <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white active:bg-white/10"><Phone className="h-4 w-4 text-brand" /> {t('Call')}</a>
            <button onClick={() => go('contact')} className="flex h-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white active:bg-brand-dark cursor-pointer">{t('Get In Touch')}</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Floating quote list, WhatsApp chooser and back-to-top buttons */
export function Fabs({ page, go }: { page: PageId; go: Go }) {
  const { t } = useI18n();
  const quote = useQuote();
  const { scrollY } = useScroll();
  const [top, setTop] = useState(false);
  const [wa, setWa] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setTop(y > 700));
  useEffect(() => { setWa(false); }, [page]);
  useEffect(() => {
    if (!wa) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setWa(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [wa]);
  const link = (phone: string) => `https://wa.me/1${phone.replace(/\D/g, '')}?text=${encodeURIComponent(t('Hello TechPro, I would like to enquire about your machining services.'))}`;
  const people = SITE.contacts.filter((c) => c.wa);
  return (
    <div className={`safe-bottom pointer-events-none fixed right-3 z-40 flex flex-col items-end gap-3 sm:right-5 ${page === 'contact' ? 'bottom-4' : 'bottom-[5.25rem]'} lg:bottom-6`}>
      <AnimatePresence>
        {quote.items.length > 0 && page !== 'contact' && (
          <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={() => go('contact')}
            className="pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-brand pl-4 pr-5 text-sm font-semibold text-white shadow-[0_10px_30px_-6px_rgba(238,43,54,.7)] transition-colors hover:bg-brand-dark cursor-pointer">
            <ClipboardList className="h-4 w-4" />{t('Request a quote')}<span className="mono flex h-6 min-w-6 items-center justify-center rounded-full bg-white/25 px-1.5 text-[11px]">{quote.items.length}</span>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {top && (
          <motion.button initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t('Back to top')} title={t('Back to top')}
            className="glass pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-teal-950/80 text-white shadow-xl transition-colors hover:bg-brand cursor-pointer"><ArrowUp className="h-5 w-5" /></motion.button>
        )}
      </AnimatePresence>
      <div className="relative flex flex-col items-end">
        <AnimatePresence>
          {wa && (
            <motion.div role="dialog" aria-label={t('Chat on WhatsApp')} initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.95 }} transition={{ duration: 0.25, ease }}
              className="pointer-events-auto absolute bottom-[calc(100%+0.75rem)] right-0 w-72 overflow-hidden rounded-3xl bg-white p-2 shadow-2xl ring-1 ring-black/10">
              <p className="px-4 pb-2 pt-3 text-xs font-semibold uppercase tracking-wide text-navy/50">{t('Chat on WhatsApp')}</p>
              {people.map((c) => (
                <a key={c.name} href={link(c.phone)} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-[#25D366]/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] font-display font-bold text-white">{c.name[0]}</span>
                  <span className="min-w-0"><span className="block font-semibold text-navy">{c.name}</span><span className="block text-sm text-navy/60">{c.phone}</span></span>
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button onClick={() => (people.length === 1 ? window.open(link(people[0].phone), '_blank', 'noreferrer') : setWa((v) => !v))} aria-label={t('Chat on WhatsApp')} aria-expanded={wa} title={t('Chat on WhatsApp')}
          className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,.7)] transition-transform hover:scale-110 sm:h-14 sm:w-14 cursor-pointer">
          {wa ? <X className="h-6 w-6" /> : <svg viewBox="0 0 32 32" className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.19 1.6 6.01L4 28l7.1-1.86a12.03 12.03 0 0 0 4.94 1.05h.01C22.68 27.19 28 21.8 28 15.17 28 8.4 22.7 3 16.04 3Zm0 21.9a10 10 0 0 1-5.1-1.4l-.37-.22-4.21 1.1 1.12-4.1-.24-.38a9.9 9.9 0 0 1-1.52-5.27c0-5.5 4.5-9.97 10.04-9.97 5.4 0 9.8 4.45 9.8 9.9 0 5.5-4.5 10.34-9.52 10.34Zm5.5-7.5c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.3 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" /></svg>}
        </button>
      </div>
    </div>
  );
}
