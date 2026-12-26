import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo } from '@/hooks/useSeo';

const POST = {
  title: 'Why Headlights Turn Yellow (and How Restoration Fixes It)',
  seoTitle: 'Why Headlights Turn Yellow (and How Restoration Fixes It)',
  description:
    "O'ahu sun and salt air turn plastic headlights yellow and cloudy. Why it happens, what restoration removes and reseals, and when replacement makes more sense.",
  category: 'Car Care',
  dateLabel: 'Nov 11, 2026',
  datePublished: '2026-11-11',
  dateModified: '2026-11-11',
  readTime: '7 min read',
  author: 'Pacific Mobile Detailing',
  heroImage:
    'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20detailer%20in%20black%20gloves%20machine%20polishing%20a%20cloudy%20yellowed%20plastic%20car%20headlight%20back%20to%20clear%20gloss%20on%20a%20dark%20grey%20SUV%20hood%20in%20a%20tropical%20Hawaii%20driveway%20with%20palm%20shadows%20and%20warm%20late%20afternoon%20sunlight%20high%20contrast%20cinematic%20dark%20moody%20automotive%20detailing%20photography%20crisp%20reflections%20premium%20commercial%20aesthetic&width=800&height=500&seq=blog-headlight-restoration-oahu-thumb&orientation=landscape',
};

const CANONICAL = 'https://pacificmobiledetailing.com/blog/headlight-restoration-oahu';

