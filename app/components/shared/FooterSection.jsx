import { DISCORD_URL, FACEBOOK_URL, WEBSITE_URL, SERVER_CONTENT, SITE_NAME } from '../../data/siteData';
import ArchonsLogo from './ArchonsLogo';

const FooterSection = ({ onNavigate, onScrollToSection, onOpenRules }) => (
  <footer className="relative bg-[var(--t-s4)]/70 pt-14 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-orange-500/15">
        {/* Left Brand */}
        <div className="md:col-span-4 space-y-4">
          <ArchonsLogo size="footer" showText />
          <p className="text-sm text-[#a89f96] leading-relaxed max-w-sm">
            {SERVER_CONTENT.footerDescription}
          </p>
        </div>

        {/* Middle Navigation Links */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-cinzel text-xs font-bold tracking-widest uppercase text-amber-200">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-[#a89f96]">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('server')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Server Info
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('ranking')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Rankings
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('download')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Download Client
              </button>
            </li>
          </ul>
        </div>

        {/* Right Game Info */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-cinzel text-xs font-bold tracking-widest uppercase text-amber-200">
            Game Info
          </h4>
          <ul className="space-y-2.5 text-sm text-[#a89f96]">
            <li>
              <button onClick={() => onNavigate('crafting')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Crafting Guide
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('droplist')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Drop List Database
              </button>
            </li>
            <li>
              <button onClick={onOpenRules} className="hover:text-amber-400 transition-colors cursor-pointer">
                Server Rules & Fair Play
              </button>
            </li>
            <li>
              <button
                onClick={() => onNotify('Discord 24/7 GM Support portal opened!')}
                className="hover:text-amber-400 transition-colors cursor-pointer"
              >
                24/7 GM Support
              </button>
            </li>
          </ul>
        </div>

        {/* Community Links */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-cinzel text-xs font-bold tracking-widest uppercase text-amber-200">
            Community
          </h4>
          <ul className="space-y-2.5 text-sm text-[#a89f96]">
            <li>
              <a
                href={FACEBOOK_URL || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                Facebook
              </a>
            </li>
            <li>
              {DISCORD_URL ? (
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors"
                >
                  Discord
                </a>
              ) : (
                <span>Discord unavailable</span>
              )}
            </li>
            <li>
              <a
                href={WEBSITE_URL || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                Website
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#786e65]">
        <p>© 2026 {SITE_NAME}. All rights reserved. Fan-operated private server.</p>
        <p className="font-rajdhani font-semibold tracking-widest text-[11px] text-amber-500/75">
          {SERVER_CONTENT.footerTagline}
        </p>
      </div>
    </div>
  </footer>
);

export default FooterSection;
