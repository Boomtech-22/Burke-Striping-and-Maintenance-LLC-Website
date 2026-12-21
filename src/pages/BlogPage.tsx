import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogArticle, PageId } from '../types';
import { BLOG_ARTICLES } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { EstimateBanner } from '../components/EstimateBanner';

interface BlogPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  );

  if (selectedArticle) {
    return (
      <div>
        <section className="bg-zinc-950 text-white border-b border-zinc-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Pavement Guides</span>
            </button>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
                <span className="text-yellow-400 font-medium">
                  {selectedArticle.topic}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
                {selectedArticle.title}
              </h1>
            </div>
          </div>
        </section>

        <article className="py-12 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="aspect-[16/9] rounded-lg overflow-hidden bg-zinc-900 border border-zinc-200">
              <ResilientImage
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-lg text-zinc-700 leading-relaxed font-medium">
              {selectedArticle.excerpt}
            </p>

            <div className="space-y-8 border-t border-zinc-200 pt-8">
              {selectedArticle.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display text-2xl font-bold text-zinc-900">
                    {section.heading}
                  </h2>
                  <p className="text-base text-zinc-600 leading-relaxed">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-lg font-bold text-zinc-900">
                Key Takeaway
              </h3>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                {selectedArticle.takeaway}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors cursor-pointer"
                >
                  <span>Request an On-Site Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </article>

        <EstimateBanner onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-yellow-400">
              Pavement Maintenance Blog
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              Practical Guides for Safer, Longer-Lasting Asphalt &amp; Striping
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Clear explanations on sealcoating protection, thermoplastic
              markings, crack sealing, and parking lot layout planning from
              Burke Striping and Maintenance, LLC.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Articles Grid */}
      <section className="py-14 sm:py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-zinc-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-400"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="font-semibold text-zinc-900">
                        {article.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-zinc-900 leading-snug">
                      {article.title}
                    </h2>

                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedArticle(article);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-zinc-700 underline decoration-yellow-400 decoration-2 underline-offset-4 cursor-pointer"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EstimateBanner onNavigate={onNavigate} />
    </div>
  );
}
