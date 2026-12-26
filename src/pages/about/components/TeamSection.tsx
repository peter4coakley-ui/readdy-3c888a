import { useReveal } from '@/hooks/useReveal';

const team = [
  {
    name: 'Koa Nakamura',
    role: 'Founder · Lead Technician',
    img: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20confident%20young%20Asian%20man%20in%20his%20early%20thirties%20wearing%20dark%20workshop%20apron%20and%20navy%20work%20shirt%20soft%20natural%20outdoor%20Hawaii%20lighting%20clean%20background%20commercial%20editorial%20photography%20refined%20moody%20minimal%20aesthetic%20crisp%20dark%20teal%20orange%20tones&width=600&height=750&seq=ab-pmd-team-1-rebrand&orientation=portrait',
  },
  {
    name: 'Malia K.',
    role: 'Operations Director',
    img: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20confident%20young%20woman%20in%20her%20early%20thirties%20with%20long%20dark%20hair%20wearing%20a%20charcoal%20turtleneck%20soft%20natural%20outdoor%20Hawaii%20lighting%20clean%20background%20commercial%20editorial%20photography%20refined%20moody%20minimal%20aesthetic%20crisp%20dark%20teal%20orange%20tones&width=600&height=750&seq=ab-pmd-team-2-rebrand&orientation=portrait',
  },
  {
    name: 'Brandon Matsumoto',
    role: 'Senior Technician · Trucks & SUVs',
    img: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20confident%20young%20man%20in%20his%20late%20twenties%20wearing%20a%20dark%20navy%20work%20shirt%20soft%20natural%20outdoor%20Hawaii%20lighting%20clean%20background%20commercial%20editorial%20photography%20refined%20moody%20minimal%20aesthetic%20crisp%20dark%20teal%20orange%20tones&width=600&height=750&seq=ab-pmd-team-3-rebrand&orientation=portrait',
  },
  {
    name: 'Leilani K.',
    role: 'Interior Specialist',
    img: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20confident%20young%20woman%20in%20her%20late%20twenties%20with%20long%20dark%20hair%20wearing%20a%20dark%20workshop%20apron%20over%20a%20cream%20shirt%20soft%20natural%20outdoor%20Hawaii%20lighting%20clean%20background%20commercial%20editorial%20photography%20refined%20moody%20minimal%20aesthetic%20crisp%20dark%20teal%20orange%20tones&width=600&height=750&seq=ab-pmd-team-4-rebrand&orientation=portrait',
  },
];

export default function TeamSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div>
            <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
              The People
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
              Faces Behind the Finish
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-[1.8] text-foreground-600">
            A small, deliberately compact team — every member is island-born and knows O&apos;ahu roads,
            weather, and vehicles inside and out. Every car gets a dedicated specialist from start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {team.map((p, i) => (
            <article
              key={p.name}
              className={`group transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-background-200">
                <div
                  className="absolute inset-0 bg-cover bg-top transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${p.img}')` }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute top-4 left-4 font-oswald text-[10px] tracking-[0.3em] uppercase text-foreground-100/85 bg-primary-500/90 px-3 py-1.5 font-semibold">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-5">
                <h3 className="font-oswald font-bold text-lg text-foreground-900 tracking-[0.05em] uppercase">
                  {p.name}
                </h3>
                <p className="mt-1 text-[12px] tracking-[0.18em] uppercase text-primary-500 font-oswald">
                  {p.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}