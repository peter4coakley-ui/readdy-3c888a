import { useReveal } from '@/hooks/useReveal';

const doesItems = [
  {
    title: 'Bonds to the clear coat',
    desc: 'A ceramic coating is a liquid polymer that cures into a thin, semi-permanent layer sitting on top of your paint rather than washing away like a wax.',
  },
  {
    title: 'Makes water bead and roll off',
    desc: 'The surface becomes slick and hydrophobic, so rain, sprinkler water and spray shed faster instead of sitting and drying into the paint.',
  },
  {
    title: 'Slows oxidation and fading',
    desc: 'The layer acts as a barrier between your clear coat and the sun, which is what drives the chalky, faded look on older island cars.',
  },
  {
    title: 'Helps contaminants release',
    desc: 'Salt film, dust, pollen and bird droppings sit on the coating instead of bonding to the paint, so they come off with less scrubbing.',
  },
  {
    title: 'Makes washing quicker and safer',
    desc: 'Less scrubbing means fewer swirl marks, because most swirls come from the washing itself, not from the road.',
  },
];

const doesNotItems = [
  {
    title: 'It is not scratch-proof',
    desc: 'A coating does not stop rock chips, door dings or deep scratches. That is paint protection film, a different product with a different job.',
  },
  {
    title: 'It does not remove swirls',
    desc: 'A coating seals in whatever surface it is applied to. Existing swirls, scratches and oxidation have to be polished out first, not coated over.',
  },
  {
    title: 'It does not replace washing',
    desc: 'A coated car still needs regular hand washing. What changes is how easily the dirt releases and how much less you have to scrub.',
  },
  {
    title: 'It cannot rescue failing clear coat',
    desc: 'If the clear coat is peeling or chalky to the point of breaking down, no coating will rebuild it. That paint needs to be seen before anything is promised.',
  },
];

export default function WhatCeramicDoes() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`max-w-2xl mb-12 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Straight Answers
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            What Ceramic Coating Does — and Does Not Do
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            Most coating marketing oversells the product and undersells the preparation. Here is the honest split, so you know
            exactly what you are paying for before you book anything.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* What it does */}
          <div
            className={`bg-background-100 border border-background-200 p-7 md:p-9 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 flex items-center justify-center bg-primary-500 text-background-950 shrink-0">
                <i className="ri-check-double-line text-base w-4 h-4 flex items-center justify-center"></i>
              </span>
              <h3 className="font-oswald font-bold text-[13px] tracking-[0.28em] uppercase text-foreground-900">
                What It Does
              </h3>
            </div>
            <ul className="space-y-5">
              {doesItems.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="shrink-0 mt-1.5 w-4 h-4 flex items-center justify-center rounded-full bg-primary-100 text-primary-600">
                    <i className="ri-check-line text-[11px] w-3 h-3 flex items-center justify-center"></i>
                  </span>
                  <div>
                    <p className="font-oswald font-bold text-[12.5px] tracking-[0.12em] uppercase text-foreground-900 mb-1">
                      {item.title}
                    </p>
                    <p className="text-[13px] leading-[1.7] text-foreground-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* What it does not do */}
          <div
            className={`bg-background-950 text-foreground-100 p-7 md:p-9 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 flex items-center justify-center bg-accent-500 text-background-950 shrink-0">
                <i className="ri-close-line text-base w-4 h-4 flex items-center justify-center"></i>
              </span>
              <h3 className="font-oswald font-bold text-[13px] tracking-[0.28em] uppercase text-foreground-100">
                What It Does Not Do
              </h3>
            </div>
            <ul className="space-y-5">
              {doesNotItems.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="shrink-0 mt-1.5 w-4 h-4 flex items-center justify-center rounded-full bg-accent-500/20 text-accent-400">
                    <i className="ri-subtract-line text-[11px] w-3 h-3 flex items-center justify-center"></i>
                  </span>
                  <div>
                    <p className="font-oswald font-bold text-[12.5px] tracking-[0.12em] uppercase text-foreground-100 mb-1">
                      {item.title}
                    </p>
                    <p className="text-[13px] leading-[1.7] text-foreground-400">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}