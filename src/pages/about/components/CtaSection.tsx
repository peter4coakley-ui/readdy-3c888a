import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

export default function CtaSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-24 bg-background-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`relative overflow-hidden bg-background-950 text-foreground-100 px-8 md:px-16 py-16 md:py-20 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div
            className="absolute inset-0 opacity-30 bg-center bg-cover"
            style={{
              backgroundImage:
                "url('https://readdy.ai/api/search-image?query=Wide%20moody%20shot%20of%20glossy%20dark%20blue%20luxury%20sedan%20parked%20in%20outdoor%20Hawaii%20driveway%20at%20sunset%20with%20palm%20trees%20and%20ocean%20in%20background%20dramatic%20ambient%20lighting%20commercial%20automotive%20photography%20refined%20cinematic%20high%20contrast%20dark%20teal%20orange%20tones&width=1800&height=700&seq=ab-pmd-cta-rebrand&orientation=landscape')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background-950 via-background-950/85 to-background-950/40" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
                Book Today
              </span>
              <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl tracking-[0.03em] uppercase leading-[1.05]">
                We Come to You
              </h2>
              <p className="mt-5 max-w-xl text-[14px] leading-[1.8] text-foreground-400">
                No need to drive to a shop and wait for hours. We roll up to your location with everything
                needed to transform your car. Book online or text us — we usually confirm within the hour.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => {
                  const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
                  btn?.click();
                }}
                className="inline-flex items-center justify-center gap-2 bg-accent-500 text-background-950 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
              >
                Schedule a Detail
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </button>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 border border-foreground-100/30 text-foreground-100 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}