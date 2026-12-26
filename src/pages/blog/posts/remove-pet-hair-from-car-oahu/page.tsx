import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo } from '@/hooks/useSeo';

const POST = {
  title: "How to Remove Pet Hair From Your Car (O'ahu Guide)",
  seoTitle: "How to Remove Pet Hair From Your Car (O'ahu Guide)",
  description:
    'A practical O\u2019ahu guide to removing pet hair from car seats and carpets — the right tools, the order that works, and when a mobile detail is worth it.',
  category: 'Interior Care',
  dateLabel: 'Nov 4, 2026',
  datePublished: '2026-11-04',
  dateModified: '2026-11-04',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20detailer%20in%20black%20gloves%20using%20a%20stiff%20rubber%20brush%20to%20lift%20embedded%20pet%20hair%20from%20a%20dark%20grey%20car%20seat%20and%20carpet%20with%20a%20vacuum%20crevice%20tool%20resting%20nearby%20inside%20a%20tropical%20Hawaii%20vehicle%20interior%20lit%20by%20warm%20afternoon%20light%20through%20the%20window%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20texture%20premium%20commercial%20aesthetic&width=800&height=500&seq=blog-pet-hair-oahu-thumb&orientation=landscape',
};

const CANONICAL = 'https://pacificmobiledetailing.com/blog/remove-pet-hair-from-car-oahu';

