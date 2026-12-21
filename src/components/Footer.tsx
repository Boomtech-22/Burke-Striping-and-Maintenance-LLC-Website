import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES, NAV_ITEMS, SERVICES } from '../data/siteContent';

interface FooterProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3.5 text-left group cursor-pointer"
            >
              <img
                src={IMAGES.logo}
                alt="Burke Striping and Maintenance, LLC official logo"
                className="w-16 h-16 rounded-md object-contain bg-black border border-zinc-800 shrink-0"
              />
              <span className="font-display text-lg font-bold text-white tracking-tight group-hover:text-yellow-400 transition-colors">
                {BUSINESS_INFO.legalName}
              </span>
            </button>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Delivering durable parking lot striping, thermoplastic roadway
              markings, asphalt sealcoating, and asphalt and concrete repair
              services from Broxton, Georgia.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Request Estimate
              </button>
            </div>
          </div>

          {/* Site Pages */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-zinc-400 hover:text-yellow-400 transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Pavement Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-zinc-400 hover:text-yellow-400 transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm text-zinc-400">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-start gap-2.5 hover:text-yellow-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-start gap-2.5 hover:text-yellow-400 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2.5 tabular-nums">
                <Clock className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.hoursSummary}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.legalName}. All
            rights reserved.
          </p>
          <p>Broxton, Georgia · Pavement Striping &amp; Maintenance</p>
        </div>
      </div>
    </footer>
  );
}
