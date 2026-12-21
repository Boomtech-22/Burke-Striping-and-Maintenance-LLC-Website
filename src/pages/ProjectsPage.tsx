import { useState, useEffect } from 'react';
import { Maximize2, X, Check, ArrowRight } from 'lucide-react';
import { GalleryItem, PageId } from '../types';
import { GALLERY_ITEMS, BEFORE_AFTER_SEALCOAT } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { EstimateBanner } from '../components/EstimateBanner';

interface ProjectsPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

type GalleryFilter =
  | 'all'
  | 'striping'
  | 'ada'
  | 'thermoplastic'
  | 'sealcoating'
  | 'repair';

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'striping', label: 'Asphalt Striping' },
  { id: 'ada', label: 'ADA Compliance' },
  { id: 'thermoplastic', label: 'Thermoplastic' },
  { id: 'sealcoating', label: 'Sealcoating' },
  { id: 'repair', label: 'Asphalt & Concrete Repair' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-yellow-400">
              Projects &amp; Gallery
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              Pavement Striping, Sealcoating &amp; Repair Gallery
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Sort through real job-site examples of our parking lot layouts,
              ADA compliance markings, thermoplastic roadway lines, sealcoating
              finishes, and flush surface patching.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Gallery Grid */}
      <section className="py-14 sm:py-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter gallery by service type"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-zinc-200 rounded-lg"
            >
              {GALLERY_FILTERS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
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

            <p className="text-xs sm:text-sm text-zinc-600 tabular-nums">
              Showing {filteredItems.length} of {GALLERY_ITEMS.length} work
              examples
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-zinc-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-400"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group relative block w-full aspect-[4/3] overflow-hidden bg-zinc-900 text-left cursor-pointer"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-950/85 text-white text-xs font-medium">
                      <Maximize2 className="w-3.5 h-3.5 text-yellow-400" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="font-semibold text-zinc-900">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.surfaceType}</span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-zinc-900">
                      {item.title}
                    </h2>

                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="pt-1 space-y-1.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs text-zinc-700"
                        >
                          <Check className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-zinc-700 underline decoration-yellow-400 decoration-2 underline-offset-4 cursor-pointer"
                  >
                    <span>Request Similar Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Sealcoating Comparison */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-zinc-600">
              {BEFORE_AFTER_SEALCOAT.location}
            </p>
            <h2 className="font-display text-3xl font-bold text-zinc-900 tracking-tight">
              {BEFORE_AFTER_SEALCOAT.title}
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              {BEFORE_AFTER_SEALCOAT.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="bg-zinc-50 border border-zinc-200 rounded-lg overflow-hidden">
              <div className="aspect-[3/4] max-h-[520px] w-full overflow-hidden bg-zinc-900">
                <ResilientImage
                  src={BEFORE_AFTER_SEALCOAT.beforeImage}
                  alt={BEFORE_AFTER_SEALCOAT.beforeAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 border-t border-zinc-200 flex items-center justify-between text-sm">
                <span className="font-semibold text-zinc-900">Before</span>
                <span className="text-zinc-600">
                  Weathered, faded asphalt prior to sealcoating
                </span>
              </figcaption>
            </figure>

            <figure className="bg-zinc-50 border border-zinc-200 rounded-lg overflow-hidden">
              <div className="aspect-[3/4] max-h-[520px] w-full overflow-hidden bg-zinc-900">
                <ResilientImage
                  src={BEFORE_AFTER_SEALCOAT.afterImage}
                  alt={BEFORE_AFTER_SEALCOAT.afterAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 border-t border-zinc-200 flex items-center justify-between text-sm">
                <span className="font-semibold text-zinc-900">After</span>
                <span className="text-zinc-600">
                  Freshly sealcoated protective black finish
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  {selectedItem.categoryLabel} · {selectedItem.surfaceType}
                </p>
                <h3 className="font-display text-lg font-bold text-zinc-900">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="w-10 h-10 rounded-md flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] bg-zinc-900 overflow-hidden">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-50">
              <p className="text-sm text-zinc-600 max-w-xl leading-relaxed">
                {selectedItem.description}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <EstimateBanner onNavigate={onNavigate} />
    </div>
  );
}
