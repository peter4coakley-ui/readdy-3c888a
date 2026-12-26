import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHeader from '@/components/feature/PageHeader';
import ContactInfo from './components/ContactInfo';
import ContactForm from './components/ContactForm';
import MapSection from './components/MapSection';
import { useSeo, SITE_URL, SITE_NAME } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

export default function ContactPage() {
  useSeo({
    title: "Contact Pacific Mobile Detailing | Mobile Detailer in Honolulu, O'ahu",
    description: "Contact Pacific Mobile Detailing to book mobile car detailing across O'ahu and Honolulu. Call, email, or message us to schedule your detail at home today.",
    path: '/contact',
    keywords: "contact mobile car detailing Honolulu, car detailing quote Oahu, book detailing Honolulu, mobile detailer phone number",
  });

  useJsonLd(
    'contact',
    graph([
      webPageNode({
        path: '/contact',
        type: 'ContactPage',
        name: 'Contact Pacific Mobile Detailing',
        description:
          'Request a quote or ask a question about mobile car detailing anywhere on O’ahu. Call, text or send a message.',
      }),
      {
        '@type': 'AutomotiveBusiness',
        '@id': `${SITE_URL}/#business`,
        name: SITE_NAME,
        url: SITE_URL,
        telephone: '+1-657-626-7552',
        email: 'pacificmobiledetailer@gmail.com',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: '+1-657-626-7552',
          email: 'pacificmobiledetailer@gmail.com',
          areaServed: 'US-HI',
          availableLanguage: 'English',
        },
      },
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ]),
  );

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Get in Touch"
          title="Contact Us"
          subtitle="Request a quote, ask about a service, or just say aloha. We answer every message personally — usually within one business day."
          current="Contact"
          image="https://readdy.ai/api/search-image?query=Wide%20moody%20shot%20of%20glossy%20white%20luxury%20sedan%20parked%20inside%20quiet%20minimal%20modern%20car%20detailing%20area%20with%20soft%20warm%20overhead%20lighting%20and%20polished%20concrete%20floors%20commercial%20automotive%20photography%20refined%20cinematic%20high%20contrast%20aesthetic%20crisp%20dark%20teal%20orange%20tones&width=1800&height=900&seq=ct-pmd-header-rebrand&orientation=landscape"
        />
        <section className="relative py-20 md:py-28 bg-background-50">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}