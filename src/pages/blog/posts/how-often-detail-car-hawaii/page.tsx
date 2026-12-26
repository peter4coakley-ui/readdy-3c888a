import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "How Often Should You Detail Your Car in Hawai'i?",
  seoTitle: "How Often to Detail Your Car in Hawai'i | O'ahu Guide",
  description:
    "How often should you detail your car in Hawai'i? Salt air and UV fade paint fast. See the ideal schedule for O'ahu drivers plus signs it is time.",
  category: 'Car Care',
  dateLabel: 'Sep 14, 2026',
  datePublished: '2026-09-14',
  readTime: '6 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Glossy%20dark%20car%20reflecting%20warm%20tropical%20sunset%20light%20being%20hand%20dried%20with%20a%20microfiber%20towel%20in%20an%20Oahu%20driveway%20with%20palm%20tree%20silhouettes%20and%20teal%20orange%20sky%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20paint%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-how-often-hero&orientation=landscape',
};

const ARTICLE_BODY =
  "How often should you detail your car? On O\u0027ahu, the honest answer is more often than drivers on the mainland would ever expect. Salt air, relentless UV, and daily humidity team up to fade paint, dull clear coat, and break down your interior faster than almost anywhere else in the country. A good detailing schedule is less about luxury and more about island-grade maintenance that keeps your car looking new and holding its value. " +
  "Hawai\u0027i\u0027s climate works against your finish in three specific ways. Salt air from the ocean settles on every exposed surface and slowly corrodes metal and dulls clear coat. Intense UV exposure fades paint and dries out leather, plastic, and trim. High humidity traps moisture and grit, encouraging water spots, mold, and mildew in a cabin that never quite dries out. Together they mean contaminants embed deeper and faster, so waiting too long between details lets damage compound. " +
  "Your ideal schedule depends on how and where you drive. A daily commuter that lives outside and sees ocean air should get a maintenance wash every two to four weeks, a full interior detail every three to four months, and a full exterior detail with protection twice a year. A beach car or work vehicle that hauls sand, salt, and gear needs washing every one to two weeks and a full detail every two to three months. A garaged weekend car driven only on dry days can stretch washes to four to six weeks and a full detail to every six months, since it is shielded from the worst of the sun and salt. " +
  "A maintenance wash and a full detail are not the same thing, and understanding the difference saves you money. A maintenance wash is a safe hand wash, wheel and tire cleaning, and a towel dry, meant to remove surface contamination before it bonds. A full detail goes deeper: decontamination, clay, machine polishing, wax or sealant, plus a thorough interior shampoo and steam extraction. The wash is regular upkeep; the detail is the reset that restores gloss and protection on a longer cadence. " +
  "There are clear signs your car is overdue for a professional detail. If water no longer beads and sheets off the paint, your protection layer is gone. If the paint feels rough to the touch, it is loaded with bonded contaminants that a wash will not remove. If your headlights are cloudy, your interior smells musty, or the dash and leather look chalky and faded, the sun and salt have been winning. When any of these show up, it is time for more than a wash. " +
  "Ceramic coating is the single best way to stretch the time between details. It bonds a durable hydrophobic layer to your paint that repels water, salt, and UV, so contamination has a much harder time embedding in the first place. Coated cars bead water for months or years rather than weeks, and they come clean with a simple maintenance wash instead of a full correction. A ceramic coating does not eliminate detailing, but it makes every detail faster and less frequent, which is exactly what O\u0027ahu\u0027s climate demands. ";

