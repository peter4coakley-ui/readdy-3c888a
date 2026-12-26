import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

export interface KailuaFaqItem {
  question: string;
  answer: string;
}

export const KAILUA_FAQS: KailuaFaqItem[] = [
  {
    question: 'Do you come to Kailua for mobile detailing?',
    answer:
      'Yes. We serve the entire island of Oʻahu, including Kailua and the nearby windward communities. Travel fees may apply outside the Honolulu metro area, and they are confirmed before you book.',
  },
  {
    question: 'Do I need to provide water or power?',
    answer:
      'No. The mobile rig carries its own water tank, generator and extraction system. It just needs a safe place to park and work.',
  },
  {
    question: 'How long does a full detail take?',
    answer:
      'An express exterior hand wash takes about 45 minutes, and a full interior and exterior detail typically runs three to five hours. Paint correction and ceramic coating packages can take one to two days and may require garage space.',
  },
  {
    question: 'Can you detail my car at an apartment or condo in Kailua?',
    answer:
      'Yes, as long as there is a safe parking space to work in. Access details are arranged when you book, and no utility hookups are needed.',
  },
  {
    question: 'How much is a full detail for an SUV?',
    answer:
      'A Full Detail is $229 for a mid SUV or crossover, $259 for a full-size SUV or truck, and $289 for a 3-row, lifted or XL vehicle. Condition-based adjustments may apply on top, and you always get the quote upfront.',
  },
];

export default function KailuaFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-50">
      <div className="max-w-[900px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-10">
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Kailua Questions
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Mobile Detailing in Kailua FAQ
          </h2>
        </div>

        <div className="space-y-3">
          {KAILUA_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`bg-background-100 border transition-colors duration-300 ${
                  isOpen ? 'border-primary-300' : 'border-background-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 px-6 md:px-7 py-5 text-left cursor-pointer group"
                >
                  <span className="font-oswald font-medium text-[14px] md:text-[15px] tracking-[0.02em] text-foreground-900 group-hover:text-primary-600 transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'bg-accent-500 border-accent-500 text-background-950 rotate-45'
                        : 'border-background-300 text-foreground-600'
                    }`}
                  >
                    <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-7 pb-6 text-[13.5px] md:text-[14px] leading-[1.8] text-foreground-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[13px] leading-[1.7] text-foreground-600">
          More questions about timing, pricing and what is included?{' '}
          <Link
            to="/faq"
            className="text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-700 transition-colors cursor-pointer"
          >
            Read the full FAQ
          </Link>
          .
        </p>
      </div>
    </section>
  );
}