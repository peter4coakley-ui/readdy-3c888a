import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "Should You Detail Your Car Before You Sell It on O'ahu?",
  seoTitle: "Should You Detail Your Car Before Selling? O'ahu Guide",
  description:
    "What is worth paying for before you sell a car on O'ahu, which detail package fits, and what to skip because the buyer will not pay it back.",
  category: 'Car Care',
  dateLabel: 'Dec 25, 2026',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Detailer%20wiping%20down%20a%20freshly%20cleaned%20dark%20grey%20sedan%20exterior%20with%20a%20microfiber%20towel%20beside%20an%20open%20car%20door%20showing%20a%20spotless%20interior%20in%20a%20tropical%20Oahu%20driveway%20at%20golden%20hour%20with%20palm%20shadows%20and%20teal%20orange%20sky%20reflections%20on%20glossy%20paint%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-interior-cost-thumb&orientation=landscape',
};

const CANONICAL = absoluteUrl('/blog/detail-car-before-selling-oahu');

export default function DetailCarBeforeSellingOahu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/detail-car-before-selling-oahu',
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
      headline: "Should You Detail Your Car Before You Sell It on O'ahu?",
      description:
        "What is worth paying for before you sell a car on O'ahu, which detail package fits, and what to skip because the buyer will not pay it back.",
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
              Should You Detail Your Car Before You Sell It on O&apos;ahu?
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
                Yes, but only the right kind of detail. A clean interior and a properly washed exterior help a buyer
                trust the car — the smell, the seats, the glass and the paint are what they read first. A ceramic
                coating or a full paint correction usually will not come back in the sale price, because you are paying
                for protection the next owner receives.
              </strong>{' '}
              The approach that works is to match the package to the car and the buyer, and to book it close to the
              listing date rather than weeks before.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What a Buyer Checks First
            </h2>
            <p>
              Watch anyone look at a used car and you will see the same order. They open the door and lean in to smell
              it. They look at the seat fabric and the carpet. They put a hand on the glass and check whether it is
              clear or filmed. They glance at the wheels. Then they step back and look at the paint from about ten feet
              away to see whether it reads evenly or has dull, faded or mismatched panels.
            </p>
            <p>
              Those are exactly the things a driveway rinse does not fix. A hose removes loose dust and not much else,
              and it does nothing at all about a smell or a stained seat. That is the practical reason a detail moves a
              first impression further than a wash does — not a percentage claim about value, just the reality of what
              people notice when they are deciding whether to trust a seller.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Match the Package to the Car You Are Selling
            </h2>
            <p>
              There is a clean way to think about the three tiers. Our packages start at a standard sedan, and larger
              vehicles carry a flat size adjustment — so the sedan starting price is not the truck price, and a
              full-size SUV or 3-row will land higher.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">
                    Interior Detail from $150
                  </strong>{' '}
                  — the right call when the paint is already good and your listing photos are mainly inside: seats,
                  carpets, trunk, plastics and console, interior glass, door jambs, mats and a light stain spot
                  treatment.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Full Detail from $199</strong> — the sensible default for most
                  private sales, because it is the first tier that cleans both the inside and the outside properly:
                  everything in the Interior Detail, plus an exterior hand wash and dry, wheels, rims and tires with
                  tire shine, exterior windows, spray wax or sealant, and the door jambs and fuel door.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Platinum Wash from $329</strong> — worth it for a specific set
                  of reasons rather than as an upgrade reflex: the paint feels rough to the touch and needs clay-bar
                  decontamination, the engine bay has never been cleaned, or the interior needs deep stain and crevice
                  work. It also adds a machine-applied sealant and interior fabric or leather protection.
                </span>
              </li>
            </ul>
            <p>
              One thing worth knowing before you choose: faded black plastic trim — the bumper, wheel arches, molding and
              mirror caps — is included free with any Full Detail or Platinum Wash on the current offer. That matters
              for a sale because chalky grey plastic makes a car look several years older than the paint does.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Add-Ons That Actually Change a Sale
            </h2>
            <p>
              Add-ons are usually sold as extras. For a pre-sale detail, a few of them are not extras at all — they are
              the reason the car reads clean instead of merely rinsed.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Pet hair removal, $40+</strong> — hair weaves into carpet and
                  seat fabric rather than sitting on top of it, so a home vacuum lifts the surface and leaves the rest.
                  A buyer sees it immediately in the seat seams.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Sand removal, $50+</strong> — on this island this is the one
                  that surprises sellers. Sand packs into seams and carpet backing, and vacuuming over it does not pull
                  it out.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Odour removal and ozone treatment, $60</strong> — the single
                  highest-impact item for a test drive. A smell that is masked comes back the moment the car sits closed
                  in the sun, and the buyer smells it again on the drive.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Seat stain removal, $25 per seat</strong> — a faint ring or
                  shadow on a seat reads as neglect even when the rest of the car is tidy.
                </span>
              </li>
            </ul>
            <p>
              Water spot removal at $50 and headlight restoration at $80 sit in the same category when they are the
              obvious flaw: cloudy lenses and dried mineral rings are small things that make a car look tired in photos.
              If the rest of the car is clean, those two are cheap visual wins.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Not to Buy Before Selling
            </h2>
            <p>
              This is the part most sellers get wrong, so here it is plainly.
            </p>
            <p>
              <strong className="text-foreground-100">Skip the ceramic coating.</strong> It is protection for a car you
              are keeping, and the next owner is the one who benefits from it. If protection is genuinely what you want
              to weigh, the{' '}
              <Link
                to="/blog/is-ceramic-coating-worth-it"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                ceramic coating guide
              </Link>{' '}
              covers the real trade-offs — but for a car going on the market, that money is better left in your pocket.
            </p>
            <p>
              <strong className="text-foreground-100">Skip a full paint correction when the defects are deep.</strong>{' '}
              Correction is machine polishing to remove swirls and scratches, and it is priced for the work it takes.
              Putting that into a car you are handing over rarely makes sense — a wash and sealant present the paint
              honestly, and the buyer can see what they are getting.
            </p>
            <p>
              <strong className="text-foreground-100">Do not pay for heavy cosmetic concealment.</strong> Masking an
              odour with fragrance instead of treating it with ozone is the classic mistake, because it does not survive
              a test drive with the windows up. The same goes for dressing over a problem instead of cleaning it.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Fix the Honest Stuff, Disclose the Rest
            </h2>
            <p>
              Clean what can be cleaned, treat what can be treated, and be upfront about the rest. A car that has been
              genuinely cleaned — no fragrance, no greasy dressing, no hiding — sells better than one that smells like
              air freshener and leaves a buyer wondering what it is covering.
            </p>
            <p>
              A detailer can remove soil, extract moisture, treat odours at the source and get the surfaces right. What a
              detail cannot do is fix a mechanical issue, replace worn parts or repair leather that has cracked through.
              Those are disclosure items, not cleaning items, and buyers respect a straight description.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Time It to the Listing, Not to the Sale
            </h2>
            <p>
              Book the detail close to the date the car goes up, and ideally after the last beach trip rather than
              before it. Then keep it clean while it is for sale: park covered where you can, keep food out of it, and
              keep a towel and a rinse bin by the door for sandy gear so the interior does not undo the work.
            </p>
            <p>
              If the car is your daily driver and the listing will run for a few weeks, plan on a maintenance wash
              rather than paying for a second full detail. The goal is that every person who comes to look at it sees
              the same clean car, not a car that peaked on the day it was photographed.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Condition-Based Pricing Means for a Seller
            </h2>
            <p>
              Our pricing has three published condition tiers on top of the package price, because a car with normal
              dust and a few crumbs takes a different amount of time than one with sand packed into the carpets.
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-information-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Light</strong> — normal dust, a few crumbs, a maintained car:
                  +$20–$50.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-information-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Moderate</strong> — visible dirt buildup, light stains, some
                  sand: +$50–$150.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-information-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Heavy</strong> — deep stains, pet hair everywhere, sand packed
                  into the carpets, smell or spills: +$150 and up.
                </span>
              </li>
            </ul>
            <p>
              Extremely soiled cases — vomit, mold, heavy odour, a filthy work truck — are quoted separately. For a
              seller the important half of that sentence is this: the price is assessed and quoted before the work
              starts, so you are agreeing to a number upfront rather than being adjusted after the fact.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              We Come to the Car
            </h2>
            <p>
              The rig is fully self-contained, carrying its own water tank, generator and extraction system, so the
              detail happens at your home, office or apartment garage with no hose or outdoor outlet needed. Travel fees
              may apply outside the Honolulu metro area and those are stated upfront.
            </p>
            <p>
              Booking is online, and appointments are typically confirmed within the hour during business hours. The
              whole thing is hand-finished with eco-friendly pH-neutral products and water reclamation, and every detail
              ends with a walk-around together so you can see the result before the crew packs up.
            </p>
            <p className="pt-2">
              The full package list and inclusions are on the{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                services page
              </Link>
              . If you are deciding between a straightforward clean and a deeper one, the{' '}
              <Link
                to="/blog/interior-detail-vs-deep-clean-oahu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                interior detail vs deep clean breakdown
              </Link>{' '}
              explains where the line sits. And when you are ready, you can{' '}
              <Link
                to="/booking"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                book a pre-sale detail
              </Link>{' '}
              online, or email pacificmobiledetailer@gmail.com with the vehicle and the listing date.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Selling Soon? Get the Right Detail, Not the Biggest One
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring a fully self-contained setup to your home, office or apartment garage anywhere on O&apos;ahu —
              water, power and extraction included.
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