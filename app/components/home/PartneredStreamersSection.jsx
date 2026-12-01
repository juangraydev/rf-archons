import { useState } from 'react';
import STREAMERS_DATA from '../../../public/streamers/streamers.json';
import { ChevronRight, ChevronLeft, Radio } from 'lucide-react';

const PartneredStreamersSection = ({ onNotify }) => {
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(STREAMERS_DATA.length / perPage));
  const currentStreamers = STREAMERS_DATA.slice((page - 1) * perPage, page * perPage);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
              CREATOR PROGRAM
            </span>
            <h2 className="mt-1 font-cinzel text-2xl sm:text-4xl font-black tracking-wide uppercase text-white">
              PARTNERED <span className="text-amber-400">STREAMERS</span>
            </h2>
          </div>
          <button
            onClick={() => onNotify('Streamer Partner application form opened!')}
            className="self-start sm:self-auto px-4 py-2 rounded-lg bg-[var(--t-s2)] border border-orange-500/30 hover:border-amber-400 text-xs font-rajdhani font-bold tracking-widest uppercase text-amber-200 transition-colors cursor-pointer"
          >
            Apply as Partner
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {currentStreamers.map((streamer) => (
            <div
              key={streamer.id}
              onClick={() => onNotify(`Opening ${streamer.name}'s ${streamer.platform} channel...`)}
              className="cyber-card group relative rounded-xl bg-[var(--t-s1)] border border-orange-500/20 overflow-hidden hover:border-amber-400/60 transition-all cursor-pointer"
            >
              <div className={`relative h-28 bg-gradient-to-br ${streamer.color} flex items-center justify-center`}>
                <div className="w-14 h-14 rounded-full bg-black/50 border-2 border-amber-200/35 flex items-center justify-center font-cinzel text-lg font-black text-white shadow-lg group-hover:scale-110 transition-transform">
                  {streamer.initials}
                </div>

                {streamer.live ? (
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-rajdhani font-bold tracking-wider shadow-[0_0_12px_color-mix(in_srgb,var(--t-deep)_85%,transparent)]">
                    <Radio className="w-3 h-3 animate-pulse" />
                    LIVE
                  </span>
                ) : (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/65 text-[#a89f96] text-[10px] font-rajdhani font-bold">
                    OFFLINE
                  </span>
                )}

                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/55 backdrop-blur-sm text-[10px] text-amber-100 font-semibold">
                  {streamer.platform}
                </span>
              </div>

              <div className="p-3.5 text-center">
                <div className="font-rajdhani text-sm font-bold text-white truncate">
                  {streamer.name}
                </div>
                <div className="mt-1 flex items-center justify-center gap-2 text-[11px] text-[#a89f96]">
                  <span>{streamer.race}</span>
                  <span>•</span>
                  <span className={streamer.live ? 'text-amber-300 font-semibold' : 'text-[#786e65]'}>
                    {streamer.live ? `${streamer.viewers} watching` : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {STREAMERS_DATA.length === 0 && (
          <div className="text-center py-12 rounded-2xl bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] text-sm">
            No streamer data available.
          </div>
        )}

        {/* Pagination */}
        {STREAMERS_DATA.length > 0 && <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg bg-[var(--t-s1)] border border-orange-500/25 text-[#d6cdc5] disabled:opacity-40 hover:border-amber-400 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {[...Array(totalPages)].map((_, idx) => {
            const pNum = idx + 1;
            return (
              <button
                key={pNum}
                onClick={() => setPage(pNum)}
                className={`w-9 h-9 rounded-lg font-rajdhani text-xs font-bold transition-all cursor-pointer ${
                  page === pNum
                    ? 'bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] text-white shadow-[0_0_16px_color-mix(in_srgb,var(--t-accent)_50%,transparent)]'
                    : 'bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] hover:text-white'
                }`}
              >
                {pNum}
              </button>
            );
          })}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg bg-[var(--t-s1)] border border-orange-500/25 text-[#d6cdc5] disabled:opacity-40 hover:border-amber-400 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>}
      </div>
    </section>
  );
};

export default PartneredStreamersSection;
