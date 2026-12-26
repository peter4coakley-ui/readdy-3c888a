import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "How to Protect Leather Car Seats from Hawai'i's Heat and Humidity",
  seoTitle: "Leather Seat Care in Hawai'i's Heat & Humidity",
  description:
    'Sunscreen, sweat, UV and salt air wear leather seats fast on O\u0027ahu. Learn how to clean and protect them between interior details, and what to avoid.',
  category: 'Interior Care',
  dateLabel: 'Dec 3, 2026',
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Detailer%20steam%20cleaning%20and%20conditioning%20the%20leather%20seats%20and%20dashboard%20of%20a%20luxury%20car%20interior%20with%20teal%20and%20warm%20orange%20ambient%20lighting%20in%20a%20tropical%20Hawaii%20setting%20gloved%20hands%20wiping%20the%20steering%20wheel%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20details%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-interior-cost-thumb&orientation=landscape',
};

const CANONICAL = absoluteUrl('/blog/leather-seat-care-hawaii');

export default function LeatherSeatCareHawaii() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/leather-seat-care-hawaii',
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
      dateModified: POST.dateModified,
      author: {
        '@type': 'Organization',
        name: POST.author,
      },
      publisher: {
        '@type': 'Organization',
        name: POST.author,
      },
      image: POST.heroImage,
      url: CANONICAL,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': CANONICAL,
      },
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
          <div
            className="absolute inset-0 bg-gradient-to-b from-background-950/75 via-background-950/60 to-background-950"
            aria-hidden="true"
          />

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
              How to Protect Leather Car Seats from Hawai&apos;i&apos;s Heat and Humidity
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
              <strong className="text-foreground-100">
                Leather in Hawai&apos;i ages from the inside out. Intense UV and heat dry the surface while sweat and
                sunscreen work into the seams, salt air leaves a film that holds moisture, and humidity gives mildew a
                place to start. The routine that protects it is simple — keep it clean with pH-neutral products, condition
                when the leather looks dry, park in shade or use a sunshade, and book an interior detail with seat
                extraction when dirt and moisture are already deep in the seams.
              </strong>{' '}
              Below is what actually damages leather here, what to stop doing, and how to keep up with it between
              details.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Leather Wears Faster on O&apos;ahu
            </h2>

            <h3 className="font-oswald font-semibold text-lg text-foreground-100 pt-2">
              UV and heat dry the finish
            </h3>
            <p>
              Leather is not raw hide — it has a pigmented, sealed top coat, and that coat takes the sun. On O&apos;ahu a
              car that sits outside all day soaks up UV for hours at a time, and the surface temperature inside a closed
              cabin gets well above the ambient air. The top coat slowly loses flexibility, then the leather underneath
              starts to feel firm and look dull. Firm leather flexes less, and leather that flexes less is the leather
              that cracks at the bolsters and along the seam lines first.
            </p>

            <h3 className="font-oswald font-semibold text-lg text-foreground-100 pt-2">
              Sweat and sunscreen transfer
            </h3>
            <p>
              This is the one most drivers never think about. Get in after the beach, the gym or a hike and your skin
              leaves behind sweat salts, body oils, and whatever sunscreen or lotion was on you. Sunscreen is especially
              stubborn because it contains oils and UV filters designed to cling to a surface and resist washing off — the
              exact properties that make it hard to remove from a seat. It fills the perforations, sits in the stitching,
              and over time darkens the leather and leaves a dull, tacky film.
            </p>

            <h3 className="font-oswald font-semibold text-lg text-foreground-100 pt-2">
              Salt air and humidity
            </h3>
            <p>
              Salt air leaves a fine film on everything in a car near the coast, and that film attracts and holds moisture
              from the air. Combine that with island humidity and the interior of a car that is closed up most of the day
              stays damp far longer than it would in a drier climate. Damp leather plus warmth is the two-part recipe for
              mildew, and mildew on leather does not just smell — it etches into the surface and leaves permanent
              mottling if it is left long enough.
            </p>

            <h3 className="font-oswald font-semibold text-lg text-foreground-100 pt-2">
              Sand working into the seams
            </h3>
            <p>
              Beach sand is abrasive grit. On a leather seat it lodges in the stitching, the seam channels and the
              perforations, and then every time someone sits down it grinds against the leather like fine sandpaper. It is
              a slow, invisible abrasion that eventually shows as worn, thinning leather along the seams — the sort of
              damage that cannot be cleaned away because the material is already gone.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Not to Do
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">No all-purpose or high-alkaline cleaners.</strong> An
                  all-purpose cleaner strong enough for tires and engine bays is strong enough to strip the protective
                  finish off leather. Alkaline cleaners break down the oils in the top coat, which leaves the surface dry
                  and chalky — and it happens faster than people expect.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">No abrasive pads and no hard scrubbing.</strong> A scrub
                  sponge or a stiff brush takes off more than dirt once there is grit in the seam. Leather is a coated
                  surface, so abrasion is irreversible — you are removing material, not cleaning it.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Do not over-wet the seats.</strong> Water pushed into the
                  perforations or the seam channels goes into the foam underneath, where it cannot dry quickly. In this
                  humidity, that is how a clean seat becomes a musty seat.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Skip slippery silicone-heavy dressings.</strong> A dressing
                  that leaves the seat looking wet and glossy usually does it by sitting on the surface as a slick film.
                  That film transfers to clothing, attracts dust, and makes the seat genuinely slippery in a way that is
                  not safe while driving.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              A Safe Cleaning Routine
            </h2>
            <p>
              This is a ten-to-fifteen-minute job per seat, and the order matters more than the products.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Vacuum the seams first.</strong> Before any liquid touches the
                  seat, pull the loose sand and grit out of the stitching and the gap between the cushion and the
                  backrest. Cleaning over grit is how you scratch the surface you are trying to protect.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Use a pH-neutral leather cleaner.</strong> Apply it to a soft
                  detailing brush or a microfiber cloth rather than spraying it directly at the seat — that way the
                  product goes where you are working and not into the perforations.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Work small sections, then wipe clean.</strong> Agitate gently,
                  let the cleaner lift the soil, and wipe the residue off with a clean, damp microfiber. Leftover cleaner
                  attracts dust and can leave a streaky finish.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Condition when the leather looks dry — not on a schedule.</strong>{' '}
                  If it has lost its sheen, feels slightly firm, or shows lighter patches at the bolsters, it wants
                  conditioning. If it still looks and feels supple, adding more product just leaves a film.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Test anything new in a hidden spot first.</strong> The
                  underside of a seat or a small patch near the rail tells you how the product behaves on your leather
                  without risking the part everyone sees.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Protecting Seats Between Details
            </h2>
            <p>
              Most of the damage happens in the ordinary week, not during a detail. These habits do more than any single
              product.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Park in shade, or use a sunshade.</strong> A windscreen
                  shade keeps direct sun off the front seats and the dashboard, which is where UV damage lands hardest.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Keep a towel in the car for beach and gym trips.</strong> A
                  cheap towel over the seat catches sweat and sunscreen before they reach the leather, and it is far
                  easier to wash a towel than to reverse sunscreen staining.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Ventilate a damp interior.</strong> If the car has been closed
                  up through rain or a wet beach day, open it up and let air move through. Humidity does the rest of the
                  damage quietly while the car sits.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Deal with spills before they set.</strong> Blot, do not rub,
                  and get to it the same day. A spill that is lifted immediately is a non-event. The same spill left
                  through a warm week works into the foam and the seam.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Rinse sand off before it gets in the car.</strong> Shake out
                  at the beach, not at home. Grit in the seams is the slowest damage to undo.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              When It Is Time for a Professional Interior Detail
            </h2>
            <p>
              A wipe-down handles surface soil. It does not handle anything that has gone into the material, and that is
              where most leather problems on this island actually sit.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Deep-set sunscreen and sweat.</strong> When the leather has a
                  dull, slightly tacky film that ordinary cleaning will not shift, the product has bonded into the finish
                  and needs proper agitation and extraction.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Soil in the stitching and seams.</strong> Dark lines along the
                  seams are dirt and body oils packed into the thread. Cleaning them properly means reaching into the
                  channel, not wiping over the top.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Cracking or firm, dry panels.</strong> Once the surface has
                  started to crack, cleaning alone will not bring it back — it needs a proper clean and condition, and
                  even then the goal is to stop it getting worse rather than to erase it.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Musty or sour odours.</strong> Smell inside a closed car is
                  almost always moisture, and moisture in a seat means the foam or the padding is damp — which needs
                  extraction and drying, not a freshener.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Seats that need extraction rather than a wipe.</strong> If the
                  fabric inserts, the carpet or the seams are holding soil and moisture, the material has to be agitated
                  and extracted to actually come clean.
                </span>
              </li>
            </ul>
            <p>
              Good to know before you book: surface cracking and worn-through leather are not something a detail can
              reverse. Cleaning and conditioning slows it and makes it look better, but if the material is damaged, that
              is a repair question, not a detailing one. We would rather say that upfront.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How We Handle Interior Seats
            </h2>
            <p>
              Pacific Mobile Detailing is a mobile operation serving the entire island of O&apos;ahu — from Wai&apos;anae
              to Waimanalo and the North Shore to Hawai&apos;i Kai, with travel fees possible outside the Honolulu metro
              area and explained before the job is confirmed. The rig is fully self-contained, with its own water tank,
              generator and extraction system, so nothing needs to be supplied at your end. It works at a home, an
              apartment building or a workplace.
            </p>
            <p>
              Interior work includes seat agitation and extraction, not just a vacuum and a wipe. Agitation lifts the soil
              out of the stitching and the perforations, and extraction pulls the loosened contamination and moisture out
              of the material instead of pushing it deeper. Products are eco-friendly and pH-neutral, water is reclaimed,
              and everything is finished by hand. Every job ends with a walk-around together, and the work is backed by a
              satisfaction guarantee — if you are not thrilled with the result, they make it right.
            </p>
            <p>
              What that looks like in practice: a full interior vacuum of seats, carpets and trunk; a wipe-down of
              plastics, vinyl and console; interior glass; door jambs; mats; and light stain spot treatment, with leather
              conditioning as part of the finish. The higher tiers add interior fabric or leather protection and deeper
              stain and crevice work. The full breakdown sits on the{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                services page
              </Link>
              , and the{' '}
              <Link
                to="/faq"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                FAQ page
              </Link>{' '}
              covers how long a job takes and what needs to be available on site.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Quick Answers
            </h2>
            <div className="space-y-5">
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Are household cleaners safe on leather?
                </h3>
                <p>
                  No. Dish soap, glass cleaner, disinfecting wipes and all-purpose sprays are formulated for hard
                  surfaces, and most are alkaline enough to strip the protective finish off coated leather. Once that
                  finish is gone, the leather dries out faster and there is no easy way to put it back.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  How can I tell if the leather needs conditioning?
                </h3>
                <p>
                  Look and feel, rather than a calendar. If the surface has gone dull instead of holding a soft sheen, if
                  it feels slightly firm under your hand, or if the bolsters and seam edges look lighter than the rest of
                  the seat, it wants conditioning. A seat that still feels supple does not need more product layered on.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Will conditioning prevent cracking?
                </h3>
                <p>
                  It helps, but it is not a guarantee. Cracking comes from the top coat losing flexibility over years of
                  UV and heat, plus physical wear where people slide in and out. Keeping the leather clean and conditioned
                  slows that process; it cannot undo damage that has already happened.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Does mobile service work at an apartment building?
                </h3>
                <p>
                  Yes, as long as there is a legal place to park the vehicle while it is worked on. The setup is
                  self-contained — water, power and tools all arrive with the rig — so the only thing needed on site is
                  access to the car.
                </p>
              </div>
            </div>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Short Version
            </h2>
            <p>
              Leather on this island is fighting UV, sweat, sunscreen, salt and humidity at the same time, which is why a
              mainline car wash does not keep up with it. Vacuum the seams before anything gets wet, clean with a
              pH-neutral product, condition only when the leather looks dry, keep a towel in the car for beach days, and
              get the seats extracted properly once or twice a year — more often if the car lives outside or the seats see
              daily sunscreen.
            </p>
            <p>
              If you would rather hand it over, you can{' '}
              <Link
                to="/booking"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                book an interior detail online or by text
              </Link>{' '}
              — appointments are typically confirmed within the hour with a calendar invite — or text a question to (657)
              678-4161 if you are not sure whether your seats need cleaning, conditioning or extraction. There is more
              island-specific care advice on the{' '}
              <Link
                to="/blog"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                blog
              </Link>
              .
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Leather Seats Due for a Proper Clean?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring a fully self-contained setup to your home, apartment or workplace anywhere on O&apos;ahu — water,
              power and extraction included.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-3 bg-accent-500 text-background-950 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
              >
                Book an Interior Detail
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