import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHeader from '@/components/feature/PageHeader';
import PackagesSection from './components/PackagesSection';
import AddOnsList from './components/AddOnsList';
import HowItWorks from './components/HowItWorks';
import WhyKailua from './components/WhyKailua';
import KailuaFaq, { KAILUA_FAQS } from './components/KailuaFaq';
import { SITE_NAME, SITE_URL, absoluteUrl, useSeo } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/69200f93-f4f2-431a-b0b5-ea28912fe6c3_compressed_IMG_1719.webp';

const PAGE_PATH = '/mobile-detailing-kailua';

export default function MobileDetailingKailuaPage() {
  useSeo({
    title: "Mobile Car Detailing in Kailua, Oʻahu | Pacific Mobile Detailing",
    description:
      'Mobile car detailing in Kailua, Oʻahu. We bring water, power and professional tools to your driveway. Interior detail from $150, full detail from $199.',
    path: PAGE_PATH,
    keywords: 'mobile car detailing Kailua, car detailing Kailua Oahu, mobile detailing Kailua, Kailua auto detailing',
  });

  useJsonLd(
    'kailua-landing',
    graph([
      webPageNode({
        path: PAGE_PATH,
        type: 'WebPage',
        name: 'Mobile Car Detailing in Kailua, Oʻahu',
        description:
          'Fully mobile car detailing in Kailua and the windward side of Oʻahu — packages, size pricing, add-ons and how a mobile detail works.',
      }),
      {
        '@type': 'Service',
        '@id': `${absoluteUrl(PAGE_PATH)}#service`,
        name: 'Mobile Car Detailing in Kailua',
        serviceType: 'Mobile car detailing',
        description:
          'Fully mobile car detailing delivered to homes, apartments and workplaces in Kailua, Oʻahu. Interior detail from $150, full detail from $199, with vehicle-size and condition-based pricing.',
        url: absoluteUrl(PAGE_PATH),
        provider: {
          '@type': 'AutomotiveBusiness',
          '@id': `${SITE_URL}/#business`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        areaServed: [
          { '@type': 'Place', name: 'Kailua, Oʻahu, Hawaii' },
          { '@type': 'AdministrativeArea', name: 'Oʻahu, Hawaii' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${absoluteUrl(PAGE_PATH)}#faq`,
        mainEntity: KAILUA_FAQS.map((faq) => ({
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
        { name: 'Mobile Detailing Kailua', path: PAGE_PATH },
      ]),
    ]),
  );

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Windward Side · Kailua"
          title="Mobile Car Detailing in Kailua, Oʻahu"
          subtitle="Pacific Mobile Detailing brings a fully self-contained mobile detailing setup to homes, apartments and workplaces in Kailua and across Oʻahu's windward side. An interior detail starts at $150 and a full interior-and-exterior detail starts at $199 for a standard sedan, with larger vehicles priced by size. The van carries its own water, power, extraction and lighting, so you do not need to supply utilities or drive anywhere. Appointments are usually confirmed within the hour during business hours."
          current="Kailua"
          image={HERO_IMAGE}
        />

        {/* Quick facts strip */}
        <section className="bg-background-100 border-b border-background-200">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center bg-primary-100 text-primary-600 shrink-0">
                <i className="ri-home-4-line text-base w-4 h-4 flex items-center justify-center"></i>
              </span>
              <span className="text-[12.5px] leading-[1.5] text-foreground-700">We come to your home or workplace</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center bg-primary-100 text-primary-600 shrink-0">
                <i className="ri-money-dollar-circle-line text-base w-4 h-4 flex items-center justify-center"></i>
              </span>
              <span className="text-[12.5px] leading-[1.5] text-foreground-700">Interior $150 · Full detail $199 to start</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center bg-primary-100 text-primary-600 shrink-0">
                <i className="ri-time-line text-base w-4 h-4 flex items-center justify-center"></i>
              </span>
              <span className="text-[12.5px] leading-[1.5] text-foreground-700">Confirmed within the hour in business hours</span>
            </div>
          </div>
        </section>

        <PackagesSection />
        <AddOnsList />
        <HowItWorks />
        <WhyKailua />
        <KailuaFaq />

        {/* Closing CTA */}
        <section className="relative py-16 md:py-20 bg-background-950">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">Book Your Detail</span>
                <h2 className="mt-3 font-oswald font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-[0.03em] uppercase leading-[1.05]">
                  Ready When You Are, Kailua
                </h2>
                <p className="mt-5 max-w-2xl text-[14px] leading-[1.8] text-foreground-400">
                  Pick a package, choose a time, and we will bring the setup to your driveway. Not sure which tier fits? Send us
                  your vehicle details and we will point you to the right one before you commit.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-oswald tracking-[0.18em] uppercase">
                  <Link to="/contact" className="text-foreground-300 hover:text-primary-400 transition-colors cursor-pointer">
                    Contact us
                  </Link>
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
                  Book a Detail
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 border border-foreground-100/30 text-foreground-100 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-foreground-100 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap"
                >
                  View Services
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