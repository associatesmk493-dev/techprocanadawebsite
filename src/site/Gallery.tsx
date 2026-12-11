import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { GALLERY, GALLERY_CATS, img, ratio } from './data';
import { useI18n } from './i18n';
import { bus } from './bus';
import { PageHero, Photo, Reveal, ease } from './ui';

type Item = (typeof GALLERY)[number];
const catLabel = (id: string) => GALLERY_CATS.find((c) => c.id === id)?.label ?? '';

function Lightbox({ items, i, set }: { items: Item[]; i: number; set: (n: number | null) => void }) {
  const { t } = useI18n();
  const n = items.length;
  const [dir, setDir] = useState(1);
  const step = useCallback((d: number) => { setDir(d); set((i + d + n) % n); }, [i, n, set]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') set(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [step, set]);
  useEffect(() => { [1, -1].forEach((d) => { const im = new Image(); im.src = img(items[(i + d + n) % n].key); }); }, [i, n, items]);
  const g = items[i];
  const caption = t(g.cap || catLabel(g.cat));
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="safe-top safe-bottom fixed inset-0 z-[80] flex flex-col bg-black/95 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label={t('Photo viewer')}>
      <div className="flex items-center justify-between px-5 py-4 text-white">
        <p className="mono text-[11px] uppercase text-white/60">{String(i + 1).padStart(2, '0')} / {n}</p>
        <button onClick={() => set(null)} aria-label={t('Close')} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"><X className="h-5 w-5" /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" onClick={() => set(null)}>
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.img key={g.key} src={img(g.key)} alt={`${caption} — TechPro Industries`} custom={dir}
            variants={{ in: (d: number) => ({ opacity: 0, x: 80 * d, scale: 0.96 }), show: { opacity: 1, x: 0, scale: 1 }, out: (d: number) => ({ opacity: 0, x: -80 * d, scale: 0.96 }) }}
            initial="in" animate="show" exit="out" transition={{ duration: 0.45, ease }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35}
            onDragEnd={(_, info) => { if (info.offset.x < -70) step(1); else if (info.offset.x > 70) step(-1); }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full cursor-grab select-none rounded-xl object-contain active:cursor-grabbing" />
        </AnimatePresence>
        <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={t('Previous photo')} className="glass absolute left-2 hidden h-12 w-12 items-center justify-center rounded-full text-white sm:flex cursor-pointer"><ChevronLeft /></button>
        <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={t('Next photo')} className="glass absolute right-2 hidden h-12 w-12 items-center justify-center rounded-full text-white sm:flex cursor-pointer"><ChevronRight /></button>
      </div>
      <p className="px-5 py-4 text-center text-sm text-white/70">{caption}</p>
    </motion.div>
  );
}

export function Gallery() {
  const { t } = useI18n();
  const [sel, setSel] = useState<number | null>(null);
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState(() => { const v = bus.gallery; bus.gallery = ''; return v; });
  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return GALLERY.filter((g) => (cat === 'all' || g.cat === cat) && (!needle || `${t(g.cap)} ${g.cap} ${t(catLabel(g.cat))} ${catLabel(g.cat)}`.toLowerCase().includes(needle)));
  }, [cat, q, t]);
  const count = (id: string) => GALLERY.filter((g) => id === 'all' || g.cat === id).length;
  return (
    <>
      <PageHero eyebrow={t('Gallery')} title={t('Gallery')} image="g28" />
      <section className="bg-mist pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-10">
          {items.length === 0 ? (
            <p className="py-20 text-center text-navy/60" role="status">{t('No photos match your search.')}</p>
          ) : (
            <div className="masonry" key={`${cat}|${q}`}>
              {items.map((g, k) => (
                <Reveal key={g.key} delay={(k % 4) * 0.05} y={24} blur={false}>
                  <button onClick={() => setSel(k)} aria-label={`${t('Open photo')} ${k + 1}: ${t(g.cap || catLabel(g.cat))}`} className="group relative block w-full overflow-hidden rounded-3xl cursor-zoom-in">
                    <Photo k={g.key} small alt={`${t(g.cap || catLabel(g.cat))} — TechPro Industries`} style={{ aspectRatio: ratio(g.key) }} className="w-full" imgClass="group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute inset-x-4 bottom-4 flex items-center justify-between text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <span>{g.cap ? t(g.cap) : ''}</span><ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
      <AnimatePresence>{sel !== null && <Lightbox items={items} i={sel} set={setSel} />}</AnimatePresence>
    </>
  );
}
