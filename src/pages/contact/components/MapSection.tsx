import { useReveal } from '@/hooks/useReveal';

export default function MapSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative pb-20 md:pb-24 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div>
            <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
              Mobile Coverage
            </span>
            <h2 className="mt-3 font-oswald font-bold text-3xl md:text-4xl text-foreground-900 tracking-[0.04em] uppercase">
              Serving All of O&apos;ahu
            </h2>
            <p className="mt-2 text-[13px] text-foreground-600 max-w-md">
              We are a fully mobile detailing service — no storefront, just pure convenience. We travel to your home, apartment, or workplace anywhere on the island.
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Oahu,Hawaii"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border border-background-200 text-foreground-900 px-6 py-3 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-primary-500 hover:text-background-950 hover:border-primary-500 transition-colors duration-300 cursor-pointer whitespace-nowrap"
          >
            Open in Google Maps
            <i className="ri-external-link-line w-4 h-4 flex items-center justify-center"></i>
          </a>
        </div>

        <div
          className={`w-full overflow-hidden border border-background-200 transition-all duration-1000 delay-150 ${
            visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.99]'
          }`}
        >
          <iframe
            title="Pacific Mobile Detailing service area map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d152044.1!2d-158.0!3d21.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1700000000000"
            className="w-full h-[420px] md:h-[480px] block"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}