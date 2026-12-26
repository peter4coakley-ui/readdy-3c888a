import { useReveal } from '@/hooks/useReveal';
import { Link } from 'react-router-dom';

const packages = [
  {
    n: '01',
    name: 'Interior Detail',
    tagline: 'Interior Deep Clean',
    offer: 'Advertised Offer',
    color: 'secondary',
    price: '$150',
    features: [
      'Full Interior Vacuum — Seats, Carpets & Trunk',
      'Plastics, Vinyl & Console Wipe-Down',
      'Interior Glass Cleaned',
      'Door Jambs Wiped',
      'Mats Cleaned',
      'Light Stain Spot Treatment',
    ],
    img: 'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/0a41b518-9f94-42be-bc47-2c24016ee777_compressed_IMG_1164.webp',
  },
  {
    n: '02',
    name: 'Full Detail',
    tagline: 'Interior + Exterior Detail',
    offer: 'Advertised Offer',
    color: 'accent',
    price: '$199',
    features: [
      'Everything in Interior Detail',
      'Exterior Hand Wash & Dry',
      'Wheels, Rims, Tires & Tire Shine',
      'Exterior Windows',
      'Spray Wax / Sealant Protection',
      'Door Jambs & Fuel Door',
    ],
    img: 'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/797bee4e-af86-4af5-8e1b-7985a256e736_compressed_IMG_1715.webp',
    popular: true,
  },
  {
    n: '03',
    name: 'Platinum Wash',
    tagline: 'Premium Detail & Protection',
    color: 'primary',
    price: '$329',
    features: [
      'Everything in Full Detail',
      'Clay-Bar Decontamination',
      'Machine-Applied Sealant',
      'Engine Bay Detail',
      'Interior Fabric / Leather Protection',
      'Deep Stain & Crevice Detail',
    ],
    img: 'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/d80d1f61-05fe-4969-bdc5-7028410fdc66_compressed_IMG_1718.webp',
  },
];

const sizeRows = [
  { name: 'Interior Detail', sedan: '$150', crossover: '$180', fullsize: '$210', xl: '$240' },
  { name: 'Full Detail', sedan: '$199', crossover: '$229', fullsize: '$259', xl: '$289' },
  { name: 'Platinum Wash', sedan: '$329', crossover: '$359', fullsize: '$389', xl: '$419' },
];

