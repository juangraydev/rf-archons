import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { TOP_PLAYERS_DATA, TOP_GUILDS_RANKING, ARCHONS_COUNCIL_DATA } from '../../data/siteData';

const RankingsSection = () => {
  const [boardTab, setBoardTab] = useState('PLAYERS');
  const [raceFilter, setRaceFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const boardTabs = [
    { id: 'PLAYERS', label: 'Top Players' },
    { id: 'GUILDS', label: 'Top Guilds' },
    { id: 'PVP', label: 'PvP Points' },
    { id: 'ARCHONS', label: 'Archons / Council' },
  ];

  const getRankBadge = (rank) => {
    if (rank === 1)
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-400/20 border border-amber-400/60 text-amber-300 font-rajdhani text-xs font-black shadow-[0_0_12px_color-mix(in_srgb,var(--t-hi)_40%,transparent)]">
          #1
        </span>
      );
    if (rank === 2)
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-stone-300/20 border border-stone-300/50 text-stone-200 font-rajdhani text-xs font-black">
          #2
        </span>
      );
    if (rank === 3)
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 border border-orange-400/50 text-orange-300 font-rajdhani text-xs font-black">
          #3
        </span>
      );
    return <span className="font-rajdhani text-xs font-bold text-[#a89f96] pl-2">#{rank}</span>;
  };

  const getRaceDot = (race) => (
    <span
      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
        race === 'Bellato'
          ? 'bg-amber-400 shadow-[0_0_8px_var(--t-hi)]'
          : race === 'Cora'
          ? 'bg-orange-500 shadow-[0_0_8px_var(--t-accent)]'
          : 'bg-red-500 shadow-[0_0_8px_#ef4444]'
      }`}
    />
  );

  const filteredRows = useMemo(() => {
    const q = searchQuery.toLowerCase();
    const matchRace = (r) => raceFilter === 'ALL' || r.toUpperCase() === raceFilter;

    if (boardTab === 'GUILDS') {
      return TOP_GUILDS_RANKING.filter(
        (g) =>
          matchRace(g.race) &&
          (g.name.toLowerCase().includes(q) || g.leader.toLowerCase().includes(q))
      );
    }
    if (boardTab === 'ARCHONS') {
      return ARCHONS_COUNCIL_DATA.filter(
        (a) =>
          matchRace(a.race) &&
          (a.name.toLowerCase().includes(q) ||
            a.role.toLowerCase().includes(q) ||
            a.guild.toLowerCase().includes(q))
      );
    }
    const base =
      boardTab === 'PVP'
        ? [...TOP_PLAYERS_DATA].sort((a, b) => b.pvp - a.pvp)
        : TOP_PLAYERS_DATA;
    return base.filter(
      (p) =>
        matchRace(p.race) &&
        (p.name.toLowerCase().includes(q) ||
          p.guild.toLowerCase().includes(q) ||
          p.className.toLowerCase().includes(q))
    );
  }, [boardTab, raceFilter, searchQuery]);

  const hasRankingData = (
    boardTab === 'GUILDS' ? TOP_GUILDS_RANKING :
    boardTab === 'ARCHONS' ? ARCHONS_COUNCIL_DATA :
    TOP_PLAYERS_DATA
  ).length > 0;

  return (
    <section id="ranking" className="py-20 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
            HALL OF ARCHONS
          </span>
          <h2 className="mt-2 font-cinzel text-2xl sm:text-4xl font-black tracking-wide uppercase text-white">
            SERVER <span className="text-amber-400">RANKINGS</span>
          </h2>
        </div>

        {/* Leaderboard Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {boardTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setBoardTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-rajdhani font-bold tracking-widest uppercase transition-all cursor-pointer ${
                boardTab === t.id
                  ? 'bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] text-white shadow-[0_0_18px_color-mix(in_srgb,var(--t-accent)_45%,transparent)]'
                  : 'bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Race Filter + Search Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['ALL', 'BELLATO', 'CORA', 'ACCRETIA'].map((tab) => (
              <button
                key={tab}
                onClick={() => setRaceFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-rajdhani font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  raceFilter === tab
                    ? 'bg-orange-500/25 border border-amber-400 text-amber-200'
                    : 'bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search character or guild..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--t-s1)] border border-orange-500/25 text-xs text-white placeholder-[#786e65] focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="cyber-card rounded-2xl bg-[var(--t-s1)]/95 border border-orange-500/25 overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.6)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-orange-500/20 bg-[var(--t-s2)] text-[11px] font-rajdhani font-bold tracking-widest uppercase text-amber-300">
                  <th className="py-3.5 px-4">Rank</th>
                  <th className="py-3.5 px-4">{boardTab === 'GUILDS' ? 'Guild' : 'Warrior'}</th>
                  <th className="py-3.5 px-4">
                    {boardTab === 'GUILDS'
                      ? 'Leader'
                      : boardTab === 'ARCHONS'
                      ? 'Council Position'
                      : 'Class'}
                  </th>
                  <th className="py-3.5 px-4 text-center">
                    {boardTab === 'GUILDS' ? 'Members' : 'Lv.'}
                  </th>
                  <th className="py-3.5 px-4 text-right">
                    {boardTab === 'GUILDS'
                      ? 'Guild Points'
                      : boardTab === 'PVP'
                      ? 'PvP Points'
                      : 'CPT Points'}
                  </th>
                  <th className="py-3.5 px-4">{boardTab === 'GUILDS' ? 'Grade' : 'Guild'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-500/10 text-sm">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[#a89f96] text-xs">
                      {hasRankingData ? 'No entries match your current filter.' : 'No ranking data available.'}
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row, idx) => (
                    <tr key={row.name} className="hover:bg-orange-500/10 transition-colors">
                      <td className="py-3.5 px-4">{getRankBadge(idx + 1)}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          {getRaceDot(row.race)}
                          <span className="font-semibold text-[#faf6f0]">{row.name}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#d6cdc5]">
                        {boardTab === 'GUILDS'
                          ? row.leader
                          : boardTab === 'ARCHONS'
                          ? row.role
                          : row.className}
                      </td>
                      <td className="py-3.5 px-4 text-center font-rajdhani text-xs font-bold text-amber-200">
                        {boardTab === 'GUILDS' ? `${row.members}/50` : row.level}
                      </td>
                      <td className="py-3.5 px-4 text-right font-rajdhani text-sm font-bold text-amber-400">
                        {boardTab === 'GUILDS'
                          ? row.points.toLocaleString()
                          : boardTab === 'PVP'
                          ? row.pvp.toLocaleString()
                          : row.cpt.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#a89f96] font-medium">
                        {boardTab === 'GUILDS' ? row.grade : row.guild}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RankingsSection;
