import { qualityFeatures } from '@/mocks/home';
import { processBgVideo } from '@/mocks/videos';
import AutoPlayVideo from '@/components/feature/AutoPlayVideo';
import { useReveal } from '@/hooks/useReveal';

export default function Process() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-24 bg-background-950 text-foreground-100 overflow-hidden">
      {/* Atmospheric background video */}
      <div className="absolute inset-0 z-0">
        <AutoPlayVideo
          src={processBgVideo.src}
          aspectClass="w-full h-full"
          overlayClass="bg-background-950/85"
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div
          className={`mb-3 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
            How It Works · The Process
          </span>
        </div>

        {/* Heading row */}
        <div
          className={`border-t border-foreground-100/15 pt-6 flex items-center justify-between mb-14 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-100 tracking-[0.04em] uppercase">
            Four Steps to a Perfect Detail
          </h2>
          <button
            type="button"
            onClick={() => {
              const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
              btn?.click();
            }}
            className="hidden md:inline-flex items-center gap-2 bg-accent-500 text-background-950 px-6 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Book Now
          </button>
        </div>

        {/* 4 outlined numeral feature cells */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {qualityFeatures.map((f, i) => (
            <div
              key={f.n}
              className={`transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + i * 120}ms` }}
            >
              {/* Big outlined numeral */}
              <div
                className="font-oswald font-bold text-[80px] md:text-[110px] leading-none mb-4 tracking-wider"
                style={{
                  WebkitTextStroke: '1.5px #2AA8A8',
                  color: 'transparent',
                }}
              >
                {f.n}
              </div>
              <h4 className="font-oswald font-bold text-foreground-100 text-[17px] tracking-[0.05em] uppercase mb-3 pb-3 border-b border-foreground-100/15">
                {f.title}
              </h4>
              <p className="text-[12.5px] text-foreground-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}