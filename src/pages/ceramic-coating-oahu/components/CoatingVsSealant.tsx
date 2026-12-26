import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

const rows = [
  {
    name: 'Spray wax / sealant',
    where: 'Included in Full Detail',
    what: 'A protection layer applied after the wash. It adds gloss and water beading, and it is refreshed each time the car is detailed.',
    life: 'A short-lived layer that wears away with washing, sun and weather.',
    best: 'Cars that get detailed regularly and want a fresh layer each visit.',
    tone: 'light' as const,
  },
  {
    name: 'Machine-applied sealant',
    where: 'Included in Platinum Wash',
    what: 'Applied by machine over a decontaminated surface, so the layer goes on more evenly than a hand-applied spray. It still sits on the surface rather than bonding into it.',
    life: 'Longer between refresh than a spray, but still a maintenance product that needs reapplying.',
    best: 'Cars that are kept reasonably clean and want more gloss and slickness than a spray gives.',
    tone: 'mid' as const,
  },
  {
    name: 'Ceramic coating',
    where: 'Quoted per vehicle after assessment',
    what: 'A semi-permanent layer bonded to corrected paint. Prep work — wash, decontamination and paint correction — is most of the job.',
    life: 'A durable bonded layer, but how it performs depends on the prep and on how the car is washed and stored.',
    best: 'Cars you plan to keep, that sit outside in Oʻahu sun and salt air, where slower oxidation and easier washing actually pay off.',
    tone: 'dark' as const,
  },
];

export default function CoatingVsSealant() {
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
            Three Levels of Protection
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Coating vs. Spray Wax and Sealant
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            All three make paint look better and bead water. The difference is how long they stay, how much preparation they
            need, and what they cost. If you already book a Full Detail or Platinum Wash, you are already getting protection —
            just not the bonded kind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
          {rows.map((row, i) => (
            <div
              key={row.name}
              className={`flex flex-col p-7 md:p-8 transition-all duration-700 ${
                row.tone === 'dark'
                  ? 'bg-background-950 text-foreground-100'
                  : row.tone === 'mid'
                    ? 'bg-background-100 border border-background-300'
                    : 'bg-background-50 border border-background-200'
              } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <h3
                className={`font-oswald font-bold text-lg md:text-xl tracking-[0.05em] uppercase ${
                  row.tone === 'dark' ? 'text-foreground-100' : 'text-foreground-900'
                }`}
              >
                {row.name}
              </h3>
              <p
                className={`mt-1.5 mb-6 text-[10.5px] font-oswald tracking-[0.2em] uppercase ${
                  row.tone === 'dark' ? 'text-accent-400' : 'text-primary-500'
                }`}
              >
                {row.where}
              </p>

              <dl className="space-y-5 flex-1">
                <div>
                  <dt
                    className={`font-oswald text-[10px] tracking-[0.24em] uppercase mb-1.5 ${
                      row.tone === 'dark' ? 'text-foreground-500' : 'text-foreground-500'
                    }`}
                  >
                    What it is
                  </dt>
                  <dd
                    className={`text-[13px] leading-[1.7] ${
                      row.tone === 'dark' ? 'text-foreground-400' : 'text-foreground-600'
                    }`}
                  >
                    {row.what}
                  </dd>
                </div>
                <div>
                  <dt
                    className={`font-oswald text-[10px] tracking-[0.24em] uppercase mb-1.5 ${
                      row.tone === 'dark' ? 'text-foreground-500' : 'text-foreground-500'
                    }`}
                  >
                    How long it stays
                  </dt>
                  <dd
                    className={`text-[13px] leading-[1.7] ${
                      row.tone === 'dark' ? 'text-foreground-400' : 'text-foreground-600'
                    }`}
                  >
                    {row.life}
                  </dd>
                </div>
                <div>
                  <dt
                    className={`font-oswald text-[10px] tracking-[0.24em] uppercase mb-1.5 ${
                      row.tone === 'dark' ? 'text-foreground-500' : 'text-foreground-500'
                    }`}
                  >
                    Right call when
                  </dt>
                  <dd
                    className={`text-[13px] leading-[1.7] ${
                      row.tone === 'dark' ? 'text-foreground-400' : 'text-foreground-600'
                    }`}
                  >
                    {row.best}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-background-100 border border-background-200 p-6 md:p-7">
            <p className="font-oswald font-bold text-[11px] tracking-[0.28em] uppercase text-foreground-900 mb-2.5">
              The cheaper option is the right call when
            </p>
            <p className="text-[13px] leading-[1.75] text-foreground-600">
              the car is already well kept, you are on a tight budget, you park indoors most of the time, or you simply want
              maximum gloss for the least money. A Platinum Wash with machine sealant refreshed regularly keeps a clean car
              looking sharp, and it needs no correction or cure time.
            </p>
          </div>
          <div className="bg-secondary-50 border border-secondary-200 p-6 md:p-7">
            <p className="font-oswald font-bold text-[11px] tracking-[0.28em] uppercase text-secondary-900 mb-2.5">
              A coating is the right call when
            </p>
            <p className="text-[13px] leading-[1.75] text-foreground-700">
              you plan to keep the car, it sits outside in the sun and salt air, and you want the paint easier to keep clean
              for the long run. That is the case where paying for correction plus a bonded layer earns its money back in time
              saved and slower fading.
            </p>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2.5 text-[13px] leading-[1.7] text-foreground-700">
          <i className="ri-information-line text-primary-600 mt-0.5 w-4 h-4 flex items-center justify-center"></i>
          <span>
            Coating pricing depends on vehicle size and how much correction the paint needs, so it is quoted per vehicle after
            assessment.{' '}
            <Link
              to="/services"
              className="text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-700 transition-colors cursor-pointer"
            >
              See the detail packages
            </Link>{' '}
            for the protection included with each one.
          </span>
        </p>
      </div>
    </section>
  );
}