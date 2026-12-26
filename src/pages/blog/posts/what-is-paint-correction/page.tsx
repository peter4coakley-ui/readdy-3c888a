import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: 'What Is Paint Correction? (And Does Your Car Need It?)',
  seoTitle: 'What Is Paint Correction? (And Does Your Car Need It?)',
  description:
    "Paint correction removes swirls, scratches and oxidation from your car's clear coat. Learn what it is, what it costs, and whether your O'ahu car needs it.",
  category: 'Car Care',
  dateLabel: 'Oct 6, 2026',
  datePublished: '2026-10-06',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20detailer%20using%20a%20dual%20action%20machine%20polisher%20on%20a%20deep%20glossy%20dark%20car%20hood%20with%20polish%20residue%20and%20bright%20reflections%20in%20a%20tropical%20Hawaii%20garage%20setting%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20paint%20recovery%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-paint-correction-hero&orientation=landscape',
};

const ARTICLE_BODY =
  "Paint correction is the process of machine polishing a car's clear coat to permanently remove surface defects like swirl marks, fine scratches, water spot etching, oxidation, and holograms. Unlike a wash or a standard detail that cleans and fills defects, paint correction actually levels the clear coat so those marks are gone for good, leaving a deeper, glossier, more reflective finish. " +
  "A standard detail cleans the car. A car wash removes loose dirt. Paint correction is different because it removes a microscopic layer of clear coat with a machine polisher and an abrasive polish to flatten the surface around each defect. Once the surface is level and light reflects evenly, the paint looks wet and mirror-like instead of hazy or spider-webbed. " +
  "The defects correction targets are the ones you cannot wash away. Swirl marks look like fine spider webs in sunlight and come from poor washing. Fine scratches are usually caused by drying with dirty towels or brushing against the car. Water spots etch into the clear coat when hard water minerals bake in the sun. Oxidation is the chalky, faded, dull look that comes from UV exposure breaking the clear coat down. Holograms are the ghostly buffer trails left by an unskilled prior polish. " +
  "In Hawai'i the climate makes correction far more necessary. Intense year-round UV breaks down the clear coat and causes oxidation and fading. Salt air accelerates that breakdown and dulls the finish. Beach sand and volcanic dust get wiped across painted surfaces and leave fine scratches. Together sun, salt, and sand age paint far faster than a mainland climate, which means an O'ahu car often needs correction years sooner than its owner expects. " +
  "Paint correction cost depends on the level of correction and the size of the vehicle. A single-stage enhancement that removes light swirls and adds gloss typically starts around a few hundred dollars. A multi-stage correction that removes deeper defects can run well over a thousand on larger vehicles, and paint that needs wet sanding or heavy compounding costs more. Because correction removes clear coat, it should only be done by someone who can measure paint thickness and polish safely. " +
  "So how do you know whether your car needs it? Park in direct sunlight and look at the paint at a low angle. If you see spider-web swirls, a dull or chalky finish, or scratches that do not disappear after a wash, those defects are in the clear coat and only correction will remove them. If a wash leaves the paint looking deep and glossy with even reflections, you likely do not need correction yet. " +
  "After correction, protection is what keeps that finish alive. Applying a durable sealant or a ceramic coating locks in the gloss, adds UV and salt-air resistance, and makes future washing safer and easier, which slows the swirls from coming back. " +
  "Pacific Mobile Detailing brings the studio to your home or workplace anywhere on O'ahu, from Honolulu and Kāne'ohe to Kailua, Kapolei, and the North Shore. We correct the paint and protect it so the finish stays deep and reflective for years. ";

