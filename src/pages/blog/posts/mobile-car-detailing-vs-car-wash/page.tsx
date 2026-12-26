import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: 'Mobile Car Detailing vs Car Wash: Which Wins?',
  seoTitle: 'Mobile Car Detailing vs Car Wash: Which Wins?',
  description:
    'Mobile car detailing vs car wash — which saves time, protects your paint, and gives the best value? See the honest comparison and book your detail today.',
  category: 'Car Care',
  dateLabel: 'Aug 31, 2026',
  datePublished: '2026-08-31',
  readTime: '6 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Split%20scene%20comparison%20of%20a%20hand%20detailer%20polishing%20a%20dark%20luxury%20car%20next%20to%20an%20automated%20car%20wash%20tunnel%20with%20soft%20teal%20and%20orange%20ambient%20lighting%20in%20a%20tropical%20Hawaii%20setting%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-vs-carwash-hero&orientation=landscape',
};

const ARTICLE_BODY =
  'If you have ever stood in line at an automatic wash and wondered whether it is actually doing your car any good, you are not alone. Mobile car detailing vs car wash is one of the most common decisions Oahu drivers face, and the two services could not be more different in what they clean, how they treat your paint, and what they are truly worth. Here is an honest, side by side comparison to help you pick the right one for your vehicle. ' +
  'A standard car wash is built for speed, not care. The tunnel, brushes, and high pressure sprays knock off loose surface dirt in minutes, but they rarely touch the grime embedded in door jambs, wheel barrels, or the seams of your interior. More importantly, the same spinning brushes and recycled water that make a tunnel fast can also swirl your clear coat and leave mineral water spots behind in Hawaii hard sun. ' +
  'Mobile detailing is a different animal entirely. A technician arrives at your driveway, apartment, or workplace with a self contained water and power setup, then hand washes, decontaminates, vacuums, steams, and conditions every surface inside and out. It is meticulous, hand finished work that addresses both the paint and the cabin in one visit. ' +
  'This is where the two services diverge the most. A car wash removes visible dirt but does nothing to stop the salt air, volcanic dust, and UV that slowly oxidize and fade Hawaiian paint. Mobile detailing layers in protection, whether that is a spray wax, sealant, or ceramic coating, so your finish stays glossy and resists future damage instead of just getting rinsed. ' +
  'A tunnel wash takes ten minutes, but you still have to drive there, wait, and drive back. Mobile detailing takes longer on the clock, but it happens while you keep living your day, no queuing, no drop off, no lost Saturday. For busy Oahu drivers, that time back is often worth more than the price difference. ' +
  'A basic car wash runs ten to twenty five dollars, while a full mobile detail runs one hundred twenty to three hundred dollars or more. But the value is not in the single wash, it is in longevity. Hand care and protection extend the life of your paint and interior, which means fewer expensive corrections later and a higher resale value when it is time to sell. ' +
  'So which should you choose? Use a quick car wash for a fast touch up between full details. Choose mobile detailing when you want a genuinely clean car, protected paint, and the convenience of having it all done at your home or work. For most drivers, the smartest plan is a light wash for maintenance and a professional mobile detail every few weeks or months to keep the vehicle truly protected.';

