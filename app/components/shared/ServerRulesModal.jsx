import { X, Shield } from 'lucide-react';
import { SITE_NAME } from '../../data/siteData';

const ServerRulesModal = ({ open, onClose }) => {
  if (!open) return null;
  const rules = [
    'Zero tolerance for third-party cheats, speed hacks, fly hacks, or automated macro bots.',
    'Dual-login is strictly prohibited inside Crag Mine during Chip War hours.',
    'No bug exploiting, terrain glitching, or Pit Boss safe-spotting.',
    'Respect fellow warriors in global chat—fierce faction rivalry is encouraged, harassment is not.',
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-[var(--t-s1)] border border-orange-500/35 p-6 shadow-[0_0_50px_color-mix(in_srgb,var(--t-accent)_30%,transparent)]">
        <div className="flex items-center justify-between pb-4 border-b border-orange-500/20">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-amber-400" />
            <h3 className="font-cinzel text-base font-bold tracking-wider uppercase text-white">
              {SITE_NAME} — Rules
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#a89f96] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <ul className="py-5 space-y-3">
          {rules.map((rule, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-[#e5ddd5]">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-orange-500/20 border border-amber-400/40 text-amber-300 text-xs font-rajdhani font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] text-white text-xs font-rajdhani font-bold tracking-widest uppercase cursor-pointer"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServerRulesModal;
