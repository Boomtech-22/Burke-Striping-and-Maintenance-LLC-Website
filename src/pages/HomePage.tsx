import { ArrowRight, Check, MapPin, Phone, Clock } from 'lucide-react';
import { PageId } from '../types';
import {
  BUSINESS_INFO,
  GALLERY_ITEMS,
  IMAGES,
  SERVICES,
} from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { HeroQuickForm } from '../components/HeroQuickForm';
import { EstimateBanner } from '../components/EstimateBanner';

interface HomePageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredGallery = GALLERY_ITEMS.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section with Embedded Quick Estimate Card */}
      <section className="relative bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroLot}
            alt="Freshly sealcoated commercial parking lot with crisp white pavement markings and the Burke Striping and Maintenance trailer"
            className="w-full h-full object-cover opacity-60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/50"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Headline, Genuine Services Summary & Call CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-yellow-400">
                <span>Broxton, Georgia</span>
                <span aria-hidden="true" className="text-zinc-500">
                  ·
                </span>
                <span className="text-zinc-200">
                  Commercial Lots &amp; Roadways
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08] text-balance">
                Precision Pavement{' '}
                <span className="text-yellow-400">Striping</span> &amp; Asphalt
                Maintenance
              </h1>

              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl">
                Burke Striping and Maintenance, LLC delivers crisp parking lot
                striping, high-visibility thermoplastic line marking, protective
                sealcoating, and asphalt and concrete repairs built for safety
                and curb appeal.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-zinc-200 max-w-xl pt-1">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Parking Lot &amp; Road Striping</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Thermoplastic Line Marking</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Asphalt Sealcoating</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Asphalt &amp; Concrete Patch Work</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-zinc-900/90 border border-zinc-600 rounded-md hover:border-yellow-400 hover:bg-zinc-900 transition-colors duration-150 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-yellow-400" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-zinc-200 hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Services &amp; Cost Estimator</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Embedded Quick Estimate Form Card */}
            <div className="lg:col-span-5 lg:max-w-md lg:ml-auto w-full">
              <HeroQuickForm />
            </div>
          </div>
        </div>

        {/* Clean Business Quick-Facts Bar directly below Hero */}
        <div className="relative bg-zinc-900/95 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-8 text-sm">
            <div className="flex items-center gap-3 text-zinc-200">
              <MapPin className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>{BUSINESS_INFO.fullAddress}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-200 tabular-nums">
              <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="hover:text-yellow-400 transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 text-zinc-200 tabular-nums">
              <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>{BUSINESS_INFO.hoursSummary}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Bento Section */}
      <section className="py-16 sm:py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-zinc-600">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight text-balance">
                Complete Surface Marking, Protection &amp; Repair
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:text-zinc-700 underline decoration-yellow-400 decoration-2 underline-offset-4 whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>View All Service Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => {
              const isLead = index === 0;
              return (
                <article
                  key={service.id}
                  className={`bg-white border border-zinc-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-400 ${
                    isLead ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div
                      className={`overflow-hidden bg-zinc-900 ${
                        isLead ? 'h-64 sm:h-72' : 'h-52'
                      }`}
                    >
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                        <span className="tabular-nums font-semibold text-zinc-900">
                          {service.number}.
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{service.categoryLabel}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-zinc-700 underline decoration-yellow-400 decoration-2 underline-offset-4 cursor-pointer"
                    >
                      <span>Request Service Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. About / Who We Are Split Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 rounded-lg overflow-hidden bg-zinc-900 min-h-[340px] max-h-[540px]">
              <ResilientImage
                src={IMAGES.crewPortrait}
                alt="Burke Striping and Maintenance, LLC team standing in front of their striped company trailer and airless striping machine"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-600">
                  Who We Are
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight text-balance">
                  Dedicated Craftsmanship &amp; Modern Striping Equipment
                </h2>
              </div>

              <p className="text-base text-zinc-600 leading-relaxed">
                Based in Broxton, Georgia, Burke Striping and Maintenance, LLC
                focuses on delivering durable, cost-effective pavement striping
                and maintenance solutions for local businesses, commercial
                properties, and roadways.
              </p>

              <ul className="space-y-3 text-sm sm:text-base text-zinc-700">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <span>
                    Clear, high-contrast line markings that guide drivers and
                    pedestrians safely
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <span>
                    Preventive sealcoating and crack repair to protect asphalt
                    investments
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <span>
                    Precision asphalt and concrete patch work for smooth,
                    hazard-free lots
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-900 rounded-md hover:bg-zinc-800 transition-colors duration-150 cursor-pointer"
                >
                  <span>About Our Company</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Project Showcase Preview */}
      <section className="py-16 sm:py-24 bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-yellow-400">
                Workmanship Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Clean Lines &amp; Protected Asphalt Surfaces
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>Browse Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGallery.map((item) => (
              <article
                key={item.id}
                className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-zinc-800">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className="text-yellow-400 font-medium">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.surfaceType}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Conversion Banner */}
      <EstimateBanner onNavigate={onNavigate} />
    </div>
  );
}
