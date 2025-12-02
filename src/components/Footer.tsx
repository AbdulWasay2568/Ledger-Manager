import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

const FEATURES = [
  'Transaction Management',
  'Ledger Tracking',
  'Trial Balance',
  'Balance Sheet',
  'Export Reports',
];

const QUICK_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Documentation', href: '#' },
  { label: 'Support', href: '#' },
  { label: 'Contact Us', href: '#' },
];

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`mt-12 ${colors[theme].bg.secondary}`}>
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className={`text-xl font-bold mb-3 ${colors[theme].text.primary}`}>Ledger Manager</h3>
            <p className={`text-sm mb-6 ${colors[theme].text.secondary}`}>
              Professional accounting management system for modern businesses.
            </p>
          </div>

          {/* Features Section */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 ${colors[theme].text.primary}`}>Features</h4>
            <ul className={`space-y-2 text-sm list-disc list-inside ${colors[theme].text.secondary}`}>
              {FEATURES.map((feature) => (
                <li key={feature} className="hover:text-blue-400 transition cursor-pointer">
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 ${colors[theme].text.primary}`}>Quick Links</h4>
            <ul className={`space-y-2 text-sm ${colors[theme].text.secondary}`}>
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-blue-400 transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t pt-8 ${colors[theme].border.primary}`}>
          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className={`text-sm flex items-center gap-2 mb-4 md:mb-0 ${colors[theme].text.secondary}`}>
              © {currentYear} Ledger Manager.
            </p>
            <div className={`text-xs ${colors[theme].text.tertiary}`}>
              Version 1.0.0 • Last updated Dec {currentYear}
            </div>
          </div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="h-1 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
    </footer>
  );
};
