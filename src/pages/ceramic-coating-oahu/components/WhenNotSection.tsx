import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

const cases = [
  {
    icon: 'ri-error-warning-line',
    title: 'The paint is already badly damaged',
    desc: 'Clear coat that is peeling, cracking or chalky to the point of breaking down cannot be saved by a coating. Polishing it may make it worse. In that case, the honest advice is to have the paint assessed before spending on protection.',
  },
  {
    icon: 'ri-shopping-bag-3-line',
    title: 'You are selling or trading the car soon',
    desc: 'A coating is a long-term spend. If the car is leaving your driveway in the near future, that money is rarely earned back, and a good detail gets the car looking its best for a fraction of the work.',
  },
  {
    icon: 'ri-wallet-3-line',
    title: 'Your budget is better spent on a full detail first',
    desc: 'If the interior is full of sand and the paint has never been properly cleaned, start there. A full detail fixes a lot of what people hope a coating will fix, and it tells you what the paint actually looks like underneath.',
  },
];

export default function WhenNotSection() {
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
            An Honest No
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            When NOT to Get a Ceramic Coating
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            We would rather tell you no than take money for a coating that will not do what you want it to. These are the three
            situations where we steer people elsewhere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {cases.map((item, i) => (
            <div
              key={item.title}
              className={`group bg-background-50 border border-background-200 p-7 md:p-8 transition-all duration-700 hover:border-accent-500/50 hover:-translate-y-1 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <div className="w-11 h-11 bg-accent-100 text-accent-700 flex items-center justify-center mb-5">
                <i className={`${item.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
              </div>
              <h3 className="font-oswald font-bold text-[14px] text-foreground-900 tracking-[0.06em] uppercase mb-2.5">
                {item.title}
              </h3>
              <p className="text-[13px] leading-[1.75] text-foreground-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-7 flex items-start gap-2.5 text-[13px] leading-[1.7] text-foreground-700">
          <i className="ri-information-line text-primary-600 mt-0.5 w-4 h-4 flex items-center justify-center"></i>
          <span>
            Not sure which side of the line your car is on?{' '}
            <Link
              to="/booking"
              className="text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-700 transition-colors cursor-pointer"
            >
              Send us the details
            </Link>{' '}
            and we will tell you straight — even if that means a full detail instead of a coating.
          </span>
        </p>
      </div>
    </section>
  );
}