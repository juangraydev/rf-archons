import { useState, useMemo } from 'react';
import DROP_LIST_DATA from '../../../public/droplist/droplist.json';
import { Search, Clock, MapPin, Skull } from 'lucide-react';

const DropListPage = () => {
  const [search, setSearch] = useState('');
  const [zone, setZone] = useState('ALL ZONES');
  const [pitBossOnly, setPitBossOnly] = useState(false);

  const zones = ['ALL ZONES', ...new Set(DROP_LIST_DATA.map((entry) => entry.zone))];

  const filteredDrops = useMemo(() => {
    return DROP_LIST_DATA.filter((entry) => {
      const matchZone = zone === 'ALL ZONES' || entry.zone === zone;
      const matchPitBoss = !pitBossOnly || entry.type === 'PIT BOSS';
      const q = search.toLowerCase();
      const matchSearch =
        entry.monster.toLowerCase().includes(q) ||
        entry.zone.toLowerCase().includes(q) ||
        entry.drops.some((d) => d.name.toLowerCase().includes(q));
      return matchZone && matchPitBoss && matchSearch;
    });
  }, [search, zone, pitBossOnly]);

  const getDropPillStyle = (tier) => {
    switch (tier) {
      case 'intense':
        return 'bg-orange-500/20 text-amber-200 border-amber-400/50';
      case 'talic':
        return 'bg-red-500/15 text-red-200 border-red-400/45';
      case 'currency':
        return 'bg-yellow-500/15 text-yellow-200 border-yellow-400/45';
      default:
        return 'bg-white/10 text-[#e5ddd5] border-white/20';
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-reveal-stack">
        <div className="rounded-2xl bg-gradient-to-r from-[var(--t-s5)] via-[var(--t-s1)] to-[var(--t-s5)] border border-orange-500/30 p-8 sm:p-10 text-center">
          <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
            GAME INFO • MONSTER & PIT BOSS LOOT
          </span>
          <h1 className="mt-2 font-cinzel text-3xl sm:text-5xl font-black tracking-wide uppercase text-white">
            DROP <span className="text-amber-400">LIST</span>
          </h1>
          <p className="mt-3 text-sm text-[#a89f96] max-w-2xl mx-auto">
            Search by monster name, zone, or item (Relic, Leon, Excelsiar, Elemental, Talic) to plan your farming routes across Novus.
          </p>

          <div className="mt-6 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search monster or item (e.g. Dagnu, Relic, Excelsiar)..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--t-s4)] border border-orange-500/30 text-xs sm:text-sm text-white placeholder-[#786e65] focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Pit Boss Toggle */}
            <button
              onClick={() => setPitBossOnly((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-rajdhani text-xs font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                pitBossOnly
                  ? 'bg-gradient-to-r from-[var(--t-deep)] to-orange-600 border-amber-400 text-white shadow-[0_0_18px_color-mix(in_srgb,var(--t-deep)_50%,transparent)]'
                  : 'bg-[var(--t-s4)] border-orange-500/30 text-[#d6cdc5] hover:border-amber-400'
              }`}
            >
              <Skull className="w-4 h-4" />
              Pit Boss Only: {pitBossOnly ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Zone Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {zones.map((z) => (
            <button
              key={z}
              onClick={() => setZone(z)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-rajdhani font-bold tracking-widest uppercase transition-all cursor-pointer ${
                zone === z
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-[0_0_15px_color-mix(in_srgb,var(--t-accent)_50%,transparent)]'
                  : 'bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] hover:text-white'
              }`}
            >
              {z}
            </button>
          ))}
        </div>

        {/* Color Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#a89f96]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Intense / Relic / Leon
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" /> Talics / Runes / Gems
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-300" /> Accessories / Currency
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-stone-300" /> Materials
          </span>
        </div>

        {/* Drop Cards */}
        <div className="space-y-3">
          {filteredDrops.map((entry) => (
            <div
              key={entry.id}
              className={`cyber-card rounded-2xl bg-[var(--t-s1)] border p-5 transition-all ${
                entry.type === 'PIT BOSS'
                  ? 'border-red-500/40 hover:border-amber-400/60 shadow-[0_0_24px_color-mix(in_srgb,var(--t-deep)_12%,transparent)]'
                  : 'border-orange-500/20 hover:border-orange-400/45'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-rajdhani font-bold uppercase ${
                        entry.type === 'PIT BOSS'
                          ? 'bg-gradient-to-r from-[var(--t-deep)] to-amber-600 text-white shadow-[0_0_12px_color-mix(in_srgb,var(--t-deep)_55%,transparent)]'
                          : entry.type === 'ELITE'
                          ? 'bg-orange-500/25 text-amber-300 border border-amber-400/40'
                          : 'bg-stone-700/60 text-stone-300'
                      }`}
                    >
                      {entry.type}
                    </span>
                    <span className="text-xs font-rajdhani font-bold text-[#a89f96]">Lv. {entry.level}</span>
                    <span className="text-xs text-[#8a7f76] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" /> {entry.respawn}
                    </span>
                  </div>
                  <h3 className="font-cinzel text-sm sm:text-base font-bold text-white">
                    {entry.monster}
                  </h3>
                  <div className="text-xs text-amber-300/85 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    {entry.zone}
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-wrap gap-2">
                  {entry.drops.map((drop) => (
                    <div
                      key={drop.name}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs ${getDropPillStyle(
                        drop.tier
                      )}`}
                    >
                      <span className="font-medium">{drop.name}</span>
                      <span className="px-1.5 py-0.5 rounded bg-black/45 font-rajdhani text-[11px] font-bold">
                        {drop.rate}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {filteredDrops.length === 0 && (
            <div className="text-center py-12 rounded-2xl bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] text-sm">
              No monsters or items match your current filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DropListPage;
