import { useReveal } from '@/hooks/useReveal';
import AutoPlayVideo from '@/components/feature/AutoPlayVideo';
import { workVideos } from '@/mocks/videos';

const featuredVideo = workVideos[0];
const filmstripVideos = workVideos.slice(1, 9);

export default function WorkInMotion() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-background-950 py-20 md:py-24 overflow-hidden">
      {/* Subtle teal grid overlay on the whole section */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ opacity: 0.04 }}
        aria-hidden="true"
      >
        <defs>
          <pattern id="wim-grid" width={60} height={60} patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#2AA8A8" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wim-grid)" />
      </svg>

      <div className="relative z-[1] max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div
          className={`mb-3 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Our Work in Motion · Real Results
          </span>
        </div>

        {/* Heading row */}
        <div
          className={`border-t border-foreground-100/15 pt-6 flex items-center justify-between mb-12 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-100 tracking-[0.04em] uppercase">
            See the Transformation
          </h2>
          <button
            type="button"
            onClick={() => {
              const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
              btn?.click();
            }}
            className="hidden md:inline-flex items-center gap-2 bg-accent-500 text-background-950 px-6 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Book Your Detail
          </button>
        </div>

        {/* Featured large video */}
        <div
          className={`mb-6 transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'
          }`}
        >
          <AutoPlayVideo
            src={featuredVideo.src}
            label={featuredVideo.label}
            aspectClass="aspect-video md:aspect-[21/9]"
            overlayClass="bg-gradient-to-t from-background-950/60 via-transparent to-transparent"
          />

          {/* Video caption overlay */}
          <div className="mt-4 flex items-center gap-4">
            <span className="w-8 h-px bg-primary-500" />
            <span className="font-oswald text-[12px] tracking-[0.3em] uppercase text-foreground-400">
              Featured — {featuredVideo.label}
            </span>
          </div>
        </div>

        {/* Filmstrip row of smaller videos */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 transition-all duration-1000 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {filmstripVideos.map((v, i) => (
            <div key={v.id} className="group cursor-pointer">
              <AutoPlayVideo
                src={v.src}
                label={v.label}
                aspectClass="aspect-[4/5] md:aspect-[3/4]"
                overlayClass="bg-gradient-to-t from-background-950/50 via-transparent to-transparent group-hover:from-background-950/70 transition-all duration-500"
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-foreground-400 text-[13px] tracking-wide text-center">
            Want your car to look this good? Let&apos;s make it happen.
          </p>
          <button
            type="button"
            onClick={() => {
              const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
              btn?.click();
            }}
            className="inline-flex items-center gap-2 text-primary-400 text-[12px] font-oswald tracking-[0.25em] uppercase hover:text-foreground-100 transition-colors cursor-pointer whitespace-nowrap border-b border-primary-400/40 pb-1"
          >
            Schedule Now
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
          </button>
        </div>
      </div>
    </section>
  );
}