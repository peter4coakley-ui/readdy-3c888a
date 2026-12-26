import { useState } from 'react';
import { faqs } from '@/mocks/home';
import { useReveal } from '@/hooks/useReveal';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-24 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div
          className={`mb-3 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Have Questions in Mind
          </span>
        </div>

        <div
          className={`border-t border-background-200 pt-6 flex items-center justify-between mb-12 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.04em] uppercase">
            Frequently Asked
          </h2>
          <a
            href="#booking"
            className="hidden md:inline-flex items-center gap-2 bg-primary-500 text-background-950 px-6 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Contact Us
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div
            id="faq"
            className={`relative min-h-[420px] transition-all duration-1000 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
            }`}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d152044.1!2d-158.0!3d21.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pacific Mobile Detailing service area"
            />
          </div>

          {/* Accordion */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
            }`}
          >
            <div className="space-y-3">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q} className="border border-background-200">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer bg-background-50"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-oswald font-bold text-primary-500 text-[14px] tracking-[0.1em]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-oswald font-medium text-foreground-900 text-[14px] md:text-[15px] tracking-[0.06em] uppercase">
                          {item.q}
                        </span>
                      </span>
                      <span className="w-8 h-8 flex items-center justify-center bg-primary-500 text-background-950 shrink-0">
                        <i className={`${isOpen ? 'ri-subtract-line' : 'ri-add-line'} text-base w-4 h-4 flex items-center justify-center`}></i>
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                      <div className="px-6 pb-6 pl-[72px] text-[13px] text-foreground-600 leading-relaxed">
                        {item.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}