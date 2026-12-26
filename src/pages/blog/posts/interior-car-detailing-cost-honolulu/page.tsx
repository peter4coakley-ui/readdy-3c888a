import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: 'Interior Car Detailing Cost in Honolulu, HI: What to Expect in 2026',
  seoTitle: 'Interior Car Detailing Cost Honolulu, HI | 2026 Guide',
  description:
    'How much does interior car detailing cost in Honolulu? We break down 2026 pricing for sedans, trucks, SUVs, and add-ons on O\'ahu. Book your detail today.',
  category: 'Pricing',
  dateLabel: 'Aug 21, 2026',
  datePublished: '2026-08-21',
  readTime: '6 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Professional%20detailer%20steam%20cleaning%20and%20conditioning%20the%20leather%20interior%20of%20a%20luxury%20SUV%20in%20a%20bright%20Oahu%20driveway%20with%20palm%20trees%20and%20teal%20ocean%20light%20in%20the%20background%20hands%20in%20gloves%20detailing%20the%20dashboard%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-interior-cost-hero&orientation=landscape',
};

const ARTICLE_BODY =
  'Between beach sand, pet hair, salty air, and the beating Hawaiian sun, car interiors on Oahu take a serious beating. Interior car detailing cost in Honolulu depends on your vehicle size, how dirty things have gotten, and which extras you add, but understanding the range helps you budget without surprises. Here is exactly what to expect in 2026. ' +
  'For a standard sedan, a full interior detail in Honolulu typically runs one hundred twenty to one hundred eighty dollars. Trucks and full size SUVs land higher, usually one hundred eighty to two hundred eighty dollars, because of the added square footage of carpet, seats, and panels. JDM and sports cars with tight cabins, delicate trim, and low seating positions often fall between one hundred fifty and two hundred fifty dollars, since detailers must work carefully around tighter spaces and more fragile materials. ' +
  'Several factors push your interior quote up or down. Vehicle size is the biggest driver, more seats and floor space mean more product and time. Pet hair and sand are the most common Hawaii surcharges, since embedded fur and beach grit require slow, repeated extraction. Stains and odors from spills or spills that soaked through add time too, as does leather treatment and conditioning, which protects but demands careful, pH safe products. Full steam extraction of carpet and upholstery also costs more than a basic vacuum, but it is the single best way to pull out trapped sand and moisture. ' +
  'A complete interior detail includes far more than a quick vacuum. Expect a thorough foam wash of interior surfaces, deep vacuuming of every crevice, steam cleaning of carpets and seats, leather conditioning, vent and crevice brushing, and streak free glass inside and out. Every plastic, trim piece, and button gets hand wiped, and door jambs are cleaned so the cabin feels new again. ' +
  'In Hawaii, mobile interior detailing is less a luxury and more a form of island grade maintenance. You save the time and hassle of driving to a shop and waiting around, and because your car stays in your driveway or workplace parking, you never lose a full day. Regular interior care also protects your cabin from the sun, which fades dashboards, cracks leather, and bakes in odors faster than almost anywhere else in the country. ' +
  'Pacific Mobile Detailing handles interior jobs with a fully self contained mobile setup, meaning no hoses running from your house and no mess left behind. We use pH neutral, pet and child safe products, practice water reclamation so no dirty runoff reaches Oahu storm drains, and hand finish every surface rather than rushing with machines. The result is a clean, protected, great smelling cabin done right where you park.';

