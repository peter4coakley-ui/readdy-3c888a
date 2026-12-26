import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHeader from '@/components/feature/PageHeader';
import ServiceGrid from './components/ServiceGrid';
import AddOnsSection from './components/AddOnsSection';
import ConditionPricingSection from './components/ConditionPricingSection';
import ProcessSection from './components/ProcessSection';
import CtaSection from '@/pages/about/components/CtaSection';
import { useSeo } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

export default function ServicesPage() {
  useSeo({
    title: "Car Detailing Services in Honolulu, O'ahu | Pacific Mobile Detailing",
    description: "Explore Pacific Mobile Detailing's services in Honolulu and O'ahu — hand wash, interior detail, paint correction, and ceramic coating. Get a quote and book today.",
    path: '/services',
    keywords: "mobile car detailing services Honolulu, interior detail, full detail, platinum wash, paint correction, ceramic coating Oahu",
  });

  useJsonLd(
    'services',
    graph([
      webPageNode({
        path: '/services',
        type: 'CollectionPage',
        name: "Car Detailing Services in Honolulu, O'ahu",
        description:
          'Interior detail, full detail, Platinum Wash, add-ons, paint correction and ceramic coating — delivered at your home or workplace anywhere on O’ahu.',
      }),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
    ]),
  );

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="What We Offer"
          title="Car detailing"
          subtitle={
            <>
              From routine washes to full restoration and protection
              <br />
              Every service is hand finished
              <br />
              Paint-first care for every surface
              <br />
              We bring the detail shop to you anywhere on O'ahu
            </>
          }
          current="Services"
          image="https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/69200f93-f4f2-431a-b0b5-ea28912fe6c3_compressed_IMG_1719.webp"
        />

        {/* Leave a Review */}
        <div className="flex justify-center pt-10 md:pt-12 px-6">
          <Link
            to="/review"
            className="inline-flex items-center gap-2 md:gap-3 border border-accent-500/60 text-accent-500 px-6 md:px-8 py-3 md:py-3.5 text-[11px] md:text-[12px] font-oswald tracking-[0.2em] md:tracking-[0.25em] uppercase hover:bg-accent-500 hover:text-background-950 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold rounded-md"
          >
            <i className="ri-star-fill w-4 h-4 flex items-center justify-center"></i>
            Leave a Review
          </Link>
        </div>

        <ServiceGrid />
        <AddOnsSection />
        <ConditionPricingSection />

        {/* Service area note */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-2 pb-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-background-200 pt-6">
            <p className="text-[13px] leading-[1.7] text-foreground-600">
              We bring the detail shop to you anywhere on O&apos;ahu.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                to="/ceramic-coating-oahu"
                className="inline-flex items-center gap-2 text-[12px] font-oswald tracking-[0.18em] uppercase text-primary-600 hover:text-primary-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-shield-star-line w-4 h-4 flex items-center justify-center"></i>
                Ceramic coating on O&apos;ahu
              </Link>
              <Link
                to="/mobile-detailing-kailua"
                className="inline-flex items-center gap-2 text-[12px] font-oswald tracking-[0.18em] uppercase text-primary-600 hover:text-primary-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center"></i>
                Mobile detailing in Kailua
              </Link>
            </div>
          </div>
        </div>

        <ProcessSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}