import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Zap, Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  const serviceLinks = [
    { to: '/services/landing', label: t('nav.landing') },
    { to: '/services/corporate', label: t('nav.corporate') },
    { to: '/services/ecommerce', label: t('nav.ecommerce') },
    { to: '/services/complex', label: t('nav.complex') },
    { to: '/services/wow', label: t('nav.wow') },
    { to: '/services/express', label: t('nav.express') },
    { to: '/services/seo', label: t('nav.seo') },
  ];

  const companyLinks = [
    { to: '/about', label: t('nav.about') },
    { to: '/cases', label: t('nav.cases') },
    { to: '/pricing', label: t('nav.pricing') },
    { to: '/blog', label: t('nav.blog') },
  ];

  return (
    <footer className="bg-[#0c0606] border-t border-[#ffffff2e]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-10 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#6b8cae] rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">
                UR DEV
              </span>
            </Link>
            <p className="text-sm text-[#797d86] mb-6">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-3">
              <a 
                href="https://t.me/urdev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#00000073] border border-[#ffffff2e] flex items-center justify-center hover:bg-[#6b8cae] hover:text-[#0c0606] hover:border-white transition-all"
              >
                <Send className="w-4 h-4 text-[#797d86]" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">
              {t('footer.services')}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#797d86] hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-white" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">
              {t('footer.companyInfo')}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#797d86] hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-white" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">
              {t('footer.contacts')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-[#797d86]">
                <Phone className="w-4 h-4 text-white" />
                <span>+7 (999) 999-99-99</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#797d86]">
                <Mail className="w-4 h-4 text-white" />
                <span>hello@urdev.ru</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#797d86]">
                <MapPin className="w-4 h-4 text-white mt-0.5" />
                <span>Москва, Россия</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-[#ffffff2e] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#797d86]">
            © 2025 UR Dev. {t('footer.rights')}
          </p>
          <Link 
            to="/privacy" 
            className="text-sm text-[#797d86] hover:text-[#797d86] transition-colors"
          >
            {t('footer.privacy')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
