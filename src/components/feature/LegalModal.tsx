import { useState } from 'react';

const legalContent: Record<string, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Pacific Mobile Detailing respects your privacy. We collect only the information necessary to schedule and perform our mobile detailing services. Personal data is stored securely and never sold or shared with third parties. We use your contact details solely for appointment confirmation, service updates, and follow-up care recommendations.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'All appointments are confirmed by a member of the Pacific Mobile Detailing team before they are considered final. We reserve the right to decline service for vehicles in unsafe condition. Cancellations within 24 hours of the scheduled appointment may incur a fee.',
  },
  cookies: {
    title: 'Cookie Policy',
    body: 'This website uses essential cookies to ensure proper functionality and analytics cookies to understand visitor behavior. You can manage your cookie preferences through your browser settings at any time.',
  },
};

export type LegalKey = keyof typeof legalContent;

interface LegalModalProps {
  open: LegalKey | null;
  onClose: () => void;
}

export default function LegalModal({ open, onClose }: LegalModalProps) {
  const [show, setShow] = useState(false);

  useState(() => {
    if (open) {
      setShow(true);
    }
  });

  const handleClose = () => {
    setShow(false);
    setTimeout(onClose, 300);
  };

  if (!open) return null;

  const content = legalContent[open];

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-opacity duration-300 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div
        className={`relative bg-white max-w-lg w-full p-8 md:p-10 shadow-2xl transform transition-transform duration-300 ${
          show ? 'translate-y-0 scale-100' : 'translate-y-4 scale-[0.98]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-oswald font-bold text-xl text-ink tracking-[0.06em] uppercase">
            {content.title}
          </h3>
          <button
            type="button"
            onClick={handleClose}
            className="w-10 h-10 flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-lg w-5 h-5 flex items-center justify-center"></i>
          </button>
        </div>

        <div className="h-px bg-pearl mb-6" />

        <p className="text-[13.5px] text-ink-soft leading-relaxed">{content.body}</p>

        <div className="mt-8 pt-6 border-t border-pearl text-[12px] text-ink-muted">
          Last updated: July 2025
        </div>

        <div className="mt-4 text-[12px] text-ink-muted">
          Questions? Write to <a href="mailto:pacificmobiledetailer@gmail.com" className="text-royal hover:underline">pacificmobiledetailer@gmail.com</a>
        </div>
      </div>
    </div>
  );
}