'use client';

import { useState, useEffect, useRef } from 'react';
import Navbar from './components/shared/Navbar';
import FooterSection from './components/shared/FooterSection';
import ServerRulesModal from './components/shared/ServerRulesModal';
import ToastNotification from './components/shared/ToastNotification';
import BackgroundMusic from './components/shared/BackgroundMusic';
import HomePage from './components/pages/HomePage';
import DownloadPage from './components/pages/DownloadPage';
import CraftingGuidePage from './components/pages/CraftingGuidePage';
import DropListPage from './components/pages/DropListPage';
import settings from './data/settings.json';

const themeStyle = {};
const surfaceDefaults = { s0: ['#080504', 3], s1: ['#160e0b', 6], s2: ['#1d120d', 8], s3: ['#0f0907', 4.5], s4: ['#060403', 2], s5: ['#24140d', 10], s6: ['#100a07', 5], s7: ['#241610', 11] };
const mix = (color, amount, base) => `color-mix(in srgb, ${color} ${amount}%, ${base})`;
themeStyle['--t-accent'] = settings.theme.accent || '#f97316';
themeStyle['--hero-logo-scale'] = (settings.logo?.heroScale ?? 100) / 100;
const overlayScale = (settings.hero?.overlayDarkness ?? 100) / 100;
themeStyle['--hero-overlay-top'] = `${Math.min(100, 38 * overlayScale)}%`;
themeStyle['--hero-overlay-bottom'] = `${Math.min(100, 68 * overlayScale)}%`;
themeStyle['--t-hi'] = settings.theme.highlight || '#fbbf24';
themeStyle['--t-deep'] = settings.theme.accent ? mix(settings.theme.accent, 65, 'black') : '#dc2626';
themeStyle['--t-deep-hi'] = settings.theme.accent ? mix(settings.theme.accent, 80, 'black') : '#ef4444';
for (const [name, [fallback, amount]] of Object.entries(surfaceDefaults)) {
  themeStyle[`--t-${name}`] = settings.theme.accent ? mix(settings.theme.accent, amount, 'black') : fallback;
}

