import { useReveal } from '@/hooks/useReveal';

export default function Marquee() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-background-50 py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span
          className={`text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase block mb-5 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Welcome · Pacific Mobile Detailing
        </span>
        <h2
          className={`font-oswald font-bold text-3xl md:text-5xl text-foreground-900 leading-tight tracking-[0.04em] uppercase transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          We Bring the Detail Shop
          <br />
          to Your <span className="text-primary-500">Driveway</span>
        </h2>
      </div>
    </section>
  );
}