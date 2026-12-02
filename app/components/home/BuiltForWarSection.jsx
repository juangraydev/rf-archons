import { WAR_FEATURES, SITE_NAME } from '../../data/siteData';

const BuiltForWarSection = () => (
  <section className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
          WHY {SITE_NAME.toUpperCase()}
        </span>
        <h2 className="mt-2 font-cinzel text-2xl sm:text-4xl font-black tracking-wide uppercase text-white">
          BUILT FOR <span className="text-amber-400">THE WAR</span>
        </h2>
        <p className="mt-3 text-sm text-[#a89f96]">
          Engineered by veteran Rising Force architects for long-term balance, low latency, and relentless Chip War action.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {WAR_FEATURES.map((feat) => (
          <div
            key={feat.title}
            className="cyber-card group rounded-xl bg-[var(--t-s1)] border border-orange-500/20 p-6 hover:border-amber-400/50 hover:bg-[var(--t-s2)] transition-all"
          >
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-amber-500/25 via-orange-600/25 to-[var(--t-deep)]/25 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-[0_0_16px_color-mix(in_srgb,var(--t-accent)_30%,transparent)] mb-5 group-hover:scale-105 transition-transform">
              <feat.icon className="w-5 h-5" />
            </div>
            <h3 className="font-cinzel text-sm font-bold tracking-wider uppercase text-white mb-2">
              {feat.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#a89f96] leading-relaxed">{feat.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BuiltForWarSection;
