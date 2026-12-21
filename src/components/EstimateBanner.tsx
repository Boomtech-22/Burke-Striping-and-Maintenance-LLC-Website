import { ArrowRight, Phone } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/siteContent';

interface EstimateBannerProps {
  heading?: string;
  subheading?: string;
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function EstimateBanner({
  heading = 'Ready to restore clarity and protection to your pavement?',
  subheading = 'Contact Burke Striping and Maintenance, LLC in Broxton, Georgia to schedule an on-site evaluation and estimate.',
  onNavigate,
}: EstimateBannerProps) {
  return (
    <section className="bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-yellow-400">
              Burke Striping and Maintenance, LLC
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
              {heading}
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed">
              {subheading}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>Request Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-zinc-800 border border-zinc-700 rounded-md hover:bg-zinc-700 transition-colors duration-150 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-yellow-400" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
