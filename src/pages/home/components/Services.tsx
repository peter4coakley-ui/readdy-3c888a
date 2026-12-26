import { services } from '@/mocks/home';
import { useReveal } from '@/hooks/useReveal';
import { useState } from 'react';

export default function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(1);

  return (
    <section id="services" ref={ref} className="relative pt-20 md:pt-24 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div
          className={`mb-3 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            What We Do · Our Services
          </span>
        </div>

        {/* Heading + View More row */}
        <div
          className={`border-t border-background-200 pt-6 flex items-center justify-between mb-8 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.04em] uppercase">
            Offering Quality Services
          </h2>
          <a
            href="#booking"
            className="hidden md:inline-flex items-center gap-2 bg-primary-500 text-background-950 px-6 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            View More
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-20 md:pb-24">
          {/* Image */}
          <div
            className={`lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[560px] bg-cover bg-center transition-all duration-1000 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
            }`}
            style={{
              backgroundImage:
                "url('https://storage.readdy-site.link/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/47c15f6d-3e30-4cd1-801a-33ccc3745f1f_compressed_5dd91b24-611e-4bdb-9108-7a969f86cef8.webp')",
            }}
          />

          {/* Numbered list */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {services.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-6 py-5 border-b border-background-200 text-left cursor-pointer transition-all duration-500 ${
                    visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${250 + i * 80}ms` }}
                >
                  <span
                    className={`font-oswald font-bold text-[22px] tracking-wider transition-colors duration-300 ${
                      isActive ? 'text-primary-500' : 'text-foreground-900'
                    }`}
                  >
                    {s.id}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-oswald font-medium text-[18px] md:text-[22px] tracking-[0.08em] uppercase transition-colors duration-300 ${
                        isActive ? 'text-primary-500' : 'text-foreground-900 group-hover:text-primary-500'
                      }`}
                    >
                      {s.title}
                    </span>
                    {s.tagline && (
                      <span
                        className={`block mt-1 text-[13px] leading-snug transition-colors duration-300 ${
                          isActive ? 'text-primary-500/80' : 'text-foreground-500'
                        }`}
                      >
                        {s.tagline}
                      </span>
                    )}
                  </span>
                  <i
                    className={`${s.icon} text-2xl w-7 h-7 flex items-center justify-center transition-colors duration-300 ${
                      isActive ? 'text-primary-500' : 'text-foreground-500 group-hover:text-primary-500'
                    }`}
                  ></i>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}