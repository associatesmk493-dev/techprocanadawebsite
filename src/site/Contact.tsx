import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, MapPin, Paperclip, Phone, X } from 'lucide-react';
import { SITE } from './data';
import { useI18n } from './i18n';
import { trackEvent } from './analytics';
import { useQuote } from './quote';
import { Button, PageHero, Reveal, Spot, ease } from './ui';

const inputCls = 'peer w-full rounded-none border-0 border-b-2 bg-transparent px-0 pb-2 pt-6 text-[16px] outline-none transition-colors focus:border-brand';
type Err = Record<string, string>;

function Field({ label, name, type = 'text', area = false, required = false, error, defaultValue, autoComplete }: { label: string; name: string; type?: string; area?: boolean; required?: boolean; error?: string; defaultValue?: string; autoComplete?: string }) {
  const { t } = useI18n();
  const id = `f-${name.replace(/\s/g, '-')}`;
  const cls = `${inputCls} ${error ? 'border-brand' : 'border-navy/15'}`;
  const common = { id, name, required, placeholder: ' ', defaultValue, autoComplete, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-e` : undefined } as const;
  return (
    <div className="relative">
      <div className="relative">
        {area ? <textarea {...common} rows={4} className={cls + ' resize-none'} /> : <input {...common} type={type} className={cls} />}
        <label htmlFor={id} className="pointer-events-none absolute left-0 top-5 origin-left text-navy/50 transition-all duration-300 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75">{t(label)}{required && ' *'}</label>
      </div>
      {error && <p id={`${id}-e`} role="alert" className="mt-1.5 text-xs font-medium text-brand">{error}</p>}
    </div>
  );
}

const FORM_TO = 'tushar.handysolver@gmail.com';
// Optional EmailJS (branded HTML emails sent from your own Gmail). Falls back to FormSubmit when not configured.
const EJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  reply: import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE_ID as string | undefined,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
};
const ejsSend = (template: string, params: Record<string, string>) =>
  fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: EJS.service, template_id: template, user_id: EJS.key, template_params: params }) });
const MAX_MB = 5;

export function Contact() {
  const { t, lang } = useI18n();
  const quote = useQuote();
  const machines = quote.items;
  const [firstMsg] = useState(() => (machines.length ? `${t('I would like details about')}: ${machines.join('; ')}\n\n` : undefined));
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errMsg, setErrMsg] = useState('');
  const [mailto, setMailto] = useState('');
  const [errors, setErrors] = useState<Err>({});
  const [file, setFile] = useState<File | null>(null);
  const [fileErr, setFileErr] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const pickFile = (f: File | null) => {
    setFileErr('');
    if (f && f.size > MAX_MB * 1024 * 1024) { setFileErr(t('File is too large (max 5 MB).')); if (fileRef.current) fileRef.current.value = ''; setFile(null); return; }
    setFile(f);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get('_honey')) return; // spam trap
    const g = (k: string) => String(d.get(k) ?? '').trim();
    const er: Err = {};
    if (!g('First Name')) er['First Name'] = t('Please enter your first name.');
    if (!g('Last Name')) er['Last Name'] = t('Please enter your last name.');
    if (!g('Email')) er.Email = t('Please enter your email address.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g('Email'))) er.Email = t('Please enter a valid email address, e.g. name@company.com.');
    if (!g('Message')) er.Message = t('Please write a short message.');
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    if (fileErr) return;

    setStatus('sending');
    const location = [g('Address'), [g('State'), g('Province')].filter(Boolean).join(', '), g('Postal code'), g('Country')].filter(Boolean).join(' · ');
    const fields: [string, string][] = [
      ['Name', `${g('First Name')} ${g('Last Name')}`.trim()],
      ['Email', g('Email')],
      ['Location', location],
      ['Machines', machines.join('; ')],
      ['Message', g('Message')],
      ['Language', lang === 'fr' ? 'Français' : 'English'],
      ['Sent from', window.location.origin],
    ];
    const body = new FormData();
    body.append('_subject', `New TechPro enquiry — ${g('First Name')} ${g('Last Name')}`.trim());
    body.append('_template', 'box');
    body.append('_captcha', 'false');
    body.append('_replyto', g('Email'));
    body.append('_autoresponse', t('Thank you for contacting TechPro Industries Inc. We have received your message and our team will get back to you soon.') + ' — TechPro Industries Inc., ' + SITE.phone);
    fields.filter(([, v]) => v).forEach(([k, v]) => body.append(k, v));
    if (file) body.append('attachment', file, file.name);
    setMailto(`mailto:${SITE.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n'))}`);
    try {
      if (EJS.service && EJS.template && EJS.key && !file) {
        const dash = (v: string) => v || '—';
        const params = {
          name: `${g('First Name')} ${g('Last Name')}`.trim(), email: g('Email'), reply_to: g('Email'), to_email: g('Email'), location: dash(location),
          phone: '—', page: 'Contact page', message: g('Message'), language: lang === 'fr' ? 'French' : 'English', sent_from: window.location.origin,
          date: new Date().toLocaleString('en-CA', { dateStyle: 'long', timeStyle: 'short' }),
        };
        const r = await ejsSend(EJS.template, params);
        if (!r.ok) throw new Error(await r.text());
        if (EJS.reply) ejsSend(EJS.reply, params).catch(() => {});
      } else {
        const r = await fetch(`https://formsubmit.co/ajax/${FORM_TO}`, { method: 'POST', headers: { Accept: 'application/json' }, body });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.success === 'false' || j.success === false) throw new Error(String(j.message ?? 'failed'));
      }
      setStatus('ok');
      trackEvent('generate_lead', { method: 'contact_form', machines: machines.length });
      form.reset(); setFile(null); quote.clear();
    } catch (err) {
      const m = err instanceof Error ? err.message : '';
      setErrMsg(/activat/i.test(m) ? 'activation' : '');
      setStatus('error');
    }
  };

  return (
    <>
      <PageHero eyebrow={t('Contact')} title={t('Get in Touch')} text={t("We'd love to hear from you. Fill out the form and we'll get back to you soon.")} image="g28" />
      <section className="bg-mist py-14 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16 lg:px-10">
          <div>
            <Reveal><h2 className="font-display text-3xl font-extrabold">{t('Main Offices')}</h2></Reveal>
            <Reveal delay={0.1}>
              <Spot className="glass-light mt-5 rounded-3xl p-6">
                <p className="flex gap-3 leading-relaxed text-navy/80"><MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" />{SITE.address}</p>
                <a href={SITE.mapUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-brand hover:underline">{t('View Location')} <ArrowUpRight className="h-4 w-4" /></a>
              </Spot>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-4 overflow-hidden rounded-3xl bg-teal-900 shadow-sm ring-1 ring-navy/10">
                <iframe title={t('Map showing the TechPro office')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="map-frame block h-64 w-full border-0 sm:h-72"
                  src={`https://www.google.com/maps?q=${encodeURIComponent('1060 Meyerside Drive, Mississauga, ON L5T 1J4, Canada')}&z=15&output=embed`} />
              </div>
            </Reveal>
            <div className="mt-4 grid gap-4">
              {SITE.contacts.map((c, k) => (
                <Reveal key={c.name} delay={0.2 + k * 0.1}>
                  <Spot className="rounded-3xl bg-teal-950 p-6 text-white">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand font-display text-lg font-bold">{c.name[0]}</span>
                      <h3 className="text-xl font-bold">{c.name}</h3>
                    </div>
                    <a href={`mailto:${c.email}`} className="mt-3 flex items-center gap-3 py-2 text-sm text-white/75 hover:text-white"><Mail className="h-4 w-4 text-brand" />{c.email}</a>
                    <a href={`tel:${c.phone.replace(/\D/g, '')}`} className="flex items-center gap-3 py-2 text-sm text-white/75 hover:text-white"><Phone className="h-4 w-4 text-brand" />{c.phone}</a>
                  </Spot>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-2xl shadow-navy/10 sm:rounded-[2.5rem] sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'ok' ? (
                  <motion.div key="thanks" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="flex min-h-[26rem] flex-col items-center justify-center text-center">
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }} className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_14px_40px_-10px_rgba(16,185,129,.8)]">
                      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.35, ease }} /></svg>
                    </motion.span>
                    <h2 className="mt-7 font-display text-3xl font-extrabold">{t('Thank you!')}</h2>
                    <p className="mt-3 max-w-sm text-navy/70">{t('Your message has been sent — we’ll get back to you soon.')}</p>
                    <div className="mt-8"><Button variant="dark" onClick={() => setStatus('idle')}>{t('Send another message')}</Button></div>
                  </motion.div>
                ) : (
                  <motion.form key="form" ref={formRef} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-7">
                    <div><h2 className="font-display text-3xl font-extrabold">{t('Get in Touch')}</h2><p className="mt-2 text-navy/60">{t("We'd love to hear from you. Fill out the form and we'll get back to you soon.")}</p></div>
                    <div className="grid gap-7 sm:grid-cols-2"><Field label="First Name" name="First Name" required error={errors['First Name']} autoComplete="given-name" /><Field label="Last Name" name="Last Name" required error={errors['Last Name']} autoComplete="family-name" /></div>
                    <Field label="Address" name="Address" autoComplete="street-address" />
                    <div className="grid gap-7 sm:grid-cols-2"><Field label="State" name="State" /><Field label="Province" name="Province" autoComplete="address-level1" /></div>
                    <div className="grid gap-7 sm:grid-cols-2"><Field label="Postal code" name="Postal code" autoComplete="postal-code" /><Field label="Country" name="Country" autoComplete="country-name" /></div>
                    <Field label="Email" name="Email" type="email" required error={errors.Email} autoComplete="email" />
                    <Field label="Message" name="Message" area required error={errors.Message} defaultValue={firstMsg} />

                    <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-5">
                      <Button type="submit">{status === 'sending' ? t('Sending…') : t('Send Message')}</Button>
                      {status === 'error' && <div role="alert" className="text-sm font-medium text-brand">{errMsg === 'activation' ? `${t('Form email is not activated yet. Open the “Activate Form” email sent to')} ${FORM_TO} ${t('and click the link, then submit again.')}` : t('Sorry, we could not send your message right now.')} <a href={mailto} className="underline">{t('Send it from your email app instead')}</a>, {t('or call')} {SITE.phone}.</div>}
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
