import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

export interface CeramicFaqItem {
  question: string;
  answer: string;
}

export const CERAMIC_FAQS: CeramicFaqItem[] = [
  {
    question: 'How long does a ceramic coating last?',
    answer:
      'It depends on the coating itself, how much prep went into the paint, and how the car is parked and washed afterward. We do not quote a year figure sight unseen — what we will tell you is what prep is included, what the coating is, and what care it needs, so you can judge it honestly.',
  },
  {
    question: 'Can you coat a daily driver?',
    answer:
      'Yes, and most of the cars we coat are daily drivers. Those are exactly the cars sitting outside in Oʻahu sun and salt air every day, which is where slower oxidation and easier washing actually make a difference.',
  },
  {
    question: 'Does salt air shorten how long a coating lasts?',
    answer:
      'Salt and moisture are constantly settling on paint near the coast in a way they do not inland. Regular hand washing and periodic decontamination are what keep the coating behaving properly — that is the biggest factor you control.',
  },
  {
    question: 'My paint has swirl marks — can you coat over them?',
    answer:
      'Not for a good result, no. A coating seals in whatever is underneath it, so swirls and light scratches need paint correction first. Sometimes correction is all the car actually needs, and we will say so if that is the case.',
  },
  {
    question: 'Do I need to leave my car somewhere for the coating?',
    answer:
      'It stays with you — we come to your home, apartment or workplace. Because correction plus coating typically takes one to two days, it may need garage space so dust and rain stay off the paint while it cures. We confirm the arrangement with you at booking.',
  },
];

export default function CeramicFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-50">
      <div className="max-w-[900px] mx-auto px-6 md:px-10">
        <div
          className={`max-w-2xl mb-10 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Coating Questions
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Ceramic Coating FAQ
          </h2>
        </div>

        <div className="space-y-3">
          {CERAMIC_FAQS.map((faq, index) => {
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
          More questions about timing and what is included?{' '}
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