export default function MobileCarDetailingVsCarWash() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/mobile-car-detailing-vs-car-wash',
    ogImage: POST.heroImage,
    type: 'article',
  });

  useEffect(() => {
    const scriptId = 'blogposting-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: POST.title,
      description: POST.description,
      datePublished: POST.datePublished,
      author: {
        '@type': 'Organization',
        name: POST.author,
      },
      publisher: {
        '@type': 'Organization',
        name: POST.author,
      },
      image: POST.heroImage,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': absoluteUrl('/blog/mobile-car-detailing-vs-car-wash'),
      },
      articleBody: ARTICLE_BODY,
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = scriptId;
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(scriptId);
      if (cleanup) cleanup.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        {/* Article hero */}
        <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 bg-background-950 overflow-hidden">
          <div
            className="absolute inset-0 bg-center bg-cover opacity-35"
            style={{ backgroundImage: `url(${POST.heroImage})` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background-950/75 via-background-950/60 to-background-950" aria-hidden="true" />

          <div className="relative z-10 max-w-[860px] mx-auto px-8 md:px-16">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-oswald text-[11px] tracking-[0.25em] uppercase text-primary-400 hover:text-primary-300 transition-colors cursor-pointer mb-6"
            >
              <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center"></i>
              Back to Blog
            </Link>

            <span className="inline-block px-3 py-1 bg-primary-500/15 text-primary-400 text-[10px] font-oswald tracking-[0.2em] uppercase rounded-full whitespace-nowrap mb-5">
              {POST.category}
            </span>

            <h1 className="font-oswald font-bold text-3xl md:text-5xl text-foreground-50 leading-tight">
              {POST.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-foreground-400 text-[12px]">
              <span className="flex items-center gap-2">
                <i className="ri-calendar-line w-4 h-4 flex items-center justify-center"></i>
                {POST.dateLabel}
              </span>
              <span className="w-px h-4 bg-foreground-500/30" />
              <span className="flex items-center gap-2">
                <i className="ri-time-line w-4 h-4 flex items-center justify-center"></i>
                {POST.readTime}
              </span>
              <span className="w-px h-4 bg-foreground-500/30" />
              <span className="flex items-center gap-2">
                <i className="ri-user-line w-4 h-4 flex items-center justify-center"></i>
                {POST.author}
              </span>
            </div>
          </div>
        </section>

        {/* Article body */}
        <article className="max-w-[860px] mx-auto px-8 md:px-16 py-14 md:py-16">
          <div className="prose-invert space-y-7 text-foreground-300 leading-relaxed text-[15px] md:text-[16px]">
            <p>
              If you&apos;ve ever stood in line at an automatic wash and wondered whether it&apos;s
              actually doing your car any good, you&apos;re not alone.{' '}
              <strong className="text-foreground-100">Mobile car detailing vs car wash</strong> is one
              of the most common decisions O&apos;ahu drivers face — and the two services couldn&apos;t
              be more different in what they clean, how they treat your paint, and what they&apos;re
              truly worth. Here&apos;s an honest, side-by-side comparison to help you pick the right
              one for your vehicle.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What a Standard Car Wash Actually Cleans
            </h2>
            <p>
              A standard car wash is built for speed, not care. The tunnel, brushes, and high-pressure
              sprays knock off loose surface dirt in minutes, but they rarely touch the grime embedded
              in door jambs, wheel barrels, or the seams of your interior. More importantly, the same
              spinning brushes and recycled water that make a tunnel fast can also swirl your clear
              coat and leave mineral water spots behind in Hawaii&apos;s hard sun.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Mobile Detailing Includes Inside and Out
            </h2>
            <p>
              Mobile detailing is a different animal entirely. A technician arrives at your driveway,
              apartment, or workplace with a self-contained water and power setup, then hand-washes,
              decontaminates, vacuums, steams, and conditions every surface inside and out. It&apos;s
              meticulous, hand-finished work that addresses both the paint and the cabin in one visit.{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                See our full interior and exterior service menu
              </Link>
              .
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Paint Protection and Longevity
            </h2>
            <p>
              This is where the two services diverge the most. A car wash removes visible dirt but
              does nothing to stop the salt air, volcanic dust, and UV that slowly oxidize and fade
              Hawaiian paint. Mobile detailing layers in protection — whether that&apos;s a spray wax,
              sealant, or ceramic coating — so your finish stays glossy and resists future damage
              instead of just getting rinsed.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Time and Convenience Differences
            </h2>
            <p>
              A tunnel wash takes ten minutes, but you still have to drive there, wait, and drive
              back. Mobile detailing takes longer on the clock, but it happens while you keep living
              your day — no queuing, no drop-off, no lost Saturday. For busy O&apos;ahu drivers, that
              time back is often worth more than the price difference.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Cost Breakdown and Long-Term Value
            </h2>
            <p>
              A basic car wash runs <strong className="text-foreground-100">$10 to $25</strong>, while
              a full mobile detail runs <strong className="text-foreground-100">$120 to $300</strong>{' '}
              or more. But the value isn&apos;t in a single wash — it&apos;s in longevity. Hand care
              and protection extend the life of your paint and interior, which means fewer expensive
              corrections later and a higher resale value when it&apos;s time to sell.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              When to Choose Each Service
            </h2>
            <p>
              So which should you choose? Use a quick car wash for a fast touch-up between full
              details. Choose mobile detailing when you want a genuinely clean car, protected paint,
              and the convenience of having it all done at your home or work. For most drivers, the
              smartest plan is a light wash for maintenance and a professional mobile detail every
              few weeks or months to keep the vehicle truly protected.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Book a mobile detail on your schedule
              </Link>
              .
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Is mobile detailing better than a car wash for my paint?
                </p>
                <p className="text-foreground-400">
                  Yes. Hand-only washing with pH-safe products and a protective finish is far gentler
                  on your clear coat than spinning brushes and harsh tunnel chemicals.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How often should I detail instead of just washing?
                </p>
                <p className="text-foreground-400">
                  A quick wash works for weekly maintenance, but a full mobile detail every few weeks
                  to a few months keeps your paint and interior truly protected in Hawaii&apos;s climate.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Does mobile detailing come to my home or workplace?
                </p>
                <p className="text-foreground-400">
                  Yes. We bring everything to your driveway, apartment, or office anywhere on
                  O&apos;ahu — no shop visit required.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Ready to Book Your Detail?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Choose a service, pick a
              time, and leave the rest to us.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-3 bg-accent-500 text-background-950 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
              >
                Book Now
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-3 border border-foreground-400/40 text-foreground-100 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                View Services
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}