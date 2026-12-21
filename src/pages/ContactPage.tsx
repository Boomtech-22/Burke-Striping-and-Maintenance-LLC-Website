import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES } from '../data/siteContent';
import { EstimateForm } from '../components/EstimateForm';
import { CostEstimator } from '../components/CostEstimator';

interface ContactPageProps {
  preselectedService?: string;
  initialDetails?: string;
  onNavigate: (
    page: PageId,
    preselectedService?: string,
    estimatorSummary?: string
  ) => void;
}

export function ContactPage({
  preselectedService,
  initialDetails,
  onNavigate,
}: ContactPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-yellow-400">
              Contact &amp; Estimates
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              Request an Estimate from Burke Striping &amp; Maintenance
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Call us directly, send an email, or complete the estimate form
              below to discuss your parking lot, roadway, sealcoating, or repair
              project.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Info + Estimate Form */}
      <section className="py-14 sm:py-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-zinc-950 text-white rounded-lg p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <img
                    src={IMAGES.logo}
                    alt="Burke Striping and Maintenance, LLC official logo"
                    className="w-20 h-20 rounded-md object-contain bg-black border border-zinc-800 shrink-0"
                  />
                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl sm:text-2xl font-bold">
                      {BUSINESS_INFO.legalName}
                    </h2>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      Serving commercial properties, local businesses, and
                      roadways from Broxton, Georgia.
                    </p>
                  </div>
                </div>

                <div className="space-y-5 pt-2 border-t border-zinc-800 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-zinc-400 mb-0.5">
                        Phone
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-base font-semibold text-white hover:text-yellow-400 transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-zinc-400 mb-0.5">
                        Email
                      </p>
                      <a
                        href={BUSINESS_INFO.emailHref}
                        className="text-sm sm:text-base font-medium text-white hover:text-yellow-400 transition-colors break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-zinc-400 mb-0.5">
                        Address
                      </p>
                      <p className="text-sm sm:text-base text-zinc-100">
                        {BUSINESS_INFO.streetAddress}
                        <br />
                        {BUSINESS_INFO.cityStateZip}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                    <div className="tabular-nums">
                      <p className="text-xs font-medium text-zinc-400 mb-0.5">
                        Working Hours
                      </p>
                      <p className="text-sm sm:text-base text-zinc-100">
                        {BUSINESS_INFO.hoursSummary}
                      </p>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {BUSINESS_INFO.sundayHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-zinc-200 rounded-lg p-6 space-y-2">
                <h3 className="font-display text-base font-bold text-zinc-900">
                  What to Include in Your Request
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Sharing your property location, approximate lot size or stall
                  count, and whether you need striping, thermoplastic markings,
                  sealcoating, or patching helps us prepare an accurate site
                  evaluation.
                </p>
              </div>
            </div>

            {/* Estimate Form Column */}
            <div id="contact-form-section" className="lg:col-span-7">
              <EstimateForm
                preselectedService={preselectedService}
                initialDetails={initialDetails}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Cost Estimator directly accessible on Contact Page */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-zinc-600">
              Instant Budget Planning
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
              Need a Ballpark Quote Range First?
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              Calculate an instant estimated range below and send the details
              directly into the estimate form above.
            </p>
          </div>
          <CostEstimator
            onNavigate={(page, svc, summary) => {
              onNavigate(page, svc, summary);
              const el = document.getElementById('contact-form-section');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />
        </div>
      </section>
    </div>
  );
}
