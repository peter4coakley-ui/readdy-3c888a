import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

const steps = [
  {
    n: '01',
    title: 'Book or text',
    desc: 'Tell us the vehicle and what you are seeing on the paint. Appointments are usually confirmed within the hour during business hours.',
  },
  {
    n: '02',
    title: 'Assessment and quote',
    desc: 'We look at the paint in person before quoting. Ceramic coating is priced per vehicle after that assessment, because condition and size change the work.',
  },
  {
    n: '03',
    title: 'We come to you',
    desc: 'Our setup arrives at your home, apartment or workplace with its own water, power and lighting. You do not supply utilities.',
  },
  {
    n: '04',
    title: 'Correction, coating, cure',
    desc: 'Correction first, then the coating. Plan on one to two days, and garage space may be needed so dust and rain stay off the paint while it cures.',
  },
];

const kit = [
  { icon: 'ri-water-flash-line', label: 'Own water' },
  { icon: 'ri-flashlight-line', label: 'Own power & lighting' },
  { icon: 'ri-leaf-line', label: 'pH-neutral products' },
  { icon: 'ri-drop-line', label: 'Water reclamation' },
];

export default function MobileCoatingProcess() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-950">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
              Mobile Application
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-100 tracking-[0.03em] uppercase leading-[1.05]">
              Applied at Your Home or Workplace
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground-400">
              <p>
                Our rig is fully self-contained. It carries its own water, power and lighting, so a home driveway, an
                apartment parking space or a workplace lot is all we need — you do not have to supply anything or drive the
                car to a shop.
              </p>
              <p>
                We use pH-neutral, eco-friendly products with water reclamation, and the work is done by hand.
              </p>
              <p>
                Coating work is not a quick visit. Paint correction plus ceramic coating typically takes one to two days, and
                it may need garage space so the paint stays sheltered while it cures. We talk through the timing and where the
                car will sit at booking, before anything is scheduled.
              </p>
              <p>
                We serve the whole island of Oʻahu from our Honolulu base, and we work on JDM imports, daily drivers, trucks,
                SUVs, vans and classics — adjusting the approach to paint type, age and condition. Pacific Mobile Detailing has
                three years of experience and more than 500 cars detailed.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {kit.map((k) => (
                <div key={k.label} className="flex items-start gap-2.5 bg-foreground-900/40 border border-foreground-800/60 px-4 py-3">
                  <i className={`${k.icon} text-primary-400 mt-0.5 w-4 h-4 flex items-center justify-center`}></i>
                  <span className="text-[12px] leading-[1.5] text-foreground-300">{k.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`bg-foreground-900/30 border border-foreground-800/60 p-6 md:p-7 transition-all duration-700 hover:border-primary-500/50 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-accent-500 text-background-950 font-oswald font-bold text-[11px]">
                    {s.n}
                  </span>
                  <span className="h-px flex-1 bg-foreground-800/60" />
                </div>
                <h3 className="font-oswald font-bold text-[14px] text-foreground-100 tracking-[0.06em] uppercase mb-2">
                  {s.title}
                </h3>
                <p className="text-[12.5px] leading-[1.7] text-foreground-400">{s.desc}</p>
              </div>
            ))}

            <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-foreground-800/60 pt-5">
              <p className="text-[12.5px] leading-[1.7] text-foreground-400">
                Not sure which stage your paint is at? Ask before you book.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-[11px] font-oswald tracking-[0.25em] uppercase text-primary-400 hover:text-primary-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                See all services
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}