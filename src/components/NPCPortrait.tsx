import React from 'react';

export const REALISTIC_NPC_PORTRAITS: Record<string, string> = {
  // Chapter 1: Kemaharajaan Majapahit (1350 M)
  npc_gajah_mada: '/assets/aistudio/images_43e9a2cc.jpg',
  npc_mpu_prapanca: '/src/assets/images/mpu_prapanca_portrait_1793858091114.jpg',
  npc_ki_canggu: '/src/assets/images/ki_canggu_portrait_1793858116781.jpg',
  npc_ki_ageng: '/src/assets/images/ki_canggu_portrait_1793858116781.jpg',

  // Chapter 2: Kesultanan Banten Maritim (1580 M)
  npc_syahbandar_banten: '/src/assets/images/syahbandar_portrait_1793858118506.jpg',
  npc_saudagar_gujarat: '/src/assets/images/saudagar_portrait_1793858119054.jpg',

  // Chapter 3: Perang Diponegoro (1825 M)
  npc_diponegoro: '/assets/aistudio/images_2f6ee39d.jpg',
  npc_kyai_mojo: '/src/assets/images/kyai_mojo_portrait_1793858090724.jpg',
  npc_pak_karto: '/src/assets/images/pak_karto_portrait_1793858118961.jpg',

  // Chapter 4: Kebangkitan Nasional & Sumpah Pemuda (1908 - 1928 M)
  npc_soetomo: '/assets/aistudio/images_000844f8.jpg',
  npc_wr_supratman: '/assets/aistudio/images_f15231b5.jpg',
  npc_kartini: '/src/assets/images/kartini_portrait_1790904961442.jpg',

  // Chapter 5: Detik-Detik Proklamasi 1945 (1945 M)
  npc_soekarno: '/src/assets/images/soekarno_portrait_1790904939974.jpg',
  npc_hatta: '/src/assets/images/bung_hatta_portrait_1790904950808.jpg',
  npc_sukarni: '/src/assets/images/sukarni_portrait_1793858087294.jpg',
  npc_sayuti_melik: '/src/assets/images/sayuti_melik_portrait_1793858089068.jpg',

  // Chapter 6: Pertempuran 10 November Surabaya (1945 M)
  npc_bung_tomo: '/assets/aistudio/images_8aea647a.jpg',
  npc_cak_durasim: '/src/assets/images/cak_durasim_portrait_1793858089572.jpg',
};

interface NPCPortraitProps {
  npcId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  preferSvg?: boolean;
}