export default function InteriorCarDetailingCostHonolulu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/interior-car-detailing-cost-honolulu',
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
        '@id': absoluteUrl('/blog/interior-car-detailing-cost-honolulu'),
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
          <div className="space-y-7 text-foreground-300 leading-relaxed text-[15px] md:text-[16px]">
            <p>
              Between beach sand, pet hair, salty air, and the beating Hawaiian sun, car interiors
              on O&apos;ahu take a serious beating.{' '}
              <strong className="text-foreground-100">Interior car detailing cost in Honolulu</strong>{' '}
              depends on your vehicle size, how dirty things have gotten, and which extras you add —
              but understanding the range helps you budget without surprises. Here&apos;s exactly
              what to expect in 2026.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Average Interior Detailing Prices in Honolulu
            </h2>
            <p>
              Prices below are typical ranges on O&apos;ahu for a full interior detail. Heavily
              soiled cabins and larger vehicles will push toward the top end.{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                View our full service menu
              </Link>{' '}
              for a detailed breakdown.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Sedan
            </h3>
            <p>
              A standard sedan interior detail typically runs{' '}
              <strong className="text-foreground-100">$120 to $180</strong>. Compact cabins and
              smaller footprints mean less product and time, keeping this the most budget-friendly
              category.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Truck &amp; SUV
            </h3>
            <p>
              Trucks and full-size SUVs land higher, usually{' '}
              <strong className="text-foreground-100">$180 to $280</strong>, because of the added
              square footage of carpet, seats, and panels. Three rows of seats and a large cargo
              area simply take longer to clean thoroughly.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              JDM &amp; Sports Car
            </h3>
            <p>
              JDM and sports cars with tight cabins, delicate trim, and low seating positions often
              fall between <strong className="text-foreground-100">$150 and $250</strong>. Detailers
              must work carefully around tighter spaces and more fragile materials, which adds care
              and time.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Affects the Cost of Interior Detailing?
            </h2>
            <p>
              Several factors push your interior quote up or down.{' '}
              <strong className="text-foreground-100">Vehicle size</strong> is the biggest driver —
              more seats and floor space mean more product and time.{' '}
              <strong className="text-foreground-100">Pet hair and sand</strong> are the most common
              Hawaii surcharges, since embedded fur and beach grit require slow, repeated extraction.{' '}
              <strong className="text-foreground-100">Stains and odors</strong> from spills add time
              too, as does <strong className="text-foreground-100">leather treatment</strong>, which
              protects but demands careful, pH-safe products. Full{' '}
              <strong className="text-foreground-100">steam extraction</strong> of carpet and
              upholstery also costs more than a basic vacuum — but it&apos;s the single best way to
              pull out trapped sand and moisture.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What&apos;s Included in a Full Interior Detail?
            </h2>
            <p>
              A complete interior detail includes far more than a quick vacuum. Expect a thorough
              foam wash of interior surfaces, deep vacuuming of every crevice, steam cleaning of
              carpets and seats, leather conditioning, vent and crevice brushing, and streak-free
              glass inside and out. Every plastic, trim piece, and button gets hand-wiped, and door
              jambs are cleaned so the cabin feels genuinely new again.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Mobile Interior Detailing Is Worth It in Hawaii
            </h2>
            <p>
              In Hawaii, mobile interior detailing is less a luxury and more a form of island-grade
              maintenance. You save the time and hassle of driving to a shop and waiting around, and
              because your car stays in your driveway or workplace parking, you never lose a full
              day. Regular interior care also protects your cabin from the sun — which fades
              dashboards, cracks leather, and bakes in odors faster than almost anywhere else in the
              country.{' '}
              <Link to="/" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Browse our recent work
              </Link>{' '}
              to see the difference.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Pacific Mobile Detailing Handles Interior Jobs
            </h2>
            <p>
              We handle interior jobs with a fully self-contained mobile setup — no hoses running
              from your house and no mess left behind. We use pH-neutral, pet- and child-safe
              products, practice water reclamation so no dirty runoff reaches O&apos;ahu storm
              drains, and hand-finish every surface rather than rushing with machines. The result is
              a clean, protected, great-smelling cabin done right where you park.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Book your interior detail
              </Link>{' '}
              or{' '}
              <Link to="/contact" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                contact us with questions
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
                  How long does interior car detailing take?
                </p>
                <p className="text-foreground-400">
                  A full interior detail typically takes two to four hours, depending on vehicle
                  size and how much sand, pet hair, and staining needs attention.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Do you remove pet hair and sand?
                </p>
                <p className="text-foreground-400">
                  Yes — pet hair and sand removal is one of our most requested services on O&apos;ahu.
                  We use slow, repeated extraction and steam to lift embedded fur and beach grit from
                  carpet and upholstery.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Do you come to my home or workplace?
                </p>
                <p className="text-foreground-400">
                  Yes. We&apos;re a fully mobile service and detail your car anywhere on O&apos;ahu —
                  your driveway, apartment parking, or office lot.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How often should I detail my interior?
                </p>
                <p className="text-foreground-400">
                  For most Hawaii drivers, a full interior detail every three to six months keeps
                  sand, sun damage, and odors from building up.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Ready to Refresh Your Interior?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Choose a service, pick a
              time, and leave the sand and pet hair to us.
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