import { Download, MessageSquare } from 'lucide-react';
import { DISCORD_URL, SERVER_CONTENT } from '../../data/siteData';
import ArchonsLogo from '../shared/ArchonsLogo';
import settings from '../../data/settings.json';

const particleType = settings.hero?.particles ?? 'embers';
const particleCount = Math.min(80, Math.max(0, settings.hero?.particleCount ?? 28));
const logoEffect = settings.logo?.effect ?? 'glow';
const hero = settings.hero ?? {};

const HeroSection = ({ onNavigate }) => {
  return (
    <section className="hero-section relative flex flex-col overflow-hidden pb-0">
      {/* Volcanic Ember Ambient Glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 28%, color-mix(in srgb, var(--t-accent) 24%, transparent), transparent 72%), radial-gradient(circle at 20% 45%, color-mix(in srgb, var(--t-deep) 16%, transparent), transparent 48%), radial-gradient(circle at 80% 42%, color-mix(in srgb, var(--t-hi) 15%, transparent), transparent 48%)',
        }}
      />

      {/* Volcanic Battlefield Silhouette Layer */}
      <svg
        viewBox="0 0 1440 520"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="emberSilhouette" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--t-accent)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--t-s0)" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d="M50 520 L95 310 L145 250 L185 160 L250 185 L285 120 L330 165 L315 240 L370 280 L355 520 Z"
          fill="url(#emberSilhouette)"
        />
        <path
          d="M1070 520 L1105 330 L1145 260 L1170 210 L1200 250 L1225 320 L1265 245 L1305 180 L1340 215 L1375 340 L1405 520 Z"
          fill="url(#emberSilhouette)"
        />
        <line x1="0" y1="450" x2="1440" y2="450" stroke="var(--t-accent)" strokeWidth="1" strokeOpacity="0.35" />
      </svg>

      {particleType !== 'none' && (
        <div className="hero-embers" aria-hidden="true">
          {Array.from({ length: particleCount }, (_, index) => (
            <span
              key={index}
              className={`hero-particle hero-particle--${particleType}`}
              style={{
                left: `${(index * 37 + 5) % 100}%`,
                '--p-top': `${(index * 53 + 11) % 100}%`,
                '--p-size': `${2 + (index % 3)}px`,
                '--p-drift': `${(index % 2 === 0 ? 1 : -1) * (15 + (index % 5) * 8)}px`,
                animationDuration: `${7 + (index % 6)}s`,
                animationDelay: `${-(index * 0.7)}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Centerpiece Content */}
      <div className="hero-content relative w-full max-w-5xl mx-auto px-4 sm:px-6 text-center pb-14 sm:pb-20 flex flex-1 flex-col items-center justify-center">
        {hero.showBadge !== false && (
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-amber-400/35 text-amber-300 text-[11px] font-rajdhani font-bold tracking-widest uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            {SERVER_CONTENT.heroBadge}
          </div>
        )}

        {/* Prominent Centered Archons Logo */}
        <div className={`hero-logo hero-logo--${logoEffect} flex justify-center mb-3`}>
          <ArchonsLogo size="lg" />
        </div>

        <h1 className="hero-title font-cinzel font-black text-2xl sm:text-4xl md:text-5xl tracking-wider uppercase text-white">
          {hero.title ?? 'OLD-SCHOOL'}{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-[var(--t-deep-hi)] drop-shadow-[0_0_20px_color-mix(in_srgb,var(--t-accent)_65%,transparent)]">
            {hero.titleHighlight ?? 'PVP RETURNS'}
          </span>
        </h1>

        <p className="hero-description mt-3 max-w-2xl mx-auto text-sm sm:text-base text-[#d6cdc5] leading-relaxed">
          {SERVER_CONTENT.heroDescription}
        </p>

        {/* Dual CTAs */}
        <div className="hero-actions mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('download')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] hover:from-amber-400 hover:via-orange-500 hover:to-[var(--t-deep-hi)] text-white font-rajdhani text-sm font-bold tracking-widest uppercase shadow-[0_0_30px_color-mix(in_srgb,var(--t-accent)_55%,transparent)] hover:shadow-[0_0_40px_color-mix(in_srgb,var(--t-hi)_75%,transparent)] transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {hero.downloadButton ?? 'DOWNLOAD CLIENT'}
          </button>
          {DISCORD_URL ? (
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[var(--t-s1)]/90 hover:bg-[var(--t-s7)] border border-amber-500/40 text-amber-100 font-rajdhani text-sm font-bold tracking-widest uppercase transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              {hero.discordButton ?? 'JOIN DISCORD'}
            </a>
          ) : (
            <button disabled className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[var(--t-s1)]/90 border border-amber-500/40 text-amber-100 font-rajdhani text-sm font-bold tracking-widest uppercase opacity-50 cursor-not-allowed">
              DISCORD UNAVAILABLE
            </button>
          )}
        </div>
      </div>

      {/* Bottom 4-Column Status Bar */}
      {hero.showStatusBar !== false && (
      <div className="relative bg-[var(--t-s3)]/95 backdrop-blur-md">
        <div className="hero-status-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4">
          <div className="py-4 px-4 flex flex-col items-center text-center">
            <span className="text-[10px] font-rajdhani font-bold tracking-widest uppercase text-[#a89f96]">
              SERVER STATUS
            </span>
            <div className="mt-1 flex items-center gap-2 font-rajdhani text-base font-bold text-red-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_10px_#f87171]" />
              OFFLINE
            </div>
          </div>

          <div className="py-4 px-4 flex flex-col items-center text-center">
            <span className="text-[10px] font-rajdhani font-bold tracking-widest uppercase text-[#a89f96]">
              PLAYERS ONLINE
            </span>
            <div className="mt-1 font-rajdhani text-base font-bold text-[#faf6f0]">
              -
            </div>
          </div>

          <div className="py-4 px-4 flex flex-col items-center text-center">
            <span className="text-[10px] font-rajdhani font-bold tracking-widest uppercase text-[#a89f96]">
              NEXT CHIP WAR
            </span>
            <div className="mt-1 font-rajdhani text-base font-bold text-amber-300 tabular-nums">
              -
            </div>
          </div>

          <div className="py-4 px-4 flex flex-col items-center text-center">
            <span className="text-[10px] font-rajdhani font-bold tracking-widest uppercase text-[#a89f96]">
              SERVER TYPE
            </span>
            <div className="mt-1 font-rajdhani text-base font-bold text-[#faf6f0]">
              {SERVER_CONTENT.serverType} <span className="text-xs text-orange-400 font-semibold">{SERVER_CONTENT.serverTypeDetail}</span>
            </div>
          </div>
        </div>
      </div>
      )}
    </section>
  );
};

export default HeroSection;
