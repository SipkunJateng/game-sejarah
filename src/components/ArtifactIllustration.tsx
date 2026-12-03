import React from 'react';
import { Lock } from 'lucide-react';

interface ArtifactIllustrationProps {
  artifactId: string;
  shape?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLocked?: boolean;
  className?: string;
}

export const ArtifactIllustration: React.FC<ArtifactIllustrationProps> = ({
  artifactId,
  size = 'md',
  isLocked = false,
  className = ''
}) => {
  const dimension = {
    sm: 44,
    md: 64,
    lg: 96,
    xl: 130
  }[size];

  if (isLocked) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-xl bg-slate-950/80 border border-slate-800 shadow-inner overflow-hidden ${className}`}
        style={{ width: dimension, height: dimension }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
        <Lock className={`${size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-6 h-6' : 'w-8 h-8'} text-slate-500`} />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center rounded-xl overflow-hidden select-none transition-transform ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        <defs>
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#fbbf24" />
            <stop offset="80%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="steel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#cbd5e1" />
            <stop offset="80%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="parchment-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fefce8" />
            <stop offset="60%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
          <linearGradient id="crimson-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="70%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>
          <linearGradient id="stone-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <filter id="relic-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <circle cx="50" cy="50" r="46" fill="rgba(255, 255, 255, 0.03)" />
        <circle cx="50" cy="50" r="42" fill="rgba(2, 6, 23, 0.45)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
        {renderSvgContent(artifactId)}
      </svg>
    </div>
  );
};

