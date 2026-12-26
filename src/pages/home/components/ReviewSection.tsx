import { useReveal } from '@/hooks/useReveal';
import ReviewFunnel from '@/pages/review/components/ReviewFunnel';

export default function ReviewSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="leave-a-review"
      ref={ref}
      className="relative bg-background-950 py-20 md:py-24 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-primary-500/10 blur-3xl" aria-hidden="true"></div>
      <div className="pointer-events-none absolute -bottom-40 right-0 w-[500px] h-[400px] rounded-full bg-accent-500/10 blur-3xl" aria-hidden="true"></div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <div
          className={`mb-3 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Reviews · Share Your Experience
          </span>
        </div>

        {/* Header */}
        <div
          className={`border-t border-background-800 pt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 transition-all duration-1000 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-100 tracking-[0.04em] uppercase">
            Leave a Review
          </h2>
          <p className="max-w-md text-[13px] text-foreground-400 leading-relaxed">
            Had a recent detailing experience with us? Rate your service below — happy customers
            head straight to Google, and anything less helps us personally make it right.
          </p>
        </div>

        {/* Reused review funnel (same rating + feedback system as /review) */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <ReviewFunnel headingLevel="h2" />
        </div>
      </div>
    </section>
  );
}