export default function HowOftenDetailCarHawaii() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/how-often-detail-car-hawaii',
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
        '@id': absoluteUrl('/blog/how-often-detail-car-hawaii'),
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
              How Often Should You Detail Your Car in Hawai&apos;i?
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
              How often should you detail your car? On O&apos;ahu, the honest answer is more often
              than drivers on the mainland would ever expect. Salt air, relentless UV, and daily
              humidity team up to fade paint, dull clear coat, and break down your interior faster
              than almost anywhere else in the country. A good{' '}
              <strong className="text-foreground-100">detailing schedule</strong> is less about
              luxury and more about island-grade maintenance that keeps your car looking new and
              holding its value.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Hawai&apos;i&apos;s Climate Ages Cars Faster
            </h2>
            <p>
              Hawai&apos;i&apos;s climate works against your finish in three specific ways.{' '}
              <strong className="text-foreground-100">Salt air</strong> from the ocean settles on
              every exposed surface and slowly corrodes metal and dulls clear coat.{' '}
              <strong className="text-foreground-100">Intense UV exposure</strong> fades paint and
              dries out leather, plastic, and trim.{' '}
              <strong className="text-foreground-100">High humidity</strong> traps moisture and
              grit, encouraging water spots, mold, and mildew in a cabin that never quite dries out.
              Together they mean contaminants embed deeper and faster — so waiting too long between
              details lets the damage compound rather than reset.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Often Should You Detail Your Car? A Schedule by Use
            </h2>
            <p>
              Your ideal schedule depends on how and where you drive. Here&apos;s a practical guide
              for the three most common O&apos;ahu scenarios.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Daily Drivers
            </h3>
            <p>
              A commuter that lives outside and sees ocean air should get a maintenance wash every{' '}
              <strong className="text-foreground-100">two to four weeks</strong>, a full interior
              detail every <strong className="text-foreground-100">three to four months</strong>,
              and a full exterior detail with paint protection{' '}
              <strong className="text-foreground-100">twice a year</strong>. This is the most
              demanding category because the car is always exposed.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Beach &amp; Work Vehicles
            </h3>
            <p>
              A beach car or work vehicle that hauls sand, salt, and gear needs washing every{' '}
              <strong className="text-foreground-100">one to two weeks</strong> and a full detail
              every <strong className="text-foreground-100">two to three months</strong>. Sand is
              abrasive, salt is corrosive, and the cabin takes a beating — these need the most
              frequent attention.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Garaged Weekend Cars
            </h3>
            <p>
              A garaged weekend car driven only on dry days can stretch washes to{' '}
              <strong className="text-foreground-100">four to six weeks</strong> and a full detail
              to every <strong className="text-foreground-100">six months</strong>, since it&apos;s
              shielded from the worst of the sun and salt. See our{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                full service menu
              </Link>{' '}
              to match the right package to your driving habits.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Maintenance Wash vs. Full Detail: What&apos;s the Difference?
            </h2>
            <p>
              A <strong className="text-foreground-100">maintenance wash</strong> is a safe hand
              wash, wheel and tire cleaning, and a towel dry — meant to remove surface contamination
              before it bonds. A <strong className="text-foreground-100">full detail</strong> goes
              much deeper: decontamination, clay, machine polishing, and wax or sealant on the
              outside, plus a thorough interior shampoo and steam extraction. The wash is regular
              upkeep; the detail is the reset that restores gloss and protection on a longer
              cadence. If you&apos;re not sure which your car needs, our{' '}
              <Link to="/faq" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                FAQ page
              </Link>{' '}
              covers the most common questions.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Signs Your Car Needs a Professional Detail
            </h2>
            <p>
              There are clear signals your car is overdue. If water no longer beads and sheets off
              the paint, your protection layer is gone. If the paint feels rough to the touch,
              it&apos;s loaded with bonded contaminants a wash won&apos;t remove. If your headlights
              are cloudy, your interior smells musty, or the dash and leather look chalky and faded,
              the sun and salt have been winning. When any of these show up, it&apos;s time for more
              than a wash.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Ceramic Coating Extends the Time Between Details
            </h2>
            <p>
              Ceramic coating is the single best way to stretch the time between details. It bonds a
              durable hydrophobic layer to your paint that repels water, salt, and UV, so
              contamination has a much harder time embedding in the first place. Coated cars bead
              water for months or years rather than weeks, and they come clean with a simple
              maintenance wash instead of a full correction. A ceramic coating doesn&apos;t
              eliminate detailing — but it makes every detail faster and less frequent, which is
              exactly what O&apos;ahu&apos;s climate demands.
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How often should you detail your car in Hawai&apos;i?
                </p>
                <p className="text-foreground-400">
                  Most O&apos;ahu drivers should get a maintenance wash every two to four weeks, a
                  full interior detail every three to four months, and a full exterior detail with
                  protection twice a year. Beach and work vehicles need more frequent care.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How much does a full detail cost on O&apos;ahu?
                </p>
                <p className="text-foreground-400">
                  A maintenance hand wash starts around $50, a full interior detail typically runs
                  $120 to $250, and paint correction starts near $350. Ceramic coating ranges from
                  $600 to $1,500 depending on vehicle size and condition.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Does ceramic coating really reduce how often I need to detail?
                </p>
                <p className="text-foreground-400">
                  Yes. A ceramic coating repels water, salt, and UV, so contamination has a harder
                  time bonding. Coated cars stay cleaner longer and often need only a quick
                  maintenance wash rather than a full correction.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Ready to Get Your Car on a Schedule?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Pick a service, choose a
              time, and let island-grade care handle the rest.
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