for (const [family, color] of [['orange', settings.theme.accent], ['amber', settings.theme.highlight]]) {
  if (!color) continue;
  for (const [shade, amount] of [[50, 95], [100, 88], [200, 75], [300, 58], [400, 35], [500, 0], [600, -15], [700, -30], [800, -45], [900, -60], [950, -75]]) {
    themeStyle[`--color-${family}-${shade}`] = amount === 0
      ? color
      : `color-mix(in srgb, ${color}, ${amount > 0 ? 'white' : 'black'} ${Math.abs(amount)}%)`;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [rulesOpen, setRulesOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);
  const mainContentRef = useRef(null);

  useEffect(() => {
    const mainContent = mainContentRef.current;
    if (!mainContent || !('IntersectionObserver' in window)) return;

    const sections = mainContent.querySelectorAll(
      'section, .scroll-reveal-stack > *'
    );
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('scroll-reveal-visible');
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    sections.forEach((section) => {
      section.classList.remove('scroll-reveal-visible');
      section.classList.add('scroll-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [activePage]);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'download':
        return <DownloadPage onNotify={showToast} />;
      case 'crafting':
        return <CraftingGuidePage />;
      case 'droplist':
        return <DropListPage />;
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenRules={() => setRulesOpen(true)}
            onNotify={showToast}
          />
        );
    }
  };

  return (
    <div style={themeStyle} className="matrix-background min-h-screen bg-[var(--t-s0)] text-[#faf6f0] font-inter selection:bg-orange-500/35 selection:text-white flex flex-col">
      {/* Google Fonts & Custom Ember Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=Inter:wght@400;500;600;700&family=Rajdhani:wght@600;700&display=swap');
        .font-cinzel { font-family: 'Cinzel', Georgia, serif; }
        .font-rajdhani { font-family: 'Rajdhani', sans-serif; }
        .font-inter { font-family: 'Inter', system-ui, -apple-system, sans-serif; }
        html { scroll-behavior: smooth; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.25s ease-out forwards; }
        .matrix-background {
          background-image:
            repeating-linear-gradient(0deg, transparent 0 23px, color-mix(in srgb, var(--t-accent) 5.5%, transparent) 24px),
            repeating-linear-gradient(90deg, transparent 0 23px, color-mix(in srgb, var(--t-accent) 3.5%, transparent) 24px);
        }
        .cyber-card {
          border-color: color-mix(in srgb, var(--t-accent) 35%, transparent);
          border-radius: 0.375rem;
          background:
            linear-gradient(90deg, var(--t-hi), var(--t-accent), transparent) top left / 4rem 2px no-repeat,
            repeating-linear-gradient(0deg, transparent 0 23px, color-mix(in srgb, var(--t-accent) 4.5%, transparent) 24px),
            linear-gradient(135deg, var(--t-s5), var(--t-s6) 70%);
          box-shadow: inset 0 0 24px color-mix(in srgb, var(--t-accent) 3.5%, transparent), 0 8px 24px rgba(0, 0, 0, 0.2);
        }
        .cyber-card:hover,
        .cyber-card-active {
          border-color: color-mix(in srgb, var(--t-hi) 70%, transparent);
          box-shadow: inset 0 0 24px color-mix(in srgb, var(--t-accent) 6%, transparent), 0 0 24px color-mix(in srgb, var(--t-accent) 16%, transparent);
        }
        .scroll-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 650ms ease, transform 650ms ease;
        }
        .scroll-reveal.scroll-reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .hero-section {
          --header-height: 65px;
          --hero-logo-size: min(480px, 80vw, max(5rem, calc(100svh - 640px)));
          min-height: 100svh;
          padding-top: calc(var(--header-height) + 2.5rem);
          background-image:
            linear-gradient(180deg, color-mix(in srgb, var(--t-s0) var(--hero-overlay-top), transparent), color-mix(in srgb, var(--t-s0) var(--hero-overlay-bottom), transparent)),
            url('/Images/section1-background.webp');
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
        }
        .hero-content {
          flex-grow: 1;
        }
        .hero-embers {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .hero-particle {
          position: absolute;
          left: 0;
          width: var(--p-size);
          height: var(--p-size);
          border-radius: 50%;
          opacity: 0;
        }
        .hero-particle--embers {
          bottom: 0;
          background: var(--t-hi);
          box-shadow: 0 0 6px 2px color-mix(in srgb, var(--t-accent) 65%, transparent);
          animation: ember-rise linear infinite;
        }
        .hero-particle--fireflies {
          top: var(--p-top);
          width: calc(var(--p-size) + 2px);
          height: calc(var(--p-size) + 2px);
          background: var(--t-hi);
          box-shadow: 0 0 10px 3px color-mix(in srgb, var(--t-hi) 70%, transparent);
          animation: firefly-drift ease-in-out infinite alternate;
        }
        .hero-particle--snowfall {
          top: -12px;
          width: calc(var(--p-size) + 1px);
          height: calc(var(--p-size) + 1px);
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 0 6px 1px rgba(255, 255, 255, 0.4);
          animation: snow-fall linear infinite;
        }
        .hero-particle--stardust {
          top: var(--p-top);
          width: calc(var(--p-size) * 3);
          height: calc(var(--p-size) * 3);
          border-radius: 0;
          background: var(--t-hi);
          clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
          animation: star-twinkle ease-in-out infinite;
        }
        .hero-particle--rain {
          top: -60px;
          width: 1.5px;
          height: calc(var(--p-size) * 8);
          border-radius: 0;
          background: linear-gradient(transparent, color-mix(in srgb, var(--t-hi) 70%, white));
          animation: rain-fall linear infinite;
        }
        .hero-particle--rain { animation-duration: 1.6s !important; }
        @keyframes ember-rise {
          0% { opacity: 0; transform: translate(0, 0); }
          15% { opacity: 0.8; }
          75% { opacity: 0.5; }
          100% { opacity: 0; transform: translate(var(--p-drift), -100vh); }
        }
        @keyframes firefly-drift {
          0% { opacity: 0.1; transform: translate(0, 0); }
          50% { opacity: 1; }
          100% { opacity: 0.2; transform: translate(calc(var(--p-drift) * 2), calc(var(--p-drift) * -1.5)); }
        }
        @keyframes snow-fall {
          0% { opacity: 0; transform: translate(0, 0); }
          10% { opacity: 0.9; }
          90% { opacity: 0.7; }
          100% { opacity: 0; transform: translate(var(--p-drift), 105vh); }
        }
        @keyframes star-twinkle {
          0%, 100% { opacity: 0; transform: scale(0.3) rotate(0deg); }
          50% { opacity: 0.95; transform: scale(1) rotate(45deg); filter: drop-shadow(0 0 4px var(--t-hi)); }
        }
        @keyframes rain-fall {
          0% { opacity: 0; transform: translate(0, 0); }
          15% { opacity: 0.55; }
          100% { opacity: 0; transform: translate(-40px, 110vh); }
        }
        .hero-logo { position: relative; isolation: isolate; }
        .hero-logo--none img { filter: none; }
        .hero-logo--shadow img { filter: drop-shadow(0 14px 18px rgba(0, 0, 0, 0.85)); }
        .hero-logo--neon img {
          filter: drop-shadow(0 0 3px var(--t-hi)) drop-shadow(0 0 14px var(--t-accent)) drop-shadow(0 0 38px var(--t-accent));
        }
        .hero-logo--halo::before,
        .hero-logo--aura::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: calc(var(--hero-logo-size) * var(--hero-logo-scale, 1) * 1.45);
          height: calc(var(--hero-logo-size) * var(--hero-logo-scale, 1) * 1.45);
          transform: translate(-50%, -50%);
          border-radius: 50%;
          z-index: -1;
          pointer-events: none;
        }
        .hero-logo--halo::before {
          background: radial-gradient(circle, color-mix(in srgb, var(--t-accent) 50%, transparent), color-mix(in srgb, var(--t-hi) 12%, transparent) 50%, transparent 70%);
        }
        .hero-logo--aura::before {
          background: conic-gradient(from 0deg, var(--t-accent), var(--t-hi), var(--t-deep), var(--t-accent));
          filter: blur(36px);
          opacity: 0.5;
          animation: logo-aura-spin 10s linear infinite;
        }
        .hero-logo--pulse img { animation: logo-pulse 3s ease-in-out infinite; }
        .hero-logo--float img { animation: logo-float 5s ease-in-out infinite; }
        @keyframes logo-aura-spin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes logo-pulse {
          0%, 100% { filter: drop-shadow(0 0 10px color-mix(in srgb, var(--t-accent) 45%, transparent)); }
          50% { filter: drop-shadow(0 0 40px var(--t-accent)) drop-shadow(0 0 12px var(--t-hi)); }
        }
        @keyframes logo-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-particle, .hero-logo img, .hero-logo::before { animation: none !important; }
        }
        .hero-logo > div,
        .hero-logo img {
          width: calc(var(--hero-logo-size) * var(--hero-logo-scale, 1));
          height: calc(var(--hero-logo-size) * var(--hero-logo-scale, 1));
        }
        @media (min-width: 640px) {
          .hero-section {
            --header-height: 81px;
            --hero-logo-size: min(768px, 70vw, max(5rem, calc(100svh - 560px)));
            padding-top: calc(var(--header-height) + 4rem);
          }
        }
        @media (max-height: 850px) {
          .hero-section {
            padding-top: calc(var(--header-height) + 2rem);
          }
          .hero-content {
            padding-bottom: 2rem;
          }
          .hero-status-grid > div {
            padding-top: 0.75rem;
            padding-bottom: 0.75rem;
          }
        }
        @media (min-width: 640px) and (max-height: 850px) {
          .hero-section {
            --hero-logo-size: min(768px, 70vw, max(5rem, calc(100svh - 530px)));
          }
          .hero-status-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) and (max-height: 850px) {
          .hero-section {
            --hero-logo-size: min(768px, 70vw, max(5rem, calc(100svh - 480px)));
          }
        }
        @media (max-height: 700px), (max-width: 639px) and (max-height: 850px) {
          .hero-section {
            padding-top: calc(var(--header-height) + 0.75rem);
          }
          .hero-content {
            padding-bottom: 0.5rem;
          }
          .hero-badge {
            margin-bottom: 0.5rem;
          }
          .hero-logo {
            margin-bottom: 0.5rem;
          }
          .hero-title {
            font-size: clamp(1.125rem, 3.2vh, 1.375rem);
            line-height: 1.15;
          }
          .hero-description {
            margin-top: 0.375rem;
            font-size: 0.75rem;
            line-height: 1.3;
          }
          .hero-actions {
            gap: 0.5rem;
            margin-top: 0.75rem;
          }
          .hero-actions > button,
          .hero-actions > a {
            padding-top: 0.6rem;
            padding-bottom: 0.6rem;
          }
          .hero-status-grid > div {
            padding-top: 0.5rem;
            padding-bottom: 0.5rem;
          }
        }
        @media (max-width: 639px) and (max-height: 850px) {
          .hero-section {
            --hero-logo-size: min(480px, 80vw, max(5rem, calc(100svh - 480px)));
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-embers {
            display: none;
          }
          .scroll-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      {/* Header */}
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onScrollToSection={scrollToSection}
      />

      {/* Active Page Content */}
      <main
        ref={mainContentRef}
        className={`flex-1 ${activePage === 'home' ? '' : 'pt-[65px] sm:pt-[81px]'}`}
      >
        {renderPage()}
      </main>

      {/* Branded Footer */}
      <FooterSection
        onNavigate={navigateTo}
        onScrollToSection={scrollToSection}
        onOpenRules={() => setRulesOpen(true)}
      />

      {/* Server Rules Modal */}
      <ServerRulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />

      {/* Toast Notification */}
      <ToastNotification message={toastMessage} />
      {settings.music.enabled && <BackgroundMusic />}
    </div>
  );
}
