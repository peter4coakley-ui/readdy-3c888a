import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: 'How to Remove Water Spots From Your Car',
  seoTitle: "How to Remove Water Spots From Your Car | O'ahu Guide",
  description:
    "Water spots dulling your paint in Hawai'i's sun? Learn why they form, how to remove them safely, and when to call an O'ahu mobile detailer.",
  category: 'Car Care',
  dateLabel: 'Sep 29, 2026',
  datePublished: '2026-09-29',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20glossy%20dark%20car%20hood%20covered%20in%20dried%20circular%20water%20spots%20catching%20bright%20tropical%20sunlight%20with%20palm%20fronds%20in%20the%20background%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-water-spots-car-hero&orientation=landscape',
};

const ARTICLE_BODY =
  "Learning how to remove water spots from car paint starts with understanding what you are actually looking at. Those chalky rings and dull circles are not just dirt \u2014 they are mineral deposits that bond to your clear coat. In Hawai\u2019i\u2019s intense sun, they can bake into the paint surprisingly fast. The good news is that some water spots wash away easily, while others need machine polishing \u2014 and knowing the difference saves you from wasting time or damaging your finish. " +
  "Water spots form when water evaporates and leaves minerals behind. Tap water, sprinkler overspray, and even rain all carry dissolved minerals like calcium and magnesium. When the water dries in the sun, those minerals stay on the surface and form visible rings. Hard water and sun-baked sprinkler overspray are the worst offenders, and Hawai\u2019i\u2019s strong UV accelerates the process by drying water fast and hardening the deposits against the clear coat. " +
  "There are three types of water spots, and identifying yours tells you how to remove it. Mineral spots sit on top of the clear coat \u2014 they look like light, chalky rings and usually wipe away with a proper wash. Etched spots have started to bite into the clear coat, leaving a faint outline after washing because the minerals reacted with the paint under heat. Bonded spots are the most severe: the minerals have chemically fused with the clear coat and the mark stays no matter how many times you wash, requiring machine polishing to remove. " +
  "For DIY removal, start with the gentlest method and work up. A thorough hand wash removes mineral spots. For light etching, a dedicated water spot remover or a diluted white vinegar wipe can help, but use it carefully \u2014 vinegar is acidic and can dull or stain clear coat if left too long, so always rinse thoroughly and never let it dry in the sun. If the rings survive washing and a mild chemical treatment, the spot has bonded and needs polishing. " +
  "That is when professional paint correction is required. Machine polishing uses a fine abrasive and a polishing pad to level away the etched layer of clear coat so the surface is smooth and reflective again. Hand polishing rarely works on bonded spots because it lacks the controlled speed and pressure. On O\u2019ahu, a detailer with the right compounds and polishers removes water spot etching safely without removing too much clear coat, which is critical \u2014 clear coat is thin and can only be polished so many times. " +
  "Prevention is easier than removal, especially in Hawai\u2019i\u2019s sun and salt air. Never wash your car in direct sunlight, and always dry it promptly with a microfiber towel rather than letting it air dry. Avoid parking under sprinklers or in the path of irrigation overspray. Applying a wax, sealant, or ceramic coating gives water a slick surface it beads off instead of drying into \u2014 and a ceramic coating forms a durable hydrophobic barrier that repels water and makes spots far less likely to bond. " +
  "Pacific Mobile Detailing brings the studio to your home or workplace anywhere on O\u2019ahu, from Honolulu and K\u0101ne\u2019ohe to Kailua, Kapolei, and the North Shore. We handle the wash, the water spot removal, and the paint correction that erases etched rings for good. ";

