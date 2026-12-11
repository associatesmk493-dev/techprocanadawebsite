import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Building2, ChevronLeft, ChevronRight, Cog, Flame, RotateCcw, Star, ThumbsUp, Weight, Wrench } from 'lucide-react';
import { BENEFITS, MACHINE_GROUPS, PROCESS, PROCESS_LONG, SERVICE_GROUPS, VALUES, img, type Go } from './data';
import { useI18n } from './i18n';
import { sendEnquiry } from './mail';
import { Button, CtaBand, Eyebrow, PageHero, Photo, Process, Reveal, SplitHeading, Spot, ease } from './ui';

const SERVICES_INTRO = 'At TechPro Industries Inc., we deliver full-spectrum manufacturing and fabrication solutions tailored to the unique needs of each industry we serve. From high-precision machining to complete assembly and prototyping, we provide dependable, end-to-end support across every stage of the manufacturing process.';

/* ───────────────────────── About ───────────────────────── */
const ABOUT_SERVICES = [
  { t: 'Hydraulic & Pneumatic Line Support', d: 'Pipe threading crimping hydraulic pneumatic lines. Leak-proof performance full system readiness.', k: 'svc6' },
  { t: 'CNC Machining & Components', d: 'High-precision components for heavy-duty industries. Advanced CNC machining for complex assemblies.', k: 'svc1' },
  { t: 'Custom Welding & Fabrication', d: 'Certified welding and fabrication for all projects. MIG, TIG, stick welding with precision.', k: 'svc2' },
  { t: 'Reverse Engineering & Rebuilds', d: 'Reverse engineering worn parts legacy upgrades. Reduce downtime boost equipment performance fast.', k: 'svc3' },
  { t: 'Component Machining & Overhaul Support', d: 'Manufacture repair recondition mining equipment parts. Machining oversized rugged components for mining.', k: 'svc4' },
  { t: 'Fabrication & Assembly of Heavy Structures', d: '10-ton cranes 40-foot clamping tables. Large fabrications subassemblies heavy reinforcements.', k: 'svc5' },
];