export default function HeadlightRestorationOahu() {
  useSeo({
    title: POST.seoTitle,
    description: POST.description,
    path: '/blog/headlight-restoration-oahu',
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
              Why Headlights Turn Yellow (and How Restoration Fixes It)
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
                Plastic headlight lenses yellow because UV, heat and salt air break down the thin UV clear coat the
                factory sprays over them.
              </strong>{' '}
              Once that layer fails, the bare polycarbonate underneath oxidizes, dries out and turns hazy. Restoration
              removes the dead, oxidized layer and reseals the lens so the plastic is protected again. Replacement is the
              better call when the lens is cracked, holding moisture inside, or damaged far beyond the surface — because
              polishing cannot fix a broken housing.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Is Actually Happening to the Plastic
            </h2>
            <p>
              Headlights are not glass any more. Modern lenses are polycarbonate — light, tough, and easy to shape, but
              not naturally UV stable. So manufacturers coat them with a thin hard clear layer that blocks ultraviolet
              light and keeps the plastic sealed.
            </p>
            <p>
              That coating is the part that fails first. It is measured in microns, and it erodes under sun, heat and
              airborne salt. As it thins, UV reaches the polycarbonate, which starts to oxidize — the surface chalks,
              goes slightly yellow, then progressively more opaque. The yellowing is not dirt sitting on the lens. It is
              the plastic itself changing at the surface, which is why washing and wiping never brings it back.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why It Happens Faster in Hawai&apos;i
            </h2>
            <p>
              Three things on O&apos;ahu accelerate the exact process described above, and they stack on top of each
              other.
            </p>
            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">UV load</h3>
            <p>
              Year-round intense sun, with the car parked outside most of the day, means the lens gets a UV dose that
              most mainland cars only see seasonally. Every hour in the sun is an hour spent eroding that factory
              coating.
            </p>
            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">Salt air</h3>
            <p>
              Coastal air carries salt mist that settles on the lens and, combined with heat, works at the coating. Cars
              that park near the water or drive the coast regularly tend to show it earlier than cars kept inland in a
              garage.
            </p>
            <h3 className="font-oswald font-semibold text-xl text-foreground-100 pt-4">Heat and humidity</h3>
            <p>
              A parked car in the sun bakes its own front end. Repeated heat cycling stresses the coating and the plastic
              under it, and humidity gives the surface moisture to react with. This is also why an older car kept outside
              on the island often has hazier lights than a newer one parked indoors.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why Cloudy Headlights Are More Than a Looks Problem
            </h2>
            <p>
              A hazy lens scatters light instead of projecting it. The practical effect is less usable light down the
              road and a softer, wider beam edge — the amount of light reaching the road drops even though the bulb has
              not changed.
            </p>
            <p>
              There is a second effect that drivers notice without connecting it: glare. Scattered light goes
              everywhere, including toward oncoming traffic, so a cloudy lens can look bright and unfocused at the same
              time. Add the fact that yellowed lenses make an otherwise well-kept car look older than it is, and
              restoration stops being cosmetic. If you are already thinking about how the front end reads, our guide to{' '}
              <Link
                to="/blog/what-is-paint-correction"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                what paint correction does for clear coat
              </Link>{' '}
              covers the same principle on painted panels.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              What Headlight Restoration Actually Involves
            </h2>
            <p>
              Restoration is a staged sanding and polishing process, not a wipe-on product. The sequence matters more
              than any single step.
            </p>
            <ol className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Clean and mask.</strong> The lens is cleaned and the surrounding
                  paint and trim are taped off, so sanding and polish stay on the lens only.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Sand off the dead layer.</strong> Progressive grits work down
                  through the failed coating and oxidized plastic. This is the step that actually removes the yellow —
                  skipping straight to polish only shines the dead layer instead of removing it.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Refine the surface.</strong> Finer passes remove the sanding
                  marks so the lens comes back clear rather than just less yellow.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Polish to clarity.</strong> Machine polishing brings back the
                  gloss and the sharp cut-off edge in the beam pattern.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Reseal the lens.</strong> The final and most important step.
                  Sanding removes the factory UV coating, so the lens is left unprotected until a new sealant is applied.
                  Without that seal, it will start yellowing again, and faster than before.
                </span>
              </li>
            </ol>
            <p>
              That last point is the most common mistake on DIY kits. A lens that looks great in week one and hazy again
              in a few months almost always went unsealed, or was sealed with something that did not hold up to sun and
              salt.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              When Restoration Will Not Work
            </h2>
            <p>
              Restoration works on surface condition. It does not repair structure, and it cannot reverse damage that
              happened inside the housing. These are the cases where it is the wrong tool:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Cracks or chips in the lens.</strong> A crack lets moisture in
                  and will not polish out. Cracks also tend to spread.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Moisture or condensation inside the housing.</strong> Fog that
                  appears on the inside means the seal behind the lens has failed. Polishing the outside does nothing
                  about it.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Deep internal hazing or a scorched reflector.</strong> If the
                  damage is behind the lens surface, there is no layer to remove.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-close-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Physical damage to the housing or mounts.</strong> That is a
                  replacement part, not a detailing job.
                </span>
              </li>
            </ul>
            <p>
              When we look at a car at Pacific Mobile Detailing and see any of the above, we say so rather than take the
              job — restoring a cracked or water-filled lens just means it looks slightly better while still being
              broken.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Restoration vs Replacement: How to Decide
            </h2>
            <p>
              The honest rule of thumb: if the problem is on the outside and the housing is intact, restoration is the
              cost-effective answer and it keeps the original factory part on the car. If the lens is cracked, the
              housing is taking on water, or the internal reflector is damaged, replacement is the only real fix.
            </p>
            <p>
              There is a middle case worth thinking about. A lens that has already been restored once and hazed again
              quickly usually has very little material left to sand, so each subsequent round gets thinner. At that point
              comparing the price of another restoration against a replacement pair is the sensible move rather than
              polishing a lens that is running out of thickness.
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              How to Slow It Down After the Job
            </h2>
            <p>
              Restoration buys back the clarity; the maintenance is what keeps it. Practical habits:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Park facing away from the afternoon sun</strong> where you
                  can, or under cover. Shade is the single biggest factor in how long a resealed lens lasts here.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Rinse the salt off</strong> when you wash. Coastal cars collect
                  salt on the front end constantly, and rinsing it off is cheap insurance.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Wash with pH-neutral soap</strong> rather than aggressive
                  cleaners, and avoid dry-wiping grit across the lens.
                </span>
              </li>
              <li className="flex gap-3">
                <i className="ri-check-line w-5 h-5 flex items-center justify-center text-primary-400 flex-shrink-0 mt-1"></i>
                <span>
                  <strong className="text-foreground-100">Keep a protectant on the lens</strong> as part of your normal
                  wash routine. It is a maintenance layer on top of the reseal, not a substitute for it.
                </span>
              </li>
            </ul>
            <p>
              The same logic applies to the rest of the exterior. If salt air is already eating your headlights, it is
              doing the same to your paint — which is the argument laid out in{' '}
              <Link
                to="/blog/is-ceramic-coating-worth-it"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                whether ceramic coating is worth it in Hawai&apos;i
              </Link>
              .
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              Why This Works Well as a Mobile Add-On
            </h2>
            <p>
              Headlight restoration is a good fit for a mobile service because it needs no lift, no shop bay and no
              draining of the car. It is done in place at the front of the vehicle with hand tools and a machine polisher.
            </p>
            <p>
              At Pacific Mobile Detailing it is offered as an add-on, so it can be added to an existing appointment
              rather than booked as a separate trip. If we are already at your home or workplace doing a wash or a full
              detail, the lights can be restored in the same visit — which also means the lens gets sealed while the rest
              of the car is being finished, not weeks later.
            </p>
            <p>
              Our rig is fully self-contained with its own water tank, generator, extraction system and lighting, so
              nothing needs to be supplied at your end. We work at homes, apartments and workplaces across O&apos;ahu,
              and we use eco-friendly pH-neutral products with water reclamation. You can see the full add-on list on the{' '}
              <Link
                to="/services"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                services and pricing page
              </Link>
              .
            </p>

            <h2 className="font-oswald font-semibold text-2xl md:text-3xl text-foreground-50 pt-6">
              The Short Version
            </h2>
            <p>
              The yellow is oxidized plastic under a failed UV coating, not dirt. Restoration sands that dead layer off,
              polishes the lens clear, then reseals it — and the reseal is the part that makes it last. If the lens is
              cracked or holding water inside, replacement is the honest answer instead.
            </p>
            <p>
              If your headlights are cloudy and you want an opinion rather than a sales pitch, we can tell you within a
              minute of looking whether restoration will work on your car or whether it is a replacement job. Pacific
              Mobile Detailing covers all of O&apos;ahu, from Wai&apos;anae to Waimanalo and the North Shore to
              Hawai&apos;i Kai, with travel fees outside the Honolulu metro explained upfront.{' '}
              <Link
                to="/booking"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                Book online
              </Link>{' '}
              or text{' '}
              <a
                href="tel:+16576784161"
                className="text-primary-400 hover:text-primary-300 underline underline-offset-4 cursor-pointer"
              >
                (657) 678-4161
              </a>{' '}
              for a quote — most appointments are confirmed within the hour during business hours. You can also reach us
              at{' '}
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
              Cloudy Headlights on Your Car?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring a fully self-contained detailing setup to your home or workplace anywhere on O&apos;ahu, and
              headlight restoration can be added to an existing wash or full detail.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-3 bg-accent-500 text-background-950 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
              >
                Book an Appointment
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