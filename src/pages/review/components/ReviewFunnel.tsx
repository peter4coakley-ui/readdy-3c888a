import { useState } from 'react';
import FeedbackForm from './FeedbackForm';

const GBP_REVIEW_URL = 'https://maps.app.goo.gl/ngB5RHracHLJVNiw5?g_st=ic';
const REVIEW_PAGE_URL = 'https://pacificmobiledetailing.com/review';

const LOGO_URL = 'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/f6527210-4d83-4b53-8157-1faaa7f9ee03_compressed_IMG_5517.webp';

type Stage = 'rating' | 'positive' | 'negative';

type ReviewFunnelProps = {
  headingLevel?: 'h1' | 'h2';
};

export default function ReviewFunnel({ headingLevel = 'h1' }: ReviewFunnelProps) {
  const HeadingTag = headingLevel;
  const [stage, setStage] = useState<Stage>('rating');
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeStars = hovered || rating;

  const handleSelect = (value: number) => {
    setRating(value);
    if (value >= 4) {
      setStage('positive');
    } else if (value >= 1) {
      setStage('negative');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REVIEW_PAGE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-background-900 border border-background-700/60 rounded-lg px-6 py-10 md:px-12 md:py-12 text-center">
        {/* Logo */}
        <img
          src={LOGO_URL}
          alt="Pacific Mobile Detailing"
          className="h-24 w-auto object-contain mx-auto mb-6"
        />

        {stage === 'rating' && (
          <div>
            <p className="font-oswald text-[11px] tracking-[0.35em] uppercase text-primary-400 mb-3">
              Your Feedback Matters
            </p>
            <HeadingTag className="font-heading text-4xl md:text-5xl text-foreground-100 tracking-[0.03em] uppercase leading-tight">
              How Did We Do?
            </HeadingTag>
            <p className="text-sm text-foreground-400 mt-3 max-w-sm mx-auto leading-relaxed">
              Tap a star to rate your recent detailing experience with Pacific Mobile Detailing.
            </p>

            {/* Stars */}
            <div
              className="flex items-center justify-center gap-2 mt-8"
              onMouseLeave={() => setHovered(0)}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                  onClick={() => handleSelect(n)}
                  onMouseEnter={() => setHovered(n)}
                  className="group relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center cursor-pointer"
                >
                  <i
                    className={`${
                      n <= activeStars ? 'ri-star-fill text-accent-400' : 'ri-star-line text-foreground-600'
                    } text-4xl md:text-5xl w-full h-full flex items-center justify-center transition-all duration-150 group-hover:scale-110`}
                  ></i>
                </button>
              ))}
            </div>
            <p className="text-xs text-foreground-500 mt-4 font-oswald tracking-[0.15em] uppercase">
              {rating === 0 ? 'Select your rating' : `${rating} / 5 — Thank you`}
            </p>
          </div>
        )}

        {stage === 'positive' && (
          <div className="animate-fade-up">
            <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center bg-accent-500/15 text-accent-400 rounded-full">
              <i className="ri-heart-3-fill text-3xl w-8 h-8 flex items-center justify-center"></i>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground-100 tracking-[0.03em] uppercase leading-tight">
              Mahalo! We&apos;re Thrilled
            </h2>
            <p className="text-sm text-foreground-400 mt-3 max-w-sm mx-auto leading-relaxed">
              You made our day. Would you share your experience on Google? It takes about 30
              seconds and helps other O&apos;ahu car lovers find us.
            </p>

            <a
              href={GBP_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center justify-center gap-3 bg-accent-500 text-background-950 px-8 py-4 text-[12px] font-oswald tracking-[0.3em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold mt-8"
            >
              <i className="ri-star-fill w-4 h-4 flex items-center justify-center"></i>
              Leave a Google Review
              <i className="ri-external-link-line w-4 h-4 flex items-center justify-center"></i>
            </a>

            <div className="mt-6 flex items-center justify-center gap-2 text-foreground-500">
              <span className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <i
                    key={n}
                    className="ri-star-fill text-accent-400 text-sm w-4 h-4 flex items-center justify-center"
                  ></i>
                ))}
              </span>
              <span className="text-xs">5.0 rated on Google</span>
            </div>
          </div>
        )}

        {stage === 'negative' && (
          <div className="animate-fade-up text-left">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center bg-primary-500/15 text-primary-400 rounded-full">
                <i className="ri-chat-smile-2-line text-3xl w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground-100 tracking-[0.03em] uppercase leading-tight">
                We&apos;re Sorry to Hear That
              </h2>
              <p className="text-sm text-foreground-400 mt-3 max-w-sm mx-auto leading-relaxed">
                That&apos;s not the standard we aim for. Please tell us what happened so we can
                personally make it right — no hard feelings.
              </p>
            </div>

            <FeedbackForm />

            <div className="mt-6 pt-5 border-t border-background-700/60 text-center">
              <p className="text-xs text-foreground-500">
                Prefer to talk? Call us at{' '}
                <a
                  href="tel:+16576267552"
                  className="text-primary-400 hover:text-primary-300 transition-colors cursor-pointer"
                >
                  (657) 626-7552
                </a>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer meta */}
      <div className="mt-6 text-center space-y-3">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 text-xs font-oswald tracking-[0.2em] uppercase text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer"
        >
          <i
            className={`${copied ? 'ri-check-line' : 'ri-links-line'} w-4 h-4 flex items-center justify-center`}
          ></i>
          {copied ? 'Link Copied' : 'Copy Review Link'}
        </button>
        <p className="text-[11px] font-oswald tracking-[0.2em] uppercase text-foreground-700">
          Pacific Mobile Detailing · Honolulu, O&apos;ahu
        </p>
      </div>
    </div>
  );
}