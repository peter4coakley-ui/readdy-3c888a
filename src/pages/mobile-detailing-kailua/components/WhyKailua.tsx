import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

const IMAGE =
  'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/797bee4e-af86-4af5-8e1b-7985a256e736_compressed_IMG_1715.webp';

const points = [
  {
    icon: 'ri-sun-line',
    title: 'Salt film and strong sun',
    desc: 'Windward air leaves a salt film that dulls paint, and strong UV fades trim and plastic over time.',
  },
  {
    icon: 'ri-windy-line',
    title: 'Trade winds and sand',
    desc: 'Beach trips push fine sand into carpet, seat seams and the channels around the seat rails.',
  },
  {
    icon: 'ri-leaf-line',
    title: 'Gentle on the environment',
    desc: 'We use pH-neutral, eco-friendly products with water reclamation, so runoff is handled responsibly.',
  },
];

export default function WhyKailua() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="lg:col-span-6">
            <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
              Windward Side
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
              Why Kailua Cars Need Regular Detailing
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground-600">
              <p>
                Kailua and nearby Lanikai sit on the windward coast, where salt air, trade winds, strong sun and beach sand are
                part of daily driving. Salt film and UV dull paint and fade trim, and sand works its way into carpet and seat
                crevices.
              </p>
              <p>
                Regular hand washing and interior extraction remove that material before it embeds. Sand removal is one of the
                most requested add-ons on this side of the island, and it is the difference between a car that smells like the
                beach and one that just looks like it was there.
              </p>
              <p>
                Pacific Mobile Detailing has three years of experience and more than 500 cars detailed, and the same
                self-contained setup comes to Kailua. Read more{' '}
                <Link
                  to="/about"
                  className="text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-700 transition-colors cursor-pointer"
                >
                  about the team
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] overflow-hidden border border-background-200">
              <img
                src={IMAGE}
                alt="Hand-finished exterior detail on a car by Pacific Mobile Detailing on Oʻahu"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="mt-5 space-y-3">
              {points.map((p) => (
                <div key={p.title} className="flex items-start gap-4 bg-background-50 border border-background-200 p-4">
                  <span className="shrink-0 w-9 h-9 flex items-center justify-center bg-secondary-100 text-secondary-700">
                    <i className={`${p.icon} text-base w-4 h-4 flex items-center justify-center`}></i>
                  </span>
                  <div>
                    <p className="font-oswald font-bold text-[12px] tracking-[0.14em] uppercase text-foreground-900 mb-1">
                      {p.title}
                    </p>
                    <p className="text-[12.5px] leading-[1.6] text-foreground-600">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}