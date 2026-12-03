import React from 'react';
import { PLAYER_OUTFITS } from '../services/playerRenderer';

interface PlayerAvatarProps {
  outfit?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  outfit = 'explorer',
  size = 'md',
  className = ''
}) => {
  const cfg = PLAYER_OUTFITS[outfit] || PLAYER_OUTFITS.explorer;

  const sizeClass = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-20 h-20'
  }[size];

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-amber-400/60 bg-slate-950 shadow-md shrink-0 select-none ${sizeClass} ${className}`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id={`mc_bg_${cfg.id}`} cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>

        {/* Background */}
        <rect width="100" height="100" fill={`url(#mc_bg_${cfg.id})`} />

        {/* Subtle Surya Halo */}
        <circle cx="50" cy="48" r="36" fill="none" stroke="rgba(251,191,36,0.22)" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Coat & Shoulders */}
        <path d="M 16 100 C 18 76, 32 68, 50 68 C 68 68, 82 76, 84 100 Z" fill={cfg.coatPrimary} />
        <path d="M 22 76 C 32 70, 68 70, 78 76 L 74 84 C 64 79, 36 79, 26 84 Z" fill={cfg.coatSecondary} />

        {/* Batik Scarf Collar */}
        <path d="M 32 67 Q 50 78 68 67 L 64 76 Q 50 85 36 76 Z" fill={cfg.scarfColor} />
        <path d="M 36 70 Q 50 79 64 70" stroke={cfg.scarfAccent} strokeWidth="1.5" fill="none" />

        {/* Glowing Kronos Medallion */}
        <circle cx="50" cy="86" r="6.5" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.5" />
        <circle cx="50" cy="86" r="3" fill="#fef08a" />

        {/* Back Hair */}
        <circle cx="50" cy="44" r="24" fill="#1e1b18" />

        {/* Ears */}
        <circle cx="28" cy="48" r="4.5" fill="#fdba74" />
        <circle cx="72" cy="48" r="4.5" fill="#fdba74" />

        {/* Face */}
        <ellipse cx="50" cy="47" rx="20" ry="21" fill="#fed7aa" />

        {/* Warm Cheek Blush */}
        <ellipse cx="38" cy="52" rx="4" ry="2.2" fill="rgba(244,63,94,0.25)" />
        <ellipse cx="62" cy="52" rx="4" ry="2.2" fill="rgba(244,63,94,0.25)" />

        {/* Eyebrows */}
        <path d="M 37 40 Q 41 38 45 40" stroke="#292524" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 55 40 Q 59 38 63 40" stroke="#292524" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Expressive Eyes */}
        <rect x="37" y="43" width="7.5" height="8" rx="3" fill="#ffffff" />
        <rect x="55.5" y="43" width="7.5" height="8" rx="3" fill="#ffffff" />
        <rect x="38.5" y="44" width="5.5" height="6.5" rx="2.2" fill="#1e293b" />
        <rect x="57" y="44" width="5.5" height="6.5" rx="2.2" fill="#1e293b" />
        <circle cx="40" cy="46" r="1.6" fill="#ffffff" />
        <circle cx="58.5" cy="46" r="1.6" fill="#ffffff" />
        <circle cx="42.5" cy="48.5" r="0.9" fill="#fde047" />
        <circle cx="61" cy="48.5" r="0.9" fill="#fde047" />

        {/* Smile */}
        <path d="M 45 56 Q 50 60 55 56" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Swept Front Hair Bangs */}
        <path
          d="M 28 40 Q 38 48 44 37 Q 50 48 58 37 Q 64 47 72 40 C 72 24, 28 24, 28 40 Z"
          fill="#27201c"
        />

        {/* Headgear */}
        {cfg.headgearType === 'goggles' && (
          <g>
            <rect x="29" y="26" width="42" height="6" rx="2" fill="#78350f" />
            <rect x="33" y="23" width="15" height="11" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="1.2" />
            <rect x="52" y="23" width="15" height="11" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="1.2" />
            <rect x="35.5" y="25" width="10" height="7" rx="2" fill="#0ea5e9" />
            <rect x="54.5" y="25" width="10" height="7" rx="2" fill="#0ea5e9" />
            <line x1="37" y1="26.5" x2="41" y2="29.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="56" y1="26.5" x2="60" y2="29.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {cfg.headgearType === 'udeng' && (
          <g>
            <rect x="28" y="26" width="44" height="8" rx="3" fill="#991b1b" />
            <rect x="28" y="31" width="44" height="2.5" fill="#fbbf24" />
            <polygon points="50,15 42,31 58,31" fill="#fbbf24" />
            <circle cx="50" cy="26" r="3" fill="#ef4444" />
          </g>
        )}

        {cfg.headgearType === 'peci' && (
          <g>
            <polygon points="30,32 34,16 66,16 70,32" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <circle cx="41" cy="24" r="3.2" fill="#fbbf24" />
          </g>
        )}
      </svg>
    </div>
  );
};
