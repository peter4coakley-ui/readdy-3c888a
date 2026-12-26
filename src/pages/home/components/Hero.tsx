import { useEffect, useRef } from 'react';
import { useReveal } from '@/hooks/useReveal';
import RevealLayer from './RevealLayer';
import { Link } from 'react-router-dom';

const BG_IMAGE_1 =
  'https://readdy.ai/api/search-image?query=Sleek%20black%20luxury%20sedan%20parked%20on%20Hawaii%20coastal%20road%20at%20dramatic%20sunset%20with%20teal%20and%20orange%20sky%20tones%20ocean%20waves%20and%20palm%20silhouette%20cinematic%20automotive%20photography%20high%20contrast%20dark%20moody%20aesthetic%20editorial%20crisp&width=1600&height=900&seq=pmd-hero-bg-rebrand&orientation=landscape';

const BG_IMAGE_2 =
  'https://readdy.ai/api/search-image?query=Professional%20mobile%20car%20detailer%20polishing%20gleaming%20black%20sports%20car%20in%20outdoor%20Hawaii%20driveway%20at%20golden%20hour%20with%20teal%20ocean%20and%20orange%20sunset%20sky%20commercial%20automotive%20detailing%20photography%20high%20contrast%20cinematic%20dark%20moody&width=1600&height=900&seq=pmd-hero-reveal-rebrand&orientation=landscape';

