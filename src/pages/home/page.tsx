import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeroVideoStrip from './components/HeroVideoStrip';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import WorkInMotion from './components/WorkInMotion';
import Process from './components/Process';
import Showcase from './components/Showcase';
import Plans from './components/Plans';
import ReviewSection from './components/ReviewSection';
import Faq from './components/Faq';
import Footer from './components/Footer';
import { useSeo } from '@/hooks/useSeo';

export default function Home() {
  useSeo({
    title: "Pacific Mobile Detailing | Mobile Car Detailing O'ahu HI",
    description: 'Premium mobile car detailing on O\'ahu. We come to you for hand wash, interior detail, paint correction and ceramic coating in Honolulu.',
    path: '/',
  });

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        <Hero />
        <HeroVideoStrip />
        <Marquee />
        <About />
        <Services />
        <WorkInMotion />
        <Process />
        <Showcase />
        <Plans />
        <ReviewSection />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}