import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHeader from '@/components/feature/PageHeader';
import WhatCeramicDoes from './components/WhatCeramicDoes';
import WhyHawaiiCeramic from './components/WhyHawaiiCeramic';
import PrepSection from './components/PrepSection';
import MobileCoatingProcess from './components/MobileCoatingProcess';
import WhenNotSection from './components/WhenNotSection';
import CoatingVsSealant from './components/CoatingVsSealant';
import CareSection from './components/CareSection';
import CeramicFaq, { CERAMIC_FAQS } from './components/CeramicFaq';
import { SITE_NAME, SITE_URL, absoluteUrl, useSeo } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/d80d1f61-05fe-4969-bdc5-7028410fdc66_compressed_IMG_1718.webp';

const PAGE_PATH = '/ceramic-coating-oahu';

export default function CeramicCoatingOahuPage() {
  useSeo({
    title: "Ceramic Coating on Oʻahu, Hawaiʻi | Pacific Mobile Detailing",
    description:
      'Mobile ceramic coating on Oʻahu, Hawaiʻi. Salt-air and UV protection for your paint, applied at your home or workplace with our self-contained mobile setup. Book with Pacific Mobile Detailing.',
    path: PAGE_PATH,
    keywords:
      'ceramic coating Oahu, mobile ceramic coating Honolulu, ceramic coating Hawaii, paint protection Oahu, paint correction and ceramic coating',
    ogImage: HERO_IMAGE,
  });

  useJsonLd(
    'ceramic-coating-landing',
    graph([
      webPageNode({
        path: PAGE_PATH,
        type: 'WebPage',
        name: 'Ceramic Coating on Oʻahu',
        description:
          'Mobile ceramic coating on Oʻahu — what a coating does and does not do, why salt air and UV matter here, paint correction before coating, and how the mobile process works.',
      }),
      {
        '@type': 'Service',
        '@id': `${absoluteUrl(PAGE_PATH)}#service`,
        name: 'Mobile Ceramic Coating on Oʻahu',
        serviceType: 'Mobile ceramic coating and paint correction',
        description:
          'Ceramic coating applied at your home, apartment or workplace anywhere on Oʻahu, using a fully self-contained mobile setup. Preparation includes washing, decontamination and paint correction before the coating is applied.',
        url: absoluteUrl(PAGE_PATH),
        provider: {
          '@type': 'AutomotiveBusiness',
          '@id': `${SITE_URL}/#business`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Oʻahu, Hawaii' },
          { '@type': 'Place', name: 'Honolulu, Oʻahu, Hawaii' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${absoluteUrl(PAGE_PATH)}#faq`,
        mainEntity: CERAMIC_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Ceramic Coating on Oʻahu', path: PAGE_PATH },
      ]),
    ]),
  );

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Paint Protection · Oʻahu"
          title="Ceramic Coating on Oʻahu"
          subtitle="A ceramic coating is a liquid polymer that cures into a thin, semi-permanent layer bonded to your clear coat, so water beads and rolls off and contaminants have a harder time bonding. In Hawaiʻi that matters, because salt air, intense UV and mineral-heavy rain have less direct contact with your paint — it stays glossier and washes faster. Pacific Mobile Detailing applies ceramic coating at your home or workplace anywhere on Oʻahu, with a fully self-contained setup that carries its own water and power."
          current="Ceramic Coating"
          image={HERO_IMAGE}
        />

        {/* Quick facts + primary CTA */}
        <section className="bg-background-100 border-b border-background-200">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 flex items-center justify-center bg-primary-100 text-primary-600 shrink-0">
                  <i className="ri-home-4-line text-base w-4 h-4 flex items-center justify-center"></i>
                </span>
                <span className="text-[12.5px] leading-[1.5] text-foreground-700">Applied at your home or workplace</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 flex items-center justify-center bg-primary-100 text-primary-600 shrink-0">
                  <i className="ri-file-list-3-line text-base w-4 h-4 flex items-center justify-center"></i>
                </span>
                <span className="text-[12.5px] leading-[1.5] text-foreground-700">Quoted per vehicle after assessment</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 flex items-center justify-center bg-primary-100 text-primary-600 shrink-0">
                  <i className="ri-time-line text-base w-4 h-4 flex items-center justify-center"></i>
                </span>
                <span className="text-[12.5px] leading-[1.5] text-foreground-700">1–2 days · garage space may be needed</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 text-background-950 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
              >
                Book a Coating
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-foreground-900/20 text-foreground-900 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-foreground-900 hover:text-foreground-100 transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                Ask a Question
              </Link>
            </div>
          </div>
        </section>

        <WhatCeramicDoes />
        <WhyHawaiiCeramic />
        <PrepSection />
        <MobileCoatingProcess />
        <WhenNotSection />
        <CoatingVsSealant />
        <CareSection />
        <CeramicFaq />

        {/* Closing CTA */}
        <section className="relative py-16 md:py-20 bg-background-950">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">Next Step</span>
                <h2 className="mt-3 font-oswald font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-[0.03em] uppercase leading-[1.05]">
                  Get Your Coating Quoted
                </h2>
                <p className="mt-5 max-w-2xl text-[14px] leading-[1.8] text-foreground-400">
                  Ceramic coating is priced per vehicle after we assess the paint, because size and condition change the work.
                  Book online or text us and we will look at the car in person, tell you honestly what the paint needs, and
                  give you the number before anything starts.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-oswald tracking-[0.18em] uppercase">
                  <a
                    href="tel:+16576267552"
                    className="text-foreground-300 hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    (657) 678-4161
                  </a>
                  <span className="w-5 h-px bg-foreground-700" />
                  <Link to="/services" className="text-foreground-300 hover:text-primary-400 transition-colors cursor-pointer">
                    All services &amp; pricing
                  </Link>
                  <span className="w-5 h-px bg-foreground-700" />
                  <Link to="/faq" className="text-foreground-300 hover:text-primary-400 transition-colors cursor-pointer">
                    FAQ
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 bg-accent-500 text-background-950 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
                >
                  Book or Text for a Quote
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                </Link>
                <Link
                  to="/blog/is-ceramic-coating-worth-it"
                  className="inline-flex items-center justify-center gap-2 border border-foreground-100/30 text-foreground-100 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap"
                >
                  Is It Worth It?
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}