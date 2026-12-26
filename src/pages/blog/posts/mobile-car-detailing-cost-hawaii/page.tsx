import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "Mobile Car Detailing Cost in Hawai'i (2026 Guide)",
  seoTitle: "Mobile Car Detailing Cost in Hawai'i (2026 Guide)",
  description:
    "What mobile car detailing costs across Oahu and Hawai'i, the packages that change the price, and how to compare quotes.",
  category: 'Pricing',
  dateLabel: 'Oct 13, 2026',
  datePublished: '2026-10-13',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Wide%20cinematic%20shot%20of%20a%20professional%20mobile%20detailer%20rinsing%20a%20glossy%20dark%20SUV%20with%20a%20foam%20cannon%20in%20a%20tropical%20Oahu%20driveway%20at%20golden%20hour%20with%20palm%20silhouettes%20and%20teal%20orange%20sky%20reflections%20on%20wet%20paint%20commercial%20automotive%20detailing%20photography%20refined%20moody%20high%20contrast%20aesthetic&width=1600&height=900&seq=blog-cost-hawaii-hero&orientation=landscape',
};

const ARTICLE_BODY =
  "If you have ever wondered what mobile car detailing actually costs across Hawai'i, you are not alone. Pricing varies more than most drivers expect, because a quick maintenance wash and a full paint correction and ceramic coating are priced very differently. Here is an honest, no-nonsense breakdown of what Oahu drivers pay in 2026, what changes the price, and how to compare quotes before you book. " +
  "On Oahu, a maintenance hand wash typically runs fifty to one hundred dollars for a standard car. A full interior detail ranges from one hundred fifty dollars and up, while a full detail that covers both interior and exterior generally starts around one hundred ninety-nine dollars. Paint correction starts near three hundred fifty dollars and climbs for multi-stage work, and ceramic coating usually runs six hundred to fifteen hundred dollars depending on durability and prep. " +
  "Vehicle size and condition are the biggest levers, because a compact sedan takes far less time and product than a lifted truck or three-row SUV, and a heavily soiled vehicle with embedded sand, pet hair, and stains needs considerably more labor. Larger vehicles and rougher conditions are usually priced with a flat size or condition adjustment rather than a guess. " +
  "The type of service sets the baseline. An interior-only detail, an exterior-only detail, and a full interior plus exterior detail are all priced differently, and each one addresses a different need. Paint correction and ceramic coating are premium services layered on top, because both involve extensive preparation, decontamination, and skilled machine work rather than a simple clean. " +
  "Travel distance can also factor in. Most Oahu mobile detailers serve the whole island, but remote or hard-to-access locations, tight condo garages, or restricted parking can add a small travel or access fee. Service frequency matters too: a single visit costs more per clean than a recurring maintenance plan, which usually discounts each appointment and keeps your vehicle from ever reaching the costly buildup stage. " +
  "Mobile service is worth it on Oahu because your time is valuable and your paint faces relentless conditions. Salt air accelerates corrosion, intense UV fades paint and dries leather, and volcanic dust scratches surfaces every time it is wiped. A hand-only mobile detail uses pH-safe products matched to your finish and removes these contaminants before they embed, protecting your investment without you ever leaving home or work.";