export default function WhatIsPaintCorrection() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/what-is-paint-correction',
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
        '@id': absoluteUrl('/blog/what-is-paint-correction'),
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
              What Is Paint Correction? (And Does Your Car Need It?)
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
              <strong className="text-foreground-100">Paint correction</strong> is the process of machine polishing a
              car&apos;s clear coat to permanently remove surface defects like swirl marks, fine scratches, water spot
              etching, oxidation, and holograms. Unlike a wash or a standard detail that cleans and fills defects, paint
              correction actually levels the clear coat so those marks are gone for good — leaving a deeper, glossier,
              more reflective finish.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Paint Correction Actually Is
            </h2>
            <p>
              A standard detail cleans the car. A car wash removes loose dirt. Paint correction is different because it
              removes a microscopic layer of clear coat with a <strong className="text-foreground-100">machine
              polisher</strong> and an abrasive polish to flatten the surface around each defect.
            </p>
            <p>
              Once the surface is level and light reflects evenly, the paint looks wet and mirror-like instead of hazy or
              spider-webbed. That even reflection is the tell-tale sign of a corrected finish.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Correction vs. a Standard Wash or Detail
            </h2>
            <p>
              It helps to think of it as three very different jobs. A wash removes dirt. A detail deep-cleans, protects,
              and dresses everything. Correction <strong className="text-foreground-100">repairs the paint itself</strong>{' '}
              by removing defects that sit in the clear coat.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Wash:</strong> removes loose dirt and grime. Does not fix
                  defects.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Detail:</strong> deep-cleans inside and out, adds a protective
                  layer, and makes the car look its best.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Paint correction:</strong> machine-polishes the clear coat to
                  permanently remove swirls, scratches, and etching for a flawless gloss.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Common Paint Defects Correction Removes
            </h2>
            <p>
              These are the defects you cannot wash away — the ones that live in the clear coat:
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Swirl Marks
            </h3>
            <p>
              Fine spider-web patterns that show up in direct sunlight. They come from poor washing technique and dirty
              towels dragging grit across the paint.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Fine Scratches
            </h3>
            <p>
              Light scratches usually caused by drying with a contaminated towel, brushing against the car, or wiping
              away dust on a dry surface.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Water Spots &amp; Etching
            </h3>
            <p>
              Hard water minerals bake into the clear coat and leave rings that survive washing. Learn more in our guide
              on{' '}
              <Link to="/blog/remove-water-spots-from-car" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                how to remove water spots from car paint
              </Link>
              .
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Oxidation
            </h3>
            <p>
              The chalky, faded, dull look that comes from UV exposure breaking down the clear coat over time. This is
              common on O&apos;ahu cars that live outside.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Holograms
            </h3>
            <p>
              Ghostly buffer trails left behind by an unskilled prior polish. They look like circular light streaks and
              are a sign the paint needs a proper correction.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How O&apos;ahu&apos;s Sun, Salt &amp; Sand Accelerate Paint Damage
            </h2>
            <p>
              In Hawai&apos;i the climate makes correction far more necessary. Three forces work on your paint every day:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-sun-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Intense year-round UV.</strong> It breaks down the clear coat
                  and drives oxidation and fading faster than most mainland climates.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-water-flash-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Salt air.</strong> It accelerates that breakdown and dulls the
                  finish, especially near the coast.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-contrast-drop-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Beach sand and volcanic dust.</strong> Wiped across painted
                  surfaces, they leave fine scratches that only polishing removes.
                </span>
              </li>
            </ul>
            <p>
              Together, sun, salt, and sand age paint far faster here — which means an O&apos;ahu car often needs
              correction years sooner than its owner expects. Our{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                mobile detailing service
              </Link>{' '}
              is built around that reality.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Paint Correction Typically Costs
            </h2>
            <p>
              <strong className="text-foreground-100">Paint correction cost</strong> depends on the level of correction
              and the size of the vehicle. A single-stage enhancement that removes light swirls and boosts gloss
              typically starts around a few hundred dollars. A multi-stage correction that removes deeper defects can run
              well over a thousand on larger vehicles, and paint that needs wet sanding or heavy compounding costs more.
            </p>
            <p>
              Because correction removes clear coat, it should only be done by someone who can measure paint thickness
              and polish safely. Clear coat is thin and can only be polished so many times — doing it wrong does
              permanent damage.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Does Your Car Need Paint Correction?
            </h2>
            <p>
              Here is a quick way to check. Park in direct sunlight and look at the paint at a low angle.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  If you see <strong className="text-foreground-100">spider-web swirls, a dull or chalky finish, or
                  scratches that stay after a wash</strong> — those defects are in the clear coat, and only correction
                  will remove them.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  If a wash leaves the paint looking <strong className="text-foreground-100">deep and glossy with even
                  reflections</strong>, you likely do not need correction yet.
                </span>
              </li>
            </ul>
            <p>
              After correction, protection is what keeps that finish alive. A durable sealant or a{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                ceramic coating
              </Link>{' '}
              locks in the gloss, adds UV and salt-air resistance, and makes future washing safer and easier — which slows
              the swirls from coming back.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              We Come to You Anywhere on O&apos;ahu
            </h2>
            <p>
              Paint correction shouldn&apos;t cost you a day. Pacific Mobile Detailing brings the studio to your home or
              workplace anywhere on O&apos;ahu — from Honolulu and Kāne&apos;ohe to Kailua, Kapolei, and the North Shore.
              We correct the paint and protect it so the finish stays deep and reflective.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Get a free quote
              </Link>{' '}
              and we&apos;ll assess your paint.
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  What is paint correction?
                </p>
                <p className="text-foreground-400">
                  Paint correction is the machine-polishing process that removes swirls, fine scratches, water spot
                  etching, oxidation, and holograms from your car&apos;s clear coat. It permanently levels the surface so
                  the defects are gone, rather than just cleaned or hidden.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How long does paint correction last?
                </p>
                <p className="text-foreground-400">
                  The corrected finish itself lasts years, because the defects are physically removed. How long it{' '}
                  <em>stays</em> flawless depends on care and protection. With safe washing and a sealant or ceramic
                  coating, the results last far longer than paint left unprotected.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Is paint correction safe for my car&apos;s paint?
                </p>
                <p className="text-foreground-400">
                  Yes, when done correctly. Correction removes a very thin, controlled layer of clear coat. It is unsafe
                  only when done too aggressively or too many times, which is why paint thickness should be measured by a
                  trained detailer before polishing.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How much does paint correction cost?
                </p>
                <p className="text-foreground-400">
                  A single-stage enhancement that removes light swirls typically starts around a few hundred dollars. A
                  multi-stage correction for deeper defects can run over a thousand on larger vehicles. See our{' '}
                  <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                    services
                  </Link>{' '}
                  or{' '}
                  <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                    book a free quote
                  </Link>{' '}
                  and we&apos;ll assess your paint.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Bring Back the Deep, Wet Gloss
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Get a free quote for paint correction and
              protection today.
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
                View Our Services
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}