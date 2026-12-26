import { heroSplit } from '@/mocks/home';
import { aboutVideo } from '@/mocks/videos';
import { useReveal } from '@/hooks/useReveal';
import AutoPlayVideo from '@/components/feature/AutoPlayVideo';

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" ref={ref} className="relative bg-background-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
        {/* Left — dark card */}
        <div
          className={`bg-background-950 text-foreground-100 px-8 md:px-16 py-16 md:py-20 flex flex-col justify-center transition-all duration-1000 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
          }`}
        >
          <h2 className="font-oswald font-bold text-2xl md:text-3xl tracking-[0.08em] uppercase mb-10">
            {heroSplit.title}
          </h2>

          <ul className="space-y-6 mb-10 max-w-md">
            {heroSplit.bullets.map((b, i) => (
              <li
                key={i}
                className={`flex items-start gap-4 transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: `${150 + i * 100}ms` }}
              >
                <span className="shrink-0 w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center">
                  <i className="ri-check-line text-background-950 text-sm w-4 h-4 flex items-center justify-center"></i>
                </span>
                <span className="text-[13.5px] text-foreground-400 leading-relaxed tracking-wide">
                  {b}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#services"
            className="inline-flex w-fit items-center gap-2 bg-primary-500 text-background-950 px-7 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Read More
          </a>
        </div>

        {/* Right — real work video */}
        <div
          className={`relative min-h-[340px] lg:min-h-full transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
          }`}
        >
          <AutoPlayVideo
            src={aboutVideo.src}
            label={aboutVideo.label}
            aspectClass="w-full h-full min-h-[340px] lg:min-h-full"
            overlayClass="bg-gradient-to-r from-background-950/30 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}