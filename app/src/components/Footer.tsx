import { Link } from 'react-router-dom';
import { Linkedin, Youtube, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const formationDomains = [
  { label: 'Management', href: '/formations?domain=management' },
  { label: 'Digital & Tech', href: '/formations?domain=digital' },
  { label: 'Langues', href: '/formations?domain=langues' },
  { label: 'Bureautique', href: '/formations?domain=bureautique' },
  { label: 'S\u00e9curit\u00e9', href: '/formations?domain=securite' },
  { label: 'Marketing', href: '/formations?domain=marketing' },
];

const quickLinks = [
  { label: 'Qui sommes-nous', href: '/a-propos' },
  { label: 'Notre p\u00e9dagogie', href: '/pedagogie' },
  { label: 'Admission', href: '/admission' },
  { label: 'R\u00e9sultats', href: '/resultats' },
  { label: 'Financement CPF', href: '/financement' },
  { label: 'Espace apprenant', href: '/espace-apprenant' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-footer-dark text-white">
      {/* Main Footer */}
      <div className="apex-container pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div>
            <Link
              to="/"
              className="font-montserrat font-extrabold text-[22px] text-white tracking-tight inline-block"
            >
              APEXIA
            </Link>
            <p className="font-poppins font-light text-[14px] text-white/70 mt-4 leading-relaxed">
              Centre de formation professionnelle certifi\u00e9 Qualiopi.
              Formations en Management, Digital, Langues et Bureautique.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#FF9900] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#FF9900] transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#FF9900] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Formation Domains */}
          <div>
            <h4 className="font-montserrat font-semibold text-[15px] text-white mb-5">
              Domaines de formation
            </h4>
            <ul className="space-y-3">
              {formationDomains.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="font-poppins font-light text-[14px] text-white/70 hover:text-[#FF9900] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-montserrat font-semibold text-[15px] text-white mb-5">
              Liens rapides
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="font-poppins font-light text-[14px] text-white/70 hover:text-[#FF9900] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat font-semibold text-[15px] text-white mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#FF9900] mt-1 shrink-0" />
                <span className="font-poppins font-light text-[14px] text-white/70">
                  123 Avenue de la Formation
                  <br />
                  75001 Paris, France
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#FF9900] shrink-0" />
                <a
                  href="tel:+33123456789"
                  className="font-poppins font-light text-[14px] text-white/70 hover:text-[#FF9900] transition-colors"
                >
                  01 23 45 67 89
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#FF9900] shrink-0" />
                <a
                  href="mailto:contact@apexia.fr"
                  className="font-poppins font-light text-[14px] text-white/70 hover:text-[#FF9900] transition-colors"
                >
                  contact@apexia.fr
                </a>
              </div>
            </div>

            {/* Qualiopi Badge */}
            <div
              className="mt-6 inline-flex items-center gap-2 px-3 py-2 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            >
              <div className="w-8 h-8 rounded-full bg-[#142978] border border-white/30 flex items-center justify-center">
                <span className="font-montserrat font-bold text-[10px] text-white">Q</span>
              </div>
              <span className="font-poppins font-medium text-[11px] text-white/80">
                Certifi\u00e9 Qualiopi
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="apex-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-poppins font-light text-[12px] text-white/50 text-center md:text-left">
              &copy; {new Date().getFullYear()} Apexia Formation. Tous droits r\u00e9serv\u00e9s.
              NDA : 11 77 88 123 45
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/mentions-legales"
                className="font-poppins font-light text-[12px] text-white/50 hover:text-white/80 transition-colors"
              >
                Mentions l\u00e9gales
              </Link>
              <Link
                to="/cgv"
                className="font-poppins font-light text-[12px] text-white/50 hover:text-white/80 transition-colors"
              >
                CGV
              </Link>
              <Link
                to="/politique-confidentialite"
                className="font-poppins font-light text-[12px] text-white/50 hover:text-white/80 transition-colors"
              >
                Politique de confidentialit\u00e9
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
