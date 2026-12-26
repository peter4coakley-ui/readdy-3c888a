import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "How to Get Beach Sand Out of Your Car After the Beach",
  seoTitle: "How to Get Beach Sand Out of Your Car on O'ahu",
  description:
    "Sand in your car after the beach? Learn the right order to vacuum, brush and extract it, what makes it worse, and when to book an interior detail.",
  category: 'Interior Care',
  dateLabel: 'Oct 28, 2026',
  datePublished: '2026-10-28',
  readTime: '8 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Detailer%20steam%20cleaning%20and%20conditioning%20the%20leather%20seats%20and%20dashboard%20of%20a%20luxury%20car%20interior%20with%20teal%20and%20warm%20orange%20ambient%20lighting%20in%20a%20tropical%20Hawaii%20setting%20gloved%20hands%20wiping%20the%20steering%20wheel%20high%20contrast%20cinematic%20dark%20moody%20automotive%20photography%20crisp%20details%20premium%20commercial%20aesthetic&width=800&height=500&seq=blog-interior-cost-thumb&orientation=landscape',
};

const ARTICLE_BODY =
  "Get the sand out dry before anything gets wet. A damp towel or a soaked carpet turns beach sand into mud that pushes deeper into the fibers, so you work dry first and add moisture only as a last step. " +
  "Take the mats out and shake them away from the car, vacuum the dry sand thoroughly with a crevice tool, agitate the carpet with a soft brush, then pull the loosened sand out with a rubber squeegee. Only after that should you use a small amount of foam with an extractor, and you repeat the whole process once the carpet is dry again. " +
  "Why Beach Sand Is Harder to Remove Than Ordinary Dirt: Beach sand grains are fine and uniform, so they sift past the surface of carpet and lodge between fibers instead of sitting on top. Add salt and leftover moisture from damp towels and swimsuits, and the grains clump and bind to the carpet. On O'ahu, sand also hides in places a quick vacuum never reaches: seat seams, seat rails and tracks, the gap between the console and the carpet, door sills, and the trunk. " +
  "How to Get Sand Out of Your Car, Step by Step: Start by removing the floor mats and shaking them out well away from the car so you do not put the sand straight back in. Vacuum dry sand first, because a vacuum lifts loose grains far more effectively than any wet method. Switch to a crevice tool for seams, rails, and the console gap. Then agitate the carpet with a soft brush to break the sand loose from the fibers, and gather it with a rubber squeegee or a stiff-edged tool so you can vacuum it up in a workable pile instead of chasing grains around. " +
  "Use minimal moisture and extraction only if needed. A small amount of foam worked into the affected area and pulled out with an extractor lifts what vacuuming cannot, but soaking the carpet is a mistake. Do not forget the trunk, which usually collects the most sand of all. Then let everything dry completely and repeat the vacuum and brush pass, because sand that was trapped deeper works its way up as the fibers dry. " +
  "What Makes It Worse: Hosing out the interior, soaking the carpet, scrubbing sand while it is wet, ignoring the salt, and putting floor mats back over damp carpet all make the problem harder to fix. Wet sand grinds into fibers, and moisture trapped under a mat can turn into a damp, musty car. " +
  "Why the Salt Matters: Beach sand carries salt, and salt holds moisture. Left in carpet and around seat rails, that means odor, a car that never quite feels dry, and long-term corrosion risk on the metal rails and seat hardware. Salt is the reason a beach-day cleanup is not purely cosmetic. " +
  "When to Book a Pro: Call for help when sand is packed into seat tracks or around electronics, when pet hair is mixed into the carpet, when you drive a large SUV or van where the surface area is simply too much to handle by hand, or when a damp or salty smell keeps coming back after you clean. Those are the cases where a household vacuum and a brush stop being enough. " +
  "How Pacific Mobile Detailing Handles an Interior Detail: We arrive with a fully self-contained mobile rig carrying its own water tank, generator, extraction system, and lighting, so the only thing you need to provide is a safe place to park. Interior work includes seat agitation and extraction plus dedicated sand and pet hair removal, all hand-finished rather than run through tunnel brushes. We use eco-friendly pH-neutral products and water reclamation, and every job ends with a final walk-around together so you can see the result before we leave. An express exterior hand wash takes about 45 minutes; a full interior and exterior detail typically runs three to five hours. " +
  "Prevention for Next Time: Keep floor mats in place and shake them out after beach days, rinse off and dry before getting in, keep a soft brush in the car for quick cleanups, use a dedicated bag for wet swimwear and towels, and keep wet gear out of the cabin entirely. ";

