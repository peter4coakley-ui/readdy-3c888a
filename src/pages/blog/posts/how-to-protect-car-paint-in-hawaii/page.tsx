import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "How to Protect Your Car's Paint from Sun, Salt & Sand in Hawai'i",
  seoTitle: "How to Protect Your Car Paint in Hawai'i | O'ahu Tips",
  description:
    "Sun, salt air, and beach sand wear down car paint fast in Hawai'i. Learn what causes the damage and how to protect your finish on O'ahu.",
  category: 'Car Care',
  dateLabel: 'Sep 22, 2026',
  datePublished: '2026-09-22',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Deep%20glossy%20teal%20car%20hood%20reflecting%20bright%20tropical%20sunlight%20with%20palm%20fronds%20and%20turquoise%20ocean%20bokeh%20in%20the%20background%20water%20beading%20on%20the%20freshly%20protected%20paint%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-protect-paint-hawaii-hero&orientation=landscape',
};

const ARTICLE_BODY =
  "If you want to know how to protect car paint in Hawai\u0027i, you first have to understand what you are up against. The same sun, salt air, and sand that make the islands paradise are quietly working against your car\u0027s finish every single day. The good news is that paint damage is mostly preventable, and a few smart habits plus the right protection layer can keep your car looking showroom-fresh for years. " +
  "Hawai\u0027i\u0027s climate is uniquely hard on car paint for four reasons. Intense UV fades and oxidizes paint, drying out the clear coat until it turns chalky and dull. Salt air from the ocean settles on every surface and slowly corrodes the clear coat, especially on horizontal panels like the hood and roof. Beach sand and volcanic dust are abrasive, so even light contact scratches the finish. And high humidity traps contamination against the paint, encouraging water spots, mold, and embedded grime. " +
  "You can start protecting your paint today with simple habits. Wash off salt and sand promptly rather than letting them bake on in the sun, because the longer contamination sits, the deeper it bonds. Park in shade or a garage whenever you can to cut UV exposure. Rinse your undercarriage after beach trips to flush out salt and sand. And never dry-wipe a dusty car, since that just drags grit across the clear coat. " +
  "For actual protection, you have three layers of defense. Wax or sealant is the short-term option: it adds a sacrificial layer that boosts gloss and sheds water for a few weeks to a few months. Ceramic coating is the longer-term barrier, bonding to the paint to repel water, salt, and UV for years with much stronger chemical resistance. Paint correction is the prep step, machine-polishing away existing swirls, scratches, and oxidation so the coating or sealant can bond to a clean, flawless surface. " +
  "On O\u0027ahu, the smart order is correction first, then protection. If your paint already has swirl marks or faded, chalky spots, apply protection over that and you simply lock in the flaws. A professional detail corrects the paint, then seals it, so you get both the deep gloss and the durable defense against salt air and sun. " +
  "Pacific Mobile Detailing brings the studio to your home or workplace anywhere on O\u0027ahu, from Honolulu and Kaneohe to Kailua, Kapolei, and the North Shore. We handle the wash, the paint correction, and the ceramic coating, so protecting your car from Hawai\u0027i\u0027s climate is as easy as stepping outside. ";

