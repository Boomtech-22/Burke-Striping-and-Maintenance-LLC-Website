import { Check, MapPin, Phone, Clock, Mail, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { EstimateBanner } from '../components/EstimateBanner';

interface AboutPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

const OPERATING_PRINCIPLES = [
  {
    number: '01',
    title: 'Safety & Traffic Clarity',
    description:
      'Every parking stall, crosswalk, directional arrow, and fire lane is laid out so drivers and pedestrians move safely across your property.',
  },
  {
    number: '02',
    title: 'Durable Materials & Equipment',
    description:
      'We pair reliable airless striping machinery, thermoplastic applications, and protective asphalt sealers built to withstand Georgia sun and traffic.',
  },
  {
    number: '03',
    title: 'Preventive Pavement Protection',
    description:
      'From timely crack sealing and structural patch work to full-surface sealcoating, our work helps extend the usable lifespan of existing pavement.',
  },
  {
    number: '04',
    title: 'Dependable Local Scheduling',
    description:
      'Operating Monday through Saturday from Broxton, Georgia, we coordinate around your business hours to minimize lot disruption.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-yellow-400">About Us</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              Built on Quality Pavement Work That Stands the Test of Time
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Burke Striping and Maintenance, LLC is a pavement maintenance and
              line-striping contractor based in Broxton, Georgia, serving
              businesses, commercial properties, and roadways.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Split */}
      <section className="py-16 sm:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-600">
                  Who We Are
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight text-balance">
                  Protecting Safety, Functionality &amp; Curb Appeal
                </h2>
              </div>

              <p className="text-base text-zinc-600 leading-relaxed">
                At Burke Striping and Maintenance, LLC, we specialize in
                precision parking lot and road striping, thermoplastic line
                marking, asphalt sealcoating, and asphalt and concrete patch
                work.
              </p>

              <p className="text-base text-zinc-600 leading-relaxed">
                Our team is dedicated to enhancing the safety, organization, and
                overall curb appeal of commercial properties and roadways. By
                combining careful surface preparation and craftsmanship with
                modern application equipment, we deliver crisp, durable results
                across every paved surface we maintain.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors cursor-pointer"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-900 bg-zinc-100 rounded-md hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  <span>View Work Gallery</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <figure className="rounded-lg overflow-hidden bg-zinc-900 border border-zinc-200 flex flex-col">
                <div className="aspect-[3/4] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.crewPortrait}
                    alt="Burke Striping and Maintenance, LLC crew standing by their company trailer and line striper"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-zinc-50 text-xs text-zinc-600">
                  Our team &amp; airless striping rig · Broxton, GA
                </figcaption>
              </figure>
              <figure className="rounded-lg overflow-hidden bg-zinc-900 border border-zinc-200 flex flex-col">
                <div className="aspect-[3/4] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.sealcoatTankPortrait}
                    alt="Burke Sealcoating and Striping tank trailer for asphalt sealcoating, crack filling, and pavement markings"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-zinc-50 text-xs text-zinc-600">
                  Burke Sealcoating &amp; Striping equipment trailer
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles Grid */}
      <section className="py-16 sm:py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-semibold text-zinc-600">Our Approach</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight text-balance">
              Practical Standards on Every Job Site
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OPERATING_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-8 space-y-3"
              >
                <p className="font-display text-sm font-bold text-yellow-600 tabular-nums">
                  {item.number}.
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Base & What We Service */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-600">
                  Surfaces &amp; Properties We Maintain
                </p>
                <h2 className="font-display text-3xl font-bold text-zinc-900 tracking-tight text-balance">
                  Focused Solutions for Commercial &amp; Roadway Pavement
                </h2>
              </div>
              <p className="text-base text-zinc-600 leading-relaxed">
                Clean striping and sound asphalt matter for every property
                welcoming drivers, delivery vehicles, and foot traffic.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-zinc-700">
                {[
                  'Commercial & retail parking lots',
                  'Roadways, highways & crosswalks',
                  'Office & medical facility lots',
                  'Industrial yards & loading zones',
                  'ADA accessible stalls & fire lanes',
                  'Asphalt & concrete drive aprons',
                ].map((label) => (
                  <li key={label} className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-zinc-950 text-white rounded-lg p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-xl font-bold">
                Broxton, Georgia Office
              </h3>
              <div className="space-y-4 text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.fullAddress}</span>
                </div>
                <div className="flex items-start gap-3 tabular-nums">
                  <Phone className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="hover:text-yellow-400 transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="hover:text-yellow-400 transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
                <div className="flex items-start gap-3 tabular-nums">
                  <Clock className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <p>{BUSINESS_INFO.hoursSummary}</p>
                    <p className="text-zinc-400">{BUSINESS_INFO.sundayHours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EstimateBanner onNavigate={onNavigate} />
    </div>
  );
}
