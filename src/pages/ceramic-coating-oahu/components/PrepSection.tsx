import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

const steps = [
  {
    n: '01',
    title: 'Wash and decontaminate',
    desc: 'A full hand wash, then the bonded contamination that washing cannot lift — the gritty, rough feeling on the paint is removed so the surface is genuinely clean.',
  },
  {
    n: '02',
    title: 'Machine polish the paint',
    desc: 'Paint correction is where swirls, light scratches and oxidation are actually removed. This is the step a coating cannot do for you, and skipping it locks defects under a glossy layer.',
  },
  {
    n: '03',
    title: 'Check the surface before coating',
    desc: 'The paint is inspected under proper lighting. If it is not ready, the honest answer is that it needs more correction, not more product.',
  },
  {
    n: '04',
    title: 'Apply and let it cure',
    desc: 'The coating is applied in a controlled layer and left to cure sheltered, which is why the car needs to stay out of dust and rain afterward.',
  },
];

export default function PrepSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
              Prep Decides the Result
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
              Paint Correction Before Coating
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground-600">
              <p>
                The biggest factor in how a coating performs is not the coating — it is the paint underneath it. A coating
                bonds to whatever surface it is applied to, which means it seals in both a clean finish and a swirled one
                equally well.
              </p>
              <p>
                That is why preparation is most of the job. If your car has swirl marks, light scratches or dull, oxidized
                paint, that has to be corrected first. Applying a coating over defects does not hide them; it makes them
                permanent under a glossy surface.
              </p>
              <p>
                If paint correction is new to you, our guide on{' '}
                <Link
                  to="/blog/what-is-paint-correction"
                  className="text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-700 transition-colors cursor-pointer"
                >
                  what paint correction actually is
                </Link>{' '}
                explains the difference between polishing and a simple wash and wax.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`bg-background-100 border border-background-200 p-6 md:p-7 transition-all duration-700 hover:border-primary-500/40 ${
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
                <h3 className="font-oswald font-bold text-[14px] text-foreground-900 tracking-[0.06em] uppercase mb-2">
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