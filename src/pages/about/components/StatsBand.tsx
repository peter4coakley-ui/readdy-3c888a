import { stats } from '@/mocks/home';
import { useReveal } from '@/hooks/useReveal';

export default function StatsBand() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-background-950 text-foreground-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-6 divide-x divide-foreground-100/10">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-2 md:px-6 text-center transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="font-oswald font-bold text-4xl md:text-5xl tracking-tight text-primary-400">
                {s.value}
              </div>
              <div className="mt-2 font-oswald text-[11px] tracking-[0.3em] uppercase text-foreground-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}