export default function HowToGetSandOutOfCarOahu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/how-to-get-sand-out-of-car-oahu',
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
        '@id': absoluteUrl('/blog/how-to-get-sand-out-of-car-oahu'),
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
              How to Get Beach Sand Out of Your Car After the Beach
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
              <strong className="text-foreground-100">Get the sand out dry before anything gets wet.</strong> A damp
              towel or a soaked carpet turns beach sand into mud that pushes deeper into the fibers, so you work dry
              first and add moisture only as a last resort. Take the mats out and shake them away from the car, vacuum
              the dry sand thoroughly with a crevice tool, agitate the carpet with a soft brush, then pull the loosened
              sand out with a rubber squeegee. Only after that should you use a small amount of foam with an extractor —
              and you repeat the whole process once the carpet is dry again.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Beach Sand Is Harder to Remove Than Ordinary Dirt
            </h2>
            <p>
              Beach sand grains are fine and uniform, which means they sift past the surface of the carpet and wedge
              between the fibers instead of sitting on top where a quick pass can lift them. Ordinary dirt mostly stays
              on the surface. Sand goes in.
            </p>
            <p>
              Add salt and the leftover moisture from damp towels and swimsuits, and the grains clump and bind to the
              carpet. On O&apos;ahu, sand also ends up in the places a fast vacuum never reaches: seat seams, seat rails
              and tracks, the gap between the console and the carpet, door sills, and the trunk. That is why a beach-day
              cleanup takes longer than it looks like it should.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Get Sand Out of Your Car, Step by Step
            </h2>
            <p>
              Order matters more than effort here. Follow this sequence and you will get far more sand out with far less
              work.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              1. Take the mats out and shake them away from the car
            </h3>
            <p>
              Pull the floor mats first and shake them out well away from the vehicle. Shaking them beside an open door
              just puts the same sand back on the carpet you are about to clean.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              2. Vacuum the dry sand first
            </h3>
            <p>
              A vacuum lifts loose, dry grains better than any wet method. Do this before you touch a bottle of cleaner —
              once sand is wet, you are no longer vacuuming, you are scrubbing.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              3. Use a crevice tool in the seams and rails
            </h3>
            <p>
              This is where most of the sand actually lives. Run the crevice tool along seat seams, seat rails and
              tracks, door sills, and the console gap, where a wide nozzle simply cannot reach.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              4. Brush to loosen what the vacuum left behind
            </h3>
            <p>
              A soft brush agitates the carpet and breaks sand loose from the fibers so it comes up to where the vacuum
              can catch it. Work in small sections rather than sweeping at the whole floor at once.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              5. Gather it with a rubber squeegee
            </h3>
            <p>
              A rubber squeegee or a stiff-edged tool pulls the loosened sand into a workable pile so you can vacuum it
              up in one pass instead of chasing individual grains around the floor.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              6. Use minimal moisture and extraction only if needed
            </h3>
            <p>
              If something sticky or salty is left behind, a small amount of foam worked into the affected area and
              pulled out with an extractor will lift what vacuuming cannot. Keep it small and targeted. Soaking the
              carpet is the mistake that turns a 20-minute job into a two-day drying problem.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              7. Clean the trunk
            </h3>
            <p>
              The trunk usually collects the most sand of anywhere in the car — boards, bags, coolers, and towels all
              get dropped in there wet. It is easy to forget and easy to smell later.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              8. Let it dry, then repeat
            </h3>
            <p>
              Sand trapped deeper in the fibers works its way up as the carpet dries. Let everything dry completely,
              then do one more vacuum-and-brush pass. That second pass is the difference between &quot;looks clean&quot;
              and actually clean.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Makes It Worse
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Hosing out the interior.</strong> Water pushes fine sand
                  deeper into the padding and takes days to dry out.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Soaking the carpet.</strong> More moisture never removes more
                  sand. It only spreads it.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Scrubbing wet sand.</strong> Wet grains act like grit and grind
                  into the fibers instead of releasing.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Ignoring the salt.</strong> Salt holds moisture, so the car
                  stays damp and starts to smell even after the visible sand is gone.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Trapping moisture under floor mats.</strong> Putting mats back
                  over damp carpet seals the moisture in where it cannot escape.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why the Salt Matters More Than the Sand
            </h2>
            <p>
              The sand is what you see. The salt is what causes the lasting problems. Beach sand carries salt with it,
              and salt holds moisture against whatever it touches.
            </p>
            <p>
              That shows up three ways: odor from carpet and padding that never fully dries, corrosion risk on the metal
              seat rails and hardware that sit right where the sand collects, and a cabin that feels damp long after the
              beach day is over. This is exactly why we do not treat a beach-day cleanup as purely cosmetic — the salt
              has to come out too, not just the visible grains.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              When to Book a Professional Detail
            </h2>
            <p>Some situations are past the point where a home vacuum and a brush will do it:</p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>Sand packed into seat tracks or around electronics, where you should not be digging with tools.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>Pet hair mixed into the sand and carpet — the two together are much harder than either alone.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>A large SUV or van, where the sheer surface area makes a hand cleanup a whole afternoon.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>A persistent damp or salty smell that keeps returning after you clean.</span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Pacific Mobile Detailing Handles an Interior Detail
            </h2>
            <p>
              We come to your home or workplace anywhere on O&apos;ahu, from Wai&apos;anae to Waimanalo and the North
              Shore to Hawai&apos;i Kai. Travel outside the Honolulu metro may carry a fee, and any cost is explained
              upfront before we start.
            </p>
            <p>
              The rig is fully self-contained — its own water tank, generator, extraction system, and lighting — so the
              only thing you need to provide is a safe place to park. Interior work includes seat agitation and
              extraction along with dedicated sand and pet hair removal. We use eco-friendly pH-neutral products and
              water reclamation, and everything is hand-finished rather than pushed through tunnel brushes.
            </p>
            <p>
              For timing: an express exterior hand wash takes about 45 minutes, while a full interior and exterior
              detail typically runs three to five hours. Paint correction and ceramic coating sit at the far end at one
              to two days. You can see the full{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                service lineup and what each package includes
              </Link>
              , or read{' '}
              <Link
                to="/blog/interior-car-detailing-cost-honolulu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                what interior detailing costs in Honolulu
              </Link>{' '}
              if you are weighing options.
            </p>
            <p>
              Every job ends with a final walk-around together and a satisfaction guarantee, so you see the result in
              daylight before we pack up.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Prevention for Next Time
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  Keep <strong className="text-foreground-100">floor mats in place</strong> and shake them out after
                  beach days — they catch most of the sand before it reaches the carpet.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Rinse off and dry before getting in.</strong> A towel by the
                  door handles more sand than any vacuum.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  Keep a <strong className="text-foreground-100">soft brush in the car</strong> for a quick dry pass
                  before sand works its way down.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  Carry a <strong className="text-foreground-100">bag for wet swimwear and towels</strong> so damp gear
                  never sits on the seats or carpet.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Keep wet gear out of the cabin.</strong> Trunk or cargo area,
                  never the seats.
                </span>
              </li>
            </ul>
            <p>
              If you want a sense of how often this kind of cleanup should happen, our guide on{' '}
              <Link
                to="/blog/how-often-detail-car-hawaii"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                how often to detail your car in Hawai&apos;i
              </Link>{' '}
              breaks down the schedule by how you use and park the car.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Quick Answers
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">Can I just use a shop vacuum?</p>
                <p className="text-foreground-400">
                  For light surface sand, yes — a shop vacuum with a crevice tool will get most of it. What it will not
                  do is pull sand out of the deeper fibers, so you still need the brush and squeegee passes, and it will
                  not address the salt. For a heavily sanded carpet or a large SUV, extraction is the difference.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">Does sand damage car seats?</p>
                <p className="text-foreground-400">
                  The sand itself does not eat fabric, but trapped grit acts like an abrasive against the fibers and any
                  leather it sits on, and salt carried in with it holds moisture in the seat seams. Left long enough,
                  that shows up as wear and odor long before the seat looks dirty.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">How long does an interior detail take?</p>
                <p className="text-foreground-400">
                  A full interior and exterior detail typically runs three to five hours. A fully sanded interior on a
                  large SUV sits at the longer end of that, since much of the time is dry vacuuming, brushing, and
                  extraction rather than a single pass.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Is a beach-day clean different from a full interior detail?
                </p>
                <p className="text-foreground-400">
                  Yes. A beach-day clean targets sand and salt in the carpet, mats, seams, and trunk. A full interior
                  detail covers those and also the seats, plastics, console, glass, and door jambs. If the sand has
                  been there a while, the full detail is usually the better call.
                </p>
              </div>
            </div>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Short Version
            </h2>
            <p>
              Dry first, moisture last. Vacuum before you wet anything, hit the seams and rails with a crevice tool,
              loosen with a brush, gather with a squeegee, then extract only what is left — and do a second pass once it
              dries. If the sand has made it into the seat tracks or the salt smell has settled in, that is the point to
              hand it to someone with an extractor.
            </p>
            <p>
              Pacific Mobile Detailing serves the whole island of O&apos;ahu from a self-contained mobile rig. To get an
              interior detail booked,{' '}
              <Link
                to="/booking"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                book online
              </Link>{' '}
              or text{' '}
              <a
                href="tel:+16576784161"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                (657) 678-4161
              </a>
              . Booking is online or by text, with confirmation typically within the hour during business hours, and you
              can also reach us at{' '}
              <a
                href="mailto:pacificmobiledetailer@gmail.com"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                pacificmobiledetailer@gmail.com
              </a>
              .
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Sand in the Seams and Salt in the Carpet?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring a fully self-contained interior detailing setup to your home or workplace anywhere on O&apos;ahu.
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