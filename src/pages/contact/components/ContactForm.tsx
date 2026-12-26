import { useState, FormEvent } from 'react';
import { useReveal } from '@/hooks/useReveal';

const SUBMIT_URL = 'https://readdy.ai/api/form/d9fmtv4ugrdi4rjg4vd0';

const services = [
  'Interior Detail',
  'Full Detail',
  'Platinum Wash',
  'Add-Ons Only',
  'Not Sure Yet',
];

export default function ContactForm() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>();
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const validate = (data: FormData): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!String(data.get('name') || '').trim()) e.name = 'Please enter your name';
    const email = String(data.get('email') || '').trim();
    if (!email) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email';
    if (!String(data.get('service') || '').trim()) e.service = 'Please choose a service';
    if (!String(data.get('message') || '').trim()) e.message = 'Please write a short message';
    if (String(data.get('message') || '').length > 500) e.message = 'Message must be 500 characters or fewer';
    return e;
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);

    const honey = String(data.get('company_alt') || '').trim();
    if (honey) {
      setStatus('success');
      form.reset();
      setMessage('');
      return;
    }

    const v = validate(data);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setSubmitting(true);
    setStatus('idle');
    setFormError('');

    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => {
        if (key === 'company_alt') return;
        body.append(key, String(value));
      });

      const res = await fetch(SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      const responseText = await res.text();
      let parsed: Record<string, unknown> | null = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const serverMsg = String(parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || '');
      const isSpam = serverMsg.toLowerCase().includes('spam') || serverMsg.toLowerCase().includes('form data is spam');

      if (!res.ok || isSpam || (parsed && parsed.code !== 'OK')) {
        setFormError(serverMsg || 'Submission failed. Please try again.');
        setStatus('error');
        return;
      }

      setStatus('success');
      form.reset();
      setMessage('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      ref={ref}
      className={`bg-background-100 p-8 md:p-12 transition-all duration-1000 delay-150 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="mb-8">
        <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
          Quote Request
        </span>
        <h3 className="mt-3 font-oswald font-bold text-2xl md:text-3xl text-foreground-900 tracking-[0.04em] uppercase">
          Send Us a Message
        </h3>
      </div>

      <form
        id="pacific-contact-form"
        data-readdy-form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Honeypot */}
        <div className="company-alt-field" style={{ position: 'absolute', left: '-9999px', opacity: 0 }}>
          <input
            type="text"
            name="company_alt"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            readOnly
            style={{ height: 0, width: 0, padding: 0, border: 'none' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              placeholder="Jane Doe"
              className={`w-full bg-background-50 border ${
                errors?.name ? 'border-red-400' : 'border-background-200'
              } px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors`}
            />
            {errors?.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className={`w-full bg-background-50 border ${
                errors?.email ? 'border-red-400' : 'border-background-200'
              } px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors`}
            />
            {errors?.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
              Phone
            </label>
            <input
              name="phone"
              type="tel"
              placeholder="(657) 626-7552"
              className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
              Vehicle
            </label>
            <input
              name="vehicle"
              type="text"
              placeholder="2022 Toyota 4Runner"
              className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
            Service of Interest
          </label>
          <div className="relative">
            <select
              name="service"
              defaultValue=""
              className={`w-full bg-background-50 border ${
                errors?.service ? 'border-red-400' : 'border-background-200'
              } px-4 py-3 text-sm text-foreground-900 focus:outline-none focus:border-primary-500 transition-colors appearance-none pr-10 cursor-pointer`}
            >
              <option value="" disabled>
                Choose a service…
              </option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-foreground-500 text-lg w-5 h-5 flex items-center justify-center pointer-events-none"></i>
          </div>
          {errors?.service && <p className="mt-1.5 text-xs text-red-500">{errors.service}</p>}
        </div>

        <div>
          <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
            Tell Us About Your Car
          </label>
          <textarea
            name="message"
            rows={5}
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paint condition, any concerns, ideal timing, your location on O'ahu…"
            className={`w-full bg-background-50 border ${
              errors?.message ? 'border-red-400' : 'border-background-200'
            } px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors resize-none`}
          />
          <div className="mt-1.5 flex items-center justify-between">
            <span className="text-xs text-red-500">{errors?.message || '\u00A0'}</span>
            <span className="text-xs text-foreground-400">{message.length} / 500</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs text-foreground-500 leading-relaxed max-w-sm">
            By sending, you agree to be contacted by Pacific Mobile Detailing regarding your enquiry.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-3 bg-primary-500 text-background-950 px-8 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed font-semibold"
          >
            {submitting ? (
              <>
                <i className="ri-loader-4-line animate-spin w-4 h-4 flex items-center justify-center"></i>
                Sending…
              </>
            ) : (
              <>
                Send Message
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </>
            )}
          </button>
        </div>

        {status === 'success' && (
          <div className="mt-4 p-4 bg-background-50 border border-primary-500/30 text-primary-700 flex items-start gap-3">
            <i className="ri-check-double-line text-xl w-6 h-6 flex items-center justify-center mt-0.5"></i>
            <div>
              <p className="font-oswald font-bold text-sm tracking-[0.1em] uppercase">Message Sent</p>
              <p className="text-[13px] mt-1 text-foreground-600">
                Mahalo — we will be in touch within one business day.
              </p>
            </div>
          </div>
        )}
        {status === 'error' && (
          <div className="mt-4 p-4 bg-background-50 border border-red-300 text-red-600 flex items-start gap-3">
            <i className="ri-error-warning-line text-xl w-6 h-6 flex items-center justify-center mt-0.5"></i>
            <div>
              <p className="font-oswald font-bold text-sm tracking-[0.1em] uppercase">
                Something went wrong
              </p>
              <p className="text-[13px] mt-1">
                {formError || 'Please try again, or email pacificmobiledetailer@gmail.com directly.'}
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}