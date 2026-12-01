import { Download, Monitor, FileDown, HelpCircle, Copy } from 'lucide-react';
import { DOWNLOADS_ENABLED, DOWNLOAD_MIRRORS, SYSTEM_REQUIREMENTS, INSTALL_STEPS } from '../../data/siteData';

const DownloadPage = ({ onNotify }) => (
  <div className="py-12 sm:py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 scroll-reveal-stack">
      <div className="rounded-2xl bg-gradient-to-r from-[var(--t-s5)] via-[var(--t-s1)] to-[var(--t-s5)] border border-orange-500/30 p-8 sm:p-10 text-center">
        <span className="text-xs font-rajdhani font-bold tracking-[0.3em] uppercase text-amber-400">
          OFFICIAL GAME CLIENT
        </span>
        <h1 className="mt-2 font-cinzel text-3xl sm:text-5xl font-black tracking-wide uppercase text-white">
          DOWNLOAD <span className="text-amber-400">CLIENT</span>
        </h1>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-rajdhani font-bold text-[#d6cdc5]">
          <span className="px-3 py-1 rounded-full bg-orange-500/15 border border-orange-400/30 text-amber-200">
            Version v2.2.3.2 Full Client
          </span>
          <span className="px-3 py-1 rounded-full bg-orange-500/15 border border-orange-400/30 text-amber-200">
            Size: 2.45 GB
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
            Updated: Nov 19, 2026
          </span>
        </div>
      </div>

      {/* Full Client Mirrors */}
      <div>
        <h2 className="font-cinzel text-lg sm:text-xl font-bold tracking-wider uppercase text-white mb-5 flex items-center gap-2.5">
          <Download className="w-5 h-5 text-amber-400" />
          Full Client Mirrors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DOWNLOAD_MIRRORS.map((mirror) => (
            <div
              key={mirror.id}
              className="cyber-card rounded-xl bg-[var(--t-s1)] border border-orange-500/25 p-5 flex flex-col justify-between hover:border-amber-400/60 hover:shadow-[0_0_25px_color-mix(in_srgb,var(--t-accent)_20%,transparent)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-rajdhani font-bold bg-orange-500/20 text-amber-300 border border-amber-400/30">
                    {mirror.badge}
                  </span>
                  <span className="text-xs font-rajdhani font-bold text-[#a89f96]">{mirror.size}</span>
                </div>
                <h3 className="font-cinzel text-base font-bold text-white">{mirror.name}</h3>
                <p className="mt-1 text-xs text-[#a89f96]">{mirror.speed} • {mirror.version}</p>
                <div className="mt-3 space-y-1.5 text-[11px] font-mono bg-black/35 px-2.5 py-2 rounded border border-orange-500/15">
                  <div className="text-amber-200/90 truncate">{mirror.file}</div>
                  <div className="text-[#8a7f76] flex items-center justify-between gap-1">
                    <span className="truncate">SHA-256: {mirror.sha256}</span>
                    <button
                      onClick={() => onNotify(`Copied SHA-256 checksum for ${mirror.name}`)}
                      className="text-amber-400 hover:text-amber-300 cursor-pointer shrink-0"
                      title="Copy Checksum"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
              {DOWNLOADS_ENABLED && mirror.url ? (
                <a
                  href={mirror.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 w-full py-2.5 rounded-lg bg-gradient-to-r ${mirror.accent} hover:brightness-110 text-white font-rajdhani text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all`}
                >
                  <FileDown className="w-4 h-4" />
                  Download
                </a>
              ) : (
                <button
                  disabled
                  className={`mt-5 w-full py-2.5 rounded-lg bg-gradient-to-r ${mirror.accent} text-white font-rajdhani text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 opacity-50 cursor-not-allowed`}
                >
                  <FileDown className="w-4 h-4" />
                  {DOWNLOADS_ENABLED ? 'Link unavailable' : 'Coming soon'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* System Requirements */}
      <div>
        <h2 className="font-cinzel text-lg sm:text-xl font-bold tracking-wider uppercase text-white mb-5 flex items-center gap-2.5">
          <Monitor className="w-5 h-5 text-amber-400" />
          System Requirements
        </h2>
        <div className="cyber-card rounded-2xl bg-[var(--t-s1)] border border-orange-500/25 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--t-s2)] border-b border-orange-500/20 text-xs font-rajdhani font-bold tracking-widest uppercase text-amber-300">
                  <th className="py-3.5 px-5">Component</th>
                  <th className="py-3.5 px-5">Minimum Specs</th>
                  <th className="py-3.5 px-5 text-orange-300">Recommended Specs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-500/10 text-xs sm:text-sm">
                {SYSTEM_REQUIREMENTS.map((row) => (
                  <tr key={row.spec} className="hover:bg-orange-500/5">
                    <td className="py-3.5 px-5 font-rajdhani font-bold text-white">{row.spec}</td>
                    <td className="py-3.5 px-5 text-[#a89f96]">{row.min}</td>
                    <td className="py-3.5 px-5 text-amber-100 font-medium">{row.rec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 4-Step Installation Guide */}
      <div>
        <h2 className="font-cinzel text-lg sm:text-xl font-bold tracking-wider uppercase text-white mb-5 flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          4-Step Installation Guide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {INSTALL_STEPS.map((item) => (
            <div
              key={item.step}
              className="cyber-card rounded-xl bg-[var(--t-s1)] border border-orange-500/20 p-5 space-y-3"
            >
              <div className="font-cinzel text-2xl font-black text-amber-400/90">
                {item.step}
              </div>
              <h3 className="font-cinzel text-xs sm:text-sm font-bold uppercase text-white">
                {item.title}
              </h3>
              <p className="text-xs text-[#a89f96] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default DownloadPage;
