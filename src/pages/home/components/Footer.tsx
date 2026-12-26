import { useState } from 'react';
import { Link } from 'react-router-dom';
import LegalModal, { type LegalKey } from '@/components/feature/LegalModal';

const LOGO_URL = 'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/f6527210-4d83-4b53-8157-1faaa7f9ee03_compressed_IMG_5517.webp';

const socials = [
  { icon: 'ri-instagram-line', label: 'Instagram', href: 'https://instagram.com' },
  { icon: 'ri-facebook-fill', label: 'Facebook', href: 'https://facebook.com' },
  { icon: 'ri-tiktok-line', label: 'TikTok', href: 'https://tiktok.com' },
];

export default function Footer() {
  const [legal, setLegal] = useState<LegalKey | null>(null);

  return (
    <footer id="contact" className="relative bg-background-950 text-foreground-400">
      {/* Top CTA strip — orange accent */}
      <div className="bg-accent-500 py-8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <h4 className="font-oswald font-bold text-2xl md:text-3xl text-background-950 tracking-[0.06em] uppercase text-center md:text-left">
            Ready for a Showroom Shine?
          </h4>
          <button
            type="button"
            onClick={() => {
              const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
              btn?.click();
            }}
            className="inline-flex items-center gap-3 bg-background-950 text-accent-500 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-background-900 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Schedule Now
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 cursor-pointer mb-5">
              <img
                src={LOGO_URL}
                alt="Pacific Mobile Detailing"
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-[13px] text-foreground-500 leading-relaxed">
              Premium mobile car detailing across O&apos;ahu. We come to you — fully equipped, fully focused, fully mobile.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="font-oswald font-bold text-[13px] uppercase tracking-[0.2em] text-foreground-200 mb-5">Services</p>
            <ul className="space-y-3 text-[13px]">
              <li><Link to="/services" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Interior Detail</Link></li>
              <li><Link to="/services" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Full Detail</Link></li>
              <li><Link to="/services" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Platinum Wash</Link></li>
              <li><Link to="/ceramic-coating-oahu" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Ceramic Coating</Link></li>
              <li><Link to="/services" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Add-Ons</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-oswald font-bold text-[13px] uppercase tracking-[0.2em] text-foreground-200 mb-5">Company</p>
            <ul className="space-y-3 text-[13px]">
              <li><Link to="/about" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">About Us</Link></li>
              <li><Link to="/services" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">All Services</Link></li>
              <li><Link to="/mobile-detailing-kailua" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Kailua Detailing</Link></li>
              <li><Link to="/booking" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Schedule</Link></li>
              <li><Link to="/review" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Leave a Review</Link></li>
              <li><Link to="/contact" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Contact</Link></li>
              <li>
                <a href="https://app.nocoos.com/signin?redirect=/project" target="_blank" rel="noopener noreferrer nofollow" className="text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer">Admin Login</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-oswald font-bold text-[13px] uppercase tracking-[0.2em] text-foreground-200 mb-5">Contact</p>
            <p className="text-[13px] text-foreground-500 leading-relaxed mb-3">
              Honolulu, HI 96815<br />
              Serving all of O&apos;ahu
            </p>
            <a href="tel:+16576267552" className="block text-[13px] text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer mb-1">
              (657) 678-4161
            </a>
            <a href="mailto:pacificmobiledetailer@gmail.com" className="block text-[13px] text-foreground-500 hover:text-primary-400 transition-colors cursor-pointer mb-5">
              pacificmobiledetailer@gmail.com
            </a>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label={s.label}
                  title={s.label}
                  className="relative w-9 h-9 flex items-center justify-center bg-foreground-800/30 text-foreground-300 hover:bg-primary-500 hover:text-background-950 transition-colors duration-300 cursor-pointer group"
                >
                  <i className={`${s.icon} text-sm w-4 h-4 flex items-center justify-center`}></i>
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-primary-500 text-background-950 text-[10px] font-oswald tracking-[0.25em] uppercase px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap font-semibold">
                    {s.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-oswald tracking-[0.2em] uppercase text-foreground-700 border-t border-foreground-800/30">
          <p>&copy; 2026 Pacific Mobile Detailing. All Rights Reserved.</p>
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => setLegal('privacy')}
              className="hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setLegal('terms')}
              className="hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setLegal('cookies')}
              className="hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cookies
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center">
          <a
            href="https://nocoos.com/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="text-[10px] font-oswald tracking-[0.25em] uppercase text-foreground-700 hover:text-primary-400 transition-colors cursor-pointer"
          >
            Built by NOCO OS
          </a>
        </div>
      </div>

      <LegalModal open={legal} onClose={() => setLegal(null)} />
    </footer>
  );
}