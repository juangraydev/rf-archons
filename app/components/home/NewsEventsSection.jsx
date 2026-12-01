import { useState } from 'react';
import NEWS_ITEMS from '../../../public/news/news.json';
import { ChevronDown } from 'lucide-react';

const NewsEventsSection = () => {
  const [filter, setFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(1);

  const filters = ['ALL', 'NEWS', 'EVENTS', 'UPDATES'];
  const filteredNews =
    filter === 'ALL' ? NEWS_ITEMS : NEWS_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
              NOVUS DISPATCH
            </span>
            <h2 className="mt-1 font-cinzel text-2xl sm:text-3xl font-black tracking-wide uppercase text-white">
              NEWS & <span className="text-amber-400">EVENTS</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] text-white shadow-[0_0_16px_color-mix(in_srgb,var(--t-accent)_45%,transparent)]'
                    : 'bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredNews.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className={`cyber-card ${isOpen ? 'cyber-card-active' : ''} rounded-xl bg-[var(--t-s1)] border transition-all cursor-pointer ${
                  isOpen
                    ? 'border-amber-500/50 shadow-[0_0_24px_color-mix(in_srgb,var(--t-accent)_18%,transparent)]'
                    : 'border-orange-500/20 hover:border-orange-400/40'
                }`}
              >
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-rajdhani font-bold tracking-widest uppercase bg-orange-500/20 text-amber-300 border border-amber-400/30">
                        {item.category}
                      </span>
                      <span className="text-xs text-[#8a7f76] font-rajdhani font-semibold">{item.date}</span>
                    </div>
                    <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#faf6f0]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a89f96]">{item.summary}</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-orange-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-amber-300' : ''
                    }`}
                  />
                </div>
                {isOpen && (
                  <div className="px-5 pb-5 pt-3 border-t border-orange-500/15 text-xs sm:text-sm text-[#e5ddd5] whitespace-pre-line leading-relaxed bg-[var(--t-s2)]/70 rounded-b-xl">
                    {item.details}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewsEventsSection;