export default function HowToProtectCarPaintInHawaii() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/how-to-protect-car-paint-in-hawaii',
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
        '@id': absoluteUrl('/blog/how-to-protect-car-paint-in-hawaii'),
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
              How to Protect Your Car&apos;s Paint from Sun, Salt &amp; Sand in Hawai&apos;i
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
              If you want to know <strong className="text-foreground-100">how to protect car paint in Hawai&apos;i</strong>,
              you first have to understand what you&apos;re up against. The same sun, salt air, and sand that make the
              islands paradise are quietly working against your car&apos;s finish every single day. The good news: paint
              damage is mostly preventable, and a few smart habits plus the right protection layer can keep your car
              looking showroom-fresh for years.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Hawai&apos;i&apos;s Climate Is Uniquely Hard on Car Paint
            </h2>
            <p>
              Hawai&apos;i&apos;s climate attacks your paint in four distinct ways, and they stack on top of each other.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Intense UV Fading &amp; Oxidation
            </h3>
            <p>
              The sun here is stronger than almost anywhere on the mainland. Constant UV exposure breaks down the clear
              coat, drying it out until it turns chalky, dull, and eventually flaky.{' '}
              <strong className="text-foreground-100">Oxidation</strong> is the faded, lifeless look that follows — and
              once it starts, only machine polishing removes it.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Salt Air Corroding the Clear Coat
            </h3>
            <p>
              If you live anywhere near the ocean, salt air lands on your paint every day. Left on the surface, it{' '}
              <strong className="text-foreground-100">corrodes the clear coat</strong> and metal, especially on
              horizontal panels like the hood, roof, and trunk that catch everything from above.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Beach Sand &amp; Volcanic Dust
            </h3>
            <p>
              Sand and volcanic dust are abrasive. Even light contact — brushing against a dusty panel, wiping with a
              dry towel — drags grit across the finish and leaves fine{' '}
              <strong className="text-foreground-100">scratches and swirl marks</strong> that dull the surface.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Humidity Breeding Contamination
            </h3>
            <p>
              High humidity traps moisture and airborne contamination against the paint. That&apos;s what leaves stubborn{' '}
              <strong className="text-foreground-100">water spots</strong> and lets grime, mold, and mildew embed into
              the surface instead of rinsing away.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Simple Habits You Can Start Today
            </h2>
            <p>
              You don&apos;t need a full professional service to start protecting your paint. These four habits make a
              real difference right away.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Wash off salt and sand promptly.</strong> The longer
                  contamination sits in the sun, the deeper it bonds — so don&apos;t let it bake on for weeks.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Park in shade or a garage.</strong> Cutting UV exposure is the
                  single easiest way to slow fading and oxidation.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Rinse the undercarriage</strong> after beach trips to flush
                  out trapped salt and sand before it corrodes.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Never dry-wipe a dusty car.</strong> Always rinse first —
                  wiping dry drags grit straight across the clear coat.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Protection Options That Actually Work
            </h2>
            <p>
              When you&apos;re ready for real defense, there are three layers — and they work best together, in order.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Wax &amp; Sealant: Short-Term Layer
            </h3>
            <p>
              Wax and synthetic sealant add a sacrificial layer on top of your clear coat. They boost gloss and help
              water bead off, offering a few weeks to a few months of protection. It&apos;s the affordable, quick
              refresh — but in Hawai&apos;i&apos;s sun, it wears off fast and needs regular reapplication.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Ceramic Coating: Longer-Term Barrier
            </h3>
            <p>
              A <strong className="text-foreground-100">ceramic coating</strong> chemically bonds to your paint and forms
              a hard, hydrophobic barrier that repels water, salt, and UV for years. It&apos;s the strongest defense
              against island conditions — contamination has a much harder time bonding, and washes become quicker and
              easier. Explore our{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                ceramic coating service
              </Link>{' '}
              to see what&apos;s involved.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Paint Correction: The Prep Before Protection
            </h3>
            <p>
              Protection only looks as good as the surface beneath it.{' '}
              <strong className="text-foreground-100">Paint correction</strong> machine-polishes away existing swirls,
              scratches, and oxidation so the coating or sealant bonds to a clean, flawless finish. Applying protection
              over flawed paint just locks in the defects. See our{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                paint correction service
              </Link>{' '}
              for the full process.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              We Come to You Anywhere on O&apos;ahu
            </h2>
            <p>
              Protecting your paint shouldn&apos;t mean losing a day. Pacific Mobile Detailing brings the studio to your
              home or workplace anywhere on O&apos;ahu — from Honolulu and Kāne&apos;ohe to Kailua, Kapolei, and the
              North Shore. We handle the wash, the paint correction, and the ceramic coating so your finish is fully
              defended against sun, salt, and sand.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Get a free quote
              </Link>{' '}
              and we&apos;ll build the right protection plan for your car.
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Does ceramic coating really protect against salt air?
                </p>
                <p className="text-foreground-400">
                  Yes. A ceramic coating forms a hard, hydrophobic barrier that salt air has a much harder time bonding
                  to or corroding through. It won&apos;t replace washing entirely, but it dramatically slows salt
                  damage and makes each wash more effective.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How often should a Hawai&apos;i car be washed?
                </p>
                <p className="text-foreground-400">
                  Most O&apos;ahu drivers should hand wash every two to four weeks. If you live near the ocean or drive
                  to the beach often, aim for every one to two weeks to keep salt and sand from bonding to the paint.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Is wax or ceramic coating better for Hawai&apos;i?
                </p>
                <p className="text-foreground-400">
                  Wax is cheaper but wears off quickly in intense UV. Ceramic coating costs more upfront but lasts years
                  and offers far stronger UV, salt, and water resistance — usually the better long-term value in
                  Hawai&apos;i&apos;s climate.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Do I need paint correction before coating?
                </p>
                <p className="text-foreground-400">
                  If your paint has swirl marks, scratches, or oxidation, yes. Correction removes those defects first so
                  the coating bonds to a flawless surface. Coating over damaged paint just seals the flaws in.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Protect Your Paint Before the Sun Does
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Get a free quote for paint correction and
              ceramic coating today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-3 bg-accent-500 text-background-950 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
              >
                Get a Free Quote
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