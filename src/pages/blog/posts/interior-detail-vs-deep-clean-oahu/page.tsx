import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: 'Interior Detail vs Interior Deep Clean: Which Does Your Car Need on O&apos;ahu?',
  seoTitle: 'Interior Detail vs Deep Clean: Which Does Your Car Need?',
  description:
    "What a regular interior detail covers, what an interior deep clean adds, and how to tell which your car needs on O'ahu \u2014 from sand and salt to pets and spills.",
  category: 'Interior Care',
  dateLabel: 'Dec 10, 2026',
  datePublished: '2026-12-10',
  dateModified: '2026-12-10',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Detailer%20steam%20cleaning%20and%20conditioning%20the%20leather%20seats%20and%20dashboard%20of%20a%20luxury%20car%20interior%20with%20teal%20and%20warm%20orange%20ambient%20lighting%20in%20a%20tropical%20Hawaii%20setting%20gloved%20hands%20wiping%20the%20steering%20wheel%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20details%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-interior-cost-thumb&orientation=landscape',
};

const CANONICAL = absoluteUrl('/blog/interior-detail-vs-deep-clean-oahu');

export default function InteriorDetailVsDeepCleanOahu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/interior-detail-vs-deep-clean-oahu',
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
      headline:
        "Interior Detail vs Interior Deep Clean: Which Does Your Car Need on O'ahu?",
      description:
        "What a regular interior detail covers, what an interior deep clean adds, and how to tell which your car needs on O'ahu \u2014 from sand and salt to pets and spills.",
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
              Interior Detail vs Interior Deep Clean: Which Does Your Car Need on O&apos;ahu?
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
                A regular interior detail is maintenance-level cleaning of the surfaces you touch and see — vacuuming,
                wiping down plastics and vinyl, cleaning the glass, and a light spot treatment. An interior deep clean
                goes after what has already worked into the material, using seat agitation and extraction to pull soil
                and moisture out of the fabric, the stitching and the carpet rather than wiping over the top of it.
              </strong>{' '}
              The gap between the two shows up with stains, odours, beach sand, pet hair and spills. It does not show up
              on a car that is only lightly dusty.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What a Regular Interior Detail Covers
            </h2>
            <p>
              Think of this as the reset that keeps a well-kept car looking and smelling clean. It is the right call when
              the interior is tidy and the soil is sitting on the surface. Our interior detail includes:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">A full interior vacuum</strong> of the seats, carpets and
                  trunk.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">A wipe-down of plastics, vinyl and the console.</strong>
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Interior glass and door jambs.</strong>
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Mats cleaned</strong> and a light stain spot treatment.
                </span>
              </li>
            </ul>
            <p>
              That is genuinely enough for a car that gets cleaned regularly and does not see much beach, pets or kids.
              It is not enough to reach soil that has already bonded into the fibres.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What an Interior Deep Clean Adds
            </h2>
            <p>
              A deep clean is the same interior work taken further, with the steps that actually lift embedded
              contamination: seat agitation and extraction. Agitation loosens the soil out of the stitching, the seams
              and the carpet pile, and extraction pulls the loosened dirt and moisture back out instead of pushing it
              deeper into the padding. That is the mechanical difference, and it is the part a wipe-down cannot
              reproduce.
            </p>
            <p>
              This is also where the add-ons that matter on this island come in. Sand and pet hair do not live on the
              surface of a seat — they work into the seams and the carpet, which is why both are handled as their own
              removal steps rather than something the vacuum picks up in passing. Odours and deep-set stains are treated
              the same way: at the source, not with a spray over the top.
            </p>
            <p>
              Choose the deep clean when the car has a history: a beach habit, a dog, kids with snacks, a spill that was
              blotted but never extracted, or a long stretch without an interior clean.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Tell Which One Your Car Needs
            </h2>
            <p>
              This is a quick test, and you can do it in the driveway in a couple of minutes.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Run a hand along the seat seams.</strong> If your fingers come
                  away gritty or grey, there is soil packed into the stitching and a wipe-down will not reach it.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Smell the cabin with the doors closed for a minute.</strong> A
                  faint stale or sour note is moisture sitting in the padding, which means extraction and drying rather
                  than a freshener.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Look at the carpet under the mats and along the seat rails.</strong>{' '}
                  Sand, grit and faded patches there mean the material is holding debris the surface clean never
                  touches.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Check for a ring or a shadow where a spill happened.</strong> A
                  stain that stayed after blotting has soaked into the foam underneath.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Notice if the interior simply looks tired.</strong> Dull
                  plastic, hazy glass and flat-looking fabric with no spill to blame usually means a maintenance clean
                  is overdue rather than a deep clean being necessary.
                </span>
              </li>
            </ul>
            <p>
              One honest note: if the only problem is dust and a bit of sand on the mats, the deep clean is more than
              you need. If the car has a driver-level history of beach days, pets or spills, the maintenance clean will
              look good for a week and then go flat again — the soil was never removed.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why O&apos;ahu Pushes Cars Toward a Deep Clean
            </h2>
            <p>
              The island does not give an interior much of a break. Beach sand is abrasive grit that lodges in seams and
              carpet and grinds a little more each time someone sits down. Salt air leaves a fine film that holds
              moisture, and combined with humidity it keeps a closed-up cabin damp far longer than a dry climate would.
              Heat and humidity together are exactly the conditions mildew needs, and once that starts in seat foam or
              carpet padding it smells and does not air out on its own.
            </p>
            <p>
              Add daily sunscreen and sweat to that and you get the dull, slightly tacky film that shows up on seats and
              armrests — and that is a material-level problem, not a surface one. A car that lives near the beach and
              gets used for beach days is a good candidate for the deep clean almost every time.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Where Full Detail and Platinum Wash Fit
            </h2>
            <p>
              If the exterior is in the same state as the interior, the Full Detail is the more efficient choice — it
              covers interior work plus the exterior hand wash and dry, wheels, rims and tires with tire dressing,
              exterior windows, spray wax or sealant protection, and the door jambs and fuel door.
            </p>
            <p>
              The Platinum Wash builds on that with clay-bar decontamination, machine-applied sealant, an engine bay
              detail, interior fabric or leather protection, and deeper stain and crevice work. Free trim restoration is
              included with any Full Detail or Platinum Wash. If you are already weighing a deep clean, the Platinum tier
              is the version that adds interior protection on top of the clean — worth knowing before you decide.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Mobile Service Works
            </h2>
            <p>
              Pacific Mobile Detailing is based in Honolulu and serves all of O&apos;ahu, from Waianae to Waimanalo and
              the North Shore to Hawaii Kai. Travel fees may apply outside the Honolulu metro area, and the cost is
              stated upfront before anything is booked.
            </p>
            <p>
              The rig is fully self-contained, carrying its own water, power, extraction and lighting — nothing needs to
              be supplied at your end. The only thing needed on site is a safe place to park and work, whether that is a
              house, an apartment building or a workplace.
            </p>
            <p>
              On timing: an express exterior hand wash takes about 45 minutes, and a full interior and exterior detail
              typically runs three to five hours. Paint correction and ceramic coating packages can take one to two days
              and may need garage space. A deep clean sits inside that interior-to-full-detail range depending on
              condition.
            </p>
            <p>
              Everything is done by hand with no tunnel brushes, using eco-friendly pH-neutral products and water
              reclamation. Every detail ends with a walk-around together and is backed by a satisfaction guarantee — if
              you are not thrilled with the result, they make it right.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Short Version
            </h2>
            <p>
              Pick the regular interior detail when the car is maintained and the soil is on the surface. Pick the deep
              clean when sand, salt, pets, spills or a long gap between cleans have already put dirt and moisture into
              the seats and carpets. If you are not sure, the seam test and the closed-door smell test tell you more
              than a guess. The full service list is on the{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                services page
              </Link>
              , and there is more interior guidance in the{' '}
              <Link
                to="/blog/interior-car-detailing-cost-honolulu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                interior detailing cost guide
              </Link>
              , the{' '}
              <Link
                to="/blog/remove-pet-hair-from-car-oahu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                pet hair guide
              </Link>{' '}
              and the{' '}
              <Link
                to="/blog/how-to-get-sand-out-of-car-oahu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                beach sand guide
              </Link>
              .
            </p>
            <p>
              To book, choose the service online or text (657) 678-4161 — appointments are typically confirmed within the
              hour during business hours. If you are unsure which one fits, call or text and describe the interior; that
              is a faster answer than guessing.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Not Sure Which Interior Service You Need?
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
                Book a Detail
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