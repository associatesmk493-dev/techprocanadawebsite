import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, BadgeCheck, Cog, Factory, Gauge, Globe2, Handshake, Settings, ShieldCheck, ThumbsUp, UserCog } from 'lucide-react';
import { CAPABILITIES, FEATURES, HERO, HERO_MACHINES, HOME_MACHINES, WHY, img, type Go, type PageId } from './data';
import { useI18n } from './i18n';
import { Button, CtaBand, Eyebrow, Photo, Reveal, SplitHeading, Spot, Tilt, canHover, ease } from './ui';

const FEATURE_ICONS = [Gauge, Factory, Cog];
const WHY_ICONS = [UserCog, Settings, ThumbsUp, Globe2, BadgeCheck, Handshake];
const CheckCircle2 = ShieldCheck;

function Hero({ go }: { go: Go }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 160]);
  const fade = useTransform(scrollY, [0, 600], [0.3, 0.05]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 80, damping: 18 });
  const smy = useSpring(my, { stiffness: 80, damping: 18 });
  const mX = useTransform(smx, (v) => v * 26);
  const mY = useTransform(smy, (v) => v * 18);
  const rot = useTransform(smx, (v) => v * 5);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % HERO_MACHINES.length), 6500);
    return () => clearInterval(t);
  }, []);
  const v = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
  return (
    <section
      className="hero-grad relative isolate flex min-h-screen-d items-center overflow-hidden text-white"
      onMouseMove={(e) => { if (!canHover()) return; mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}
    >

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pb-36 pt-32 sm:pt-36 lg:grid-cols-[1fr_1fr] lg:gap-6 lg:px-10">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 0.1 }} className="relative z-10 max-w-2xl">
          <span className="inline-block bg-white/25 px-4 py-2 text-sm font-semibold">{t(HERO.kicker)}</span>
          <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
            {t(HERO.title).split(' ').map((w, k) => (
              <span key={k} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span className="inline-block" variants={{ hidden: { y: '115%' }, show: { y: 0 } }} transition={{ duration: 0.9, ease, delay: k * 0.07 }}>
                  <span>{w}</span>&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p variants={v} transition={{ duration: 0.8, ease }} className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{t(HERO.body)}</motion.p>
          <motion.p variants={v} transition={{ duration: 0.8, ease }} className="mt-5 font-display text-lg font-bold sm:text-xl">{t(HERO.cta)}</motion.p>
          <motion.div variants={v} transition={{ duration: 0.8, ease }} className="mt-8"><Button onClick={() => go('contact')}>{t('Get In Touch')}</Button></motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-y-0 left-1/2 -z-[5] w-screen -translate-x-1/2 mix-blend-multiply">
          <AnimatePresence initial={false}>
            <motion.img key={i} src={`/orig/hero${i + 1}.png`} alt={t('TechPro machine')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 h-full w-full object-cover object-right opacity-50 md:opacity-100" />
          </AnimatePresence>
        </div>
        <div className="absolute bottom-24 left-6 flex items-center gap-2 sm:gap-3 lg:bottom-28 lg:left-10" role="tablist" aria-label={t('Hero slides')}>
          {HERO_MACHINES.map((_, k) => (
            <button key={k} role="tab" aria-selected={k === i} aria-label={`${t('Slide')} ${k + 1}`} onClick={() => setI(k)} className="group relative h-10 w-12 cursor-pointer sm:w-16">
              <span className="absolute inset-x-0 top-1/2 h-0.5 rounded bg-white/20" />
              {k === i && <motion.span key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6.5, ease: 'linear' }} className="absolute inset-x-0 top-1/2 h-0.5 origin-left rounded bg-brand" />}
            </button>
          ))}
        </div>
        
      </div>
    </section>
  );
}

export function Home({ go }: { go: Go }) {
  const { t, spec } = useI18n();
  return (
    <>
      <Hero go={go} />

      {/* Three feature highlights */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3 lg:px-10">
          {FEATURES.map((f, k) => {
            const Icon = FEATURE_ICONS[k];
            return (
              <Reveal key={f.title} delay={k * 0.1}>
                <div className="flex items-start gap-5">
                  <img src={`/orig/fi${k + 1}.png`} alt="" className="h-14 w-14 shrink-0 object-contain" />
                  <div>
                    <h3 className="text-xl font-bold leading-snug">{t(f.title)}</h3>
                    <p className="mt-2 text-sm text-white/70">{t(f.text)}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div className="relative aspect-[27/20] w-full">
            <motion.img src="/orig/who1.jpg" alt={t('Building Quality Industrial')} initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease }} className="absolute left-0 top-0 aspect-[4/3] w-[53%] rounded-[2px] object-cover" />
            <motion.img src="/orig/who2.jpg" alt={t('Quality Control System')} loading="lazy" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease, delay: 0.15 }} className="absolute bottom-0 right-0 aspect-[4/3] w-[67%] rounded-[2px] border-2 border-white object-cover shadow-lg" />
          </div>
          <div>
            <Reveal><span className="inline-block bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{t('Who We Are')}</span></Reveal>
            <SplitHeading text={t('Independent. Reliable. Machining with Purpose.')} className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-5xl" />
            <Reveal delay={0.15}>
              <p className="mt-6 leading-relaxed text-navy/70">{t('Since 2006, TechPro Industries has delivered precision machining and fabrication for Canada’s steel, mining, power, and automation sectors.')}</p>
              <h3 className="mt-8 border-t-2 border-brand bg-mist px-5 py-3 text-base font-semibold text-brand">{t('What’s Next')}</h3>
              <p className="mt-5 leading-relaxed text-navy/70">{t('As we look ahead, TechPro is committed to expanding into automation and advanced manufacturing technologies — positioning ourselves at the forefront of smart, efficient production. Our focus remains on helping OEMs, Tier 1 suppliers, and engineering firms tackle tomorrow’s challenges with dependable, forward-thinking solutions.')}</p>
              <p className="mt-2 leading-relaxed text-navy/70">{t('We’re not just building parts — we’re building trust, performance, and long-term partnerships.')}</p>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-navy/70">
                {['Quality Control System', 'Building Quality Industrial'].map((x) => <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand" />{t(x)}</li>)}
              </ul>
              <div className="mt-8"><Button onClick={() => go('about')}>{t('Explore More')}</Button></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative overflow-hidden bg-teal-950 text-white">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="px-6 py-16 sm:py-24 lg:py-28 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-10">
            <span className="inline-block bg-white/10 px-3 py-1 text-xs font-semibold text-brand">{t('Our Specialized Capabilities')}</span>
            <SplitHeading text={t('Built to serve every industrial need.')} className="mt-5 max-w-xl text-3xl font-bold leading-tight sm:text-5xl" />
            <Reveal delay={0.15}><p className="mt-5 max-w-xl text-white/85">{t('We tackle industry’s toughest machining demands —empowering innovation with scalable, high-performance manufacturing solutions.')}</p></Reveal>
            <ul className="mt-8 max-w-xl">
              {CAPABILITIES.map((c) => (
                <li key={c.n} className="border-b border-white/15">
                  <button onClick={() => go('services')} className="group flex w-full items-center gap-5 py-5 text-left text-lg font-bold cursor-pointer sm:text-xl">
                    <span className="w-8 text-base font-medium text-white/90">{c.n}</span>
                    <span className="flex-1">{t(c.title)}</span>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-10"><Button onClick={() => go('services')}>{t('Explore More')}</Button></div>
          </div>
          <motion.div initial={{ y: 140, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1, ease }} className="hidden min-h-[34rem] overflow-hidden rounded-l-[50%] lg:block">
            <img src="/orig/cap.jpg" alt={t('High-Precision CNC and Manual Machining')} loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-white bg-[url(/orig/map.png)] bg-contain bg-bottom bg-no-repeat py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {WHY.map((w, k) => {
            const Icon = WHY_ICONS[k];
            return (
              <Reveal key={w.n} delay={(k % 3) * 0.08}>
                <div className="relative h-full rounded-md bg-mist p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <Icon className="h-7 w-7 text-brand" />
                  <h3 className="mt-3 text-lg font-bold text-navy">{t(w.title)}</h3>
                  <p className="mt-1 text-sm text-navy/60">{t(w.text)}</p>
                  <span className="absolute right-5 top-4 text-3xl font-bold text-navy/10">{w.n}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand go={go} label="Explore More" />

      {/* Machines */}
      <section className="bg-white pb-20 pt-6 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <span className="inline-block bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{t('Our Machines')}</span>
            <SplitHeading text={t('Discover the future of factories and industries')} className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight text-navy sm:text-5xl" />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {HOME_MACHINES.map((m, k) => (
              <Reveal key={m.name} delay={k * 0.1}>
                <div className="flex h-full flex-col rounded-md bg-mist p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img src={`/orig/m${k + 1}.png`} alt={m.name} loading="lazy" className="mb-5 aspect-[4/3] w-full object-contain" />
                  <h3 className="text-xl font-bold leading-snug text-navy">{m.name}</h3>
                  <ul className="mt-4 space-y-1 text-sm text-navy/65">
                    {m.specs.map((sp) => <li key={sp}>{spec(sp)}</li>)}
                  </ul>
                  <button onClick={() => go('contact', m.name)} className="mt-4 flex w-full items-center justify-between py-2 text-sm text-navy/80 cursor-pointer hover:text-brand">
                    <span>{t('Get details')}</span>
                    <span className="flex h-7 w-7 items-center justify-center bg-navy/10"><ArrowRight className="h-4 w-4" /></span>
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
