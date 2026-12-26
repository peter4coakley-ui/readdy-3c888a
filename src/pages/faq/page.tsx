import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useSeo } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'How much does mobile car detailing cost in Honolulu?',
    answer:
      "Pricing depends on vehicle size, condition, and the service you choose. An interior detail starts at $150 and a full detail starts at $199 for a standard sedan. Paint correction starts around $350, and ceramic coating ranges from $600–$1,500. We give you a clear, upfront quote before any work begins, so there are never surprise fees.",
  },
  {
    question: 'How long does a detail take?',
    answer:
      'A hand wash usually takes 45–60 minutes, a full interior detail two to four hours, and paint correction or ceramic coating a half-day to a full day. Exact timing depends on your vehicle\u2019s size and how much buildup needs attention. We work on-site at your home or workplace, so you can go about your day while we handle the rest.',
  },
  {
    question: 'Do I need to be home during my detail?',
    answer:
      "No. As long as we can safely access your vehicle and a water or power source (or we bring our own), you don't need to be present. Many customers in Honolulu, Kailua, and Kaneohe simply carry on with work while we detail their car in the driveway. We'll text or call you when we're wrapping up.",
  },
  {
    question: "What's included in interior detailing?",
    answer:
      'A full interior detail covers deep vacuuming, steam or shampoo extraction of carpets and seats, plus cleaning of the dash, door panels, vents, console, and glass. We also condition leather and remove pet hair, sand, and stains — a big deal here in Hawaii. It leaves your cabin fresh, protected, and ready for daily driving.',
  },
  {
    question: "What's included in exterior detailing?",
    answer:
      "Exterior detailing goes beyond a wash. We safely hand-wash with the two-bucket method, clean wheels and tires, remove bonded contaminants with a clay treatment, and apply protection like wax or ceramic coating. Optional paint correction removes swirls and oxidation. The goal is a glossy, protected finish that holds up against O'ahu's salt air and strong sun.",
  },
  {
    question: 'How often should I detail my car in Hawaii?',
    answer:
      "Because of Hawaii's salt air, intense UV, and volcanic dust, we recommend a maintenance wash every two to four weeks, a full interior detail every three to six months, and paint protection once or twice a year. Regular care removes contaminants before they embed and keeps your vehicle looking and protecting like new.",
  },
  {
    question: 'Do you travel to my location?',
    answer:
      "Yes — that's the whole point of mobile detailing. We travel to homes, apartments, and workplaces across O'ahu, including Honolulu, Kailua, Kaneohe, Pearl City, and surrounding areas. There's no storefront to visit and no waiting in line; we bring our self-contained setup directly to your driveway.",
  },
  {
    question: 'Ceramic coating vs wax — what\u2019s the difference?',
    answer:
      "Wax is a temporary, affordable layer of gloss that typically lasts a few months. Ceramic coating is a harder, semi-permanent liquid polymer that bonds to your paint and lasts years, offering stronger UV, chemical, and water-beading protection. It costs more upfront but delivers far better long-term protection against Hawaii's harsh climate.",
  },
  {
    question: 'How do I book a detail?',
    answer:
      "Booking is easy — use our online booking page to pick a service, choose a date and time, and enter your vehicle details. You'll receive a confirmation right away. Prefer to talk first? Call or message us and we'll help you select the right package for your car.",
  },
  {
    question: "What areas do you serve on O'ahu?",
    answer:
      "We proudly serve the entire island of O'ahu, from Honolulu and Pearl City to Kailua and Kaneohe and everywhere in between. If you're within reach of the island's main roads, chances are we can get to you. Not sure you're covered? Just reach out and we'll confirm.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useSeo({
    title: "Car Detailing FAQs | Pacific Mobile Detailing Honolulu, O'ahu HI",
    description:
      "Get answers to common mobile car detailing questions in Honolulu and O'ahu — cost, timing, what's included, and how to book. Book your detail today.",
    path: '/faq',
    keywords: "car detailing FAQ Honolulu, mobile detailing questions Oahu, detailing cost questions, how often to detail car Hawaii",
  });

  useJsonLd(
    'faq',
    graph([
      webPageNode({
        path: '/faq',
        type: 'WebPage',
        name: 'Car Detailing FAQs',
        description:
          'Answers to the questions O’ahu drivers ask most about mobile detailing — cost, timing, what is included, service area and how to book.',
      }),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
      ]),
    ]),
  );

  useEffect(() => {
    const scriptId = 'faqpage-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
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
        {/* Header */}
        <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 bg-background-950 overflow-hidden">
          <div
            className="absolute inset-0 bg-center bg-cover opacity-30"
            style={{
              backgroundImage:
                'url(https://readdy.ai/api/search-image?query=Dark%20moody%20close%20up%20of%20a%20glossy%20dark%20car%20hood%20being%20hand%20polished%20with%20a%20microfiber%20cloth%20under%20soft%20teal%20and%20orange%20studio%20lighting%20cinematic%20automotive%20detailing%20premium%20commercial%20aesthetic%20crisp%20paint%20reflections&width=1600&height=700&seq=faq-header&orientation=landscape)',
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background-950/70 via-background-950/55 to-background-950" aria-hidden="true" />

          <div className="relative z-10 max-w-[860px] mx-auto px-8 md:px-16">
            <span className="inline-block font-oswald text-[11px] tracking-[0.4em] uppercase text-primary-400 mb-5">
              Answers You Can Trust
            </span>
            <h1 className="font-oswald font-bold text-4xl md:text-6xl lg:text-7xl text-foreground-100 tracking-[0.04em] uppercase leading-[0.95]">
              Car Detailing FAQs
            </h1>
            <p className="mt-6 max-w-2xl text-foreground-300 text-[14px] md:text-[15px] leading-relaxed tracking-wide">
              Everything Honolulu and O&apos;ahu drivers ask us about mobile detailing — cost,
              timing, what&apos;s included, and how to book. If you don&apos;t see your question
              here, just reach out and we&apos;ll help.
            </p>
          </div>
        </section>

        {/* FAQ list */}
        <section className="max-w-[860px] mx-auto px-8 md:px-16 py-14 md:py-20">
          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-background-900/60 border border-background-800/50 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 px-6 md:px-8 py-5 text-left cursor-pointer group"
                  >
                    <span className="font-oswald font-medium text-[15px] md:text-[16px] tracking-[0.02em] text-foreground-100 group-hover:text-primary-300 transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-foreground-500/30 transition-all duration-300 ${
                        isOpen ? 'bg-accent-500 border-accent-500 text-background-950 rotate-45' : 'text-foreground-300'
                      }`}
                    >
                      <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 md:px-8 pb-6 text-foreground-400 text-[14px] md:text-[15px] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Related reading */}
          <div className="mt-14">
            <h2 className="font-oswald font-semibold text-xl md:text-2xl text-foreground-50 mb-5">
              Related Reading
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/blog/mobile-car-detailing-cost-honolulu"
                className="inline-flex items-center gap-2 px-5 py-3 border border-background-700/40 text-foreground-300 text-[12px] font-oswald tracking-[0.15em] uppercase rounded-md hover:border-primary-400 hover:text-primary-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-article-line w-4 h-4 flex items-center justify-center"></i>
                Mobile Detailing Cost Guide
              </Link>
              <Link
                to="/blog/interior-car-detailing-cost-honolulu"
                className="inline-flex items-center gap-2 px-5 py-3 border border-background-700/40 text-foreground-300 text-[12px] font-oswald tracking-[0.15em] uppercase rounded-md hover:border-primary-400 hover:text-primary-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-article-line w-4 h-4 flex items-center justify-center"></i>
                Interior Detailing Cost Guide
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-3 border border-background-700/40 text-foreground-300 text-[12px] font-oswald tracking-[0.15em] uppercase rounded-md hover:border-primary-400 hover:text-primary-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-home-line w-4 h-4 flex items-center justify-center"></i>
                Home
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 md:p-10 bg-background-900/60 border border-background-800/50 rounded-lg text-center">
            <h2 className="font-oswald font-semibold text-2xl text-foreground-50 mb-3">
              Still Have Questions?
            </h2>
            <p className="text-foreground-400 text-[14px] max-w-xl mx-auto mb-6">
              We bring the studio to your driveway anywhere on O&apos;ahu. Book online or reach out
              directly and we&apos;ll point you to the right service.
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
                to="/contact"
                className="inline-flex items-center gap-3 border border-foreground-400/40 text-foreground-100 px-8 py-4 text-[12px] font-oswald tracking-[0.25em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}