export function About({ go }: { go: Go }) {
  const { t } = useI18n();
  const rail = useRef<HTMLDivElement>(null);
  const slide = (d: number) => rail.current?.scrollBy({ left: d * 300, behavior: 'smooth' });
  const ICONS = [Wrench, ThumbsUp, Star];
  return (
    <>
      <section className="relative isolate flex min-h-[15rem] items-end overflow-hidden bg-teal-950 pb-10 pt-32 text-white sm:min-h-[20rem]">
        <img src="/orig/aboutbanner.webp" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/30" />
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10"><h1 className="text-4xl font-bold sm:text-5xl">{t('About Us')}</h1></div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <Reveal>
            <span className="inline-block bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{t('About Industry')}</span>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">{t('Welcome to TechPro, your trusted partner in custom machining, built on quality, precision, and reliability.')}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {['Craftsmanship', 'Reliability', 'Results'].map((w, k) => { const I = ICONS[k]; return (
              <Reveal key={w} delay={k * 0.08}><div className="flex flex-col items-center gap-3"><I className="h-8 w-8 text-navy" /><span className="text-sm font-bold text-navy sm:text-base">{t(w)}</span></div></Reveal>
            ); })}
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 px-6 md:grid-cols-2 lg:px-10">
          {[
            { img: '/orig/mission.webp', h: 'Our Mission', p: 'Our mission is to deliver high-quality, reliable machining and fabrication solutions that meet the evolving needs of modern industry, with precision, efficiency, and integrity.' },
            { img: '/orig/vision.webp', h: 'Our Vision', p: 'To be the go-to machining partner for organizations that demand precision, reliability, and long-term value.' },
          ].map((c, k) => (
            <Reveal key={c.h} delay={k * 0.1}>
              <div className="group h-full overflow-hidden bg-mist transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden"><img src={c.img} alt={t(c.h)} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="border-b-2 border-brand p-6">
                  <h3 className="text-lg font-bold text-navy">{t(c.h)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">{t(c.p)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <Reveal><img src="/orig/drives.webp" alt={t('What Drives Us')} loading="lazy" className="aspect-[4/3] w-full object-cover" /></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-bold text-brand">{t('What Drives Us')}</h2>
            <p className="mt-3 font-bold text-navy">{t('At TechPro, our mission is simple:')}</p>
            <p className="mt-3 text-sm leading-relaxed text-navy/65">{t('To deliver precision-engineered solutions with uncompromising quality and unmatched customer service — helping our clients build stronger, more efficient industrial systems.')}</p>
            <p className="mt-4 text-sm leading-relaxed text-navy/65">{t('We view every project as a partnership and every client relationship as an opportunity to create long-term value. Whether it’s a single prototype or a high-volume production run, we approach every job with the same level of care, commitment, and expertise.')}</p>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-10">
          <Reveal>
            <h2 className="text-3xl font-bold text-brand">{t('What We Value')}</h2>
            <p className="mt-3 font-bold text-navy">{t('We’ve built our business on the foundation of quality, reliability, and service. These values shape everything we do:')}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy/65">
              {VALUES.map((v) => <li key={v.t}>{t(v.t)} – {t(v.d)}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1}><img src="/orig/team.webp" alt={t('Teamwork')} loading="lazy" className="aspect-[4/3] w-full object-cover" /></Reveal>
        </div>
      </section>

      <section className="bg-white pb-16 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <Reveal>
            <span className="inline-block bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{t('Services')}</span>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">{t('Providing solutions of every kind')}</h2>
            <p className="mt-4 text-sm leading-relaxed text-navy/65">{t(SERVICES_INTRO)}</p>
            <div className="mt-6 flex gap-2">
              <button onClick={() => slide(-1)} aria-label={t('Previous')} className="flex h-9 w-9 items-center justify-center bg-navy/10 transition-colors hover:bg-brand hover:text-white cursor-pointer"><ChevronLeft className="h-4 w-4" /></button>
              <button onClick={() => slide(1)} aria-label={t('Next')} className="flex h-9 w-9 items-center justify-center bg-navy/10 transition-colors hover:bg-brand hover:text-white cursor-pointer"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </Reveal>
          <div ref={rail} className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 lg:mx-0 lg:px-0">
            {ABOUT_SERVICES.map((sv) => (
              <button key={sv.t} onClick={() => go('services')} className="group flex w-[16.5rem] shrink-0 snap-start flex-col overflow-hidden bg-mist text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <Photo k={sv.k} small alt={t(sv.t)} className="aspect-[4/3]" imgClass="group-hover:scale-110" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-bold leading-snug text-navy">{t(sv.t)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">{t(sv.d)}</p>
                  <span className="mt-auto flex items-center justify-between pt-5 text-xs text-navy/80"><span>{t('Learn More')}</span><span className="flex h-6 w-6 items-center justify-center bg-navy/10"><ArrowUpRight className="h-3.5 w-3.5" /></span></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <CtaBand go={go} />
    </>
  );
}

/* ───────────────────────── Machines ───────────────────────── */
function SpecLine({ s }: { s: string }) {
  const { t } = useI18n();
  const i = s.indexOf(': ');
  return i > 0
    ? <li className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2 text-sm"><span className="mono text-[10.5px] uppercase text-white/45">{t(s.slice(0, i))}</span><span className="text-right text-white/90">{s.slice(i + 2)}</span></li>
    : <li className="flex items-center gap-2 border-b border-white/10 py-2 text-sm text-white/85"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" />{t(s)}</li>;
}

const BENEFIT_ICONS = [RotateCcw, Building2, Flame, Cog, Weight, Wrench];

function QuestionForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const field = 'w-full border border-navy/10 bg-mist px-4 py-3 text-[16px] text-navy outline-none transition-colors placeholder:text-navy/40 focus:border-brand';
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get('_honey')) return;
    setStatus('sending');
    try {
      await sendEnquiry({ name: String(d.get('Full Name') ?? ''), email: String(d.get('Email') ?? ''), phone: String(d.get('Phone') ?? ''), message: String(d.get('Message') ?? ''), page: 'Our Machines page' });
      setStatus('ok'); form.reset();
    } catch { setStatus('error'); }
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="Full Name" required placeholder={t('Full Name')} autoComplete="name" className={field} />
      <input name="Email" type="email" required placeholder={t('Email Address')} autoComplete="email" className={field} />
      <input name="Phone" type="tel" placeholder={t('Phone')} autoComplete="tel" className={field} />
      <textarea name="Message" required rows={5} placeholder={t('Write Here...')} className={field + ' resize-y'} />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit">{status === 'sending' ? t('Sending…') : t('Send Message')}</Button>
        {status === 'ok' && <p role="status" className="text-sm font-medium text-emerald-600">{t('Your message has been sent — we’ll get back to you soon.')}</p>}
        {status === 'error' && <p role="alert" className="text-sm font-medium text-brand">{t('Sorry, we could not send your message right now.')}</p>}
      </div>
    </form>
  );
}

export function Machines({ go }: { go: Go }) {
  const { t, spec } = useI18n();
  return (
    <>
      <section className="relative isolate flex min-h-[15rem] items-end overflow-hidden bg-teal-950 pb-10 pt-32 text-white sm:min-h-[20rem]">
        <img src="/orig/slider09.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/20" />
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10"><h1 className="text-4xl font-bold sm:text-5xl">{t('Our Machines')}</h1></div>
      </section>

      <section className="bg-white pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">{t('Our Machines')}:</h2>
            <p className="mt-3 text-sm text-navy/65">{t('Information about the advanced machinery and technology used in your operations, with visuals and specifications.')}</p>
          </Reveal>
          <div className="mt-10 space-y-12">
            {MACHINE_GROUPS.map((g) => (
              <div key={g.id}>
                <Reveal><h3 className="text-2xl font-bold text-navy">{t(g.title)}</h3></Reveal>
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {g.machines.map((m, k) => (
                    <Reveal key={m.name} delay={(k % 3) * 0.07}>
                      <div className="flex h-full flex-col rounded-sm bg-mist p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <h4 className="text-lg font-bold leading-snug text-navy">{t(m.name)}</h4>
                        <ul className="mt-4 space-y-1 text-sm text-navy/65">{m.specs.map((sp) => <li key={sp}>{spec(sp)}</li>)}</ul>
                        <button onClick={() => go('contact')} className="mt-auto flex w-full items-center justify-between pt-6 text-sm text-navy/80 cursor-pointer hover:text-brand">
                          <span>{t('Get Details')}</span>
                          <span className="flex h-7 w-7 items-center justify-center bg-navy/10"><ArrowUpRight className="h-4 w-4" /></span>
                        </button>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-24">
        <img src="/orig/featuresbg.png" alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="inline-block bg-white/10 px-3 py-1 text-xs font-semibold uppercase text-brand">{t('Our Benefit')}</span>
          <h2 className="mb-10 mt-5 max-w-3xl text-3xl font-bold sm:text-5xl">{t('Additional Capabilities Across')} <span className="text-brand">{t('All Sectors')}</span></h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((b, k) => { const I = BENEFIT_ICONS[k]; return (
              <Reveal key={b} delay={(k % 2) * 0.06}><div className="flex h-full items-center gap-4 rounded-sm bg-white px-5 py-5 text-navy transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"><span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand/10 text-brand"><I className="h-5 w-5" /></span><span className="text-sm font-semibold sm:text-base">{t(b)}</span></div></Reveal>
            ); })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Reveal><h2 className="text-3xl font-bold text-navy sm:text-4xl">{t('Project implementation process')}</h2></Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {PROCESS.map((p, k) => (
              <Reveal key={p.n} delay={(k % 2) * 0.08}>
                <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{p.n}</span><span className="text-3xl font-bold text-navy/10">{t('Step').toUpperCase()}</span></div>
                <h3 className="mt-3 text-xl font-bold text-navy">{t(p.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{t(p.text)}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-14 border-t-2 border-brand bg-white p-6 shadow-lg sm:p-8">
              <h3 className="text-2xl font-bold text-navy">{t('Have any Question?')}</h3>
              <p className="mb-6 mt-2 text-sm italic text-navy/60">{t("We're here to help. Fill out the form, and our team will get back to you soon.")}</p>
              <QuestionForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── Services ───────────────────────── */
export function Services({ go }: { go: Go }) {
  const { t } = useI18n();
  return (
    <>
      <PageHero eyebrow={t('Services')} title={t('Our Services')} text={t(SERVICES_INTRO)} image="sliderBanner" />
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 sm:space-y-28 sm:py-24 lg:px-10">
          {SERVICE_GROUPS.map((g, gi) => (
            <div key={g.id}>
              <div className="flex items-end justify-between gap-6 border-b border-navy/15 pb-6">
                <div>
                  <SplitHeading text={t(g.title)} className="text-3xl font-extrabold leading-[1.05] sm:text-5xl" />
                </div>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it, k) => (
                  <Reveal key={it.t} delay={k * 0.1}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                      <div className="relative overflow-hidden">
                        <Photo k={it.img} alt={t(it.t)} parallax={0} className="aspect-[4/3]" imgClass="group-hover:scale-110" />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <h3 className="text-xl font-bold leading-snug">{t(it.t)}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-navy/70">{t(it.d)}</p>
                        <button onClick={() => go('contact')} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand cursor-pointer">{t('Learn More')} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-teal-950 py-16 text-white sm:py-24">
        <div className="aurora -z-10"><i /><i /><i /></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow light>{t('Our Benefit')}</Eyebrow></Reveal>
          <SplitHeading text={t('Additional Capabilities Across All Sectors')} className="mb-10 mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl" />
          <div className="mb-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b, k) => <Reveal key={b} delay={k * 0.05}><div className="glass flex h-full items-center gap-3 rounded-2xl px-5 py-4 text-sm"><span className="h-2 w-2 shrink-0 rotate-45 bg-brand" />{t(b)}</div></Reveal>)}
          </div>
          <Reveal><Eyebrow light>{t('Work Process')}</Eyebrow></Reveal>
          <SplitHeading text={t('Project implementation process')} className="mb-12 mt-5 text-3xl font-extrabold sm:text-5xl" />
          <Process steps={PROCESS} long={PROCESS_LONG} />
        </div>
      </section>
      <CtaBand go={go} question />
    </>
  );
}
