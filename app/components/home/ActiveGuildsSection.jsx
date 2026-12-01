import { useState } from 'react';
import GUILDS_DATA from '../../../public/guilds/guilds.json';
import { Users } from 'lucide-react';
import GuildCrestSVG from '../shared/GuildCrestSVG';

const ActiveGuildsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedGuilds = showAll ? GUILDS_DATA : GUILDS_DATA.slice(0, 8);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
              ELITE FACTIONS
            </span>
            <h2 className="mt-1 font-cinzel text-2xl sm:text-4xl font-black tracking-wide uppercase text-white">
              ACTIVE <span className="text-amber-400">GUILDS</span>
            </h2>
          </div>
          <div className="text-xs font-rajdhani font-bold tracking-widest text-emerald-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {GUILDS_DATA.length} REGISTERED WAR GUILDS
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayedGuilds.map((guild) => (
            <div
              key={guild.id}
              className="cyber-card rounded-xl bg-[var(--t-s1)] border border-orange-500/20 p-5 text-center hover:border-amber-400/50 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--t-accent)_20%,transparent)] transition-all"
            >
              <GuildCrestSVG type={guild.emblemType} race={guild.race} />
              <h3 className="mt-4 font-cinzel text-xs sm:text-sm font-bold tracking-wider uppercase text-white truncate">
                {guild.name}
              </h3>
              <div className="mt-2 flex items-center justify-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-rajdhani font-bold uppercase ${
                    guild.race === 'Bellato'
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                      : guild.race === 'Cora'
                      ? 'bg-orange-500/15 text-orange-300 border border-orange-400/30'
                      : 'bg-red-500/15 text-red-300 border border-red-400/30'
                  }`}
                >
                  {guild.race}
                </span>
                <span className="text-[11px] text-[#a89f96] flex items-center gap-1">
                  <Users className="w-3 h-3 text-amber-400" /> {guild.members}/50
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-orange-500/15 text-[11px] text-[#a89f96]">
                Leader: <span className="text-amber-200 font-semibold">{guild.leader}</span>
              </div>
            </div>
          ))}
        </div>

        {GUILDS_DATA.length === 0 && (
          <div className="text-center py-12 rounded-2xl bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] text-sm">
            No guild data available.
          </div>
        )}

        {GUILDS_DATA.length > 0 && <div className="mt-8 text-center">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] hover:from-amber-400 hover:via-orange-500 hover:to-[var(--t-deep-hi)] text-white font-rajdhani text-xs font-bold tracking-widest uppercase shadow-[0_0_22px_color-mix(in_srgb,var(--t-accent)_45%,transparent)] transition-all cursor-pointer"
          >
            {showAll ? 'SHOW FEWER GUILDS' : 'VIEW MORE'}
          </button>
        </div>}
      </div>
    </section>
  );
};

export default ActiveGuildsSection;
