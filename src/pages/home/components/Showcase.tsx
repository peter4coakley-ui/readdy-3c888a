import { useReveal } from '@/hooks/useReveal';
import { showcaseVideo } from '@/mocks/videos';
import AutoPlayVideo from '@/components/feature/AutoPlayVideo';
import { Link } from 'react-router-dom';

const splitCards = [
  {
    title: 'Our Story',
    desc: 'Originally from Los Angeles, we brought our passion for clean, protected vehicles to Oʻahu. Pacific Mobile Detailing delivers professional-quality detailing right to your driveway—no shop required.',
    cta: 'Learn More',
    src: 'https://storage.readdy-site.link/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/b902bc46-e84d-4353-b653-bf0b510cf499_compressed_IMG_4840.webp',
  },
  {
    title: 'Satisfaction Guarantee',
    desc: 'Every detail is backed by our promise — if you are not thrilled with the result, we will make it right. No questions, no hassle.',
    cta: 'Learn More',
    src: 'https://storage.readdy-site.link/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/14e57b16-0344-47fa-89f8-d3430cdc7cc7_compressed_IMG_0276.webp',
  },
];

export default function Showcase() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-background-50 py-20 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow + header */}
        <div className={`mb-3 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            What We Do · Our Services
          </span>
        </div>
        <div
          className={`border-t border-background-200 pt-6 flex items-center justify-between mb-12 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.04em] uppercase">
            Island-Grade Detailing
          </h2>
        </div>
      </div>

      {/* Big centered car — now a real work video */}
      <div
        className={`relative w-full aspect-[16/6] mb-14 transition-all duration-1000 delay-200 overflow-hidden ${
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'
        }`}
      >
        <AutoPlayVideo
          src={showcaseVideo.src}
          label={showcaseVideo.label}
          aspectClass="w-full h-full"
          overlayClass="bg-gradient-to-t from-background-50/20 via-transparent to-transparent"
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Story / Quality dark split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {splitCards.map((c, i) => (
            <div
              key={c.title}
              className={`bg-background-950 text-foreground-100 p-7 md:p-8 grid grid-cols-5 gap-5 items-center transition-all duration-1000 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${300 + i * 150}ms` }}
            >
              <div className="col-span-3">
                <h4 className="font-oswald font-bold text-[18px] md:text-[20px] tracking-[0.06em] uppercase mb-3">
                  {c.title}
                </h4>
                <p className="text-[12.5px] text-foreground-400 leading-relaxed mb-5">{c.desc}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-[10px] font-oswald tracking-[0.3em] uppercase text-primary-400 hover:text-foreground-100 cursor-pointer whitespace-nowrap border-b border-primary-400/40 pb-1"
                >
                  {c.cta}
                </Link>
              </div>
              <div
                className="col-span-2 aspect-[4/3] bg-cover bg-center"
                style={{ backgroundImage: `url('${c.src}')` }}
              />
            </div>
          ))}
        </div>

        {/* Limited-Time Car Specials */}
        <div
          className={`transition-all duration-1000 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="relative overflow-hidden border border-accent-500/25 bg-background-50">
            {/* Header band */}
            <div className="bg-background-100/70 border-b border-accent-500/20 px-8 md:px-10 py-8 md:py-9 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-2 bg-accent-500 text-background-950 px-3 py-1.5 text-[10px] font-oswald tracking-[0.28em] uppercase font-semibold">
                  <i className="ri-fire-line text-sm w-4 h-4 flex items-center justify-center"></i>
                  Limited-Time
                </span>
                <h3 className="mt-4 font-oswald font-bold text-2xl md:text-3xl text-foreground-900 tracking-[0.04em] uppercase">
                  Car Specials
                </h3>
              </div>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 text-background-950 px-7 py-3.5 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold self-start md:self-auto"
              >
                Book Today
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
            </div>

            {/* Offer card */}
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-12 h-12 flex items-center justify-center bg-primary-100 text-primary-500 rounded-full">
                  <i className="ri-car-line text-xl w-6 h-6 flex items-center justify-center"></i>
                </span>
                <span className="font-oswald font-bold text-[13px] tracking-[0.25em] uppercase text-foreground-900">
                  Cars
                </span>
              </div>
              <div className="font-oswald font-bold text-3xl md:text-4xl text-accent-500 tracking-tight uppercase leading-[1.1]">
                Free Trim Restoration
              </div>
              <p className="mt-3 text-[14px] text-foreground-600">
                With any Full Detail or Platinum Wash — included at no additional charge.
              </p>
              <p className="mt-1.5 text-[12.5px] text-foreground-500 leading-relaxed">
                Faded exterior trim — bumpers, wheel arches, molding, and mirror caps — restored to a deep, even black, complimentary with your detail.
              </p>
            </div>

            {/* Footer note */}
            <div className="px-8 md:px-10 py-5 border-t border-background-200 bg-background-100/50 flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
              <span className="font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-600">
                Limited-time offer
              </span>
              <span className="hidden sm:inline text-foreground-400">·</span>
              <span className="font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-600">
                Oʻahu mobile service
              </span>
              <span className="hidden sm:inline text-foreground-400">·</span>
              <span className="font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-600">
                Book today
              </span>
            </div>
          </div>

          {/* Regular pricing pointer */}
          <p className="mt-4 text-[12px] text-foreground-500 text-center">
            Offer applied at booking. Regular prices shown under{' '}
            <Link
              to="/services"
              className="text-primary-500 hover:text-primary-700 border-b border-primary-500/40 pb-0.5 cursor-pointer"
            >
              Services &amp; Pricing
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}