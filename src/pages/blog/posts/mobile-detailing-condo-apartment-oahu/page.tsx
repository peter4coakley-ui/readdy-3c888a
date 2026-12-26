import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo, absoluteUrl } from '@/hooks/useSeo';

const POST = {
  title: "Mobile Car Detailing at an O'ahu Condo or Apartment: How It Works",
  seoTitle: "Mobile Car Detailing at Your O'ahu Condo: How It Works",
  description:
    "No hose, no power outlet, no shop visit. What mobile detailing needs at an O'ahu condo or apartment, what to tell us when booking, and how the day runs.",
  category: 'Detailing Insights',
  dateLabel: 'Dec 17, 2026',
  datePublished: '2026-12-17',
  dateModified: '2026-12-17',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Professional%20mobile%20detailer%20rinsing%20a%20glossy%20dark%20SUV%20with%20a%20foam%20cannon%20in%20a%20tropical%20Oahu%20driveway%20at%20golden%20hour%20with%20palm%20silhouettes%20and%20teal%20orange%20sky%20reflections%20on%20wet%20paint%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=1600&height=900&seq=blog-cost-hawaii-thumb&orientation=landscape',
};

const CANONICAL = absoluteUrl('/blog/mobile-detailing-condo-apartment-oahu');

export default function MobileDetailingCondoApartmentOahu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/mobile-detailing-condo-apartment-oahu',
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
      headline: "Mobile Car Detailing at an O'ahu Condo or Apartment: How It Works",
      description:
        "No hose, no power outlet, no shop visit. What mobile detailing needs at an O'ahu condo or apartment, what to tell us when booking, and how the day runs.",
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
              Mobile Car Detailing at an O&apos;ahu Condo or Apartment: How It Works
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
                Mobile car detailing at an O&apos;ahu condo or apartment works because the rig is fully self-contained.
                It carries its own water tank, generator, extraction system, professional tools and lighting, so you do
                not need a hose, an outdoor outlet or a nearby spigot — nothing is supplied from your unit or the
                building. The only thing the crew needs on site is a safe place to park and enough room to work around
                the vehicle.
              </strong>{' '}
              That is the whole requirement. No shop visit, no dropping the car off, no borrowing a neighbor&apos;s
              driveway.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What the Mobile Rig Actually Carries
            </h2>
            <p>
              It helps to know what arrives, because it explains why a condo lot is not a problem. The setup brings its
              own water tank and generator, an extraction system for interior work, and the tools and lighting needed to
              do the job by hand. Everything is hand-finished with no tunnel brushes, using eco-friendly pH-neutral
              products and water reclamation — so used water is captured and carried away rather than left running into
              the lot.
            </p>
            <p>
              In plain terms: your building does not need to provide a wash bay, a hose bib, a power drop or a drain.
              The van is the wash bay. That is the single biggest reason apartment and condo residents can book without
              changing anything about where they live.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What &ldquo;A Safe Place to Park&rdquo; Means in Practice
            </h2>
            <p>
              This phrase does most of the work, so let&apos;s be concrete about it. A workable spot is somewhere the
              vehicle can sit legally and safely while someone walks around it with tools:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">A marked stall you are allowed to use</strong> — assigned,
                  guest or visitor parking, depending on your building.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Room to open the doors fully</strong> — the detailer needs to
                  get into the interior and reach the door jambs, not squeeze past a pillar.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">A driveway or a surface lot</strong> where the van can park
                  near the car and lay out equipment without blocking a fire lane or a through-route.
                </span>
              </li>
            </ul>
            <p>
              What it is not: a spot that traps the car against a wall on the driver&apos;s side, a tight tandem space
              with two other vehicles hemming it in, or a location where the van itself cannot stop. Those are not
              automatic deal-breakers, but they change what is possible and how the day is planned.
            </p>

            <h3 className="font-oswald font-semibold text-xl md:text-2xl text-foreground-100 pt-4">
              Describe the Parking Layout When You Book
            </h3>
            <p>
              This is the most useful thing you can do. Instead of assuming your stall will or will not work, tell the
              crew what it looks like: which level, whether it is covered, whether it is a single stall with a wall
              beside it, how much room is left around the car, and whether the van can pull up close. A short
              description at booking prevents a surprise on arrival and lets the crew plan the right approach.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What to Confirm With Your Building First
            </h2>
            <p>
              Building rules vary widely across O&apos;ahu, and the team does not set them — your building does. A quick
              check with your building manager or landlord before the day saves friction:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>Whether a service vehicle can park on site, and where guest or vendor parking sits.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>Whether any exterior work is allowed in a shared garage or lot during the day.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>Any guest registration, gate code or keypad entry the crew will need to get in.</span>
              </li>
              <li className="flex gap-3">
                <i className="ri-question-line w-5 h-5 flex items-center justify-center text-accent-400 flex-shrink-0 mt-1"></i>
                <span>Whether there is a height limit for the van if the lot is covered.</span>
              </li>
            </ul>
            <p>
              We will not guess at your building&apos;s policies, and we do not assume them. If something is unclear,
              raise it at booking and mention what you already know — that is faster than finding out on the morning of
              the appointment.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How the Day Actually Runs
            </h2>
            <p>
              Book online or by text and appointments are typically confirmed within the hour during business hours. On
              the day, the van arrives with its own water, power, extraction and lighting. The detailer sets up beside
              the car and works by hand through the service you booked, then does a final walk-around with you before
              packing up. Every detail is backed by a satisfaction guarantee — if you are not thrilled with the result,
              they make it right.
            </p>
            <p>
              For how long to leave the car: an express exterior hand wash takes about 45 minutes. A full interior and
              exterior detail typically runs three to five hours. So the honest answer is that it depends entirely on
              what you booked — a quick wash is an errand, a full detail is most of a day.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Works in a Parking Structure vs. What Needs More Room
            </h2>
            <p>
              Most maintenance work is fine in a structure as long as there is room around the car: an interior detail,
              a full interior and exterior detail, and the usual add-ons are all done by hand with the equipment the van
              carries. The work that needs more breathing room is the heavier end — paint correction and ceramic coating
              packages can take one to two days and, per the business&apos;s own note, may require garage space.
            </p>
            <p>
              That is worth knowing before you plan around a tight covered stall. If you are booking one of those longer
              services inside a condo parking structure, raise it when you book so the setup and space can be worked out
              properly rather than discovered on the day.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              No Workable Space at Your Building? Here Are the Options
            </h2>
            <p>
              Plenty of condo residents simply do not have a lot that suits. That does not rule out mobile detailing —
              it just changes the address. Book at a workplace lot where a vehicle can sit for the day, at a family
              member&apos;s driveway, or at another location you can legally leave the car. The setup travels; it is not
              tied to your home address.
            </p>
            <p>
              The team serves the entire island of O&apos;ahu, from Waianae to Waimanalo and the North Shore to Hawaii
              Kai. Travel fees may apply for locations outside the Honolulu metro area, and those are confirmed upfront
              before anything is booked.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What to Tell Us When You Book
            </h2>
            <p>
              A short checklist covers almost everything and keeps the day smooth:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">The vehicle</strong> — make, model and size, since larger
                  vehicles are priced and planned by size.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">The parking level or stall</strong> — covered or open, how
                  much room is around the car, and whether the van can get close.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Gate or entry instructions</strong> — codes, guest
                  registration, or who to ask for at the desk.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Any deadline</strong> — if you need the car back by a certain
                  time, say so up front so the service fits the window.
                </span>
              </li>
            </ul>
            <p>
              That is it. There is no utility to arrange, no water to provide and no outlet to find. The prep on your
              side is a parking spot description and a clear schedule — the rest travels in the van.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Quick Answers
            </h2>
            <div className="space-y-5">
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Do I need to be there for the whole detail?
                </h3>
                <p>
                  You do not need to stand over the work. The one part that involves you is the final walk-around
                  together before the crew packs up, so plan to be available near the end of the booked window.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  Can a full detail be finished in an afternoon?
                </h3>
                <p>
                  A full interior and exterior detail typically runs three to five hours, so whether it fits an
                  afternoon depends on the start time and the size and condition of the vehicle. Mention your deadline
                  when booking and it can be planned around.
                </p>
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-lg text-foreground-100 mb-2">
                  My building has no usable lot. Can you work nearby instead?
                </h3>
                <p>
                  Often yes — the setup is mobile and not tied to your home address, so a workplace lot or another
                  location where the car can safely sit works. Describe the spot when booking and the crew will confirm
                  what is workable before the appointment.
                </p>
              </div>
            </div>

            <p className="pt-2">
              If you are weighing what to book, the{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                services page
              </Link>{' '}
              lays out every package and add-on, and the{' '}
              <Link
                to="/blog/mobile-car-detailing-cost-honolulu"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                cost guide
              </Link>{' '}
              and{' '}
              <Link
                to="/blog/mobile-car-detailing-vs-car-wash"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                detailing vs. car wash comparison
              </Link>{' '}
              help with the rest. For anything about the process, the{' '}
              <Link
                to="/faq"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                FAQ page
              </Link>{' '}
              is a good starting point.
            </p>
            <p>
              Ready to book? Choose a service online or text (657) 678-4161 — appointments are typically confirmed within
              the hour during business hours. If you are unsure whether your parking situation will work, describe it
              when you book and we will tell you straight.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Condo Parking, No Hose, No Problem
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring a fully self-contained setup — our own water, power and extraction — to homes, apartments and
              workplaces anywhere on O&apos;ahu. You only need a safe place to park.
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