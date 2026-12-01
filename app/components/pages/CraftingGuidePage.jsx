import { useState, useMemo } from 'react';
import CRAFTING_RECIPES from '../../../public/crafting/crafting.json';
import { ChevronDown, Search, Hammer, Info, FlaskConical } from 'lucide-react';

const CraftingGuidePage = () => {
  const [category, setCategory] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(CRAFTING_RECIPES[0]?.id ?? null);

  const categories = ['ALL', ...new Set(CRAFTING_RECIPES.map((recipe) => recipe.category))];

  const filteredRecipes = useMemo(() => {
    return CRAFTING_RECIPES.filter((r) => {
      const matchCat = category === 'ALL' || r.category === category;
      const matchSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.materials.some((m) => m.item.toLowerCase().includes(search.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const getRarityStyle = (rarity) => {
    switch (rarity) {
      case 'RELIC':
        return 'bg-red-500/20 text-red-300 border-red-400/50';
      case 'TYPE-C':
        return 'bg-orange-500/20 text-orange-300 border-orange-400/50';
      case 'INTENSE':
        return 'bg-amber-500/20 text-amber-200 border-amber-400/45';
      case 'CONSUMABLE':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40';
      default:
        return 'bg-orange-500/15 text-amber-200 border-orange-400/35';
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-reveal-stack">
        <div className="rounded-2xl bg-gradient-to-r from-[var(--t-s5)] via-[var(--t-s1)] to-[var(--t-s5)] border border-orange-500/30 p-8 sm:p-10 text-center">
          <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
            GAME INFO • COMBINATION FORGE
          </span>
          <h1 className="mt-2 font-cinzel text-3xl sm:text-5xl font-black tracking-wide uppercase text-white">
            CRAFTING <span className="text-amber-400">GUIDE</span>
          </h1>
          <p className="mt-3 text-sm text-[#a89f96] max-w-2xl mx-auto">
            Master Hero NPC combinations, Type-C Excelsiar formulas, Relic unsealing, Talic upgrades, and Specialist ammo & potion crafting.
          </p>

          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipe or material (e.g. Excelsiar, Shield, Potion)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--t-s4)] border border-orange-500/30 text-xs sm:text-sm text-white placeholder-[#786e65] focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase transition-all cursor-pointer ${
                category === cat
                  ? 'bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] text-white shadow-[0_0_16px_color-mix(in_srgb,var(--t-accent)_50%,transparent)]'
                  : 'bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Recipe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredRecipes.map((recipe) => {
            const isExpanded = selectedRecipe === recipe.id;
            return (
              <div
                key={recipe.id}
                onClick={() => setSelectedRecipe(isExpanded ? null : recipe.id)}
                className={`cyber-card ${isExpanded ? 'cyber-card-active' : ''} rounded-2xl bg-[var(--t-s1)] border p-6 transition-all cursor-pointer ${
                  isExpanded
                    ? 'border-amber-400/60 shadow-[0_0_30px_color-mix(in_srgb,var(--t-accent)_22%,transparent)]'
                    : 'border-orange-500/20 hover:border-orange-400/45'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-orange-500/15">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-rajdhani font-bold uppercase border ${getRarityStyle(
                          recipe.rarity
                        )}`}
                      >
                        {recipe.rarity}
                      </span>
                      <span className="text-[11px] text-[#a89f96]">{recipe.race}</span>
                    </div>
                    <h3 className="font-cinzel text-base font-bold text-white">{recipe.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-rajdhani font-bold tracking-wider text-[#a89f96] uppercase">
                      Success Rate
                    </div>
                    <div className="font-rajdhani text-lg font-black text-emerald-400">
                      {recipe.successRate}
                    </div>
                  </div>
                </div>

                <div className="py-3 flex items-center justify-between text-xs text-amber-300">
                  <span className="flex items-center gap-1.5">
                    {recipe.category === 'POTION / AMMO' ? (
                      <FlaskConical className="w-3.5 h-3.5 text-orange-400" />
                    ) : (
                      <Hammer className="w-3.5 h-3.5 text-orange-400" />
                    )}
                    {recipe.npc}
                  </span>
                  <span className="text-[11px] text-[#a89f96] flex items-center gap-1">
                    {isExpanded ? 'Hide Tips' : 'Click for Tips'}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </span>
                </div>

                <div className="space-y-2 pt-1">
                  {recipe.materials.map((mat) => (
                    <div
                      key={mat.item}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--t-s2)]/90 border border-orange-500/15 text-xs"
                    >
                      <span className="text-[#e5ddd5]">{mat.item}</span>
                      <span className="font-rajdhani font-bold text-amber-300">{mat.qty}</span>
                    </div>
                  ))}
                </div>

                {isExpanded && (
                  <div className="mt-4 p-4 rounded-xl bg-orange-500/10 border border-amber-500/30 text-xs text-amber-100 leading-relaxed flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-rajdhani font-bold uppercase text-amber-300 block mb-1">
                        Pro Crafting Tip
                      </span>
                      {recipe.tips}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12 rounded-2xl bg-[var(--t-s1)] border border-orange-500/20 text-[#a89f96] text-sm">
            No crafting recipes found matching &quot;{search}&quot;.
          </div>
        )}
      </div>
    </div>
  );
};

export default CraftingGuidePage;
