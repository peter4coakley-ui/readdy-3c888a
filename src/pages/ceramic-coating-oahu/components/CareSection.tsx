import { useReveal } from '@/hooks/useReveal';

const doItems = [
  {
    icon: 'ri-hand-heart-line',
    title: 'Wash by hand, not through brushes',
    desc: 'A gentle hand wash with a pH-neutral shampoo keeps the coating behaving the way it should. Tunnel brushes and harsh detergents work against it.',
  },
  {
    icon: 'ri-drop-line',
    title: 'Rinse the salt off after coastal drives',
    desc: 'If the car lives or parks near the water, a rinse after beach trips and long coastal runs keeps salt from sitting on the surface for days.',
  },
  {
    icon: 'ri-sun-line',
    title: 'Wash out of direct midday sun',
    desc: 'Water that dries on hot panels leaves minerals behind. Washing in shade and drying with a clean microfiber towel stops spots before they set.',
  },
  {
    icon: 'ri-time-line',
    title: 'Deal with bird droppings and water spots fast',
    desc: 'Both are acidic or mineral-heavy and do their damage while they sit. Lifting them the same day is far easier than polishing them out later.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Ask before you polish or wax over it',
    desc: 'Abrasive polish on a coated car removes the layer you paid for. If the finish starts to look flat, have it looked at rather than worked on.',
  },
  {
    icon: 'ri-home-4-line',
    title: 'Park in shade when you can',
    desc: 'Shade and a sunshade reduce the UV load on both the coating and the trim, glass and interior behind it.',
  },
];

export default function CareSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`max-w-2xl mb-12 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Keep It Performing
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Caring for a Coated Car in Hawaiʻi
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            A coating is not set-and-forget. It changes how the car behaves — dirt releases faster and water sheds instead of
            sitting — but the habits below are what keep that true in island conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {doItems.map((item, i) => (
            <div
              key={item.title}
              className={`bg-background-50 border border-background-200 p-6 md:p-7 transition-all duration-700 hover:border-primary-500/40 hover:-translate-y-1 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="w-11 h-11 bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
                <i className={`${item.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
              </div>
              <h3 className="font-oswald font-bold text-[13.5px] text-foreground-900 tracking-[0.06em] uppercase mb-2">
                {item.title}
              </h3>
              <p className="text-[12.5px] leading-[1.7] text-foreground-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}