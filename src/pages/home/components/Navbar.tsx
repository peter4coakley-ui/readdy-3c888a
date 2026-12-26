import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Ceramic Coating', to: '/ceramic-coating-oahu' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

const LOGO_URL = 'https://storage.helloreaddy.io/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/f6527210-4d83-4b53-8157-1faaa7f9ee03_compressed_IMG_5517.webp';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const bgClass = scrolled
    ? 'bg-background-950/95 backdrop-blur-md border-b border-background-800/60'
    : 'bg-transparent border-b border-white/10';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${bgClass}`}
    >
      <div className="px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer group shrink-0">
          <img
            src={LOGO_URL}
            alt="Pacific Mobile Detailing"
            className="h-14 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            const wideOnly = link.to === '/ceramic-coating-oahu' ? 'hidden lg:inline-block' : '';
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative font-oswald font-medium text-[12px] tracking-[0.2em] uppercase transition-colors duration-300 cursor-pointer whitespace-nowrap ${wideOnly} ${
                  active
                    ? 'text-primary-400'
                    : 'text-foreground-300 hover:text-primary-400'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-accent-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center border border-foreground-400/30 text-foreground-300 px-5 py-2.5 text-[11px] font-oswald tracking-[0.25em] uppercase hover:border-foreground-400/60 hover:text-foreground-100 transition-colors duration-300 cursor-pointer whitespace-nowrap"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => {
              const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
              btn?.click();
            }}
            className="inline-flex items-center bg-accent-500 text-background-950 px-6 py-2.5 text-[11px] font-oswald tracking-[0.25em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
          >
            Book Now
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer text-foreground-200"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <i
            className={`${
              mobileOpen ? 'ri-close-line' : 'ri-menu-line'
            } text-xl w-5 h-5 flex items-center justify-center`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background-950/98 backdrop-blur-lg border-t border-background-800/60">
          <div className="px-6 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="font-oswald font-medium text-[13px] tracking-[0.25em] uppercase text-foreground-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-fit border border-foreground-400/30 text-foreground-300 px-5 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase cursor-pointer whitespace-nowrap"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                const btn = document.querySelector('#vapi-widget-floating-button') as HTMLElement | null;
                btn?.click();
              }}
              className="inline-flex w-fit bg-accent-500 text-background-950 px-6 py-3 text-[11px] font-oswald tracking-[0.25em] uppercase cursor-pointer whitespace-nowrap font-semibold"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}