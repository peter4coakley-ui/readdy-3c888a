import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "Car Smells Musty in Hawai'i? Here's Why and How to Fix It",
  seoTitle: "Car Smells Musty in Hawai'i? Here's Why and How to Fix It",
  description:
    "A musty car in Hawai'i is a moisture problem, not an air-freshener problem. Where the smell hides, how to find the source, and what actually removes it.",
  category: 'Interior Care',
  dateLabel: 'Nov 26, 2026',
  datePublished: '2026-11-26',
  dateModified: '2026-11-26',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Detailer%20steam%20cleaning%20and%20conditioning%20the%20leather%20seats%20and%20dashboard%20of%20a%20luxury%20car%20interior%20with%20teal%20and%20warm%20orange%20ambient%20lighting%20in%20a%20tropical%20Hawaii%20setting%20gloved%20hands%20wiping%20the%20steering%20wheel%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20details%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-interior-cost-thumb&orientation=landscape',
};

const CANONICAL = absoluteUrl('/blog/car-smells-musty-hawaii');

export default function CarSmellsMustyHawaii() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/car-smells-musty-hawaii',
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
              Car Smells Musty in Hawai&apos;i? Here&apos;s Why and How to Fix It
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
                A musty car on O&apos;ahu is almost always trapped moisture — a wet towel or rash guard left on the seat,
                rain through a window left cracked open, humidity that never really leaves, a leaking seal, or a spilled
                drink that soaked down into the seat foam or the padding under the carpet.
              </strong>{' '}
              Air fresheners cover that smell for an afternoon. The only fix that holds is to find where the water is
              sitting, extract it, dry it properly and treat the odour at the source. Everything below is how to work out
              which of those it is, and what to do about each.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Where the Smell Actually Lives
            </h2>
            <p>
              Musty smells do not come from the surface of a seat. They come from material that stayed wet long enough for
              mildew to take hold, and that is almost always somewhere you cannot see by looking.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">The padding under the carpet.</strong> The single most common
                  culprit. Carpet looks and feels dry within a day while the dense foam underneath holds water for a very
                  long time.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Seat foam and the seams.</strong> A spill runs down the seam and
                  into the foam, then sits inside the cushion. Squeezing a seat seam is often more revealing than smelling
                  the seat surface.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">The headliner edge.</strong> Water that comes in through a
                  sunroof drain or a roof seal tracks along the edge of the headliner and stains it. A visible water line
                  up there is a strong signal.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">The trunk and spare-tire well.</strong> Out of sight, sealed off,
                  and usually where bad smells turn out to be coming from. Beach gear and damp towels live back there.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">The mats themselves.</strong> Rubber mats trap water underneath.
                  Fabric mats soak it into the backing. Either way, the floor can be dry while the mat is the problem.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why It Happens So Easily Here
            </h2>
            <p>
              Island humidity is the part most people underestimate. In a drier climate, a wet seat has a fighting chance
              of drying out overnight. Here, the air itself is already carrying a lot of moisture, so a damp surface stays
              damp, and a car closed up in the sun all day becomes a warm, humid box — which is exactly what mildew wants.
            </p>
            <p>
              Add beach gear and it gets worse. Towels, wetsuits and rash guards come home wet and get dropped on a seat or
              in the trunk. Sand holds moisture and grinds it deeper into the carpet. Salt air leaves a film that holds
              dampness against fabric and metal. And a sudden afternoon shower through a window that was left an inch open
              can put more water into a car than people realise.
            </p>
            <p>
              The pattern is consistent: the moisture goes in fast and comes out slowly, and a car that was only damp on
              Saturday can smell like a wet basement by Wednesday.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Air Fresheners and &quot;Bomb&quot; Products Do Not Work
            </h2>
            <p>
              A hanging air freshener, a spray, a can you set off and leave in the car — they all do the same thing. They
              add a fragrance on top of the source. For a few hours the cabin smells like citrus instead of mildew, and
              then the fragrance fades and the original smell is exactly where it was.
            </p>
            <p>
              Some of those products make the problem slightly worse. Foggers and heavy sprays leave a residue on fabric and
              hard surfaces, which gives dust and moisture something to cling to. You end up with a car that smells like
              artificial fragrance mixed with damp — which is more obvious to a passenger than the original smell was.
            </p>
            <p>
              The same logic applies to perfume, dryer sheets and coffee grounds. Covering a moisture problem is not the
              same as removing it.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Find the Source in About Ten Minutes
            </h2>
            <p>
              You do not need equipment for this. You need to smell by zone and look for evidence.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Smell one zone at a time.</strong> Driver&apos;s footwell,
                  passenger footwell, rear bench, then the trunk. Get close to the carpet and the seat seams rather than
                  sniffing the middle of the cabin.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Lift the mats out.</strong> If the smell gets stronger with the
                  mat removed, the moisture is in the carpet or the padding — not in the mat.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Open the spare-tire well.</strong> Lift the boot floor and check
                  for standing water, damp sound deadening or a water line. This is the most commonly missed source.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Run a hand along the seat seams and under the front edge.</strong>{' '}
                  Coolness or softness where the rest of the seat is dry is a useful clue.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Look up at the headliner edge and around the sunroof.</strong>{' '}
                  Staining or a tide line means water is coming in from above, not from a spill.
                </span>
              </li>
            </ul>
            <p>
              If one zone smells clearly stronger than the others, start there. Nine times out of ten that is where the
              water is.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              When It Is a Leak, Not a Spill
            </h2>
            <p>
              This is the part worth being honest about. A damp spare-tire well, a stained headliner edge or carpet that
              gets wet again after every rain is not a spill — water is getting into the car. A sunroof drain, a
              windscreen seal, a door weatherstrip, a boot seal or a blocked drain channel are all common on older
              vehicles.
            </p>
            <p>
              Detailing can clean the affected material, extract the water and neutralise the odour. What detailing cannot
              do is stop water coming in. If the seal or drain is not repaired, the smell returns as soon as the car gets
              wet again — and you will have paid twice for the same problem. That repair belongs with a body shop or
              mechanic, and we would rather tell you that upfront than sell a detail that quietly fails.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Actually Removes a Musty Smell
            </h2>
            <p>
              There are three steps, and skipping any one of them is why DIY attempts come back.
            </p>
            <p>
              <strong className="text-foreground-100">First, extract rather than vacuum.</strong> A vacuum pulls loose
              dirt and surface moisture. Extraction pulls water and contamination out of the material itself, which is what
              you need when the smell is living in the padding. Agitating the carpet and seat fabric first — so the
              contamination lifts into the water rather than staying bonded in the fibre — is what makes the extraction
              actually work.
            </p>
            <p>
              <strong className="text-foreground-100">Second, dry it properly.</strong> Airflow and time, not a towel.
              A surface that feels dry to the hand is not dry. This is the step most people rush, and it is the single
              biggest reason a smell comes back a week later.
            </p>
            <p>
              <strong className="text-foreground-100">Third, treat the odour at the source.</strong> Odour removal and
              treatment is a $60 add-on here, and it is described as neutralising smoke, pet, food and mildew odours at the
              source using ozone treatment. It is not a fragrance — it is a treatment of the air and surfaces inside the
              car. It also only works when the moisture feeding the smell has already been dealt with.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Preventing It on O&apos;ahu
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Get wet gear out the same day.</strong> Towels, wetsuits and rash
                  guards left in the car overnight are the number one cause of a musty cabin here.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Shake sand out at the beach, not in the car.</strong> Sand holds
                  water and drives it into the carpet fibre, where it is much harder to reach.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Air the car out regularly.</strong> A short run with the windows
                  down moves the humid air out instead of letting it sit.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Deal with a damp patch in the same week.</strong> A spill that is
                  extracted and dried immediately is a non-event. The same spill left for a month is a mildew problem.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Check the drains before the rainy season.</strong> Clearing a
                  sunroof drain is a five-minute job that prevents a soaked headliner.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What It Costs to Hand It Over
            </h2>
            <p>
              For a standard sedan, an Interior Detail starts at $150 and includes a full interior vacuum of seats,
              carpets and trunk, a wipe-down of plastics, vinyl and console, interior glass, door jambs, mats and light
              stain spot treatment. Larger vehicles are priced by size — mid SUV or crossover, full-size SUV or truck, and
              3-row, lifted or XL each sit a step higher.
            </p>
            <p>
              On top of the package, odour removal and treatment is $60. If the smell came with a specific stain, seat
              stain removal is $25 per seat, and sand removal starts at $50. Heavy and extreme condition cases are quoted
              separately rather than estimated over the phone — that covers exactly the kind of situation where a car has
              mold or a long-standing odour problem.
            </p>
            <p>
              If the interior work is part of a bigger job, a Full Detail starts at $199 and adds the exterior hand wash
              and dry, wheels, rims, tires and tire shine, exterior windows, spray wax or sealant protection, and door
              jambs and fuel door. A Platinum Wash starts at $329 and adds clay-bar decontamination, machine-applied
              sealant, engine bay detail, interior fabric or leather protection, and deep stain and crevice detail. Full
              Detail and Platinum Wash both currently include free trim restoration. The full breakdown is on the{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                services page
              </Link>
              , and if you want a closer look at the interior tier specifically,{' '}
              <Link
                to="/blog/interior-car-detailing-cost-honolulu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                this guide to interior detailing cost in Honolulu
              </Link>{' '}
              walks through what moves the number.
            </p>
            <p>
              The service is mobile anywhere on O&apos;ahu. Pacific Mobile Detailing was originally based in Los Angeles
              and now brings a fully self-contained setup — water, power and tools — to your home, apartment or workplace,
              so nothing needs to be supplied at your end.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Quick Answers
            </h2>
            <div className="space-y-5">
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Will an ozone treatment get rid of the smell for good?
                </h3>
                <p>
                  Only if the moisture source is fixed. Ozone treats the odour in the car&apos;s air and surfaces — it does
                  not repair a leaking seal or dry out soaked padding that is still feeding the smell. Treat the ozone as
                  the last step, after the water is out.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  How long does a wet interior take to dry?
                </h3>
                <p>
                  Longer than it looks. Surface fabric can feel dry to the touch quite quickly, but the padding under the
                  carpet and the foam inside a seat hold water much longer, and simply leaving the windows down usually
                  will not get it out. That water generally has to be extracted before the car can dry properly.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Can a car that sat closed up for months be saved?
                </h3>
                <p>
                  Sometimes, and it depends on how far the moisture spread and whether the padding underneath has to be
                  replaced. That is not something we can judge from a description — it gets assessed in person before any
                  quote is given.
                </p>
              </div>
            </div>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Short Version
            </h2>
            <p>
              A musty car is a water problem wearing a smell as a costume. Find the zone that smells strongest, lift the
              mats and open the spare-tire well, and check the headliner edge for a water line. If it is a spill, extract
              and dry it in the same week. If it is a leak, get the leak fixed first — then have the interior cleaned and
              treated. Keep wet beach gear out of the car and a musty cabin mostly stops happening.
            </p>
            <p>
              How often the rest of the interior needs attention is its own question, covered in{' '}
              <Link
                to="/blog/how-often-detail-car-hawaii"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                how often to detail your car in Hawai&apos;i
              </Link>
              . If you would rather hand the whole thing over, Pacific Mobile Detailing comes to you anywhere on O&apos;ahu
              with its own water, power and extraction, works by hand, and finishes with a walk-around together. Every
              detail is backed by a satisfaction guarantee — if you are not thrilled with the result, they will make it
              right.{' '}
              <Link
                to="/booking"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                Book online or by text
              </Link>{' '}
              and you will typically be confirmed within the hour, calendar invite included. The{' '}
              <Link
                to="/faq"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                FAQ page
              </Link>{' '}
              covers how long jobs take and what needs to be available on site.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Dealing With a Musty Interior?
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