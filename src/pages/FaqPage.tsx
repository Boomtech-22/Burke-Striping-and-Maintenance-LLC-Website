import { useState } from 'react';
import { ChevronDown, ArrowRight, Phone } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO, FAQ_ITEMS } from '../data/siteContent';
import { EstimateBanner } from '../components/EstimateBanner';

interface FaqPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

type FaqFilter = 'all' | 'striping' | 'sealcoating' | 'repair' | 'estimates';

const FAQ_CATEGORIES: { id: FaqFilter; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'striping', label: 'Striping & Thermoplastic' },
  { id: 'sealcoating', label: 'Sealcoating' },
  { id: 'repair', label: 'Asphalt Repair' },
  { id: 'estimates', label: 'Estimates & Hours' },
];

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [activeCategory, setActiveCategory] = useState<FaqFilter>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    activeCategory === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-yellow-400">
              Frequently Asked Questions
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              Answers About Striping, Sealcoating &amp; Pavement Repair
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Practical guidance on how we approach parking lot layouts,
              thermoplastic markings, sealcoating preparation, and estimate
              scheduling.
            </p>
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="py-14 sm:py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            role="tablist"
            aria-label="Filter FAQ topics"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-zinc-200 rounded-lg"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-zinc-950 text-yellow-400'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-zinc-200 rounded-lg divide-y divide-zinc-200">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 hover:bg-zinc-50 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-medium text-zinc-500">
                        <span className="tabular-nums font-semibold text-zinc-800">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>{' '}
                        · {faq.categoryLabel}
                      </span>
                      <h2 className="font-display text-base sm:text-lg font-bold text-zinc-900">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-600 shrink-0 mt-1 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-zinc-950' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="px-6 pb-6 pt-1 text-sm sm:text-base text-zinc-600 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Question Box */}
          <div className="bg-zinc-900 text-white rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold">
                Have a question specific to your parking lot?
              </h3>
              <p className="text-sm text-zinc-300">
                Speak directly with our team Monday – Saturday, 9:00 AM – 5:00
                PM.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-zinc-800 border border-zinc-700 rounded-md hover:bg-zinc-700 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-yellow-400" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Ask Us Online</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <EstimateBanner onNavigate={onNavigate} />
    </div>
  );
}
