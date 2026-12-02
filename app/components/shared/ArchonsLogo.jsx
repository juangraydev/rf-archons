import Image from 'next/image';
import { SITE_NAME, SITE_TAGLINE } from '../../data/siteData';

const ArchonsLogo = ({
  size = 'md',
  showText = false,
  className = '',
}) => {
  const sizeMap = {
    sm: 'h-10 w-10',
    md: 'h-11 w-11 sm:h-12 sm:w-12',
    lg: 'h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64',
    footer: 'h-14 w-14',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Image
        src="/Images/logo.png"
        alt={showText ? '' : `${SITE_NAME} Logo`}
        width={size === 'lg' ? 768 : 256}
        height={size === 'lg' ? 768 : 256}
        sizes={size === 'lg' ? '(max-width: 639px) 80vw, (max-width: 1023px) 70vw, 768px' : '56px'}
        className={`${sizeMap[size]} object-contain select-none drop-shadow-[0_0_18px_color-mix(in_srgb,var(--t-accent)_55%,transparent)]`}
      />
      {showText && (
        <div className="flex flex-col leading-none text-left">
          <span className="font-cinzel font-black tracking-wider text-sm sm:text-base text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 drop-shadow-[0_0_10px_color-mix(in_srgb,var(--t-hi)_35%,transparent)]">
            {SITE_NAME.toUpperCase()}
          </span>
          <span className="text-[9px] tracking-[0.28em] text-amber-400/75 font-rajdhani font-semibold uppercase mt-0.5">
            {SITE_TAGLINE}
          </span>
        </div>
      )}
    </div>
  );
};

export default ArchonsLogo;
