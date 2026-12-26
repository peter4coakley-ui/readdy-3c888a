import { useReveal } from '@/hooks/useReveal';
import AutoPlayVideo from '@/components/feature/AutoPlayVideo';
import { heroTransitionVideo } from '@/mocks/videos';

export default function HeroVideoStrip() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-background-950">
      {/* Top teal accent line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      {/* Landscape video reel, trimmed height, crops slightly from the top, keeps full width */}
      <div className="relative mx-auto w-full max-w-[480px] md:max-w-[680px] aspect-[16/9] py-0 overflow-hidden">
        <AutoPlayVideo
          src={heroTransitionVideo.src}
          aspectClass="absolute inset-0 w-full h-full"
          overlayClass="bg-gradient-to-t from-background-950/80 via-background-950/15 to-background-950/40"
          objectFitClass="object-contain"
        />

        {/* Center text overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center z-10 transition-all duration-1000 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-center pt-4">
            <span className="font-oswald text-[9px] tracking-[0.4em] uppercase text-primary-400/80 block mb-2">
              Every Detail Matters
            </span>
            <span
              className="font-display text-base md:text-lg tracking-[0.06em] uppercase text-foreground-100 block"
              style={{ textShadow: '0 2px 30px rgba(0,0,0,0.6)' }}
            >
              Your VEHICLE. Our craft.
            </span>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="block w-8 h-px bg-primary-500/60" />
              <i className="ri-sparkling-fill text-primary-500 text-sm w-4 h-4 flex items-center justify-center"></i>
              <span className="block w-8 h-px bg-primary-500/60" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom teal accent line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
    </section>
  );
}