export default function ServiceGrid() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`max-w-2xl mb-14 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Three Core Packages
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Pick Your Detail
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            Every package is hand-finished, paint-first, and unhurried. Each tier builds on the last — the higher you go, the more
            thorough the finish. We bring the studio to you anywhere on O&apos;ahu. Final price depends on vehicle size and condition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {packages.map((pkg, i) => {
            const isAccent = pkg.color === 'accent';
            const isPrimary = pkg.color === 'primary';
            const isSecondary = pkg.color === 'secondary';

            const cardBg = isAccent
              ? 'bg-background-950 text-foreground-100'
              : 'bg-background-50 border border-background-200';
            const titleColor = isAccent ? 'text-foreground-100' : 'text-foreground-900';
            const descColor = isAccent ? 'text-foreground-400' : 'text-foreground-600';
            const priceColor = isAccent ? 'text-foreground-100' : 'text-foreground-900';
            const badgeBg = isAccent
              ? 'bg-accent-500 text-background-950'
              : isPrimary
                ? 'bg-primary-500 text-background-950'
                : 'bg-secondary-500 text-background-950';

            return (
              <article
                key={pkg.n}
                className={`group relative flex flex-col ${cardBg} transition-all duration-700 hover:-translate-y-1 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-500 text-background-950 px-4 py-1.5 text-[10px] font-oswald tracking-[0.3em] uppercase whitespace-nowrap font-semibold z-10">
                    Most Popular
                  </span>
                )}

                {/* Image */}
                <div className="relative overflow-hidden aspect-[5/4]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${pkg.img}')` }}
                  />
                  <div className={`absolute inset-0 ${isAccent ? 'bg-background-950/30' : 'bg-gradient-to-t from-background-950/40 via-transparent to-transparent'}`} />
                  <span className={`absolute top-4 left-4 font-oswald font-bold text-[11px] tracking-[0.3em] uppercase px-3 py-1.5 font-semibold ${badgeBg}`}>
                    {pkg.n}
                  </span>
                </div>

                <div className="p-7 md:p-8 flex-1 flex flex-col">
                  <h3 className={`font-oswald font-bold text-xl md:text-[22px] ${titleColor} tracking-[0.05em] uppercase mb-1`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-[11px] font-oswald tracking-[0.2em] uppercase ${isAccent ? 'text-accent-400' : 'text-primary-500'} mb-3`}>
                    {pkg.tagline}
                  </p>
                  <div className="mb-5 min-h-[26px]">
                    {pkg.offer && (
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-oswald tracking-[0.25em] uppercase px-2.5 py-1 font-semibold ${isAccent ? 'bg-accent-500 text-background-950' : 'bg-accent-500/15 text-accent-700'}`}>
                        <i className="ri-megaphone-line w-3 h-3 flex items-center justify-center"></i>
                        {pkg.offer}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="mb-6 pb-5 border-b border-background-200/60">
                    <span className={`block font-oswald text-[10px] tracking-[0.3em] uppercase mb-1 ${isAccent ? 'text-foreground-500' : 'text-foreground-500'}`}>
                      Starting At
                    </span>
                    <span className={`font-oswald font-bold text-4xl ${priceColor} tracking-tight`}>{pkg.price}</span>
                    <span className={`block mt-1.5 text-[11px] leading-snug ${isAccent ? 'text-foreground-500' : 'text-foreground-500'}`}>
                      Standard sedan · larger vehicles priced by size
                    </span>
                  </div>

                  {/* Features */}
                  <ul className={`space-y-2.5 text-[13px] flex-1 ${descColor}`}>
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span
                          className={`shrink-0 mt-1 w-4 h-4 flex items-center justify-center rounded-full ${
                            isAccent ? 'bg-accent-500/20 text-accent-400' : 'bg-primary-100 text-primary-500'
                          }`}
                        >
                          <i className="ri-check-line text-[12px] w-3 h-3 flex items-center justify-center"></i>
                        </span>
                        <span className="leading-[1.6]">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/booking"
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold ${
                      isAccent
                        ? 'bg-accent-500 text-background-950 hover:bg-accent-400'
                        : 'border border-foreground-900/15 text-foreground-900 hover:bg-foreground-900 hover:text-foreground-100'
                    }`}
                  >
                    Book This Package
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Free Trim Restoration promo banner */}
        <div
          className={`mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 border border-accent-500/30 bg-accent-500/5 px-6 md:px-8 py-5 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-accent-500 text-background-950">
            <i className="ri-gift-line text-lg w-5 h-5 flex items-center justify-center"></i>
          </span>
          <div className="text-center sm:text-left">
            <p className="font-oswald font-bold text-[13px] md:text-[14px] tracking-[0.22em] uppercase text-foreground-900">
              Free Trim Restoration
            </p>
            <p className="mt-1 text-[13px] leading-[1.6] text-foreground-600">
              Book any Full Detail or Platinum Wash and receive Trim Restoration at no additional charge.
            </p>
          </div>
        </div>

        {/* Vehicle size pricing */}
        <div className="mt-12 border-t border-background-200 pt-8">
          <h4 className="font-oswald font-bold text-[11px] tracking-[0.35em] uppercase text-foreground-900 mb-2">
            Vehicle Size Pricing
          </h4>
          <p className="text-[13px] leading-[1.7] text-foreground-600 mb-6 max-w-2xl">
            Every package starts at a standard sedan. Larger vehicles add a flat size adjustment for the extra time, water, and materials they require.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-background-300">
                  <th className="py-3 pr-4 font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-900">Package</th>
                  <th className="py-3 px-4 font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-900 whitespace-nowrap">Sedan / Coupe</th>
                  <th className="py-3 px-4 font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-900 whitespace-nowrap">Mid SUV / Crossover</th>
                  <th className="py-3 px-4 font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-900 whitespace-nowrap">Full-size SUV / Truck</th>
                  <th className="py-3 pl-4 font-oswald text-[11px] tracking-[0.2em] uppercase text-foreground-900 whitespace-nowrap">3-row / Lifted / XL</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((row) => (
                  <tr key={row.name} className="border-b border-background-200">
                    <td className="py-4 pr-4 font-oswald font-bold text-[13px] tracking-[0.06em] uppercase text-foreground-900">{row.name}</td>
                    <td className="py-4 px-4 font-oswald font-bold text-[15px] text-foreground-900">{row.sedan}</td>
                    <td className="py-4 px-4 font-oswald font-bold text-[15px] text-foreground-900">{row.crossover}</td>
                    <td className="py-4 px-4 font-oswald font-bold text-[15px] text-foreground-900">{row.fullsize}</td>
                    <td className="py-4 pl-4 font-oswald font-bold text-[15px] text-foreground-900">{row.xl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}