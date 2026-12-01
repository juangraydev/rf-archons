import { useState, useEffect } from 'react';
import { RACES_DATA } from '../../data/siteData';
import RaceEmblemShowcase from '../shared/RaceEmblemShowcase';

const ThreeRacesSection = () => {
  const [selection, setSelection] = useState({ id: 'bellato', delay: 1000 });
  const selectedRaceId = selection.id;
  const race = RACES_DATA[selectedRaceId];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSelection(({ id }) => {
        const raceIds = Object.keys(RACES_DATA);
        return { id: raceIds[(raceIds.indexOf(id) + 1) % raceIds.length], delay: 1000 };
      });
    }, selection.delay);
    return () => window.clearTimeout(timer);
  }, [selection]);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
            CHOOSE YOUR ALLEGIANCE
          </span>
          <h2 className="mt-2 font-cinzel text-2xl sm:text-4xl font-black tracking-wide uppercase text-white">
            THE THREE <span className="text-amber-400">RACES</span>
          </h2>
          <p className="mt-3 text-sm text-[#a89f96]">
            Three rival empires locked in an eternal struggle for the volcanic ore mines of Novus.
          </p>
        </div>

        {/* Race Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {Object.values(RACES_DATA).map((r) => {
            const active = r.id === selectedRaceId;
            return (
              <button
                key={r.id}
                onClick={() => setSelection({ id: r.id, delay: 4000 })}
                aria-pressed={active}
                className={`px-5 py-2.5 rounded-xl font-rajdhani text-xs sm:text-sm font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--t-s5)] text-white shadow-[0_0_22px_color-mix(in_srgb,var(--t-accent)_30%,transparent)]'
                    : 'bg-[var(--t-s1)] border-orange-500/20 text-[#a89f96] hover:text-white'
                }`}
                style={active ? { borderColor: r.accent } : {}}
              >
                {r.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Race Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span
              className={`inline-block px-3 py-1 rounded-full text-[11px] font-rajdhani font-bold tracking-widest uppercase border ${race.badgeClass}`}
            >
              {race.tagline}
            </span>
            <div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-black uppercase text-white">
                {race.name}
              </h3>
              <p className="mt-1 text-xs font-rajdhani font-semibold tracking-wider uppercase text-amber-400/90">
                Signature Arsenal: {race.signature}
              </p>
            </div>
            <p className="text-sm text-[#d6cdc5] leading-relaxed">{race.description}</p>

            <ul className="space-y-2.5 pt-1">
              {race.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-sm text-[#faf6f0]">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: race.accent, boxShadow: `0 0 8px ${race.accent}` }}
                  />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {race.stats.map((st) => (
                <div key={st.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-rajdhani font-bold tracking-wider">
                    <span className="text-[#a89f96]">{st.label}</span>
                    <span className="text-white">{st.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${st.value}%`,
                        backgroundColor: race.accent,
                        boxShadow: `0 0 10px ${race.accent}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <RaceEmblemShowcase race={race} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreeRacesSection;
