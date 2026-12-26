import { useReveal } from '@/hooks/useReveal';

const steps = [
  {
    n: '01',
    title: 'Book Online or Text',
    desc: 'Choose your package and pick a time. We confirm within the hour during business hours and send the details.',
  },
  {
    n: '02',
    title: 'The Rig Arrives',
    desc: 'Our fully equipped mobile setup pulls up to your home, apartment or workplace in Kailua.',
  },
  {
    n: '03',
    title: 'Detailed by Hand',
    desc: 'Your detailer works start to finish by hand — no tunnel brushes, no rushed production line.',
  },
  {
    n: '04',
    title: 'Final Walk-Around',
    desc: 'We go over the work together and make sure you are happy before we pack up and roll out.',
  },
];

export default function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
              Self-Contained Setup
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
              How Mobile Detailing Works in Kailua
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground-600">
              <p>
                Our rig is fully self-contained — it carries its own water tank, generator, extraction system and lighting. The
                only thing we need is a safe place to park and work at your home, apartment or workplace. No customer water or
                power is required.
              </p>
              <p>
                We serve the whole island, from Waiʻanae to Waimānalo and the North Shore to Hawaiʻi Kai. Travel fees may apply for
                locations outside the Honolulu metro area, and they are confirmed upfront before you book.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5 bg-background-100 border border-background-200 px-4 py-3">
                <i className="ri-water-flash-line text-primary-500 mt-0.5 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-[12px] leading-[1.5] text-foreground-700">Own water tank</span>
              </div>
              <div className="flex items-start gap-2.5 bg-background-100 border border-background-200 px-4 py-3">
                <i className="ri-flashlight-line text-primary-500 mt-0.5 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-[12px] leading-[1.5] text-foreground-700">Own power &amp; lighting</span>
              </div>
              <div className="flex items-start gap-2.5 bg-background-100 border border-background-200 px-4 py-3">
                <i className="ri-filter-3-line text-primary-500 mt-0.5 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-[12px] leading-[1.5] text-foreground-700">Extraction system</span>
              </div>
              <div className="flex items-start gap-2.5 bg-background-100 border border-background-200 px-4 py-3">
                <i className="ri-map-pin-line text-primary-500 mt-0.5 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-[12px] leading-[1.5] text-foreground-700">Island-wide service</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`bg-background-50 border border-background-200 p-6 md:p-7 transition-all duration-700 hover:border-primary-500/40 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-500 text-background-950 font-oswald font-bold text-[11px]">
                    {s.n}
                  </span>
                  <span className="h-px flex-1 bg-background-200" />
                </div>
                <h3 className="font-oswald font-bold text-[15px] text-foreground-900 tracking-[0.06em] uppercase mb-2">
                  {s.title}
                </h3>
                <p className="text-[12.5px] leading-[1.7] text-foreground-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}