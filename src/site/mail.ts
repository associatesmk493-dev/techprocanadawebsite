// One place that sends enquiry emails: branded EmailJS email when configured (see EMAIL_SETUP.md),
// otherwise the FormSubmit fallback.
export const FORM_TO = 'tushar.handysolver@gmail.com';

const EJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  reply: import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE_ID as string | undefined,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
};

export type Enquiry = { name: string; email: string; phone?: string; location?: string; message: string; page: string };

const ejsSend = (template: string, params: Record<string, string>) =>
  fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ service_id: EJS.service, template_id: template, user_id: EJS.key, template_params: params }),
  });

export async function sendEnquiry(q: Enquiry): Promise<void> {
  const dash = (v?: string) => (v && v.trim()) || '—';
  if (EJS.service && EJS.template && EJS.key) {
    const params = {
      name: q.name, email: q.email, reply_to: q.email, to_email: q.email, phone: dash(q.phone), location: dash(q.location),
      message: q.message, page: q.page, sent_from: window.location.origin, language: 'English',
      date: new Date().toLocaleString('en-CA', { dateStyle: 'long', timeStyle: 'short' }),
    };
    const r = await ejsSend(EJS.template, params);
    if (!r.ok) throw new Error(await r.text());
    if (EJS.reply) ejsSend(EJS.reply, params).catch(() => {});
    return;
  }
  const body = new FormData();
  body.append('_subject', `New TechPro enquiry — ${q.name}`);
  body.append('_template', 'box');
  body.append('_captcha', 'false');
  body.append('_replyto', q.email);
  body.append('Name', q.name);
  body.append('Email', q.email);
  if (q.phone) body.append('Phone', q.phone);
  if (q.location) body.append('Location', q.location);
  body.append('Message', q.message);
  body.append('Sent from', `${q.page} — ${window.location.origin}`);
  const r = await fetch(`https://formsubmit.co/ajax/${FORM_TO}`, { method: 'POST', headers: { Accept: 'application/json' }, body });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.success === 'false' || j.success === false) throw new Error(String(j.message ?? 'failed'));
}
