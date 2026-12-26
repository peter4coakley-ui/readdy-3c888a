import { useReveal } from '@/hooks/useReveal';

const values = [
  {
    icon: 'ri-focus-3-line',
    title: 'Patience',
    desc: 'No rushed work, no production-line bays. Every vehicle gets the long, quiet attention it deserves — whether it is a daily driver or a weekend JDM show car.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Honest Craft',
    desc: 'We will tell you when a service is worth it — and when it is not. Our advice is always paint-first and budget-conscious. No upsells, no pressure.',
  },
  {
    icon: 'ri-leaf-line',
    title: 'Responsible',
    desc: 'pH-neutral, biodegradable chemistry. Water reclamation systems. Zero mess left behind. We protect your paint and Hawaii\'s environment in equal measure.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Personal',
    desc: 'You will work with the same detailer every visit. We remember the car, the quirks, the previous treatments, and your preferences.',
  },
];

export default function ValuesSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`max-w-2xl mb-14 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            What We Believe
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Four Island Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`group relative bg-background-50 border border-background-200 p-8 md:p-10 transition-all duration-700 hover:border-primary-500/40 hover:-translate-y-1 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="absolute top-6 right-6 font-oswald font-bold text-[11px] tracking-[0.3em] text-foreground-400">
                0{i + 1}
              </span>
              <span className="inline-flex w-14 h-14 bg-primary-100 text-primary-500 items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-primary-500 group-hover:text-background-950">
                <i className={`${v.icon} text-2xl w-7 h-7 flex items-center justify-center`}></i>
              </span>
              <h3 className="font-oswald font-bold text-xl text-foreground-900 tracking-[0.05em] uppercase mb-3">
                {v.title}
              </h3>
              <p className="text-[13.5px] leading-[1.75] text-foreground-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}