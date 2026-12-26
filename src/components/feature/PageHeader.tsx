import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  image: string;
  imageAlt?: string;
  isAlt?: boolean;
  current: string;
}

export default function PageHeader({ eyebrow, title, subtitle, image, imageAlt, isAlt = false, current }: PageHeaderProps) {
  return (
    <section className="relative pt-40 pb-24 md:pt-48 md:pb-28 bg-background-950">
      {/* Background images with smooth crossfade */}
      <div
        className="absolute inset-0 bg-center bg-cover transition-opacity duration-700"
        style={{ backgroundImage: `url(${image})`, opacity: isAlt ? 0 : 1 }}
        aria-hidden="true"
      />
      {imageAlt && (
        <div
          className="absolute inset-0 bg-center bg-cover transition-opacity duration-700"
          style={{ backgroundImage: `url(${imageAlt})`, opacity: isAlt ? 1 : 0 }}
          aria-hidden="true"
        />
      )}

      {/* Tint + vignette */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.20) 60%, rgba(0,0,0,0.55) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle teal accent line */}
      <div className="absolute top-24 left-0 right-0 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto h-px bg-gradient-to-r from-transparent via-primary-400/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        <span className="inline-block font-oswald text-[11px] tracking-[0.4em] uppercase text-primary-400 mb-5">
          {eyebrow}
        </span>
        <h1 className="font-oswald font-bold text-4xl md:text-6xl lg:text-7xl text-foreground-100 tracking-[0.04em] uppercase leading-[0.95]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-foreground-300 text-[14px] md:text-[15px] leading-relaxed tracking-wide">
            {subtitle}
          </p>
        )}

        {/* Breadcrumb */}
        <div className="mt-10 flex items-center gap-3 font-oswald text-[11px] tracking-[0.3em] uppercase">
          <Link to="/" className="text-foreground-400 hover:text-primary-400 transition-colors cursor-pointer">
            Home
          </Link>
          <span className="w-6 h-px bg-foreground-400/30" />
          <span className="text-primary-400">{current}</span>
        </div>
      </div>

      {/* Decorative bottom rule */}
      <div className="absolute bottom-10 left-0 right-0 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto h-px bg-gradient-to-r from-transparent via-primary-400/40 to-transparent" />
      </div>
    </section>
  );
}