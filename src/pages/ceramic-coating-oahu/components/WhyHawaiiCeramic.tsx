import { Link } from 'react-router-dom';
import { useReveal } from '@/hooks/useReveal';

const IMAGE =
  'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/797bee4e-af86-4af5-8e1b-7985a256e736_compressed_IMG_1715.webp';

const pressures = [
  {
    icon: 'ri-sun-line',
    title: 'Strong year-round UV',
    desc: 'UV drives oxidation, which is the chalky, faded look on cars that live outside. A coating adds a barrier the sun has to work through first.',
  },
  {
    icon: 'ri-water-flash-line',
    title: 'Salt air near the coast',
    desc: 'Salt and moisture settle on paint constantly near the water and slowly degrade the clear coat. A slick coated surface gives them less to grab onto.',
  },
  {
    icon: 'ri-rainy-line',
    title: 'Rain and trade-wind spray',
    desc: 'Frequent rain and sprinkler overspray leave mineral deposits behind. When the sun dries them, they etch. Coated paint sheds water faster so fewer deposits bake in.',
  },
  {
    icon: 'ri-windy-line',
    title: 'Dust, sand and grit',
    desc: 'Wind-blown grit and beach sand sit on the surface. Coating does not stop it landing, but it does mean the material releases with less scrubbing when you wash.',
  },
];

export default function WhyHawaiiCeramic() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 md:py-24 bg-background-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div
            className={`lg:col-span-6 transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
              Island Conditions
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
              Why Hawaiʻi Cars Need It
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground-600">
              <p>
                A car on Oʻahu lives with three things working on its paint every single day: intense UV, salt air, and rain
                that arrives in bursts and then bakes dry in the sun. None of that damage happens overnight — it accumulates
                quietly until the paint looks dull instead of deep.
              </p>
              <p>
                The four things that show up first are oxidation and fading on horizontal panels like the hood and roof,
                etching where water dried and left minerals behind, water spotting on glass and trim, and a chalky finish on
                unpainted plastic. A coating does not make your car immune to any of it, but it gives all of it less direct
                contact with your clear coat.
              </p>
              <p>
                The trade-off is honest: a coating on a car that is never washed is still going to degrade. What it buys you is
                a surface that cleans up faster and stays glossy longer between washes. If you want to know whether your paint
                is ready, read our guide on{' '}
                <Link
                  to="/blog/is-ceramic-coating-worth-it"
                  className="text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-700 transition-colors cursor-pointer"
                >
                  whether ceramic coating is worth it in Hawaiʻi
                </Link>
                .
              </p>
            </div>

            <div className="mt-7">
              <div className="relative w-full aspect-[16/10] overflow-hidden border border-background-200">
                <img
                  src={IMAGE}
                  alt="Glossy hand-finished paint on a car detailed by Pacific Mobile Detailing on Oʻahu"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {pressures.map((p, i) => (
              <div
                key={p.title}
                className={`flex items-start gap-4 bg-background-50 border border-background-200 p-5 md:p-6 transition-all duration-700 hover:border-primary-500/40 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="shrink-0 w-11 h-11 flex items-center justify-center bg-secondary-100 text-secondary-700">
                  <i className={`${p.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
                </span>
                <div>
                  <p className="font-oswald font-bold text-[12px] tracking-[0.16em] uppercase text-foreground-900 mb-1.5">
                    {p.title}
                  </p>
                  <p className="text-[13px] leading-[1.7] text-foreground-600">{p.desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-background-950 p-6 md:p-7">
              <p className="font-oswald font-bold text-[11px] tracking-[0.3em] uppercase text-accent-400 mb-2">
                What This Means for You
              </p>
              <p className="text-[13px] leading-[1.75] text-foreground-400">
                Coating is not a substitute for care. It is what makes regular care take less time and do less damage. If your
                car sits outside near the water, that combination is what keeps paint looking deep instead of dull.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}