export default function MobileCarDetailingCostHawaii() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/mobile-car-detailing-cost-hawaii',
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
        '@id': absoluteUrl('/blog/mobile-car-detailing-cost-hawaii'),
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
              If you&apos;ve ever wondered what mobile car detailing actually costs across
              Hawai&apos;i, you&apos;re not alone. Pricing varies more than most drivers expect,
              because a quick maintenance wash and a full paint correction and ceramic coating are
              priced very differently. Here&apos;s an honest, no-nonsense breakdown of what O&apos;ahu
              drivers pay in 2026, what changes the price, and how to compare quotes before you book.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Hawai&apos;i Drivers Actually Pay in 2026
            </h2>
            <p>
              Prices below are typical ranges on O&apos;ahu for a standard car or small SUV. Larger
              vehicles and heavily soiled interiors push toward the top end.{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                View our full service menu
              </Link>{' '}
              for a detailed breakdown of what each package includes.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Maintenance Hand Wash
            </h3>
            <p>
              A maintenance exterior hand wash generally runs{' '}
              <strong className="text-foreground-100">$50 to $100</strong> for a standard car,
              covering a safe two-bucket or foam-cannon wash, wheel and tire cleaning, and a towel
              dry.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Interior Detail &amp; Full Detail
            </h3>
            <p>
              A full interior detail starts around{' '}
              <strong className="text-foreground-100">$150</strong>, including vacuuming, shampoo or
              steam extraction of carpets and seats, and deep cleaning of plastics, vents, and glass.
              A full detail covering both interior and exterior starts around{' '}
              <strong className="text-foreground-100">$199</strong>.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4 text-teal-gradient">
              Paint Correction
            </h3>
            <p>
              Paint correction starts around <strong className="text-foreground-100">$350</strong> and
              can exceed <strong className="text-foreground-100">$700</strong> for multi-stage work,
              machine-polishing away swirl marks, oxidation, and light scratches to restore clarity and
              gloss.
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
              How the Price Is Set
            </h2>
            <p>
              <strong className="text-foreground-100">Vehicle size and condition</strong> are the
              biggest levers. A compact sedan takes far less time and product than a lifted truck or
              three-row SUV, and a heavily soiled vehicle with embedded sand, pet hair, and stains needs
              considerably more labor. Larger vehicles and rougher conditions are usually priced with a
              flat size or condition adjustment rather than an estimate.
            </p>
            <p>
              <strong className="text-foreground-100">Service type</strong> sets the baseline. An
              interior-only detail, an exterior-only detail, and a full interior-plus-exterior detail
              are all priced differently, and each addresses a different need.{' '}
              <strong className="text-foreground-100">Paint correction and ceramic coating</strong> are
              premium services layered on top, because both involve extensive preparation,
              decontamination, and skilled machine work rather than a simple clean.
            </p>
            <p>
              <strong className="text-foreground-100">Travel distance</strong> can factor in. Most
              O&apos;ahu detailers serve the whole island, but remote or hard-to-access locations, tight
              condo garages, or restricted parking can add a small travel or access fee.{' '}
              <strong className="text-foreground-100">Single versus recurring service</strong> matters
              too: a one-time visit costs more per clean than a recurring maintenance plan, which
              usually discounts each appointment and keeps your vehicle from ever reaching the costly
              buildup stage.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Compare Quotes on O&apos;ahu
            </h2>
            <p>
              When you request a quote, make sure it covers the same scope — a cheaper price often
              means a smaller service. Ask what&apos;s included, whether pet hair, sand, and stains are
              extra, and whether the detailer brings their own water and power. A transparent quote
              confirms your vehicle size and condition upfront so there are no surprises.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Get a free quote
              </Link>{' '}
              and we will confirm your exact price before we start.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Mobile Service Is Worth It on O&apos;ahu
            </h2>
            <p>
              Mobile service is worth it on O&apos;ahu because your time is valuable and your paint
              faces relentless conditions. Salt air accelerates corrosion, intense UV fades paint and
              dries leather, and volcanic dust scratches surfaces every time it&apos;s wiped. A
              hand-only mobile detail uses pH-safe products matched to your finish and removes these
              contaminants before they embed — protecting your investment without you ever leaving home
              or work.{' '}
              <Link to="/faq" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                See our full FAQ
              </Link>{' '}
              for more on how it all works.
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How much does mobile car detailing cost in Hawai&apos;i?
                </p>
                <p className="text-foreground-400">
                  A maintenance hand wash runs $50 to $100, an interior detail starts around $150, a
                  full detail starts around $199, paint correction starts near $350, and ceramic coating
                  ranges from $600 to $1,500 depending on size and condition.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  What makes the price go up or down?
                </p>
                <p className="text-foreground-400">
                  Vehicle size, condition, the type of service, and travel distance all affect the
                  price. Larger, dirtier vehicles and premium services like paint correction and
                  ceramic coating cost more, while bundling packages and recurring plans lower the
                  per-visit cost.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Why is mobile detailing more expensive than a car wash?
                </p>
                <p className="text-foreground-400">
                  You&apos;re paying for hand-only care, pH-safe products, and a technician who comes to
                  you. It protects your paint and finish in ways a spinning-brush tunnel wash
                  can&apos;t.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Do you bring your own water and power?
                </p>
                <p className="text-foreground-400">
                  Yes. Our mobile setup arrives fully self-contained anywhere on O&apos;ahu, so you
                  don&apos;t need to provide anything — just a spot to park.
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
              We bring the studio to your home or workplace anywhere on O&apos;ahu. Choose a service,
              pick a time, and leave the rest to us.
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