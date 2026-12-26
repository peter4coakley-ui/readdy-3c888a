import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHeader from '@/components/feature/PageHeader';
import StorySection from './components/StorySection';
import ValuesSection from './components/ValuesSection';
import TeamSection from './components/TeamSection';
import StatsBand from './components/StatsBand';
import CtaSection from './components/CtaSection';
import { useSeo } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

export default function AboutPage() {
  useSeo({
    title: "About Pacific Mobile Detailing | Mobile Detailer in Honolulu, O'ahu",
    description: "Meet the team behind Pacific Mobile Detailing, Honolulu's trusted mobile car detailer. Learn why O'ahu drivers choose our hand-finished, at-home car care. Book your detail today.",
    path: '/about',
    keywords: "mobile car detailer Honolulu, about Pacific Mobile Detailing, mobile detailing Oahu, hand-finished car care Hawaii",
  });

  useJsonLd(
    'about',
    graph([
      webPageNode({
        path: '/about',
        type: 'AboutPage',
        name: 'About Pacific Mobile Detailing',
        description:
          'A mobile detailing studio built for O’ahu’s climate and community — hand-finished car care delivered to your home or workplace.',
      }),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ]),
  );

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Who We Are"
          title="About Pacific Mobile Detailing"
          subtitle="A mobile detailing studio built for O'ahu's unique climate and community. Three years of island-grade craft poured into every panel, every seat, and every engine bay."
          current="About"
          image="https://readdy.ai/api/search-image?query=Wide%20shot%20of%20mobile%20car%20detailing%20van%20setup%20outside%20modern%20Hawaii%20home%20with%20detailer%20polishing%20glossy%20black%20luxury%20sedan%20in%20driveway%20tropical%20palm%20trees%20bright%20natural%20daylight%20commercial%20automotive%20photography%20refined%20moody%20aesthetic%20high%20contrast%20cinematic%20dark%20teal%20orange%20tones&width=1800&height=900&seq=ab-pmd-header-rebrand&orientation=landscape"
        />
        <StorySection />
        <StatsBand />
        <ValuesSection />
        <TeamSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}