export default function Hero() {
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>(0.05);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: -9999, y: -9999 });
  const gridOffsetRef = useRef({ x: 0, y: 0 });
  const gridPatternRef = useRef<SVGPatternElement | null>(null);
  const revealRefImperative = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (smoothRef.current.x < -1000) {
        smoothRef.current = { x: e.clientX, y: e.clientY };
      }
    };
    const handleTouch = (e: TouchEvent) => {
      const touch = e.touches[0] || e.changedTouches[0];
      if (!touch) return;
      mouseRef.current = { x: touch.clientX, y: touch.clientY };
      if (smoothRef.current.x < -1000) {
        smoothRef.current = { x: touch.clientX, y: touch.clientY };
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });

    let raf = 0;
    const tick = () => {
      const lerp = 0.18;
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * lerp;
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * lerp;

      const section = sectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const cx = (smoothRef.current.x - rect.left) / rect.width - 0.5;
        const cy = (smoothRef.current.y - rect.top) / rect.height - 0.5;
        gridOffsetRef.current.x += (cx * 14 - gridOffsetRef.current.x) * 0.08;
        gridOffsetRef.current.y += (cy * 14 - gridOffsetRef.current.y) * 0.08;

        if (gridPatternRef.current) {
          gridPatternRef.current.setAttribute('x', String(gridOffsetRef.current.x));
          gridPatternRef.current.setAttribute('y', String(gridOffsetRef.current.y));
        }
      }

      const el = revealRefImperative.current;
      if (el) {
        const mask = `radial-gradient(circle 280px at ${smoothRef.current.x}px ${smoothRef.current.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.75) 58%, rgba(0,0,0,0.35) 78%, rgba(0,0,0,0) 100%)`;
        el.style.maskImage = mask;
        el.style.webkitMaskImage = mask;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      cancelAnimationFrame(raf);
    };
  }, []);

  const setSectionRef = (node: HTMLDivElement | null) => {
    sectionRef.current = node;
    (revealRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  return (
    <section
      id="top"
      ref={setSectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden bg-background-950"
    >
      {/* Layer 0a: Full-screen car photo */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
        />
      </div>

      {/* Layer 0b: Very light overall tint */}
      <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

      {/* Layer 0c: Soft vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0.60) 95%, rgba(0,0,0,0.80) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 0d: Subtle top + bottom linear shading */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.10) 25%, transparent 50%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0.70) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 1: Animated teal-tinted grid */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        style={{ opacity: 0.08 }}
        aria-hidden="true"
      >
        <defs>
          <pattern
            ref={gridPatternRef}
            id="grid"
            width={48}
            height={48}
            patternUnits="userSpaceOnUse"
          >
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#2AA8A8" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Layer 2: Cursor-revealed illustration */}
      <div className="absolute inset-0 pointer-events-none z-[2]">
        <RevealLayer imageUrl={BG_IMAGE_2} imperativeRef={revealRefImperative} />
      </div>

      {/* Layer 3: UI */}
      <div className="relative z-[3] flex flex-col flex-1 pt-32 pb-6 px-8 md:px-16 lg:px-24">
        {/* Main content */}
        <div className="flex-1 flex items-center">
          <div className="w-full max-w-[1400px] mx-auto">
            {/* Subtitle */}
            <span
              className={`block font-oswald text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-primary-400/80 mb-6 transition-all duration-1000 delay-200 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              Mobile Detailing | O&apos;ahu, HI
            </span>

            {/* Headline */}
            <h1
              className={`font-teko font-bold text-[56px] sm:text-[72px] md:text-[100px] lg:text-[128px] xl:text-[150px] leading-[0.88] tracking-[0.02em] text-white mb-4 uppercase transition-all duration-[1400ms] ease-out delay-300 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                textShadow: '0 4px 80px rgba(0,0,0,0.25)',
              }}
            >
              Pacific Mobile Detailing
            </h1>

            {/* Tagline */}
            <p
              className={`font-sans font-normal text-[18px] md:text-[20px] leading-relaxed text-foreground-100/90 mb-2 max-w-lg transition-all duration-1000 delay-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              We Bring the Shine to You.
            </p>

            {/* Description */}
            <p
              className={`font-sans font-light text-[12px] md:text-[13px] leading-relaxed tracking-[0.06em] uppercase text-foreground-300 max-w-md transition-all duration-1000 delay-600 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Professional detailing at your home, apartment, or workplace.
            </p>

            {/* CTA Buttons */}
            <div className={`mt-6 md:mt-8 flex items-center gap-3 md:gap-4 transition-all duration-1000 delay-[800ms] ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <button
                type="button"
                onClick={() => {
                  const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
                  btn?.click();
                }}
                className="flex-1 justify-center inline-flex items-center gap-2 md:gap-3 bg-accent-500 text-background-950 px-4 md:px-10 py-4 md:py-5 text-[11px] md:text-[12px] font-oswald tracking-[0.15em] md:tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
              >
                Book Now
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </button>
              <Link
                to="/services"
                className="flex-1 justify-center inline-flex items-center gap-2 md:gap-3 border border-foreground-400/40 text-foreground-100 px-4 md:px-10 py-4 md:py-5 text-[11px] md:text-[12px] font-oswald tracking-[0.15em] md:tracking-[0.25em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                View Services
              </Link>
            </div>

            {/* Leave a Review */}
            <div className={`mt-5 flex justify-center md:justify-start transition-all duration-1000 delay-[900ms] ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Link
                to="/review"
                className="inline-flex items-center gap-2 md:gap-3 border border-accent-500/60 text-accent-400 px-6 md:px-8 py-3 md:py-3.5 text-[11px] md:text-[12px] font-oswald tracking-[0.2em] md:tracking-[0.25em] uppercase hover:bg-accent-500 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
              >
                <i className="ri-star-fill w-4 h-4 flex items-center justify-center"></i>
                Leave a Review
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div
          className={`w-full max-w-[1400px] mx-auto transition-all duration-1000 delay-800 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-5 md:py-7 border-t border-foreground-100/10">
            <div className="flex items-center gap-4">
              <span className="font-oswald font-medium text-[13px] md:text-[14px] tracking-[0.2em] uppercase text-foreground-400">
                Mobile Detailing
              </span>
              <span className="w-px h-4 bg-foreground-100/30" />
              <span className="font-oswald font-medium text-[13px] md:text-[14px] tracking-[0.2em] uppercase text-foreground-400">
                O&apos;ahu &bull; HI
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}