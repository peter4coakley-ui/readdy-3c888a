import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: 'Mobile Car Detailing Cost Honolulu: What Drivers Should Expect in 2026',
  seoTitle: 'Mobile Car Detailing Cost Honolulu | 2026 Guide',
  description:
    'Discover current mobile car detailing costs in Honolulu — hand wash, interior detail, paint correction, and ceramic coating. Get a clear quote and book today.',
  category: 'Pricing',
  dateLabel: 'Aug 31, 2026',
  datePublished: '2026-08-31',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Wide%20cinematic%20shot%20of%20a%20professional%20mobile%20detailer%20machine%20polishing%20a%20gleaming%20dark%20sports%20car%20in%20a%20tropical%20Oahu%20driveway%20at%20sunset%20with%20palm%20silhouettes%20and%20teal%20orange%20sky%20commercial%20automotive%20detailing%20photography%20refined%20moody%20high%20contrast%20aesthetic%20crisp%20reflections&width=1600&height=900&seq=blog-cost-honolulu-hero&orientation=landscape',
};

const ARTICLE_BODY =
  'If you have ever watched a detailer restore a sun-faded Oahu daily driver to a showroom shine, you have probably wondered what that level of care actually costs. Mobile car detailing cost in Honolulu ranges from a quick maintenance wash to a full paint correction and ceramic coating, and knowing what drives the price helps you plan without surprises. Here is an honest breakdown of what drivers across the island should expect to pay in 2026. ' +
  'Vehicle size is the first big lever because a compact sedan takes less product and time than a full-size truck, SUV, or van, so larger footprints usually carry a surcharge. Condition matters just as much because a lightly maintained car costs far less than one with years of embedded sand, salt, stains, and oxidized paint. Service type sets the baseline since a hand wash, an interior detail, paint correction, and ceramic coating are all priced very differently. Finally, location and travel play a role because while most Oahu detailers serve the whole island, hard-to-reach spots like condos with tight garages may add a small access or travel fee. ' +
  'A basic exterior hand wash generally runs fifty to one hundred dollars, covering a safe two-bucket or foam-cannon wash, wheel and tire cleaning, and a towel dry. Many detailers add tire dressing or a quick spray wax for a small upcharge. ' +
  'A full interior detail typically costs one hundred twenty to two hundred fifty dollars, including vacuuming, shampoo or steam extraction of carpets and seats, deep cleaning of plastics, vents, and door panels, plus glass. Pet hair and sand removal, a constant need in Hawaii, is usually billed as an add-on. ' +
  'Paint correction starts around three hundred fifty dollars and can exceed seven hundred for multi-stage work, machine polishing away swirl marks, oxidation, and light scratches to restore clarity and gloss. Ceramic coating on Oahu usually runs six hundred to fifteen hundred dollars depending on coating durability and prep, because the real cost lies in the paint decontamination and correction done beforehand so the coating bonds to clean, level paint. ' +
  'A drive-through tunnel wash is fast and cheap, but the spinning brushes and harsh chemicals that make it quick can also swirl your clear coat and leave water spots in Hawaii hard sun. Mobile detailing is hand-only, uses pH-safe products matched to your paint, and happens wherever your car already is. You are paying for care rather than speed, and for the convenience of not losing your Saturday to a queue. ' +
  'Hawaii climate is unforgiving on automotive finishes. Salt air accelerates corrosion and dulls clear coat, intense UV exposure fades paint and dries out leather, and volcanic dust acts like fine grit that scratches surfaces every time you wipe. Regular detailing is not a luxury here, it is island-grade maintenance that removes these contaminants before they embed and protects your paint, trim, and interior from premature aging. ' +
  'When choosing a mobile detailer on Oahu, look for experience, insurance, and real reviews, and ask what products they use and whether they bring their own water and power. A reputable detailer should be transparent about pricing, walk you through what is included, and stand behind their work. ' +
  'To keep costs down, bundle services instead of booking them separately, since a wash plus interior detail is cheaper as a package. Maintenance packages and recurring plans usually discount each visit, and staying on a regular cadence prevents the heavy buildup that makes paint correction and deep extraction so expensive in the first place.';

