import { Pill, Mail, Facebook, Twitter, Instagram, Linkedin, Apple } from 'lucide-react';
import { useLanguage } from '../i18n';

const APP_STORE_URL = 'https://apps.apple.com/app/YOUR_APP_ID';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=YOUR_PACKAGE_ID';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: t.home, href: '#home' },
    { name: t.features, href: '#features' },
    { name: t.howItWorks, href: '#how-it-works' },
    { name: t.faq, href: '#faq' },
  ];

  const resources = [
    { name: t.privacyPolicy, href: '/privacy' },
    { name: t.termsOfService, href: '/terms' },
    { name: t.accessibility, href: '/accessibility' },
    { name: t.supportCenter, href: 'mailto:support@medireminder.com' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/medireminder' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/medireminder' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/medireminder' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/medireminder' },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-14 pb-8" itemScope itemType="https://schema.org/Organization">
      <meta itemProp="name" content="MediReminder" />
      <meta itemProp="url" content="https://medireminder.app/" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-5" aria-label="MediReminder home">
              <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                <Pill className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold">
                Medi<span className="text-primary-light">Reminder</span>
              </span>
            </a>
            <p className="text-gray-400 leading-relaxed mb-6 text-sm">
              {t.footerDesc}
            </p>

            {/* App Store Links in Footer */}
            <div className="flex flex-col gap-2 mb-6">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors text-sm"
                aria-label="Download on the App Store"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span className="text-gray-300">App Store</span>
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors text-sm"
                aria-label="Get it on Google Play"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <span className="text-gray-300">Google Play</span>
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-5">{t.quickLinks}</h4>
            <ul className="space-y-2.5" role="list">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-light transition-colors text-sm flex items-center gap-1.5"
                  >
                    <span className="text-xs opacity-50">›</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-5">{t.resources}</h4>
            <ul className="space-y-2.5" role="list">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-light transition-colors text-sm flex items-center gap-1.5"
                  >
                    <span className="text-xs opacity-50">›</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-5">{t.contactUs}</h4>
            <ul className="space-y-3" role="list">
              <li>
                <a href="mailto:support@medireminder.com" className="flex items-start gap-3 text-gray-400 hover:text-primary-light transition-colors group">
                  <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:text-primary-light" aria-hidden="true" />
                  <span className="text-sm" itemProp="email">support@medireminder.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs text-center sm:text-left">
              © {currentYear} MediReminder. All rights reserved.
            </p>
            <nav className="flex flex-wrap items-center justify-center gap-4" aria-label="Legal links">
              {[
                { label: t.privacyPolicy, href: '/privacy' },
                { label: t.termsOfService, href: '/terms' },
                { label: 'Cookie Policy', href: '/cookies' },
              ].map((link) => (
                <a key={link.label} href={link.href} className="text-xs text-gray-500 hover:text-primary-light transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-6 p-4 bg-gray-800/40 rounded-xl border border-gray-700/50">
          <p className="text-xs text-gray-500 text-center leading-relaxed">
            {t.medicalDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
