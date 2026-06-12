import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Formations', href: '/formations' },
  { label: 'Admission', href: '/admission' },
  { label: 'P\u00e9dagogie', href: '/pedagogie' },
  { label: 'R\u00e9sultats', href: '/resultats' },
  { label: 'Entreprises', href: '/entreprises' },
  { label: '\u00c0 Propos', href: '/a-propos' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000]">
      {/* CTA Banner */}
      <div
        className="relative"
        style={{
          background: '#FDF5D5',
          borderBottom: '2px solid #FF9900',
        }}
      >
        <div className="apex-container">
          <div className="flex items-center justify-between h-11">
            <div className="hidden sm:flex items-center gap-6">
              <span className="font-poppins font-semibold text-[14px] text-[#142978]">
                Financez votre formation avec votre CPF
              </span>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <Link
                to="/financement"
                className="font-poppins font-medium text-[12px] text-[#545454] hover:text-[#142978] transition-colors hidden sm:inline-flex"
              >
                En savoir plus
              </Link>
              <a
                href="https://www.moncompteformation.gouv.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="apex-btn-cta text-[13px] px-4 py-2"
              >
                Mon Compte Formation
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className="transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(20, 41, 120, 0.95)' : '#142978',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="apex-container">
          <div className="flex items-center justify-between h-[68px]">
            {/* Logo */}
            <Link
              to="/"
              className="font-montserrat font-extrabold text-[24px] text-white tracking-tight"
            >
              APEXIA
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="relative px-3 py-2 font-montserrat font-medium text-[14px] text-white/90 hover:text-white transition-colors group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#FF9900] transition-all duration-300 group-hover:w-3/4" />
                </Link>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white hover:text-[#FF9900] transition-colors"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[999] pt-[120px]"
          style={{ background: 'rgba(20, 41, 120, 0.98)' }}
        >
          <div className="flex flex-col items-center gap-2 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-montserrat font-semibold text-[18px] text-white py-3 hover:text-[#FF9900] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 pt-6 border-t border-white/20 w-64 flex flex-col items-center gap-4">
              <Link
                to="/financement"
                className="apex-btn-cta text-[14px]"
                onClick={() => setMobileOpen(false)}
              >
                V\u00e9rifier mon \u00e9ligibilit\u00e9 CPF
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
