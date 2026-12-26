import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "Ceramic Coating vs Wax: Which Is Right for Your Car in Hawai'i?",
  seoTitle: 'Ceramic Coating vs Wax: Which Protects Your Car in Hawaii?',
  description:
    'Ceramic coating or car wax for your O\u0027ahu ride? Compare durability, gloss, UV and salt-air protection, and long-term value to pick the right paint protection.',
  category: 'Car Care',
  dateLabel: 'Sep 7, 2026',
  datePublished: '2026-09-07',
  readTime: '6 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Close%20up%20of%20water%20beads%20rolling%20off%20a%20deep%20glossy%20teal%20car%20hood%20after%20ceramic%20coating%20application%20in%20a%20bright%20tropical%20Hawaii%20driveway%20with%20palm%20trees%20and%20warm%20golden%20hour%20light%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-ceramic-vs-wax-hero&orientation=landscape',
};

const ARTICLE_BODY =
  'If you have ever stood in the car care aisle trying to decide between a bottle of wax and a ceramic coating kit, you are not alone. Ceramic coating vs wax is one of the most common paint protection questions Oahu drivers ask, and the two products could not be more different in how they work, how long they last, and what they actually protect against. Here is an honest breakdown to help you choose the right one for your ride. ' +
  'Ceramic coating is a semi permanent liquid polymer layer that chemically bonds to your clear coat, forming a hard, glass like shield over the paint. Once cured, it locks out contamination, blocks UV, and forces water to bead and roll off the surface. It is not a temporary shine booster, it is a long term protective barrier that lasts for years when properly maintained. ' +
  'Traditional car wax, on the other hand, is a soft sacrificial layer of natural or synthetic wax that sits on top of the paint. It fills in fine swirls, adds warm gloss, and repels water for a few weeks to a couple of months. Wax is easy to apply, inexpensive, and forgiving, but it wears away quickly in tropical sun and needs constant reapplication to keep working. ' +
  'When you compare the two head to head, durability is the biggest difference. A quality ceramic coating can last two to five years or more, while even the best wax needs reapplying every one to three months. On UV and salt air protection, ceramic wins decisively, its dense cross linked surface resists fading and the corrosive airborne salt that Hawaii coastal drivers deal with daily. Wax offers modest UV help but breaks down fast. Both deliver gloss and hydrophobics, but ceramic keeps that deep shine and water beading for years, not weeks. The real kicker is long term cost, wax is cheap per bottle, but the endless cycle of reapplication and the paint correction it can postpone adds up, while ceramic is a bigger upfront investment that pays off over time. ' +
  'Living in Hawaii makes paint protection matter more, not less. The tropical sun beats down with intense UV that oxidizes and fades clear coat, salty trade winds and ocean air accelerate corrosion, and constant humidity traps contaminants against the surface. On Oahu, an unprotected finish can start to dull and haze within a season or two, which is why a long lasting barrier like ceramic coating is such a smart move for island vehicles. ' +
  'So how do you choose? If you drive a daily commuter, park outside, live near the coast, or simply want to wash less and protect more, a ceramic coating is almost always the better long term play. If you enjoy a hands on routine, want a quick gloss refresh, or are prepping a car for sale or a weekend show, a quality wax still has real value as a maintenance topper. For many drivers, the sweet spot is ceramic coating as the foundation with a spray wax used occasionally as a maintenance boost between details.';