function renderSvgContent(artifactId: string) {
  switch (artifactId) {
    case 'art_koin_gobog':
      return (
        <g id="koin-gobog">
          <circle cx="50" cy="50" r="38" fill="url(#gold-grad)" opacity="0.2" />
          <circle cx="50" cy="50" r="34" fill="#78350f" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="31" fill="url(#gold-grad)" stroke="#92400e" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="29" fill="#92400e" opacity="0.6" />
          <circle cx="50" cy="50" r="27" fill="none" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="50" cy="50" r="24" fill="#78350f" />
          <rect x="42" y="42" width="16" height="16" rx="1.5" fill="#1e1b4b" stroke="#fef08a" strokeWidth="2" />
          <ellipse cx="32" cy="46" rx="4" ry="7" fill="#fbbf24" />
          <circle cx="32" cy="38" r="3.5" fill="#fde047" />
          <path d="M34 38 Q39 36 37 42" stroke="#fde047" strokeWidth="1.5" fill="none" />
          <path d="M68 36 L73 54 L63 54 Z" fill="#fbbf24" />
          <line x1="68" y1="36" x2="68" y2="58" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="64" y1="46" x2="72" y2="46" stroke="#fde047" strokeWidth="1.5" />
          <circle cx="50" cy="27" r="3" fill="#fbbf24" />
          <circle cx="50" cy="73" r="3" fill="#fbbf24" />
        </g>
      );
    case 'art_prasasti_trowulan':
      return (
        <g id="prasasti-trowulan">
          <path d="M22 84 L78 84 L74 76 L26 76 Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <path
            d="M26 76 L26 38 C26 22 74 22 74 38 L74 76 Z"
            fill="url(#stone-grad)"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <circle cx="50" cy="35" r="7" fill="url(#gold-grad)" />
          <circle cx="50" cy="35" r="4" fill="#78350f" />
          <path d="M50 24 L50 46 M39 35 L61 35 M42 27 L58 43 M42 43 L58 27" stroke="#fbbf24" strokeWidth="1.5" />
          <line x1="33" y1="48" x2="67" y2="48" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
          <line x1="33" y1="55" x2="67" y2="55" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
          <line x1="33" y1="62" x2="67" y2="62" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
          <line x1="35" y1="69" x2="65" y2="69" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'art_negarakertagama':
    case 'art_kitab_negarakertagama':
      return (
        <g id="kitab-negarakertagama">
          <rect x="18" y="32" width="64" height="36" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <rect x="20" y="35" width="60" height="30" rx="2" fill="url(#gold-grad)" />
          <line x1="22" y1="42" x2="78" y2="42" stroke="#92400e" strokeWidth="1.5" />
          <line x1="22" y1="50" x2="78" y2="50" stroke="#92400e" strokeWidth="1.5" />
          <line x1="22" y1="58" x2="78" y2="58" stroke="#92400e" strokeWidth="1.5" />
          <line x1="34" y1="28" x2="34" y2="72" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="28" x2="66" y2="72" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="50" r="3.5" fill="#10b981" stroke="#047857" strokeWidth="1" />
          <circle cx="66" cy="50" r="3.5" fill="#10b981" stroke="#047857" strokeWidth="1" />
        </g>
      );
    case 'art_sumpah_palapa':
    case 'art_keris_majapahit':
      return (
        <g id="keris-majapahit">
          <circle cx="50" cy="50" r="28" fill="url(#gold-grad)" opacity="0.15" />
          <path
            d="M50 70 Q44 60 50 50 Q56 40 50 30 Q44 22 50 14"
            fill="none"
            stroke="url(#gold-grad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M50 70 Q44 60 50 50 Q56 40 50 30 Q44 22 50 14"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M36 71 L64 71 L60 76 L40 76 Z" fill="url(#gold-grad)" stroke="#92400e" strokeWidth="1.5" />
          <path
            d="M48 76 C46 82 43 85 45 91 C47 94 53 94 55 90 C56 86 52 82 52 76 Z"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="1.5"
          />
          <ellipse cx="50" cy="76" rx="5" ry="2" fill="#ef4444" stroke="#fbbf24" strokeWidth="1" />
        </g>
      );
    case 'art_peta_marina':
    case 'art_peta_linschoten':
      return (
        <g id="peta-linschoten">
          <rect x="14" y="22" width="72" height="6" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1" />
          <rect x="14" y="72" width="72" height="6" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1" />
          <rect x="18" y="26" width="64" height="48" fill="url(#parchment-grad)" stroke="#b45309" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="10" fill="none" stroke="#92400e" strokeWidth="1" />
          <path d="M50 36 L53 48 L64 50 L53 52 L50 64 L47 52 L36 50 L47 48 Z" fill="#dc2626" />
          <circle cx="50" cy="50" r="3" fill="url(#gold-grad)" />
          <line x1="24" y1="32" x2="42" y2="44" stroke="#d97706" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="58" y1="56" x2="76" y2="68" stroke="#d97706" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="68" cy="62" r="6" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          <circle cx="68" cy="62" r="3" fill="#ef4444" />
        </g>
      );
    case 'art_kotak_rempah':
    case 'art_lada_banten':
      return (
        <g id="lada-banten">
          <ellipse cx="50" cy="74" rx="28" ry="12" fill="#78350f" />
          <path
            d="M22 52 C22 75 32 80 50 80 C68 80 78 75 78 52 Z"
            fill="#b45309"
            stroke="#78350f"
            strokeWidth="2.5"
          />
          <path d="M26 60 Q50 66 74 60 M28 68 Q50 74 72 68" stroke="#d97706" strokeWidth="2" fill="none" />
          <ellipse cx="50" cy="48" rx="26" ry="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <ellipse cx="42" cy="42" rx="7" ry="5.5" fill="url(#gold-grad)" stroke="#92400e" strokeWidth="1" />
          <ellipse cx="58" cy="44" rx="6.5" ry="5" fill="url(#gold-grad)" stroke="#92400e" strokeWidth="1" />
          <circle cx="34" cy="46" r="3" fill="#1e293b" />
          <circle cx="50" cy="40" r="3.2" fill="#1e293b" />
          <circle cx="64" cy="48" r="3" fill="#1e293b" />
          <circle cx="48" cy="48" r="3" fill="#020617" />
          <circle cx="40" cy="52" r="2.8" fill="#020617" />
          <line x1="56" y1="46" x2="72" y2="28" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <line x1="52" y1="44" x2="66" y2="24" stroke="#9a3412" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'art_catatan_tanam_paksa':
    case 'art_arsip_cultuurstelsel':
      return (
        <g id="arsip-cultuurstelsel">
          <rect x="22" y="16" width="56" height="68" rx="4" fill="#1e3a8a" stroke="#172554" strokeWidth="2" />
          <path d="M22 28 L22 16 L34 16 Z" fill="url(#gold-grad)" />
          <path d="M78 28 L78 16 L66 16 Z" fill="url(#gold-grad)" />
          <path d="M22 72 L22 84 L34 84 Z" fill="url(#gold-grad)" />
          <path d="M78 72 L78 84 L66 84 Z" fill="url(#gold-grad)" />
          <rect x="28" y="24" width="44" height="52" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="32" y1="34" x2="68" y2="34" stroke="#475569" strokeWidth="1.5" />
          <line x1="32" y1="42" x2="68" y2="42" stroke="#94a3b8" strokeWidth="1" />
          <line x1="32" y1="50" x2="68" y2="50" stroke="#94a3b8" strokeWidth="1" />
          <line x1="32" y1="58" x2="68" y2="58" stroke="#94a3b8" strokeWidth="1" />
          <line x1="44" y1="28" x2="44" y2="70" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="58" cy="62" r="6" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="2 1" />
          <circle cx="58" cy="62" r="2.5" fill="#dc2626" />
        </g>
      );
    case 'art_keris_siluman':
    case 'art_keris_naga_siluman':
      return (
        <g id="keris-naga-siluman">
          <circle cx="50" cy="48" r="30" fill="url(#gold-grad)" opacity="0.2" filter="url(#relic-glow)" />
          <path
            d="M50 72 Q42 62 50 52 Q58 42 50 32 Q42 24 50 14"
            fill="none"
            stroke="url(#gold-grad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M50 72 Q42 62 50 52 Q58 42 50 32 Q42 24 50 14"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="48" cy="68" r="3.5" fill="#f59e0b" />
          <circle cx="47" cy="67" r="1.2" fill="#ef4444" />
          <path d="M34 72 L66 72 L62 77 L38 77 Z" fill="url(#gold-grad)" stroke="#78350f" strokeWidth="1.5" />
          <ellipse cx="50" cy="77" rx="5" ry="2" fill="#ef4444" stroke="#fbbf24" strokeWidth="1" />
          <path
            d="M48 77 C45 83 43 87 45 92 C47 95 53 95 55 91 C56 87 53 83 52 77 Z"
            fill="#451a03"
            stroke="#1c1917"
            strokeWidth="1.5"
          />
        </g>
      );
    case 'art_medan_prijaji':
    case 'art_buku_stovia':
      return (
        <g id="buku-stovia">
          <rect x="22" y="16" width="56" height="68" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <rect x="26" y="20" width="48" height="60" rx="2" fill="#1e293b" />
          <rect x="44" y="32" width="12" height="36" rx="2" fill="#ef4444" />
          <rect x="32" y="44" width="36" height="12" rx="2" fill="#ef4444" />
          <circle cx="50" cy="50" r="9" fill="url(#gold-grad)" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="5" fill="#0f172a" />
          <text x="50" y="53" fill="url(#gold-grad)" fontSize="7" fontWeight="bold" textAnchor="middle">
            +
          </text>
        </g>
      );
    case 'art_naskah_sumpah_pemuda':
    case 'art_ikrar_sumpah_pemuda':
      return (
        <g id="ikrar-sumpah-pemuda">
          <rect x="18" y="14" width="64" height="72" rx="4" fill="#451a03" stroke="#78350f" strokeWidth="2.5" />
          <rect x="22" y="18" width="56" height="64" rx="2" fill="#fef3c7" stroke="url(#gold-grad)" strokeWidth="1.5" />
          <circle cx="50" cy="26" r="6" fill="#dc2626" />
          <circle cx="50" cy="26" r="3.5" fill="#ffffff" />
          <path d="M48 30 L45 38 L50 35 L55 38 L52 30 Z" fill="#dc2626" />
          <text x="50" y="43" fill="#991b1b" fontSize="5" fontWeight="bold" textAnchor="middle" fontFamily="serif">
            SUMPAH PEMUDA
          </text>
          <line x1="28" y1="50" x2="72" y2="50" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="57" x2="72" y2="57" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="64" x2="72" y2="64" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <text x="50" y="74" fill="#78350f" fontSize="4.5" fontWeight="bold" textAnchor="middle">
            28 OKTOBER 1928
          </text>
        </g>
      );
    case 'art_naskah_klad_proklamasi':
    case 'art_naskah_proklamasi':
      return (
        <g id="naskah-proklamasi">
          <rect x="20" y="14" width="60" height="72" rx="3" fill="#f8fafc" stroke="#dc2626" strokeWidth="2" />
          <path d="M20 30 L36 14 L20 14 Z" fill="#dc2626" />
          <text x="50" y="27" fill="#0f172a" fontSize="6.5" fontWeight="bold" textAnchor="middle" letterSpacing="1">
            PROKLAMASI
          </text>
          <line x1="26" y1="36" x2="74" y2="36" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="42" x2="74" y2="42" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="48" x2="74" y2="48" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="54" x2="68" y2="54" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <text x="50" y="64" fill="#475569" fontSize="4.5" textAnchor="middle">
            Djakarta, 17-8-1945
          </text>
          <path d="M38 74 C42 71 45 76 48 72" stroke="#1d4ed8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M54 74 C58 72 61 75 64 73" stroke="#1d4ed8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'art_naskah_otentik_proklamasi':
    case 'art_mesin_tik_sayuti':
      return (
        <g id="mesin-tik-sayuti">
          <path d="M20 78 L26 44 L74 44 L80 78 Z" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <rect x="18" y="34" width="64" height="12" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <rect x="30" y="20" width="40" height="20" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="34" y1="26" x2="66" y2="26" stroke="#475569" strokeWidth="1" />
          <line x1="34" y1="30" x2="66" y2="30" stroke="#475569" strokeWidth="1" />
          <path d="M20 36 L14 26 L20 26" stroke="#e2e8f0" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="34" cy="54" r="2.2" fill="#f8fafc" />
          <circle cx="42" cy="54" r="2.2" fill="#f8fafc" />
          <circle cx="50" cy="54" r="2.2" fill="#f8fafc" />
          <circle cx="58" cy="54" r="2.2" fill="#f8fafc" />
          <circle cx="66" cy="54" r="2.2" fill="#f8fafc" />
          <circle cx="38" cy="62" r="2.2" fill="#f8fafc" />
          <circle cx="46" cy="62" r="2.2" fill="#f8fafc" />
          <circle cx="54" cy="62" r="2.2" fill="#f8fafc" />
          <circle cx="62" cy="62" r="2.2" fill="#f8fafc" />
          <rect x="38" y="70" width="24" height="4" rx="2" fill="#cbd5e1" />
        </g>
      );
    case 'art_sobekan_bendera':
    case 'art_robekan_bendera':
      return (
        <g id="robekan-bendera">
          <rect x="22" y="20" width="56" height="24" fill="#dc2626" />
          <rect x="22" y="44" width="56" height="24" fill="#ffffff" />
          <rect x="22" y="20" width="56" height="48" fill="none" stroke="#64748b" strokeWidth="1.5" />
          <path d="M22 68 L32 72 L42 68 L52 72 L62 68 L72 72 L78 68" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
          <rect x="26" y="78" width="48" height="12" rx="3" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="30" y1="74" x2="30" y2="78" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="46" y1="74" x2="46" y2="78" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="62" y1="74" x2="62" y2="78" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      );
    case 'art_resolusi_jihad':
      return (
        <g id="resolusi-jihad">
          <rect x="20" y="14" width="60" height="72" rx="3" fill="#fefce8" stroke="#15803d" strokeWidth="2.5" />
          <rect x="24" y="18" width="52" height="64" rx="2" fill="none" stroke="#ca8a04" strokeWidth="1.5" />
          <path d="M32 26 Q50 22 68 26" stroke="#15803d" strokeWidth="2" fill="none" strokeLinecap="round" />
          <line x1="28" y1="34" x2="72" y2="34" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="41" x2="72" y2="41" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="48" x2="72" y2="48" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="55" x2="66" y2="55" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="68" r="8" fill="#16a34a" stroke="#14532d" strokeWidth="1.5" />
          <circle cx="50" cy="68" r="5" fill="none" stroke="#fef08a" strokeWidth="1.2" strokeDasharray="2 1" />
        </g>
      );
    case 'art_radio_bung_tomo':
      return (
        <g id="radio-bung-tomo">
          <ellipse cx="50" cy="82" rx="20" ry="7" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
          <line x1="50" y1="82" x2="50" y2="52" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <rect x="36" y="24" width="28" height="32" rx="14" fill="url(#steel-grad)" stroke="#475569" strokeWidth="2" />
          <line x1="40" y1="32" x2="60" y2="32" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="38" y1="38" x2="62" y2="38" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="38" y1="44" x2="62" y2="44" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="50" x2="60" y2="50" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="50" cy="18" r="4.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
          <path d="M26 30 Q20 40 26 50" stroke="#ef4444" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M74 30 Q80 40 74 50" stroke="#ef4444" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      );
    default:
      return (
        <g id="default-artifact">
          <circle cx="50" cy="50" r="24" fill="url(#gold-grad)" stroke="#78350f" strokeWidth="2" />
          <text x="50" y="56" fill="#451a03" fontSize="18" fontWeight="bold" textAnchor="middle">
            🏺
          </text>
        </g>
      );
  }
}