export default function MobileCarDetailingCostHonolulu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/mobile-car-detailing-cost-honolulu',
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
        '@id': absoluteUrl('/blog/mobile-car-detailing-cost-honolulu'),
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
              If you&apos;ve ever watched a detailer restore a sun-faded O&apos;ahu daily driver to a
              showroom shine, you&apos;ve probably wondered what that level of care actually costs.{' '}
              <strong className="text-foreground-100">Mobile car detailing cost in Honolulu</strong>{' '}
              ranges from a quick maintenance wash to a full paint correction and ceramic coating —
              and knowing what drives the price helps you plan without surprises. Here&apos;s an honest
              breakdown of what drivers across the island should expect to pay in 2026.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Affects Mobile Car Detailing Cost on O&apos;ahu?
            </h2>
            <p>
              Four factors move your price more than anything else.{' '}
              <strong className="text-foreground-100">Vehicle size</strong> comes first, since a
              compact sedan takes less product and time than a full-size truck, SUV, or van, so larger
              footprints usually carry a surcharge. <strong className="text-foreground-100">Condition</strong>{' '}
              matters just as much: a lightly maintained car costs far less than one with years of
              embedded sand, salt, stains, and oxidized paint.{' '}
              <strong className="text-foreground-100">Service type</strong> sets the baseline, because
              a hand wash, an interior detail, paint correction, and ceramic coating are all priced
              very differently. Finally,{' '}
              <strong className="text-foreground-100">location and travel</strong> play a role —
              while most O&apos;ahu detailers serve the whole island, hard-to-reach spots like condos
              with tight garages may add a small access or travel fee.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Average Mobile Detailing Prices in Honolulu by Service
            </h2>
            <p>
              Prices below are typical ranges on O&apos;ahu for a standard car or small SUV. Larger
              vehicles and heavily soiled interiors will push toward the top end.{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                View our full service menu
              </Link>{' '}
              for a detailed breakdown.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Hand Wash
            </h3>
            <p>
              A basic exterior hand wash generally runs{' '}
              <strong className="text-foreground-100">$50 to $100</strong>, covering a safe two-bucket
              or foam-cannon wash, wheel and tire cleaning, and a towel dry. Many detailers add tire
              dressing or a quick spray wax for a small upcharge.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Interior Detail
            </h3>
            <p>
              A full interior detail typically costs{' '}
              <strong className="text-foreground-100">$120 to $250</strong>, including vacuuming,
              shampoo or steam extraction of carpets and seats, deep cleaning of plastics, vents, and
              door panels, plus glass. Pet hair and sand removal — a constant need in Hawaii — is
              usually billed as an add-on.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Paint Correction
            </h3>
            <p>
              Paint correction starts around <strong className="text-foreground-100">$350</strong> and
              can exceed <strong className="text-foreground-100">$700</strong> for multi-stage work,
              machine-polishing away swirl marks, oxidation, and light scratches to restore clarity
              and gloss.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Ceramic Coating
            </h3>
            <p>
              Ceramic coating on O&apos;ahu usually runs{' '}
              <strong className="text-foreground-100">$600 to $1,500</strong> depending on coating
              durability and prep. The real cost lies in the paint decontamination and correction done
              beforehand, so the coating bonds to clean, level paint.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Mobile Detailing Is Worth It Over a Drive-Through Car Wash
            </h2>
            <p>
              A drive-through tunnel wash is fast and cheap, but the spinning brushes and harsh
              chemicals that make it quick can also swirl your clear coat and leave water spots in
              Hawaii&apos;s hard sun. Mobile detailing is hand-only, uses pH-safe products matched to
              your paint, and happens wherever your car already is. You&apos;re paying for care rather
              than speed — and for the convenience of not losing your Saturday to a queue.{' '}
              <Link to="/" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                See how we bring the studio to you
              </Link>
              .
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Hawaii&apos;s Climate Affects Your Car&apos;s Finish
            </h2>
            <p>
              Hawaii&apos;s climate is unforgiving on automotive finishes. Salt air accelerates
              corrosion and dulls clear coat, intense UV exposure fades paint and dries out leather,
              and volcanic dust acts like fine grit that scratches surfaces every time you wipe.
              Regular detailing isn&apos;t a luxury here — it&apos;s island-grade maintenance that
              removes these contaminants before they embed and protects your paint, trim, and interior
              from premature aging.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Choose a Reputable Mobile Detailer on O&apos;ahu
            </h2>
            <p>
              Look for experience, insurance, and real reviews, and ask what products they use and
              whether they bring their own water and power. A reputable detailer should be transparent
              about pricing, walk you through exactly what&apos;s included, and stand behind their
              work.{' '}
              <Link to="/contact" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Reach out with any questions
              </Link>{' '}
              before you commit.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Money-Saving Tips for Mobile Detailing
            </h2>
            <p>
              Bundle services instead of booking them separately — a wash plus interior detail is
              cheaper as a package than as two visits. Maintenance packages and recurring plans
              usually discount each visit, and staying on a regular cadence prevents the heavy buildup
              that makes paint correction and deep extraction so expensive in the first place.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Book your detail
              </Link>{' '}
              and ask about bundling.
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How much does mobile car detailing cost in Honolulu?
                </p>
                <p className="text-foreground-400">
                  A basic exterior hand wash starts around $50, a full interior detail runs $120 to
                  $250, paint correction starts near $350, and ceramic coating ranges from $600 to
                  $1,500 depending on size and condition.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How often should I detail my car in Hawaii?
                </p>
                <p className="text-foreground-400">
                  Most O&apos;ahu drivers benefit from a maintenance wash every two to four weeks, a
                  full interior detail every three to six months, and paint correction plus protection
                  once or twice a year.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Why is mobile detailing more expensive than a car wash?
                </p>
                <p className="text-foreground-400">
                  You&apos;re paying for hand-only care, pH-safe products, and a technician who comes
                  to you. It protects your paint and finish in ways a spinning-brush tunnel wash simply
                  can&apos;t.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Can I save money by bundling services?
                </p>
                <p className="text-foreground-400">
                  Yes. Combining a wash with an interior detail, or signing up for a maintenance
                  package, typically lowers the cost per visit and prevents costly buildup over time.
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