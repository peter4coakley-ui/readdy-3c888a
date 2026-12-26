import { blogPosts } from '@/mocks/home';
import { useReveal } from '@/hooks/useReveal';

export default function Plans() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="plans" ref={ref} className="relative bg-background-950 text-foreground-100 pt-16 md:pt-20 pb-20 md:pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div
          className={`mb-3 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
            From the Blog · Detailing Tips
          </span>
        </div>

        {/* Heading + button */}
        <div
          className={`border-t border-foreground-100/15 pt-6 flex items-center justify-between mb-12 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-100 tracking-[0.04em] uppercase">
            Detailing Insights
          </h2>
          <a
            href="#services"
            className="hidden md:inline-flex items-center gap-2 bg-accent-500 text-background-950 px-6 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Read More
          </a>
        </div>

        {/* 3 blog cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {blogPosts.map((post, i) => (
            <article
              key={i}
              className={`group transition-all duration-1000 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              {/* Image with date badge */}
              <div
                className="relative aspect-[4/3] bg-cover bg-center overflow-hidden"
                style={{ backgroundImage: `url('${post.src}')` }}
              >
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/15 transition-colors duration-500"></div>
                <span className="absolute top-5 left-5 bg-accent-500 text-background-950 px-3 py-1.5 text-[11px] font-oswald tracking-[0.2em] uppercase font-semibold">
                  {post.date}
                </span>
              </div>

              {/* Title + read more */}
              <div className="pt-6">
                <h4 className="font-oswald font-bold text-foreground-100 text-[16px] md:text-[18px] tracking-[0.04em] uppercase leading-snug mb-4 group-hover:text-primary-400 transition-colors duration-300">
                  {post.title}
                </h4>
                <a
                  href="#booking"
                  className="font-oswald text-[11px] tracking-[0.3em] uppercase text-foreground-400 hover:text-primary-400 cursor-pointer inline-flex items-center gap-2 border-b border-foreground-400/30 pb-1 group-hover:border-primary-400 transition-all duration-300"
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}