export default function CeramicCoatingVsWax() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/ceramic-coating-vs-wax',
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
        '@id': absoluteUrl('/blog/ceramic-coating-vs-wax'),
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
              If you&apos;ve ever stood in the car-care aisle torn between a bottle of wax and a
              ceramic coating kit, you&apos;re not alone.{' '}
              <strong className="text-foreground-100">Ceramic coating vs wax</strong> is one of the
              most common paint-protection questions O&apos;ahu drivers ask — and the two products
              couldn&apos;t be more different in how they work, how long they last, and what they
              actually protect against. Here&apos;s an honest breakdown to help you pick the right one
              for your ride.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Is Ceramic Coating?
            </h2>
            <p>
              Ceramic coating is a <strong className="text-foreground-100">semi-permanent liquid-polymer
              layer</strong> that chemically bonds to your clear coat, forming a hard, glass-like
              shield over the paint. Once cured, it locks out contamination, blocks UV, and forces
              water to bead and roll off the surface. It&apos;s not a temporary shine booster — it&apos;s
              a long-term protective barrier that lasts for years when properly maintained.{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                See how we apply and maintain ceramic protection
              </Link>
              .
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Is Traditional Car Wax?
            </h2>
            <p>
              Traditional car wax is a soft sacrificial layer of natural or synthetic wax that sits on
              top of the paint. It fills in fine swirls, adds warm gloss, and repels water for a few
              weeks to a couple of months. Wax is easy to apply, inexpensive, and forgiving — but it
              wears away quickly in tropical sun and needs constant reapplication to keep working.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Ceramic Coating vs Wax: A Clear Comparison
            </h2>

            <h3 className="font-oswald font-semibold text-xl md:text-2xl text-foreground-50 pt-2">
              Durability and Lifespan
            </h3>
            <p>
              This is the biggest difference. A quality ceramic coating can last{' '}
              <strong className="text-foreground-100">two to five years or more</strong>, while even
              the best wax needs reapplying every{' '}
              <strong className="text-foreground-100">one to three months</strong>.
            </p>

            <h3 className="font-oswald font-semibold text-xl md:text-2xl text-foreground-50 pt-2">
              UV and Salt-Air Protection
            </h3>
            <p>
              Ceramic wins decisively here. Its dense, cross-linked surface resists fading and the
              corrosive airborne salt that coastal drivers deal with daily. Wax offers modest UV help
              but breaks down fast under the same conditions.
            </p>

            <h3 className="font-oswald font-semibold text-xl md:text-2xl text-foreground-50 pt-2">
              Gloss and Hydrophobics
            </h3>
            <p>
              Both deliver a glossy, water-beading finish — but ceramic keeps that deep shine and
              hydrophobic beading for years, not weeks.
            </p>

            <h3 className="font-oswald font-semibold text-xl md:text-2xl text-foreground-50 pt-2">
              Long-Term Cost
            </h3>
            <p>
              Wax is cheap per bottle, but the endless cycle of reapplication — plus the paint
              correction it can postpone — adds up. Ceramic is a bigger upfront investment that pays
              off over time.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Hawaii&apos;s Climate Makes Protection Matter More
            </h2>
            <p>
              Living in Hawaii makes paint protection matter more, not less. The tropical sun beats
              down with intense UV that oxidizes and fades clear coat, salty trade winds and ocean air
              accelerate corrosion, and constant humidity traps contaminants against the surface. On
              O&apos;ahu, an unprotected finish can start to dull and haze within a season or two —
              which is why a long-lasting barrier like ceramic coating is such a smart move for island
              vehicles.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Choose for Your Vehicle and Driving Habits
            </h2>
            <p>
              If you drive a daily commuter, park outside, live near the coast, or simply want to wash
              less and protect more, a ceramic coating is almost always the better long-term play. If
              you enjoy a hands-on routine, want a quick gloss refresh, or are prepping a car for sale
              or a weekend show, a quality wax still has real value as a maintenance topper. For many
              drivers, the sweet spot is ceramic coating as the foundation, with a spray wax used
              occasionally as a maintenance boost between details.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Get a quote and book your detail today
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
                  How long does a ceramic coating last?
                </p>
                <p className="text-foreground-400">
                  A professionally applied ceramic coating typically lasts two to five years or more,
                  depending on how well it&apos;s maintained and how the vehicle is washed.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Is ceramic coating worth it for a daily driver?
                </p>
                <p className="text-foreground-400">
                  Yes. Daily drivers parked outdoors take the most UV and salt exposure, so the
                  long-lasting protection and easier washing of a ceramic coating pay off the most
                  here.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Can I wax over a ceramic coating?
                </p>
                <p className="text-foreground-400">
                  You can apply a light spray wax as a temporary gloss topper, but paste or abrasive
                  waxes can interfere with the coating&apos;s hydrophobic properties. Always use
                  coating-safe products.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Which is better for Hawaii&apos;s salt air and sun?
                </p>
                <p className="text-foreground-400">
                  Ceramic coating. Its dense, bonded layer resists UV fading and salt corrosion far
                  better than wax, which breaks down quickly in coastal tropical conditions.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Ready to Protect Your Paint?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              Whether it&apos;s ceramic coating, wax, or a full detail, we bring the studio to your
              driveway anywhere on O&apos;ahu.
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
                to="/"
                className="inline-flex items-center gap-3 border border-foreground-400/40 text-foreground-100 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                Home
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}