export const NPCPortrait: React.FC<NPCPortraitProps> = ({
  npcId,
  size = 'md',
  className = '',
  preferSvg = false
}) => {
  const [hasError, setHasError] = React.useState(false);

  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28'
  }[size];

  const realisticImg = REALISTIC_NPC_PORTRAITS[npcId];
  if (realisticImg && !preferSvg && !hasError) {
    return (
      <div className={`relative overflow-hidden rounded-xl border border-amber-500/50 shadow-lg ${sizeClasses} ${className}`}>
        <img
          src={realisticImg}
          alt={npcId}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center filter contrast-[1.03] brightness-[1.02]"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-amber-400/30 rounded-xl pointer-events-none" />
      </div>
    );
  }

  const renderCharacterSVG = () => {
    switch (npcId) {
      case 'npc_gajah_mada':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="gm_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="gm_gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#gm_bg)" rx="16" />
            <g opacity="0.3" transform="translate(50, 50)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <path
                  key={i}
                  d="M 0,-40 L 5,-15 L 0,0 L -5,-15 Z"
                  fill="#fbbf24"
                  transform={`rotate(${angle})`}
                />
              ))}
            </g>
            <path d="M 12 100 C 12 75, 28 65, 50 65 C 72 65, 88 75, 88 100 Z" fill="#b46a36" />
            <path d="M 28 85 L 72 85 L 68 100 L 32 100 Z" fill="#991b1b" />
            <path d="M 30 88 L 70 88 L 69 91 L 31 91 Z" fill="url(#gm_gold)" />
            <path d="M 32 66 Q 50 82 68 66 L 63 72 Q 50 86 37 72 Z" fill="url(#gm_gold)" />
            <rect x="18" y="74" width="7" height="14" rx="2" fill="url(#gm_gold)" />
            <rect x="75" y="74" width="7" height="14" rx="2" fill="url(#gm_gold)" />
            <rect x="42" y="50" width="16" height="18" fill="#b46a36" />
            <ellipse cx="50" cy="45" rx="19" ry="21" fill="#c47a46" />
            <path d="M 34 45 Q 50 66 66 45 Z" fill="#b46a36" />
            <path d="M 37 38 L 47 41" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 63 38 L 53 41" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="42" cy="43" rx="3.5" ry="2" fill="#0f172a" />
            <ellipse cx="58" cy="43" rx="3.5" ry="2" fill="#0f172a" />
            <circle cx="43" cy="42.5" r="0.8" fill="#ffffff" />
            <circle cx="59" cy="42.5" r="0.8" fill="#ffffff" />
            <path d="M 50 42 L 48 49 L 52 49" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M 38 52 Q 50 56 62 52 Q 50 50 38 52 Z" fill="#1e293b" />
            <path d="M 31 35 C 31 16, 69 16, 69 35 Z" fill="#1e293b" />
            <path d="M 28 36 L 72 36 L 68 28 L 32 28 Z" fill="url(#gm_gold)" />
            <polygon points="50,14 42,28 58,28" fill="url(#gm_gold)" />
            <polygon points="36,20 32,28 42,28" fill="url(#gm_gold)" />
            <polygon points="64,20 68,28 58,28" fill="url(#gm_gold)" />
            <circle cx="50" cy="24" r="3" fill="#ef4444" stroke="#fbbf24" strokeWidth="1" />
          </svg>
        );
      case 'npc_mpu_prapanca':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="mp_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b0764" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#mp_bg)" rx="16" />
            <path d="M 15 100 C 15 76, 30 68, 50 68 C 70 68, 85 76, 85 100 Z" fill="#581c87" />
            <path d="M 22 72 L 40 68 L 78 100 L 60 100 Z" fill="#ea580c" />
            <ellipse cx="50" cy="46" rx="18" ry="20" fill="#fcd7b6" />
            <path d="M 37 44 Q 43 47 47 44" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 53 44 Q 57 47 63 44" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 49 32 L 51 32 L 50 38 Z" fill="#ea580c" />
            <circle cx="50" cy="30" r="1.5" fill="#ea580c" />
            <ellipse cx="50" cy="24" rx="10" ry="8" fill="#1e293b" />
            {[38, 43, 48, 53, 58, 62].map((gx, i) => (
              <circle key={i} cx={gx} cy={27} r="2.2" fill="#ffffff" />
            ))}
            <rect x="25" y="80" width="50" height="10" rx="2" fill="#d97706" />
            <rect x="47" y="78" width="6" height="14" rx="1" fill="#dc2626" />
            <line x1="28" y1="83" x2="44" y2="83" stroke="#92400e" strokeWidth="1" />
            <line x1="28" y1="86" x2="44" y2="86" stroke="#92400e" strokeWidth="1" />
          </svg>
        );
      case 'npc_ki_canggu':
      case 'npc_ki_ageng':
      case 'npc_syahbandar_banten':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="sb_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0c4a6e" />
                <stop offset="100%" stopColor="#082f49" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#sb_bg)" rx="16" />
            <path d="M 15 100 C 15 76, 30 68, 50 68 C 70 68, 85 76, 85 100 Z" fill="#0369a1" />
            <rect x="46" y="68" width="8" height="32" fill="#d97706" />
            <ellipse cx="50" cy="46" rx="18" ry="20" fill="#f5c59e" />
            <path d="M 38 52 Q 50 56 62 52 Q 50 68 38 52 Z" fill="#475569" />
            <path d="M 44 43 L 48 43" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 52 43 L 56 43" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 30 38 C 30 20, 70 20, 70 38 Z" fill="#78350f" />
            <rect x="28" y="35" width="44" height="6" rx="2" fill="#92400e" />
            <circle cx="72" cy="38" r="5" fill="#78350f" />
            <circle cx="50" cy="85" r="9" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <polygon points="50,78 52,85 50,83 48,85" fill="#ef4444" />
            <polygon points="50,92 52,85 50,87 48,85" fill="#cbd5e1" />
          </svg>
        );
      case 'npc_saudagar_gujarat':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="sg_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="100%" stopColor="#022c22" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#sg_bg)" rx="16" />
            <path d="M 15 100 C 15 76, 30 68, 50 68 C 70 68, 85 76, 85 100 Z" fill="#065f46" />
            <rect x="47" y="68" width="6" height="32" fill="#fbbf24" />
            <ellipse cx="50" cy="46" rx="18" ry="20" fill="#e2b388" />
            <path d="M 36 48 C 36 65, 64 65, 64 48 Q 50 56 36 48 Z" fill="#1e293b" />
            <ellipse cx="43" cy="42" rx="3" ry="2" fill="#0f172a" />
            <ellipse cx="57" cy="42" rx="3" ry="2" fill="#0f172a" />
            <ellipse cx="50" cy="30" rx="22" ry="14" fill="#f8fafc" />
            <path d="M 28 32 Q 50 38 72 32" stroke="#fbbf24" strokeWidth="2.5" fill="none" />
            <ellipse cx="50" cy="27" rx="3.5" ry="4.5" fill="#10b981" stroke="#fbbf24" strokeWidth="1" />
          </svg>
        );
      case 'npc_pak_karto':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="pk_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#44403c" />
                <stop offset="100%" stopColor="#1c1917" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#pk_bg)" rx="16" />
            <path d="M 15 100 C 15 76, 30 68, 50 68 C 70 68, 85 76, 85 100 Z" fill="#57534e" />
            <line x1="30" y1="70" x2="30" y2="100" stroke="#a8a29e" strokeWidth="2" />
            <line x1="42" y1="70" x2="42" y2="100" stroke="#a8a29e" strokeWidth="2" />
            <line x1="58" y1="70" x2="58" y2="100" stroke="#a8a29e" strokeWidth="2" />
            <line x1="70" y1="70" x2="70" y2="100" stroke="#a8a29e" strokeWidth="2" />
            <ellipse cx="50" cy="50" rx="18" ry="19" fill="#b47b4d" />
            <path d="M 39 46 Q 44 49 47 46" stroke="#1c1917" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 53 46 Q 56 49 61 46" stroke="#1c1917" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 43 56 Q 50 62 57 56" stroke="#1c1917" strokeWidth="2" fill="none" strokeLinecap="round" />
            <polygon points="50,14 18,42 82,42" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
            <line x1="50" y1="14" x2="34" y2="42" stroke="#b45309" strokeWidth="1" />
            <line x1="50" y1="14" x2="66" y2="42" stroke="#b45309" strokeWidth="1" />
          </svg>
        );
      case 'npc_kyai_mojo':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="km_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14532d" />
                <stop offset="100%" stopColor="#052e16" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#km_bg)" rx="16" />
            <path d="M 15 100 C 15 76, 30 68, 50 68 C 70 68, 85 76, 85 100 Z" fill="#166534" />
            <rect x="46" y="68" width="8" height="32" fill="#f8fafc" />
            <ellipse cx="50" cy="46" rx="17" ry="19" fill="#fbd5b5" />
            <path d="M 38 48 C 38 66, 62 66, 62 48 Q 50 56 38 48 Z" fill="#e2e8f0" />
            <ellipse cx="43" cy="42" rx="2.5" ry="2" fill="#0f172a" />
            <ellipse cx="57" cy="42" rx="2.5" ry="2" fill="#0f172a" />
            <ellipse cx="50" cy="28" rx="20" ry="13" fill="#ffffff" />
            <path d="M 30 30 Q 50 36 70 30" stroke="#cbd5e1" strokeWidth="2" fill="none" />
          </svg>
        );
      case 'npc_diponegoro':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="dip_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="100%" stopColor="#022c22" />
              </linearGradient>
              <linearGradient id="dip_gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#dip_bg)" rx="16" />
            <path d="M 12 100 C 12 74, 28 65, 50 65 C 72 65, 88 74, 88 100 Z" fill="#f8fafc" />
            <path d="M 36 65 L 64 65 L 58 100 L 42 100 Z" fill="#14532d" />
            <rect x="34" y="88" width="32" height="6" fill="#991b1b" />
            <circle cx="38" cy="90" r="3" fill="url(#dip_gold)" />
            <rect x="42" y="50" width="16" height="18" fill="#e8b185" />
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#f3c299" />
            <path d="M 37 38 L 47 40" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 63 38 L 53 40" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="43" cy="43" rx="3" ry="2.2" fill="#0f172a" />
            <ellipse cx="57" cy="43" rx="3.5" ry="2.2" fill="#0f172a" />
            <circle cx="44" cy="42" r="0.8" fill="#ffffff" />
            <circle cx="58" cy="42" r="0.8" fill="#ffffff" />
            <path d="M 50 41 L 48 48 L 52 48" stroke="#9a3412" strokeWidth="1.2" fill="none" />
            <path d="M 44 54 Q 50 56 56 54" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="50" cy="26" rx="22" ry="14" fill="#ffffff" />
            <path d="M 28 28 Q 50 35 72 28" stroke="#e2e8f0" strokeWidth="2.5" fill="none" />
            <path d="M 66 28 C 76 38, 76 56, 70 70 L 62 65 C 68 52, 66 38, 60 30 Z" fill="#f1f5f9" />
            <rect x="18" y="55" width="4" height="45" rx="2" fill="#5c2c16" />
            <circle cx="20" cy="54" r="4.5" fill="url(#dip_gold)" />
          </svg>
        );
      case 'npc_soetomo':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="st_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#st_bg)" rx="16" />
            <path d="M 14 100 C 14 74, 28 65, 50 65 C 72 65, 86 74, 86 100 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            {[72, 78, 84, 90, 96].map((by, i) => (
              <circle key={i} cx="50" cy={by} r="1.5" fill="#0f172a" />
            ))}
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#fbd5b5" />
            <path d="M 42 53 Q 50 56 58 53" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="42" cy="42" r="5" fill="none" stroke="#475569" strokeWidth="1.5" />
            <circle cx="58" cy="42" r="5" fill="none" stroke="#475569" strokeWidth="1.5" />
            <line x1="47" y1="42" x2="53" y2="42" stroke="#475569" strokeWidth="1.5" />
            <circle cx="42" cy="42" r="2" fill="#0f172a" />
            <circle cx="58" cy="42" r="2" fill="#0f172a" />
            <path d="M 30 36 C 30 18, 70 18, 70 36 Z" fill="#451a03" />
            <rect x="28" y="33" width="44" height="6" rx="2" fill="#78350f" />
            <circle cx="72" cy="36" r="6" fill="#451a03" />
          </svg>
        );
      case 'npc_wr_supratman':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="wr_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4c1d95" />
                <stop offset="100%" stopColor="#2e1065" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#wr_bg)" rx="16" />
            <path d="M 14 100 C 14 74, 28 65, 50 65 C 72 65, 86 74, 86 100 Z" fill="#0f172a" />
            <polygon points="50,82 40,65 60,65" fill="#ffffff" />
            <polygon points="50,68 47,88 53,88" fill="#dc2626" />
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#fbd5b5" />
            <ellipse cx="43" cy="42" rx="2.5" ry="2" fill="#0f172a" />
            <ellipse cx="57" cy="42" rx="2.5" ry="2" fill="#0f172a" />
            <path d="M 31 36 C 31 16, 69 16, 69 36 Q 50 28 31 36 Z" fill="#1e293b" />
            <g transform="translate(14, 54) rotate(-25)">
              <rect x="0" y="8" width="16" height="24" rx="6" fill="#b45309" stroke="#78350f" strokeWidth="1" />
              <rect x="6" y="-6" width="4" height="14" fill="#1e293b" />
              <line x1="8" y1="-6" x2="8" y2="30" stroke="#fef08a" strokeWidth="0.8" />
            </g>
          </svg>
        );
      case 'npc_sukarni':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="sk_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3f6212" />
                <stop offset="100%" stopColor="#1a2e05" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#sk_bg)" rx="16" />
            <path d="M 14 100 C 14 74, 28 65, 50 65 C 72 65, 86 74, 86 100 Z" fill="#4d7c0f" />
            <rect x="34" y="74" width="6" height="10" fill="#ef4444" />
            <rect x="40" y="74" width="6" height="10" fill="#ffffff" />
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#fbd5b5" />
            <path d="M 37 38 L 47 40" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 63 38 L 53 40" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="43" cy="43" rx="3" ry="2" fill="#0f172a" />
            <ellipse cx="57" cy="43" rx="3" ry="2" fill="#0f172a" />
            <path d="M 31 34 C 31 16, 69 16, 69 34 Z" fill="#1e293b" />
            <rect x="29" y="32" width="42" height="4" fill="#ef4444" />
            <rect x="29" y="36" width="42" height="3" fill="#ffffff" />
          </svg>
        );
      case 'npc_sayuti_melik':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="sm_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#sm_bg)" rx="16" />
            <path d="M 14 100 C 14 74, 28 65, 50 65 C 72 65, 86 74, 86 100 Z" fill="#e2e8f0" />
            <rect x="32" y="65" width="5" height="35" fill="#1e293b" />
            <rect x="63" y="65" width="5" height="35" fill="#1e293b" />
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#fbd5b5" />
            <circle cx="42" cy="43" r="4.5" fill="none" stroke="#475569" strokeWidth="1.2" />
            <circle cx="58" cy="43" r="4.5" fill="none" stroke="#475569" strokeWidth="1.2" />
            <line x1="46.5" y1="43" x2="53.5" y2="43" stroke="#475569" strokeWidth="1.2" />
            <circle cx="42" cy="43" r="1.8" fill="#0f172a" />
            <circle cx="58" cy="43" r="1.8" fill="#0f172a" />
            <path d="M 31 34 C 31 16, 69 16, 69 34 Q 50 28 31 34 Z" fill="#1e293b" />
            <rect x="66" y="74" width="22" height="16" rx="3" fill="#475569" />
            <rect x="71" y="68" width="12" height="8" fill="#ffffff" />
          </svg>
        );
      case 'npc_soekarno':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="skn_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#skn_bg)" rx="16" />
            <path d="M 12 100 C 12 72, 28 64, 50 64 C 72 64, 88 72, 88 100 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="24" y="72" width="14" height="10" rx="1" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.8" />
            <rect x="62" y="72" width="14" height="10" rx="1" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.8" />
            <polygon points="50,75 44,64 56,64" fill="#0f172a" />
            <rect x="42" y="48" width="16" height="18" fill="#e8b185" />
            <ellipse cx="50" cy="44" rx="18.5" ry="20" fill="#f5c59e" />
            <ellipse cx="43" cy="43" rx="3.5" ry="2.2" fill="#0f172a" />
            <ellipse cx="57" cy="43" rx="3.5" ry="2.2" fill="#0f172a" />
            <circle cx="44" cy="42" r="0.8" fill="#ffffff" />
            <circle cx="58" cy="42" r="0.8" fill="#ffffff" />
            <path d="M 37 38 L 47 40" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 63 38 L 53 40" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 28 32 L 30 14 L 70 14 L 72 32 Z" fill="#0f172a" />
            <line x1="33" y1="16" x2="67" y2="16" stroke="#334155" strokeWidth="1.5" />
            <g transform="translate(62, 70)">
              <rect x="0" y="0" width="18" height="24" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <line x1="3" y1="5" x2="15" y2="5" stroke="#0f172a" strokeWidth="1" />
              <line x1="3" y1="9" x2="15" y2="9" stroke="#0f172a" strokeWidth="1" />
              <line x1="3" y1="13" x2="11" y2="13" stroke="#0f172a" strokeWidth="1" />
            </g>
          </svg>
        );
      case 'npc_bung_tomo':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="bt_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#bt_bg)" rx="16" />
            <path d="M 12 100 C 12 72, 28 64, 50 64 C 72 64, 88 72, 88 100 Z" fill="#4d7c0f" />
            <rect x="16" y="80" width="6" height="6" fill="#ef4444" />
            <rect x="16" y="86" width="6" height="6" fill="#ffffff" />
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#fbd5b5" />
            <ellipse cx="43" cy="40" rx="3.5" ry="2.5" fill="#0f172a" />
            <ellipse cx="57" cy="40" rx="3.5" ry="2.5" fill="#0f172a" />
            <circle cx="44" cy="39" r="0.8" fill="#ffffff" />
            <circle cx="58" cy="39" r="0.8" fill="#ffffff" />
            <ellipse cx="50" cy="53" rx="6" ry="4" fill="#7f1d1d" stroke="#1e293b" strokeWidth="1" />
            <path d="M 28 30 L 32 14 L 68 14 L 72 30 Z" fill="#365314" />
            <path d="M 24 30 Q 50 36 76 30" stroke="#14532d" strokeWidth="4" strokeLinecap="round" fill="none" />
            <rect x="47" y="18" width="6" height="3" fill="#ef4444" />
            <rect x="47" y="21" width="6" height="3" fill="#ffffff" />
            <g transform="translate(68, 62)">
              <line x1="8" y1="12" x2="8" y2="38" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="8" cy="8" r="8" fill="#475569" stroke="#f8fafc" strokeWidth="1.5" />
              <line x1="3" y1="8" x2="13" y2="8" stroke="#94a3b8" strokeWidth="1" />
            </g>
          </svg>
        );
      case 'npc_cak_durasim':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="cd_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#cd_bg)" rx="16" />
            <path d="M 14 100 C 14 74, 28 65, 50 65 C 72 65, 86 74, 86 100 Z" fill="#854d0e" />
            <line x1="28" y1="68" x2="72" y2="100" stroke="#451a03" strokeWidth="4" />
            <line x1="72" y1="68" x2="28" y2="100" stroke="#451a03" strokeWidth="4" />
            <ellipse cx="50" cy="44" rx="18" ry="20" fill="#e2b388" />
            <ellipse cx="43" cy="42" rx="3" ry="2" fill="#0f172a" />
            <ellipse cx="57" cy="42" rx="3" ry="2" fill="#0f172a" />
            <path d="M 31 32 C 31 16, 69 16, 69 32 Z" fill="#1e293b" />
            <rect x="29" y="30" width="42" height="4" fill="#ef4444" />
            <rect x="29" y="34" width="42" height="3" fill="#ffffff" />
            <g transform="translate(68, 20)">
              <line x1="0" y1="0" x2="0" y2="80" stroke="#ca8a04" strokeWidth="3" />
              <polygon points="-2,0 2,0 0,-14" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
              <rect x="2" y="2" width="12" height="4" fill="#ef4444" />
              <rect x="2" y="6" width="12" height="4" fill="#ffffff" />
            </g>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect width="100" height="100" fill="#1e293b" rx="16" />
            <circle cx="50" cy="40" r="18" fill="#94a3b8" />
            <path d="M 20 100 C 20 75, 35 65, 50 65 C 65 65, 80 75, 80 100 Z" fill="#64748b" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative rounded-2xl overflow-hidden shadow-lg border border-white/10 shrink-0 ${sizeClasses} ${className}`}
    >
      {renderCharacterSVG()}
    </div>
  );
};
