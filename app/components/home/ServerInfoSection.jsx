import { Download, Check, Hammer, BookOpen, Package } from 'lucide-react';
import { SERVER_RATES, SERVER_CHECKLIST, SERVER_CONTENT } from '../../data/siteData';

const ServerInfoSection = ({ onNavigate, onOpenRules }) => (
  <section id="server" className="py-20 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
          SERVER SPECIFICATION
        </span>
        <h2 className="mt-2 font-cinzel text-2xl sm:text-4xl font-black tracking-wide uppercase text-white">
          {SERVER_CONTENT.heading} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">{SERVER_CONTENT.headingHighlight}</span>
        </h2>
        <p className="mt-3 text-sm text-[#a89f96]">
          {SERVER_CONTENT.description}
        </p>
      </div>

      {/* Server information cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {SERVER_RATES.map((stat) => (
          <div
            key={stat.label}
            className="cyber-card rounded-xl bg-[var(--t-s1)] border border-orange-500/20 p-5 text-center hover:border-amber-400/50 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--t-accent)_18%,transparent)] transition-all"
          >
            <div className="font-cinzel text-2xl sm:text-3xl font-black text-[#faf6f0]">
              {stat.value}
            </div>
            <div className="mt-1 font-rajdhani text-xs font-bold tracking-widest uppercase text-amber-400">
              {stat.label}
            </div>
            <div className="mt-1 text-xs text-[#a89f96]">{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Server features and community perks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {SERVER_CHECKLIST.map((col) => (
          <div
            key={col.title}
            className="cyber-card rounded-xl bg-[var(--t-s1)]/95 border border-orange-500/20 p-5"
          >
            <h3 className="font-cinzel text-xs font-bold tracking-widest uppercase text-amber-300 pb-3 mb-3 border-b border-orange-500/15">
              {col.title}
            </h3>
            <ul className="space-y-2.5">
              {col.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#d6cdc5]">
                  <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Quick Action Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => onNavigate('crafting')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--t-s2)] hover:bg-orange-500/20 border border-orange-500/30 hover:border-amber-400 text-xs font-rajdhani font-bold tracking-widest uppercase text-amber-100 transition-all cursor-pointer"
        >
          <Hammer className="w-3.5 h-3.5 text-amber-400" />
          Crafting Guide
        </button>
        <button
          onClick={() => onNavigate('droplist')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--t-s2)] hover:bg-orange-500/20 border border-orange-500/30 hover:border-amber-400 text-xs font-rajdhani font-bold tracking-widest uppercase text-amber-100 transition-all cursor-pointer"
        >
          <Package className="w-3.5 h-3.5 text-amber-400" />
          Drop List
        </button>
        <button
          onClick={() => onNavigate('download')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--t-s2)] hover:bg-orange-500/20 border border-orange-500/30 hover:border-amber-400 text-xs font-rajdhani font-bold tracking-widest uppercase text-amber-100 transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-amber-400" />
          Download Client
        </button>
        <button
          onClick={onOpenRules}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--t-s2)] hover:bg-orange-500/20 border border-orange-500/30 hover:border-amber-400 text-xs font-rajdhani font-bold tracking-widest uppercase text-amber-100 transition-all cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          Server Rules
        </button>
      </div>
    </div>
  </section>
);

export default ServerInfoSection;