export default function RemoveWaterSpotsFromCar() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/remove-water-spots-from-car',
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
        '@id': absoluteUrl('/blog/remove-water-spots-from-car'),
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
              How to Remove Water Spots From Your Car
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
              Learning <strong className="text-foreground-100">how to remove water spots from car paint</strong> starts
              with understanding what you&apos;re actually looking at. Those chalky rings and dull circles aren&apos;t
              just dirt — they&apos;re mineral deposits that bond to your clear coat, and in Hawai&apos;i&apos;s intense
              sun they can bake in surprisingly fast. The good news: some spots wash away easily, while others need
              machine polishing — and knowing the difference saves you from wasting time or damaging your finish.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Water Spots Form
            </h2>
            <p>
              Water spots form when water evaporates and leaves minerals behind. Tap water, sprinkler overspray, and even
              rain all carry dissolved minerals like calcium and magnesium. When that water dries in the sun, the minerals
              stay on the surface and form the visible rings you see.
            </p>
            <p>
              <strong className="text-foreground-100">Hard water and sun-baked sprinkler overspray</strong> are the worst
              offenders. And Hawai&apos;i&apos;s strong UV accelerates the problem — it dries water fast and hardens the
              deposits against the clear coat, so spots that would rinse off elsewhere can etch in within days.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Three Types of Water Spots
            </h2>
            <p>
              Identifying which type you have tells you exactly how to remove it. There are three, and they escalate in
              severity.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Mineral Spots
            </h3>
            <p>
              These sit <strong className="text-foreground-100">on top of</strong> the clear coat. They look like light,
              chalky rings and usually wipe away with a proper wash. This is the easy stage — catch them early.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Etched Spots
            </h3>
            <p>
              These have started to bite <strong className="text-foreground-100">into</strong> the clear coat. After
              washing, a faint outline remains because the minerals reacted with the paint under heat. They need more than
              soap to remove.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              Bonded Spots
            </h3>
            <p>
              The most severe type. The minerals have chemically fused with the clear coat, and the mark stays no matter
              how many times you wash. Bonded spots require{' '}
              <strong className="text-foreground-100">machine polishing</strong> to remove.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              DIY Removal vs Professional Correction
            </h2>
            <p>
              Start with the gentlest method and work your way up — never jump straight to abrasive polishing if a wash
              will do.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">A thorough hand wash</strong> removes mineral spots sitting on
                  the surface.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">A dedicated water spot remover</strong> or a carefully diluted
                  white vinegar wipe can lift light etching. Vinegar is acidic — rinse thoroughly and never let it dry in
                  the sun, or it can dull or stain the clear coat.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Machine polishing</strong> is required for bonded spots. When
                  rings survive washing and mild chemical treatment, the spot has etched in and only correction will
                  remove it.
                </span>
              </li>
            </ul>
            <p>
              This is where professional{' '}
              <strong className="text-foreground-100">paint correction</strong> comes in. Machine polishing uses a fine
              abrasive and a polishing pad to level away the etched layer of clear coat so the surface is smooth and
              reflective again. Hand polishing rarely works on bonded spots because it lacks the controlled speed and
              pressure. A detailer with the right compounds and polishers removes the etching safely without removing too
              much clear coat — which matters, because clear coat is thin and can only be polished so many times. See our{' '}
              <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                paint correction services
              </Link>{' '}
              for what&apos;s involved.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Prevent Water Spots in Hawai&apos;i
            </h2>
            <p>
              Prevention beats removal every time, especially under island sun and salt air. A few habits make a big
              difference.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Never wash in direct sunlight.</strong> Heat dries the water
                  before you can dry it yourself, leaving minerals behind.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Dry promptly with a microfiber towel.</strong> Don&apos;t let
                  your car air dry — that&apos;s exactly how spots form.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Avoid sprinkler and irrigation overspray.</strong> Park where
                  hard water won&apos;t land on the paint.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Add protection.</strong> Wax, sealant, or a{' '}
                  <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                    ceramic coating
                  </Link>{' '}
                  gives water a slick surface it beads off instead of drying into — a coating makes spots far less likely
                  to bond.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              We Come to You Anywhere on O&apos;ahu
            </h2>
            <p>
              Water spot removal and paint correction shouldn&apos;t cost you a day. Pacific Mobile Detailing brings the
              studio to your home or workplace anywhere on O&apos;ahu — from Honolulu and Kāne&apos;ohe to Kailua,
              Kapolei, and the North Shore. We handle the wash, the spot removal, and the machine correction that erases
              etched rings for good.{' '}
              <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                Get a free quote
              </Link>{' '}
              and we&apos;ll restore that clear, reflective finish.
            </p>

            {/* FAQ */}
            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              FAQ
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Do water spots damage paint?
                </p>
                <p className="text-foreground-400">
                  Mineral spots sitting on the surface don&apos;t damage paint and wash off easily. But once spots etch or
                  bond into the clear coat — which happens fast under Hawai&apos;i&apos;s sun — they permanently dull the
                  finish until they&apos;re machine-polished away.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Can vinegar remove water spots?
                </p>
                <p className="text-foreground-400">
                  A diluted white vinegar wipe can lift light mineral and mildly etched spots, since the acid dissolves
                  the minerals. But vinegar is acidic and can dull or stain clear coat if left on too long, so rinse
                  thoroughly and never let it dry in the sun. Bonded, etched spots still need polishing.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  How much does water spot removal cost?
                </p>
                <p className="text-foreground-400">
                  A wash that removes surface mineral spots is part of a standard detail. When spots have etched into the
                  clear coat, professional paint correction is needed, and cost depends on severity and panel count. See
                  our{' '}
                  <Link to="/services" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                    services
                  </Link>{' '}
                  for starting prices, or{' '}
                  <Link to="/booking" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer">
                    book a free quote
                  </Link>{' '}
                  and we&apos;ll assess your paint.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Can water spots come back after removal?
                </p>
                <p className="text-foreground-400">
                  Yes, if the paint is left unprotected. Removing spots treats the symptom — prevention treats the cause.
                  Adding wax, sealant, or a ceramic coating gives water a surface it beads off instead of drying into.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Erase Water Spots for Good
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Get a free quote for water spot removal and
              paint correction today.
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
                to="/"
                className="inline-flex items-center gap-3 border border-foreground-400/40 text-foreground-100 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}