export default function RemovePetHairFromCarOahu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/remove-pet-hair-from-car-oahu',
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
              How to Remove Pet Hair From Your Car (O&apos;ahu Guide)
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
                Lift the hair loose first, then vacuum it — never the other way around.
              </strong>{' '}
              Pet hair wraps around carpet and upholstery fibers instead of sitting on top of them, so suction alone
              only clears the surface layer. The sequence that works is: gather the hair with a rubber brush or loop
              tool, vacuum with strong suction and a crevice tool, agitate the fibers again, extract with moisture only
              where it is needed, then repeat once it dries. Do it in that order and you spend less time chasing the
              same strands around the cabin.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Pet Hair Is a Different Problem Than Dirt or Sand
            </h2>
            <p>
              Sand sifts down between fibers and dirt mostly sits on the surface, but pet hair does both. Individual
              strands are long and slightly barbed, so they weave into the pile and wrap around the fibers rather than
              falling between them. A shop vacuum with a wide nozzle glides over the top, lifts what is loose, and
              leaves the rest anchored where it sits.
            </p>
            <p>
              There is a second reason it holds on. Pet hair carries oils and dander from the animal, and that film
              makes the strands cling to fabric and to each other. It is why a carpet that looks clean after a pass can
              look fuzzy again ten minutes later once it dries — the fibers relax and the anchored hair stands back up.
            </p>
            <p>
              On O&apos;ahu there is an extra layer to this. Beach sand and salt work into the same carpet, and hair
              trapped along with sand is much harder to pull out than hair alone. If your car sees both the beach and
              the dog, our guide on{' '}
              <Link
                to="/blog/how-to-get-sand-out-of-car-oahu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                getting beach sand out of your car
              </Link>{' '}
              is worth reading alongside this one.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Order That Actually Removes the Hair
            </h2>
            <p>
              Brushing before vacuuming is the single change that makes the biggest difference. Here is why, and how the
              full sequence runs.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              1. Gather the hair with a rubber brush or loop tool
            </h3>
            <p>
              A stiff rubber brush, a rubber-tipped pet hair tool, or a loop-style tool pulls strands up and rolls them
              into a clump. The friction catches the hair instead of pushing it deeper. Work in short strokes in one
              direction, and clear the tool every few passes so it keeps gripping.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              2. Vacuum with real suction and a crevice tool
            </h3>
            <p>
              Now the loose clumps come up easily. Use a crevice tool rather than a wide head — a wide head skims the
              surface, while the narrow tip concentrates suction at the base of the fibers where the hair sits. Move
              slowly. Speed is what leaves hair behind.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              3. Agitate again, then vacuum again
            </h3>
            <p>
              Once you have vacuumed, brush the same area a second time. The first pass loosens the top layer; the
              second pass releases what was sitting underneath. Alternating brush and vacuum two or three times over a
              bad seat is what separates a real clean from a cosmetic one.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              4. Extract only where moisture is needed
            </h3>
            <p>
              Hair that has worked into the fabric needs something to pull it out of the pile. A light application of
              cleaner worked in and pulled back out with an extractor lifts what vacuuming cannot, particularly on cloth
              seats and carpet. Keep it targeted and small — the goal is lifting hair out of the fibers, not soaking the
              padding.
            </p>

            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">
              5. Let it dry, then do one more pass
            </h3>
            <p>
              This is the step most people skip. As fabric dries, fibers relax and trapped strands surface again. Let
              the seat or carpet dry completely, then run the brush and vacuum one final time. That last pass is usually
              where the remaining hair finally comes out.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Tools Worth Using — and the Mistakes That Make It Worse
            </h2>
            <p>
              You do not need much. A rubber brush or loop tool, a vacuum with genuine suction and a crevice attachment,
              and a stiff-bristled brush handle most of it. A rubber squeegee works as a substitute for gathering hair
              off carpet in a pinch.
            </p>
            <p>The mistakes are what cost you the afternoon:</p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Wetting the hair first.</strong> Moisture mats pet hair down
                  into the fabric and turns a vacuum job into an extraction job you were not planning on.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Using a soft brush.</strong> A soft brush glides over the hair
                  instead of catching it. You need enough stiffness to grip the strands.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Dragging a shop-vac head back and forth.</strong> A wide head
                  moved quickly only picks up what was already loose. It creates the illusion of cleaning.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Letting it build up.</strong> Hair that has been pressed into
                  the carpet for months is bonded in place, and it takes extraction rather than a brush to get it out.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Digging with metal tools.</strong> A screwdriver or a metal
                  pick in a seat seam can catch the fabric or a wire. Use a plastic or rubber tool in tight gaps.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Where the Hair Actually Hides
            </h2>
            <p>
              The seats are the obvious part. The volume is usually somewhere else. When you clean, work through this
              list deliberately rather than vacuuming the visible cushion and calling it done:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>Seat rails and tracks, where hair collects in the grease and is nearly impossible to vacuum out.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>The gap under and behind the seats, and the space between the seat and the console.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>The trunk and cargo area, which is where most dogs actually ride.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>Headliner edges and the top of the door frames, where hair drifts and sticks.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>Door pockets, cupholders, and the seams of the seat base where hair works into the stitching.</span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Professional Pet Hair Removal Adds
            </h2>
            <p>
              Pet Hair Removal is a standalone add-on at Pacific Mobile Detailing, priced from $40, and it covers deep
              extraction of embedded pet hair from seats, carpets, and crevices. It exists as its own line item because
              the work is genuinely different from a normal vacuum — it is agitation and extraction repeated until the
              fibers stop releasing hair, not one pass with a nozzle.
            </p>
            <p>
              Most people pair it with an Interior Detail, which starts at $150 for a standard sedan and includes a full
              interior vacuum of seats, carpets, and trunk; a wipe-down of plastics, vinyl, and console; interior glass;
              door jambs; mats; and light stain spot treatment. Adding the pet hair work to that gives you the whole
              cabin handled rather than one problem area. Larger vehicles are priced by size, and the final price can
              vary with vehicle size and condition — condition-based pricing adds $20 to $50 for light buildup, $50 to
              $150 for moderate, and $150 or more for heavy buildup. That is quoted honestly before work starts, not
              after.
            </p>
            <p>
              You can see the full{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                service menu and add-on pricing
              </Link>{' '}
              if you want to compare packages before deciding.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Odors and Stains Are a Separate Problem
            </h2>
            <p>
              Removing the hair does not remove the smell, and it does not lift a stain the hair was sitting on top of.
              Those are two different jobs and both are worth pricing separately rather than assuming a deep vacuum
              handles them.
            </p>
            <p>
              Odor Removal is $60 and uses ozone treatment for smoke, pet, food, and mildew odors. Seat Stain Removal is
              $25 per seat. If the odor is severe — soaked into padding, coming back after previous cleanings, or
              accompanied by visible staining you cannot identify — have it assessed in person rather than booked as a
              standard add-on. Some smells come from below the carpet surface, and that changes what the job involves.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How Pacific Mobile Detailing Handles It
            </h2>
            <p>
              We are based in Honolulu (96815) and serve the whole island, from Wai&apos;anae to Waimanalo and the North
              Shore to Hawai&apos;i Kai. Travel outside the Honolulu metro may carry a fee, and it is explained upfront.
            </p>
            <p>
              The rig is fully self-contained — its own water, power, extraction, and lighting — so there is no shop
              visit and nothing for you to hook up. You provide a safe place to park and we handle the rest. Everything
              is hand-finished rather than run through tunnel brushes, and we use eco-friendly pH-neutral products with
              water reclamation.
            </p>
            <p>
              The process is straightforward: book online or by text, the rig arrives with water, power, and tools, the
              detailer works by hand through the interior, and then you do a final walk-around together before we pack
              up. Booking is confirmed within the hour during business hours. Every detail carries a satisfaction
              guarantee — if you are not thrilled with the result, we make it right.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Keeping It Manageable Between Details
            </h2>
            <p>
              These are habits, not guarantees — a shedding dog will still leave hair in the car. But they cut down how
              quickly it builds into a problem:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Use a seat cover or a dedicated towel</strong> on the seat your
                  pet rides on. It catches most of the hair at the layer you can pull out and wash.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Brush the pet before the ride,</strong> not after. Loose
                  shedding coat goes onto the brush instead of into the carpet.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Keep a rubber brush in the car</strong> and do a quick dry pass
                  weekly. Two minutes of gathering beats an hour of extraction later.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Keep the pet groomed and the coat healthy.</strong> Less loose
                  hair on the animal means less hair in the seams.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Vacuum the trunk too,</strong> especially if your dog rides
                  there. It is the most overlooked spot in the car.
                </span>
              </li>
            </ul>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Quick Answers
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Will a regular vacuum get pet hair out of car seats?
                </p>
                <p className="text-foreground-400">
                  Only the loose layer. A household or shop vacuum clears surface hair fine, but strands woven into cloth
                  seats and carpet need to be gathered with a rubber brush first and then pulled out, often with a light
                  extraction pass. Without the brush step, the same hair reappears once the fabric dries.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">Do I need an extraction machine?</p>
                <p className="text-foreground-400">
                  Not always. Light hair on leather or vinyl wipes and vacuums out. Cloth seats and carpet with embedded
                  hair are where extraction earns its place, because moisture and suction together lift what a dry
                  vacuum cannot reach.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Does pet hair removal come with an Interior Detail?
                </p>
                <p className="text-foreground-400">
                  It is a separate add-on priced from $40, not an inclusion. The Interior Detail from $150 covers a full
                  interior vacuum, plastics and console, interior glass, door jambs, mats, and light stain spot
                  treatment — the pet hair work is quoted on top of that so you know exactly what you are paying for.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">
                  Will the smell go away once the hair is gone?
                </p>
                <p className="text-foreground-400">
                  Not necessarily. Hair removal and odor are separate problems. Odor Removal is $60 and uses ozone
                  treatment for pet, smoke, food, and mildew odors. If the smell keeps returning after cleaning, ask for
                  it to be assessed before booking.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground-100 mb-1">How long does it take?</p>
                <p className="text-foreground-400">
                  A full interior and exterior detail typically runs three to five hours, and a heavily haired interior
                  sits at the longer end because much of that time is repeated brushing, vacuuming, and extraction rather
                  than one pass.
                </p>
              </div>
            </div>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Short Version
            </h2>
            <p>
              Gather before you vacuum, vacuum with a crevice tool instead of a wide head, alternate brush and vacuum a
              couple of times, extract only where hair is truly embedded, and do a final pass after it dries. Keep it
              dry, work the seams and rails, and do not forget the trunk.
            </p>
            <p>
              If the hair is packed into the seat tracks, if a large dog has been riding in the cargo area for months, or
              if there is a smell that keeps coming back, that is the point where the extraction gear is worth it.
              Pacific Mobile Detailing brings a self-contained rig to your home or workplace anywhere on O&apos;ahu —{' '}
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
              . You can also reach us at{' '}
              <a
                href="mailto:pacificmobiledetailer@gmail.com"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                pacificmobiledetailer@gmail.com
              </a>
              , or read the{' '}
              <Link
                to="/faq"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                frequently asked questions
              </Link>{' '}
              for details on how pricing and scheduling work.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Pet Hair Woven Into the Seats and Carpet?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring a fully self-contained interior detailing setup to your home or workplace anywhere on O&apos;ahu,
              with pet hair removal available from $40.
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