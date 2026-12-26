import { useState, FormEvent } from 'react';

const SUBMIT_URL = 'https://readdy.ai/api/form/dajesnbp14a1h3mr7g50';

export default function FeedbackForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const validate = (data: FormData): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!String(data.get('message') || '').trim()) {
      e.message = 'Please tell us what went wrong';
    }
    if (String(data.get('message') || '').length > 500) {
      e.message = 'Please keep it under 500 characters';
    }
    const email = String(data.get('email') || '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = 'Please enter a valid email';
    }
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

      const serverMsg = String(
        parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || ''
      );
      const isSpam =
        serverMsg.toLowerCase().includes('spam') ||
        serverMsg.toLowerCase().includes('form data is spam');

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

  if (status === 'success') {
    return (
      <div className="p-6 bg-background-100 border border-primary-500/30 flex items-start gap-3">
        <i className="ri-check-double-line text-2xl text-primary-400 w-6 h-6 flex items-center justify-center mt-0.5"></i>
        <div>
          <p className="font-oswald font-bold text-sm tracking-[0.1em] uppercase text-foreground-100">
            Thank You
          </p>
          <p className="text-[13px] mt-1.5 text-foreground-400 leading-relaxed">
            We appreciate you letting us know. Our owner reads every message personally and will
            follow up to make things right.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      id="pacific-review-feedback-form"
      data-readdy-form
      onSubmit={handleSubmit}
      noValidate
      className="text-left space-y-4"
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

      <div>
        <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-400 mb-2">
          What could we have done better?
        </label>
        <textarea
          name="message"
          rows={4}
          maxLength={500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us honestly — we want to fix it."
          className={`w-full bg-background-100 border ${
            errors?.message ? 'border-red-400' : 'border-background-700'
          } px-4 py-3 text-sm text-foreground-100 placeholder:text-foreground-500 focus:outline-none focus:border-primary-500 transition-colors resize-none`}
        />
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-xs text-red-400">{errors?.message || '\u00A0'}</span>
          <span className="text-xs text-foreground-500">{message.length} / 500</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-400 mb-2">
            Your Name (optional)
          </label>
          <input
            name="name"
            type="text"
            placeholder="Jane"
            className="w-full bg-background-100 border border-background-700 px-4 py-3 text-sm text-foreground-100 placeholder:text-foreground-500 focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
        <div>
          <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-400 mb-2">
            Email (optional)
          </label>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            className={`w-full bg-background-100 border ${
              errors?.email ? 'border-red-400' : 'border-background-700'
            } px-4 py-3 text-sm text-foreground-100 placeholder:text-foreground-500 focus:outline-none focus:border-primary-500 transition-colors`}
          />
          {errors?.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-primary-500 text-background-950 px-8 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-primary-400 transition-colors duration-300 cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed font-semibold"
      >
        {submitting ? (
          <>
            <i className="ri-loader-4-line animate-spin w-4 h-4 flex items-center justify-center"></i>
            Sending…
          </>
        ) : (
          <>
            Send Feedback
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
          </>
        )}
      </button>

      {status === 'error' && (
        <div className="p-4 bg-background-100 border border-red-400/40 text-red-300 flex items-start gap-3">
          <i className="ri-error-warning-line text-xl w-5 h-5 flex items-center justify-center mt-0.5"></i>
          <p className="text-[13px] leading-relaxed">
            {formError || 'Please try again, or call us directly at (657) 626-7552.'}
          </p>
        </div>
      )}
    </form>
  );
}