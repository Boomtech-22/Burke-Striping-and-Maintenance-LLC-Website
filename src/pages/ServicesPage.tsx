import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { SERVICES } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { CostEstimator } from '../components/CostEstimator';
import { EstimateBanner } from '../components/EstimateBanner';

interface ServicesPageProps {
  onNavigate: (
    page: PageId,
    preselectedService?: string,
    estimatorSummary?: string
  ) => void;
}

type ServiceFilter = 'all' | 'striping' | 'sealcoating' | 'repair';

const FILTER_TABS: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'striping', label: 'Striping & Thermoplastic' },
  { id: 'sealcoating', label: 'Asphalt Sealcoating' },
  { id: 'repair', label: 'Repair & Patch Work' },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === filter);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-yellow-400">
              Our Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              Pavement Striping, Sealcoating &amp; Repair Solutions
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Every service from Burke Striping and Maintenance, LLC is focused
              on keeping commercial lots, driveways, and roadways clearly
              marked, structurally sound, and protected against weather.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar + Services Breakdown */}
      <section className="py-14 sm:py-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Segmented Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-zinc-200 rounded-lg"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-zinc-950 text-yellow-400'
                        : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <a
              href="#cost-estimator"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors whitespace-nowrap"
            >
              <span>Jump to Cost Estimator</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Service Detailed Rows */}
          <div className="space-y-8">
            {visibleServices.map((service, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  className="bg-white border border-zinc-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div
                    className={`lg:col-span-5 bg-zinc-900 min-h-[260px] ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                        <span className="font-bold text-zinc-900 tabular-nums">
                          {service.number}.
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{service.categoryLabel}</span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900">
                        {service.title}
                      </h2>

                      <p className="text-base text-zinc-600 leading-relaxed">
                        {service.details}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {service.applications.map((app) => (
                          <li
                            key={app}
                            className="flex items-start gap-2.5 text-sm text-zinc-700"
                          >
                            <Check className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('contact', service.title)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Request {service.title} Estimate</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Cost Estimator Tool */}
      <section id="cost-estimator" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-zinc-600">
              Planning Calculator
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight text-balance">
              Estimate Your Parking Lot Project Range
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              Use your approximate lot dimensions and stall counts below to
              generate an instant preliminary budget range across striping, ADA
              compliance, thermoplastic, sealcoating, and repairs.
            </p>
          </div>

          <CostEstimator onNavigate={onNavigate} />
        </div>
      </section>

      <EstimateBanner onNavigate={onNavigate} />
    </div>
  );
}
