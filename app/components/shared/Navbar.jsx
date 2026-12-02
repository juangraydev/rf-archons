import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Hammer, Package } from 'lucide-react';
import { GAMECP_LOGIN_URL, GAMECP_REGISTER_URL, SITE_NAME } from '../../data/siteData';
import ArchonsLogo from './ArchonsLogo';

const Navbar = ({ activePage, onNavigate, onScrollToSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gameInfoOpen, setGameInfoOpen] = useState(false);
  const [gameCpOpen, setGameCpOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const gameCpRef = useRef(null);
  const mobileGameCpRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setGameInfoOpen(false);
      }
      const outsideDesktopGameCp =
        !gameCpRef.current || !gameCpRef.current.contains(e.target);
      const outsideMobileGameCp =
        !mobileGameCpRef.current || !mobileGameCpRef.current.contains(e.target);
      if (outsideDesktopGameCp && outsideMobileGameCp) {
        setGameCpOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (action) => {
    setMobileOpen(false);
    setGameInfoOpen(false);
    setGameCpOpen(false);
    action();
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        isScrolled
          ? 'bg-black/50 border-orange-500/20 shadow-lg'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <button
          onClick={() => handleLinkClick(() => onNavigate('home'))}
          className="focus:outline-none cursor-pointer"
          aria-label={`${SITE_NAME} Home`}
        >
          <ArchonsLogo size="sm" showText />
        </button>

        {/* Center: Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <button
            onClick={() => handleLinkClick(() => onNavigate('home'))}
            className={`px-3.5 py-2 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase transition-colors cursor-pointer ${
              activePage === 'home'
                ? 'text-amber-400 bg-orange-500/15 border border-orange-500/25'
                : 'text-[#d6cdc5] hover:text-white hover:bg-orange-500/10'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleLinkClick(() => onScrollToSection('server'))}
            className="px-3.5 py-2 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:text-white hover:bg-orange-500/10 transition-colors cursor-pointer"
          >
            Server
          </button>

          <button
            onClick={() => handleLinkClick(() => onScrollToSection('ranking'))}
            className="px-3.5 py-2 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:text-white hover:bg-orange-500/10 transition-colors cursor-pointer"
          >
            Ranking
          </button>

          <button
            onClick={() => handleLinkClick(() => onNavigate('download'))}
            className={`px-3.5 py-2 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase transition-colors cursor-pointer ${
              activePage === 'download'
                ? 'text-amber-400 bg-orange-500/15 border border-orange-500/25'
                : 'text-[#d6cdc5] hover:text-white hover:bg-orange-500/10'
            }`}
          >
            Download
          </button>

          {/* Game Info Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setGameInfoOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                activePage === 'crafting' || activePage === 'droplist'
                  ? 'text-amber-400 bg-orange-500/15 border border-orange-500/25'
                  : 'text-[#d6cdc5] hover:text-white hover:bg-orange-500/10'
              }`}
            >
              Game Info
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  gameInfoOpen ? 'rotate-180 text-amber-400' : ''
                }`}
              />
            </button>

            {gameInfoOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl bg-[var(--t-s1)]/95 backdrop-blur-xl border border-orange-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.8)] py-2 overflow-hidden">
                <button
                  onClick={() => handleLinkClick(() => onNavigate('crafting'))}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-xs font-rajdhani font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                    activePage === 'crafting'
                      ? 'bg-orange-500/20 text-amber-300'
                      : 'text-[#d6cdc5] hover:bg-orange-500/15 hover:text-white'
                  }`}
                >
                  <Hammer className="w-4 h-4 text-orange-400" />
                  Crafting Guide
                </button>
                <button
                  onClick={() => handleLinkClick(() => onNavigate('droplist'))}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-xs font-rajdhani font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                    activePage === 'droplist'
                      ? 'bg-orange-500/20 text-amber-300'
                      : 'text-[#d6cdc5] hover:bg-orange-500/15 hover:text-white'
                  }`}
                >
                  <Package className="w-4 h-4 text-orange-400" />
                  Drop List
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Right: GameCP Dropdown & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block" ref={gameCpRef}>
            <button
              onClick={() => setGameCpOpen((prev) => !prev)}
              aria-expanded={gameCpOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] hover:from-amber-400 hover:via-orange-500 hover:to-[var(--t-deep-hi)] text-white text-xs font-rajdhani font-bold tracking-widest uppercase shadow-[0_0_20px_color-mix(in_srgb,var(--t-accent)_45%,transparent)] hover:shadow-[0_0_28px_color-mix(in_srgb,var(--t-hi)_70%,transparent)] transition-all cursor-pointer"
            >
              GAMECP
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${gameCpOpen ? 'rotate-180' : ''}`} />
            </button>

            {gameCpOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-44 rounded-xl bg-[var(--t-s1)]/95 backdrop-blur-xl border border-orange-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.8)] py-2 overflow-hidden"
              >
                <a
                  href={GAMECP_LOGIN_URL || undefined}
                  role="menuitem"
                  className="block px-4 py-2.5 text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:bg-orange-500/15 hover:text-white"
                >
                  Login
                </a>
                <a
                  href={GAMECP_REGISTER_URL || undefined}
                  role="menuitem"
                  className="block px-4 py-2.5 text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:bg-orange-500/15 hover:text-white"
                >
                  Register
                </a>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-lg bg-[var(--t-s2)] border border-orange-500/30 text-amber-200 hover:text-white cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--t-s3)] border-b border-orange-500/25 px-4 pt-2 pb-5 space-y-1">
          <button
            onClick={() => handleLinkClick(() => onNavigate('home'))}
            className="w-full text-left px-4 py-3 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#faf6f0] hover:bg-orange-500/15"
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick(() => onScrollToSection('server'))}
            className="w-full text-left px-4 py-3 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#faf6f0] hover:bg-orange-500/15"
          >
            Server
          </button>
          <button
            onClick={() => handleLinkClick(() => onScrollToSection('ranking'))}
            className="w-full text-left px-4 py-3 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#faf6f0] hover:bg-orange-500/15"
          >
            Ranking
          </button>
          <button
            onClick={() => handleLinkClick(() => onNavigate('download'))}
            className="w-full text-left px-4 py-3 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#faf6f0] hover:bg-orange-500/15"
          >
            Download
          </button>

          <div className="pt-2 pb-1 px-4 text-[10px] font-rajdhani font-bold tracking-widest uppercase text-amber-400">
            Game Info
          </div>
          <button
            onClick={() => handleLinkClick(() => onNavigate('crafting'))}
            className="w-full flex items-center gap-2.5 px-6 py-2.5 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:bg-orange-500/15"
          >
            <Hammer className="w-4 h-4 text-orange-400" />
            Crafting Guide
          </button>
          <button
            onClick={() => handleLinkClick(() => onNavigate('droplist'))}
            className="w-full flex items-center gap-2.5 px-6 py-2.5 rounded-lg text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:bg-orange-500/15"
          >
            <Package className="w-4 h-4 text-orange-400" />
            Drop List
          </button>

          <div className="relative pt-3" ref={mobileGameCpRef}>
            <button
              onClick={() => setGameCpOpen((prev) => !prev)}
              aria-expanded={gameCpOpen}
              aria-haspopup="menu"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] text-white text-xs font-rajdhani font-bold tracking-widest uppercase shadow-[0_0_20px_color-mix(in_srgb,var(--t-accent)_45%,transparent)]"
            >
              GAMECP
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${gameCpOpen ? 'rotate-180' : ''}`} />
            </button>
            {gameCpOpen && (
              <div
                role="menu"
                className="mt-2 rounded-xl bg-[var(--t-s1)] border border-orange-500/30 py-2"
              >
                <a
                  href={GAMECP_LOGIN_URL || undefined}
                  role="menuitem"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:bg-orange-500/15 hover:text-white"
                >
                  Login
                </a>
                <a
                  href={GAMECP_REGISTER_URL || undefined}
                  role="menuitem"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-xs font-rajdhani font-bold tracking-widest uppercase text-[#d6cdc5] hover:bg-orange-500/15 hover:text-white"
                >
                  Register
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
