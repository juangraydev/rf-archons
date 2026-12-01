import { Shield, Swords, Zap, Crown, Flame, Crosshair, Skull, Star } from 'lucide-react';

const GuildCrestSVG = ({ type, race }) => {
  const raceColor =
    race === 'Bellato' ? 'var(--t-hi)' : race === 'Cora' ? 'var(--t-accent)' : '#ef4444';

  const renderInnerIcon = () => {
    const props = { className: 'w-6 h-6', style: { color: raceColor } };
    switch (type) {
      case 'crown':
        return <Crown {...props} />;
      case 'flame':
        return <Flame {...props} />;
      case 'shield':
        return <Shield {...props} />;
      case 'zap':
        return <Zap {...props} />;
      case 'skull':
        return <Skull {...props} />;
      case 'crosshair':
        return <Crosshair {...props} />;
      case 'star':
        return <Star {...props} />;
      default:
        return <Swords {...props} />;
    }
  };

  return (
    <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_14px_color-mix(in_srgb,var(--t-accent)_45%,transparent)]">
        <defs>
          <linearGradient id={`emberCrest-${type}`} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--t-hi)" />
            <stop offset="50%" stopColor="var(--t-accent)" />
            <stop offset="100%" stopColor="var(--t-deep)" />
          </linearGradient>
        </defs>
        <path
          d="M15 28 L5 42 L18 55 L10 72 L30 78 L50 94 L70 78 L90 72 L82 55 L95 42 L85 28 L72 34 L50 10 L28 34 Z"
          fill="var(--t-s2)"
          stroke={`url(#emberCrest-${type})`}
          strokeWidth="2.5"
        />
        <polygon
          points="50,22 72,36 68,66 50,80 32,66 28,36"
          fill="var(--t-s4)"
          stroke={raceColor}
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pt-1">
        {renderInnerIcon()}
      </div>
    </div>
  );
};

export default GuildCrestSVG;
