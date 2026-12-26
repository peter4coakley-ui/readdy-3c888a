import { useReveal } from '@/hooks/useReveal';

const addOns = [
  {
    icon: 'ri-bear-smile-line',
    title: 'Pet Hair Removal',
    price: '$40+',
    desc: 'Deep extraction of embedded pet hair from seats, carpets, and crevices.',
  },
  {
    icon: 'ri-drop-line',
    title: 'Seat Stain Removal',
    price: '$25 per seat',
    desc: 'Professional treatment and removal of stains from individual vehicle seats.',
  },
  {
    icon: 'ri-sun-cloudy-line',
    title: 'Sand Removal',
    price: '$50+',
    desc: 'Island Special — thorough vacuum and extraction of sand from every crack and carpet fiber.',
  },
  {
    icon: 'ri-lightbulb-flash-line',
    title: 'Headlight Restoration',
    price: '$80',
    desc: 'Remove oxidation and yellowing for crystal-clear lenses and improved night visibility.',
  },
  {
    icon: 'ri-magic-line',
    title: 'Trim Restoration',
    price: '$60+',
    desc: 'Revive faded, chalky exterior plastic and rubber trim — bumpers, wheel arches, molding, and mirror caps — back to a deep, even black with UV protection.',
  },
  {
    icon: 'ri-windy-line',
    title: 'Odor Removal and treatment',
    price: '$60',
    desc: 'Neutralize smoke, pet, food, and mildew odors at the source with ozone treatment.',
  },
  {
    icon: 'ri-water-flash-line',
    title: 'Water Spot Removal',
    price: '$50',
    desc: 'Professional removal of water spots and mineral deposits from exterior glass and painted surfaces.',
  },
];

export default function AddOnsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Extra Care
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Add-Ons
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            Stack any of these onto your wash package for a truly custom detail.
            Prices vary based on severity and vehicle size.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {addOns.map((item, i) => (
            <div
              key={item.title}
              className={`group bg-background-50 border border-background-200 p-7 md:p-8 transition-all duration-700 hover:border-primary-500/40 hover:-translate-y-1 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 bg-primary-100 text-primary-500 flex items-center justify-center mb-5">
                <i className={`${item.icon} text-xl w-6 h-6 flex items-center justify-center`}></i>
              </div>
              <h3 className="font-oswald font-bold text-lg text-foreground-900 tracking-[0.05em] uppercase mb-2">
                {item.title}
              </h3>
              <p className="font-oswald font-bold text-xl text-primary-500 tracking-tight mb-3">
                {item.price}
              </p>
              <p className="text-[12.5px] leading-[1.7] text-foreground-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}