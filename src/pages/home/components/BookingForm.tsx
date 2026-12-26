import { useState } from 'react';
import { services } from '@/mocks/home';
import { useReveal } from '@/hooks/useReveal';

const FORM_URL = 'https://readdy.ai/api/form/d9fmtv4ugrdi4rjg4vd0';

export default function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [notes, setNotes] = useState('');
  const { ref, visible } = useReveal<HTMLElement>();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (notes.length > 500) {
      setErrorMsg('Notes must be under 500 characters.');
      setStatus('error');
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    data.forEach((value, key) => {
      if (key === 'company_alt') return;
      body.append(key, value.toString());
    });

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch(FORM_URL, {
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
        setStatus('error');
        setErrorMsg(serverMsg || 'Submission failed. Please try again.');
        return;
      }

      setStatus('success');
      form.reset();
      setNotes('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const fieldClass =
    'w-full px-4 py-3 bg-transparent border-b border-primary-500/30 text-foreground-900 text-sm tracking-wide focus:outline-none focus:border-primary-500 transition-colors placeholder:text-foreground-400';

  return (
    <section id="booking" ref={ref} className="relative py-28 md:py-36 bg-background-50 overflow-hidden">
      {/* Decorative top frame */}
      <div className="absolute top-12 left-12 right-12 hidden md:flex items-center gap-3">
        <span className="h-px flex-1 bg-primary-500/30"></span>
        <i className="ri-sparkling-fill text-primary-500 text-xs w-4 h-4 flex items-center justify-center"></i>
        <span className="h-px flex-1 bg-primary-500/30"></span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className={`lg:col-span-5 transition-all duration-1000 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-primary-500"></span>
              <span className="text-primary-500 text-[10px] tracking-[0.6em] uppercase">Reservation</span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl text-foreground-900 leading-tight tracking-wide mb-8">
              <span className="italic font-light">Reserve</span> your <span className="text-teal-gradient">detail</span>.
            </h2>

            <p className="text-[14px] text-foreground-600 leading-loose tracking-wide mb-12">
              Submit your details below. We will confirm your appointment within the hour and roll up to your location anywhere on O&apos;ahu.
            </p>

            <div className="space-y-7">
              {[
                { icon: 'ri-phone-line', label: 'Phone', value: '(657) 626-7552', href: 'tel:+16576267552' },
                { icon: 'ri-mail-line', label: 'Email', value: 'pacificmobiledetailer@gmail.com', href: 'mailto:pacificmobiledetailer@gmail.com' },
                { icon: 'ri-map-pin-line', label: 'Service Area', value: 'Honolulu, HI — All of O\'ahu' },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-5 group">
                  <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                    <span className="absolute inset-0 border border-primary-500/40 rotate-45 transition-all duration-500 group-hover:border-primary-500"></span>
                    <i className={`${c.icon} text-primary-500 text-base w-5 h-5 flex items-center justify-center relative`}></i>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="text-foreground-900 text-[14px] hover:text-primary-500 transition-colors cursor-pointer">{c.value}</a>
                    ) : (
                      <p className="text-foreground-900 text-[14px]">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            id="pacific-booking-form"
            data-readdy-form
            onSubmit={onSubmit}
            className={`lg:col-span-7 relative bg-primary-50 border border-primary-500/20 p-8 md:p-12 transition-all duration-1000 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}
          >
            {/* Honeypot */}
            <div className="company-alt-field">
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

            {/* Deco corners */}
            <span className="absolute top-3 left-3 w-6 h-6 border-l border-t border-primary-500/60"></span>
            <span className="absolute top-3 right-3 w-6 h-6 border-r border-t border-primary-500/60"></span>
            <span className="absolute bottom-3 left-3 w-6 h-6 border-l border-b border-primary-500/60"></span>
            <span className="absolute bottom-3 right-3 w-6 h-6 border-r border-b border-primary-500/60"></span>

            <h3 className="font-heading text-2xl text-foreground-900 tracking-wide mb-1 italic">Your details</h3>
            <p className="text-[11px] uppercase tracking-[0.3em] text-primary-500 mb-8">
              All fields handled with discretion
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">First name</label>
                <input type="text" name="first_name" required className={fieldClass} />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">Last name</label>
                <input type="text" name="last_name" required className={fieldClass} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">Email</label>
                <input type="email" name="email" required className={fieldClass} />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">Telephone</label>
                <input type="tel" name="phone" className={fieldClass} />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">Service</label>
              <select name="service" required className={`${fieldClass} cursor-pointer appearance-none bg-primary-50`}>
                <option value="" className="bg-background-50">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title} className="bg-background-50">{s.title}</option>
                ))}
              </select>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">Preferred date</label>
                <input type="date" name="preferred_date" className={fieldClass} />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">Vehicle</label>
                <input type="text" name="vehicle" placeholder="e.g. 2022 Toyota 4Runner" className={fieldClass} />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-[10px] uppercase tracking-[0.4em] text-foreground-500 mb-2">
                Notes <span className="text-foreground-400 normal-case tracking-normal">({notes.length}/500)</span>
              </label>
              <textarea
                name="notes"
                rows={4}
                maxLength={500}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Anything we should know about your vehicle or location..."
                className={`${fieldClass} resize-none`}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group relative mt-10 w-full py-4 bg-primary-500 text-background-950 text-[11px] uppercase tracking-[0.4em] font-medium hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap disabled:opacity-60 overflow-hidden font-semibold"
            >
              <span className="relative z-10">
                {status === 'submitting' ? 'Sending...' : 'Submit Reservation'}
              </span>
            </button>

            {status === 'success' && (
              <p className="mt-5 text-[13px] text-primary-500 flex items-center gap-2 tracking-wide">
                <i className="ri-checkbox-circle-line w-4 h-4 flex items-center justify-center"></i>
                Reservation received. Mahalo — we will be in touch shortly.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-5 text-[13px] text-red-500 flex items-center gap-2 tracking-wide">
                <i className="ri-error-warning-line w-4 h-4 flex items-center justify-center"></i>
                {errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}