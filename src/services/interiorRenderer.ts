import {
  BuildingInterior,
  InteriorFloorStyle,
  InteriorProp,
  InteriorRugStyle,
  InteriorSearchSpot,
  InteriorTheme,
  PlayerState
} from '../types/game';

interface ThemePalette {
  backdrop: string;
  backdropGlow: string;
  wallTop: string;
  wallBottom: string;
  wainscot: string;
  trim: string;
  floorA: string;
  floorB: string;
  floorLine: string;
  windowGlow: string;
  accent: string;
  rugPrimary: string;
  rugSecondary: string;
  defaultFloor: InteriorFloorStyle;
  defaultRug: InteriorRugStyle;
}

const THEME_PALETTES: Record<InteriorTheme, ThemePalette> = {
  majapahit_wood: {
    backdrop: '#0a0705',
    backdropGlow: 'rgba(180, 83, 9, 0.22)',
    wallTop: '#522510',
    wallBottom: '#783819',
    wainscot: '#3e1a09',
    trim: '#d97706',
    floorA: '#9a4d1a',
    floorB: '#853f12',
    floorLine: 'rgba(46, 17, 4, 0.5)',
    windowGlow: 'rgba(253, 224, 71, 0.22)',
    accent: '#f59e0b',
    rugPrimary: '#7c2d12',
    rugSecondary: '#fbbf24',
    defaultFloor: 'bamboo_mat',
    defaultRug: 'woven_mat'
  },
  majapahit_noble: {
    backdrop: '#110607',
    backdropGlow: 'rgba(220, 38, 38, 0.24)',
    wallTop: '#5b1414',
    wallBottom: '#7f1d1d',
    wainscot: '#3b0a0a',
    trim: '#f59e0b',
    floorA: '#9a3412',
    floorB: '#7c2d12',
    floorLine: 'rgba(69, 10, 10, 0.45)',
    windowGlow: 'rgba(253, 224, 71, 0.26)',
    accent: '#fbbf24',
    rugPrimary: '#7f1d1d',
    rugSecondary: '#fbbf24',
    defaultFloor: 'herringbone',
    defaultRug: 'royal'
  },
  majapahit_palace: {
    backdrop: '#0e0607',
    backdropGlow: 'rgba(220, 38, 38, 0.22)',
    wallTop: '#6b1418',
    wallBottom: '#8f1d22',
    wainscot: '#450a0a',
    trim: '#fbbf24',
    floorA: '#b45309',
    floorB: '#92400e',
    floorLine: 'rgba(69, 26, 3, 0.48)',
    windowGlow: 'rgba(251, 191, 36, 0.28)',
    accent: '#fbbf24',
    rugPrimary: '#7f1d1d',
    rugSecondary: '#fde047',
    defaultFloor: 'wood',
    defaultRug: 'royal'
  },
  candi_stone: {
    backdrop: '#08090c',
    backdropGlow: 'rgba(249, 115, 22, 0.18)',
    wallTop: '#3f3b37',
    wallBottom: '#57534e',
    wainscot: '#292524',
    trim: '#a8a29e',
    floorA: '#78716c',
    floorB: '#645e59',
    floorLine: 'rgba(28, 25, 23, 0.55)',
    windowGlow: 'rgba(251, 146, 60, 0.22)',
    accent: '#f97316',
    rugPrimary: '#581c1c',
    rugSecondary: '#f59e0b',
    defaultFloor: 'stone',
    defaultRug: 'nusantara'
  },
  pesisir_harbor: {
    backdrop: '#060c14',
    backdropGlow: 'rgba(14, 165, 233, 0.2)',
    wallTop: '#cbd5e1',
    wallBottom: '#e2e8f0',
    wainscot: '#0c4a6e',
    trim: '#38bdf8',
    floorA: '#b45309',
    floorB: '#9a3412',
    floorLine: 'rgba(15, 23, 42, 0.3)',
    windowGlow: 'rgba(186, 230, 253, 0.28)',
    accent: '#38bdf8',
    rugPrimary: '#0c4a6e',
    rugSecondary: '#7dd3fc',
    defaultFloor: 'herringbone',
    defaultRug: 'colonial_runner'
  },
  merchant_peranakan: {
    backdrop: '#120808',
    backdropGlow: 'rgba(245, 158, 11, 0.2)',
    wallTop: '#991b1b',
    wallBottom: '#b91c1c',
    wainscot: '#450a0a',
    trim: '#fbbf24',
    floorA: '#fef3c7',
    floorB: '#fde68a',
    floorLine: 'rgba(153, 27, 27, 0.35)',
    windowGlow: 'rgba(254, 240, 138, 0.26)',
    accent: '#fbbf24',
    rugPrimary: '#065f46',
    rugSecondary: '#fcd34d',
    defaultFloor: 'peranakan_tile',
    defaultRug: 'peranakan'
  },
  colonial_office: {
    backdrop: '#080d17',
    backdropGlow: 'rgba(56, 189, 248, 0.18)',
    wallTop: '#cbd5e1',
    wallBottom: '#e2e8f0',
    wainscot: '#5c3419',
    trim: '#94a3b8',
    floorA: '#e7e5e4',
    floorB: '#cbd5e1',
    floorLine: 'rgba(71, 85, 105, 0.25)',
    windowGlow: 'rgba(254, 243, 199, 0.28)',
    accent: '#38bdf8',
    rugPrimary: '#1e3a5f',
    rugSecondary: '#eab308',
    defaultFloor: 'marble',
    defaultRug: 'colonial_runner'
  },
  warehouse: {
    backdrop: '#0a0705',
    backdropGlow: 'rgba(202, 138, 4, 0.18)',
    wallTop: '#451a03',
    wallBottom: '#6b2c0d',
    wainscot: '#2d1204',
    trim: '#b45309',
    floorA: '#713f12',
    floorB: '#5c320d',
    floorLine: 'rgba(28, 17, 6, 0.55)',
    windowGlow: 'rgba(253, 230, 138, 0.18)',
    accent: '#eab308',
    rugPrimary: '#713f12',
    rugSecondary: '#ca8a04',
    defaultFloor: 'wood',
    defaultRug: 'woven_mat'
  },
  cave: {
    backdrop: '#050609',
    backdropGlow: 'rgba(234, 88, 12, 0.2)',
    wallTop: '#1e293b',
    wallBottom: '#334155',
    wainscot: '#0f172a',
    trim: '#64748b',
    floorA: '#475569',
    floorB: '#334155',
    floorLine: 'rgba(15, 23, 42, 0.55)',
    windowGlow: 'rgba(249, 115, 22, 0.24)',
    accent: '#fb923c',
    rugPrimary: '#44403c',
    rugSecondary: '#ea580c',
    defaultFloor: 'stone',
    defaultRug: 'woven_mat'
  },
  military_tent: {
    backdrop: '#060b08',
    backdropGlow: 'rgba(34, 197, 94, 0.16)',
    wallTop: '#14532d',
    wallBottom: '#166534',
    wainscot: '#052e16',
    trim: '#a16207',
    floorA: '#655c52',
    floorB: '#524940',
    floorLine: 'rgba(28, 25, 23, 0.42)',
    windowGlow: 'rgba(253, 224, 71, 0.2)',
    accent: '#4ade80',
    rugPrimary: '#3f6212',
    rugSecondary: '#eab308',
    defaultFloor: 'earth',
    defaultRug: 'woven_mat'
  },
  village_joglo: {
    backdrop: '#0b0805',
    backdropGlow: 'rgba(217, 119, 6, 0.2)',
    wallTop: '#633716',
    wallBottom: '#854d1b',
    wainscot: '#45220b',
    trim: '#ca8a04',
    floorA: '#a16220',
    floorB: '#854d15',
    floorLine: 'rgba(55, 22, 4, 0.4)',
    windowGlow: 'rgba(254, 240, 138, 0.24)',
    accent: '#f59e0b',
    rugPrimary: '#78350f',
    rugSecondary: '#f59e0b',
    defaultFloor: 'wood',
    defaultRug: 'nusantara'
  },
  guerrilla_barrack: {
    backdrop: '#070a06',
    backdropGlow: 'rgba(132, 204, 22, 0.16)',
    wallTop: '#422006',
    wallBottom: '#713f12',
    wainscot: '#271404',
    trim: '#ca8a04',
    floorA: '#78552b',
    floorB: '#63431e',
    floorLine: 'rgba(28, 17, 6, 0.48)',
    windowGlow: 'rgba(253, 224, 71, 0.2)',
    accent: '#a3e635',
    rugPrimary: '#365314',
    rugSecondary: '#eab308',
    defaultFloor: 'bamboo_mat',
    defaultRug: 'woven_mat'
  },
  bamboo_outpost: {
    backdrop: '#090906',
    backdropGlow: 'rgba(202, 138, 4, 0.18)',
    wallTop: '#713f12',
    wallBottom: '#854d0e',
    wainscot: '#422006',
    trim: '#eab308',
    floorA: '#a16207',
    floorB: '#854d0e',
    floorLine: 'rgba(42, 20, 4, 0.45)',
    windowGlow: 'rgba(254, 240, 138, 0.24)',
    accent: '#eab308',
    rugPrimary: '#713f12',
    rugSecondary: '#fde047',
    defaultFloor: 'bamboo_mat',
    defaultRug: 'woven_mat'
  },
  betawi_kebaya: {
    backdrop: '#070c08',
    backdropGlow: 'rgba(34, 197, 94, 0.18)',
    wallTop: '#fef3c7',
    wallBottom: '#fde68a',
    wainscot: '#14532d',
    trim: '#eab308',
    floorA: '#c2410c',
    floorB: '#9a3412',
    floorLine: 'rgba(124, 45, 18, 0.45)',
    windowGlow: 'rgba(254, 243, 199, 0.28)',
    accent: '#22c55e',
    rugPrimary: '#15803d',
    rugSecondary: '#fde047',
    defaultFloor: 'peranakan_tile',
    defaultRug: 'peranakan'
  },
  student_dorm: {
    backdrop: '#060c0b',
    backdropGlow: 'rgba(45, 212, 191, 0.18)',
    wallTop: '#d1fae5',
    wallBottom: '#ecfdf5',
    wainscot: '#065f46',
    trim: '#64748b',
    floorA: '#a16220',
    floorB: '#854d15',
    floorLine: 'rgba(30, 41, 59, 0.35)',
    windowGlow: 'rgba(167, 243, 208, 0.28)',
    accent: '#14b8a6',
    rugPrimary: '#064e3b',
    rugSecondary: '#5eead4',
    defaultFloor: 'wood',
    defaultRug: 'colonial_runner'
  },
  batavia_hall: {
    backdrop: '#080b14',
    backdropGlow: 'rgba(239, 68, 68, 0.16)',
    wallTop: '#e2e8f0',
    wallBottom: '#f1f5f9',
    wainscot: '#78350f',
    trim: '#b45309',
    floorA: '#f8fafc',
    floorB: '#cbd5e1',
    floorLine: 'rgba(100, 116, 139, 0.25)',
    windowGlow: 'rgba(254, 243, 199, 0.28)',
    accent: '#ef4444',
    rugPrimary: '#991b1b',
    rugSecondary: '#fbbf24',
    defaultFloor: 'marble',
    defaultRug: 'colonial_runner'
  },
  rengasdengklok_cottage: {
    backdrop: '#080a08',
    backdropGlow: 'rgba(132, 204, 22, 0.16)',
    wallTop: '#365314',
    wallBottom: '#4d7c0f',
    wainscot: '#451a03',
    trim: '#a16207',
    floorA: '#78350f',
    floorB: '#5c280b',
    floorLine: 'rgba(28, 17, 6, 0.52)',
    windowGlow: 'rgba(254, 240, 138, 0.24)',
    accent: '#84cc16',
    rugPrimary: '#7c2d12',
    rugSecondary: '#fde047',
    defaultFloor: 'wood',
    defaultRug: 'woven_mat'
  },
  menteng_villa: {
    backdrop: '#080c14',
    backdropGlow: 'rgba(248, 113, 113, 0.18)',
    wallTop: '#f1f5f9',
    wallBottom: '#ffffff',
    wainscot: '#1e3a5f',
    trim: '#dc2626',
    floorA: '#f1f5f9',
    floorB: '#e2e8f0',
    floorLine: 'rgba(51, 65, 85, 0.26)',
    windowGlow: 'rgba(254, 243, 199, 0.28)',
    accent: '#ef4444',
    rugPrimary: '#1e3a5f',
    rugSecondary: '#f87171',
    defaultFloor: 'terrazzo',
    defaultRug: 'colonial_runner'
  },
  laskar_post: {
    backdrop: '#0c0707',
    backdropGlow: 'rgba(239, 68, 68, 0.2)',
    wallTop: '#7f1d1d',
    wallBottom: '#991b1b',
    wainscot: '#44403c',
    trim: '#fbbf24',
    floorA: '#78716c',
    floorB: '#57534e',
    floorLine: 'rgba(28, 25, 23, 0.45)',
    windowGlow: 'rgba(253, 224, 71, 0.22)',
    accent: '#ef4444',
    rugPrimary: '#7f1d1d',
    rugSecondary: '#f8fafc',
    defaultFloor: 'brick',
    defaultRug: 'nusantara'
  },
  dapur_umum: {
    backdrop: '#0d0705',
    backdropGlow: 'rgba(249, 115, 22, 0.22)',
    wallTop: '#92400e',
    wallBottom: '#b45309',
    wainscot: '#57534e',
    trim: '#f97316',
    floorA: '#9a3412',
    floorB: '#7c2d12',
    floorLine: 'rgba(28, 25, 23, 0.45)',
    windowGlow: 'rgba(251, 146, 60, 0.24)',
    accent: '#f97316',
    rugPrimary: '#78350f',
    rugSecondary: '#fdba74',
    defaultFloor: 'brick',
    defaultRug: 'woven_mat'
  },
  radio_studio: {
    backdrop: '#0c0709',
    backdropGlow: 'rgba(239, 68, 68, 0.2)',
    wallTop: '#6f1818',
    wallBottom: '#8f2222',
    wainscot: '#3f1212',
    trim: '#f97316',
    floorA: '#854016',
    floorB: '#6d310e',
    floorLine: 'rgba(28, 18, 12, 0.5)',
    windowGlow: 'rgba(251, 146, 60, 0.24)',
    accent: '#f97316',
    rugPrimary: '#7f1d1d',
    rugSecondary: '#fb923c',
    defaultFloor: 'wood',
    defaultRug: 'nusantara'
  }
};

function getWindowPositions(interior: BuildingInterior): number[] {
  if (interior.theme === 'cave' || interior.windowLayout === 'none') return [];
  const w = interior.roomWidth;
  switch (interior.windowLayout) {
    case 'triple':
      return [w * 0.16, w * 0.5, w * 0.84];
    case 'wide_panoramic':
      return [w * 0.26, w * 0.74];
    case 'left_only':
      return [w * 0.22];
    case 'right_only':
      return [w * 0.78];
    case 'high_clerestory':
      return [w * 0.18, w * 0.39, w * 0.61, w * 0.82];
    case 'symmetric':
    default:
      return [w * 0.21, w * 0.79];
  }
}

export const INTERIOR_WALL_HEIGHT = 96;

export function renderInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  interior: BuildingInterior
) {
  const pal = THEME_PALETTES[interior.theme];
  ctx.fillStyle = pal.backdrop;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Subtle ambient halo behind the diorama room
  const grad = ctx.createRadialGradient(
    canvasWidth / 2,
    canvasHeight / 2,
    40,
    canvasWidth / 2,
    canvasHeight / 2,
    Math.max(canvasWidth, canvasHeight) * 0.68
  );
  grad.addColorStop(0, pal.backdropGlow);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Subtle geometric heritage trellis pattern in surrounding darkness
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  ctx.lineWidth = 1;
  const step = 48;
  for (let x = 0; x < canvasWidth; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvasHeight);
    ctx.stroke();
  }
  for (let y = 0; y < canvasHeight; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvasWidth, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function renderInteriorRoomBase(
  ctx: CanvasRenderingContext2D,
  interior: BuildingInterior,
  animTimer: number,
  isNearExit: boolean
) {
  const pal = THEME_PALETTES[interior.theme];
  const w = interior.roomWidth;
  const h = interior.roomHeight;
  const wallH = INTERIOR_WALL_HEIGHT;

  ctx.save();

  // Outer diorama shadow & double architectural trim
  ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
  ctx.beginPath();
  ctx.roundRect(-18, -18, w + 36, h + 36, 20);
  ctx.fill();

  ctx.fillStyle = '#1e1b18';
  ctx.beginPath();
  ctx.roundRect(-8, -8, w + 16, h + 16, 16);
  ctx.fill();

  // ---------------------------------------------------------------------------
  // 1. FLOOR LAYER (9 Distinct Era & Regional Flooring Styles)
  // ---------------------------------------------------------------------------
  const floorStyle = interior.floorStyle || pal.defaultFloor;
  ctx.fillStyle = pal.floorA;
  ctx.beginPath();
  ctx.roundRect(0, wallH, w, h - wallH, [0, 0, 12, 12]);
  ctx.fill();

  if (floorStyle === 'marble') {
    const tileSize = 40;
    for (let fy = wallH; fy < h; fy += tileSize) {
      for (let fx = 0; fx < w; fx += tileSize) {
        const isAlt = (Math.floor(fx / tileSize) + Math.floor(fy / tileSize)) % 2 === 1;
        const tw = Math.min(tileSize, w - fx);
        const th = Math.min(tileSize, h - fy);
        if (isAlt) {
          ctx.fillStyle = pal.floorB;
          ctx.fillRect(fx, fy, tw, th);
        }
        ctx.strokeStyle = pal.floorLine;
        ctx.lineWidth = 1;
        ctx.strokeRect(fx, fy, tw, th);
      }
    }
    ctx.strokeStyle = 'rgba(180, 83, 9, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(32, wallH + 22, w - 64, h - wallH - 46);
  } else if (floorStyle === 'terrazzo') {
    // 1940s Art-Deco speckled terrazzo slabs with brass divider strips
    const slab = 52;
    for (let fy = wallH; fy < h; fy += slab) {
      for (let fx = 0; fx < w; fx += slab) {
        const isAlt = (Math.floor(fx / slab) + Math.floor(fy / slab)) % 2 === 1;
        ctx.fillStyle = isAlt ? pal.floorB : pal.floorA;
        ctx.fillRect(fx, fy, Math.min(slab, w - fx), Math.min(slab, h - fy));
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(fx, fy, Math.min(slab, w - fx), Math.min(slab, h - fy));
      }
    }
    // Mineral terrazzo flecks
    for (let i = 0; i < 85; i++) {
      const fx = 24 + ((i * 83) % (w - 48));
      const fy = wallH + 14 + ((i * 59) % (h - wallH - 28));
      ctx.fillStyle = i % 3 === 0 ? '#94a3b8' : i % 3 === 1 ? '#1e3a5f' : '#f87171';
      ctx.fillRect(fx, fy, 3, 2);
    }
  } else if (floorStyle === 'peranakan_tile') {
    // Ornate Peranakan/Betawi diamond ceramic tiles
    const ts = 38;
    for (let fy = wallH; fy < h; fy += ts) {
      for (let fx = 0; fx < w; fx += ts) {
        const tw = Math.min(ts, w - fx);
        const th = Math.min(ts, h - fy);
        const isAlt = (Math.floor(fx / ts) + Math.floor(fy / ts)) % 2 === 1;
        ctx.fillStyle = isAlt ? pal.floorB : pal.floorA;
        ctx.fillRect(fx, fy, tw, th);
        ctx.strokeStyle = pal.floorLine;
        ctx.lineWidth = 1;
        ctx.strokeRect(fx, fy, tw, th);
        if (tw >= 26 && th >= 26) {
          ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
          ctx.beginPath();
          ctx.moveTo(fx + ts / 2, fy + 6);
          ctx.lineTo(fx + ts - 6, fy + ts / 2);
          ctx.lineTo(fx + ts / 2, fy + ts - 6);
          ctx.lineTo(fx + 6, fy + ts / 2);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  } else if (floorStyle === 'herringbone' || floorStyle === 'brick') {
    // Staggered red terracotta brick / herringbone floor
    const bw = 42;
    const bh = 22;
    for (let row = 0; wallH + row * bh < h; row++) {
      const ry = wallH + row * bh;
      const offset = (row % 2) * (bw / 2);
      for (let rx = -offset; rx < w; rx += bw) {
        const sx = Math.max(0, rx);
        const sw = Math.min(bw, w - sx);
        const sh = Math.min(bh, h - ry);
        if ((row + Math.floor(rx / bw)) % 2 === 0) {
          ctx.fillStyle = pal.floorB;
          ctx.fillRect(sx, ry, sw, sh);
        }
        ctx.strokeStyle = pal.floorLine;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(sx, ry, sw, sh);
      }
    }
  } else if (floorStyle === 'bamboo_mat') {
    // Woven split-bamboo matting (Tikar Pelupuh)
    const strip = 20;
    for (let fy = wallH; fy < h; fy += strip) {
      for (let fx = 0; fx < w; fx += strip) {
        const alt = (Math.floor(fx / strip) + Math.floor(fy / strip)) % 2 === 0;
        ctx.fillStyle = alt ? pal.floorA : pal.floorB;
        ctx.fillRect(fx, fy, Math.min(strip, w - fx), Math.min(strip, h - fy));
        ctx.strokeStyle = 'rgba(28, 17, 6, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (alt) {
          ctx.moveTo(fx + 4, fy + 4);
          ctx.lineTo(fx + strip - 4, fy + 4);
          ctx.moveTo(fx + 4, fy + 12);
          ctx.lineTo(fx + strip - 4, fy + 12);
        } else {
          ctx.moveTo(fx + 4, fy + 4);
          ctx.lineTo(fx + 4, fy + strip - 4);
          ctx.moveTo(fx + 12, fy + 4);
          ctx.lineTo(fx + 12, fy + strip - 4);
        }
        ctx.stroke();
      }
    }
  } else if (floorStyle === 'stone') {
    const bw = 58;
    const bh = 36;
    for (let row = 0; wallH + row * bh < h; row++) {
      const ry = wallH + row * bh;
      const offset = (row % 2) * (bw / 2);
      for (let rx = -offset; rx < w; rx += bw) {
        const sx = Math.max(0, rx);
        const sw = Math.min(bw, w - sx);
        const sh = Math.min(bh, h - ry);
        if ((row + Math.floor(rx / bw)) % 3 === 0) {
          ctx.fillStyle = pal.floorB;
          ctx.fillRect(sx, ry, sw, sh);
        }
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fillRect(sx + 1, ry + 1, sw - 2, 2);
        ctx.strokeStyle = pal.floorLine;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(sx, ry, sw, sh);
      }
    }
    if (interior.theme === 'candi_stone') {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(w / 2, (wallH + h) / 2, 74, 48, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(w / 2, (wallH + h) / 2, 54, 34, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (floorStyle === 'earth') {
    ctx.fillStyle = 'rgba(28, 25, 23, 0.28)';
    for (let p = 0; p < 55; p++) {
      const px = ((p * 97) % (w - 60)) + 30;
      const py = wallH + 20 + ((p * 61) % (h - wallH - 40));
      ctx.fillRect(px, py, 5, 3);
    }
    const pathW = 92;
    const pathX = interior.doorX - pathW / 2;
    ctx.fillStyle = '#78350f';
    ctx.fillRect(pathX + 10, wallH + 88, 8, h - wallH - 108);
    ctx.fillRect(pathX + pathW - 18, wallH + 88, 8, h - wallH - 108);
    for (let sy = wallH + 92; sy < h - 24; sy += 16) {
      ctx.fillStyle = sy % 32 === 0 ? '#92400e' : '#854d0e';
      ctx.fillRect(pathX, sy, pathW, 11);
      ctx.strokeStyle = 'rgba(28, 25, 23, 0.45)';
      ctx.strokeRect(pathX, sy, pathW, 11);
    }
  } else {
    // Rich timber floor planks with wood grain highlights
    const plankH = 26;
    for (let row = 0; wallH + row * plankH < h; row++) {
      const py = wallH + row * plankH;
      const ph = Math.min(plankH, h - py);
      if (row % 2 === 1) {
        ctx.fillStyle = pal.floorB;
        ctx.fillRect(0, py, w, ph);
      }
      ctx.fillStyle = 'rgba(255, 237, 213, 0.05)';
      ctx.fillRect(0, py + 1, w, 2);
      ctx.strokeStyle = pal.floorLine;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();

      const stagger = (row % 3) * 48;
      for (let px = 56 + stagger; px < w - 20; px += 116) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + ph);
        ctx.stroke();
        ctx.fillStyle = 'rgba(28, 25, 23, 0.35)';
        ctx.fillRect(px - 5, py + 5, 2, 2);
        ctx.fillRect(px - 5, py + ph - 7, 2, 2);
      }
    }

    if (interior.theme === 'majapahit_palace') {
      ctx.fillStyle = 'rgba(153, 27, 27, 0.65)';
      ctx.fillRect(w / 2 - 42, wallH + 64, 84, h - wallH - 86);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(w / 2 - 38, wallH + 64, 76, h - wallH - 86);
    }
  }

  // Soft Wall-Floor Contact Shadow (2.5D Ambient Occlusion)
  const aoTop = ctx.createLinearGradient(0, wallH, 0, wallH + 28);
  aoTop.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
  aoTop.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aoTop;
  ctx.fillRect(16, wallH, w - 32, 28);

  const aoLeft = ctx.createLinearGradient(16, 0, 42, 0);
  aoLeft.addColorStop(0, 'rgba(0, 0, 0, 0.3)');
  aoLeft.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aoLeft;
  ctx.fillRect(16, wallH, 26, h - wallH - 16);

  const aoRight = ctx.createLinearGradient(w - 16, 0, w - 42, 0);
  aoRight.addColorStop(0, 'rgba(0, 0, 0, 0.3)');
  aoRight.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aoRight;
  ctx.fillRect(w - 42, wallH, 26, h - wallH - 16);

  // ---------------------------------------------------------------------------
  // 2. NORTH BACK WALL WITH ARCHITECTURAL DETAIL
  // ---------------------------------------------------------------------------
  const wallGrad = ctx.createLinearGradient(0, 0, 0, wallH);
  wallGrad.addColorStop(0, pal.wallTop);
  wallGrad.addColorStop(1, pal.wallBottom);
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, wallH, [12, 12, 0, 0]);
  ctx.fill();

  if (
    interior.theme === 'village_joglo' ||
    interior.theme === 'majapahit_wood' ||
    interior.theme === 'guerrilla_barrack' ||
    interior.theme === 'bamboo_outpost'
  ) {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.16)';
    ctx.lineWidth = 1;
    for (let gx = 20; gx < w - 20; gx += 16) {
      ctx.beginPath();
      ctx.moveTo(gx, 12);
      ctx.lineTo(gx, wallH - 22);
      ctx.stroke();
    }
    ctx.fillStyle = '#3f1d0b';
    for (let px = 32; px < w - 20; px += (w - 64) / 4) {
      ctx.fillRect(px - 6, 8, 12, wallH - 12);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(px - 3, 8, 3, wallH - 12);
      ctx.fillStyle = '#3f1d0b';
    }
  } else if (
    interior.theme === 'majapahit_palace' ||
    interior.theme === 'majapahit_noble' ||
    interior.theme === 'merchant_peranakan'
  ) {
    for (let dx = 28; dx < w - 28; dx += 44) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.1)';
      ctx.fillRect(dx, 10, 20, wallH - 28);
    }
    ctx.fillStyle = '#b45309';
    for (let px = 40; px < w - 30; px += (w - 80) / 4) {
      ctx.fillRect(px - 7, 6, 14, wallH - 10);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px - 3, 8, 6, 6);
      ctx.fillRect(px - 4, wallH - 24, 8, 6);
      ctx.fillStyle = '#b45309';
    }
  } else if (
    interior.theme === 'candi_stone' ||
    interior.theme === 'warehouse' ||
    interior.theme === 'laskar_post' ||
    interior.theme === 'dapur_umum'
  ) {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.lineWidth = 1.4;
    for (let wy = 16; wy < wallH - 18; wy += 16) {
      ctx.beginPath();
      ctx.moveTo(16, wy);
      ctx.lineTo(w - 16, wy);
      ctx.stroke();
    }
    for (let row = 0; row < 4; row++) {
      const wy = 16 + row * 16;
      const off = (row % 2) * 24;
      for (let wx = 24 + off; wx < w - 24; wx += 48) {
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx, wy + 16);
        ctx.stroke();
      }
    }
  } else if (interior.theme === 'military_tent') {
    ctx.strokeStyle = 'rgba(5, 46, 22, 0.55)';
    ctx.lineWidth = 2;
    for (let tx = 40; tx < w - 30; tx += 70) {
      ctx.beginPath();
      ctx.moveTo(tx, 6);
      ctx.lineTo(tx, wallH - 14);
      ctx.stroke();
    }
  } else if (interior.theme === 'rengasdengklok_cottage') {
    // Horizontal rustic timber clapboards
    ctx.strokeStyle = 'rgba(20, 30, 15, 0.35)';
    ctx.lineWidth = 1.4;
    for (let wy = 16; wy < wallH - 22; wy += 11) {
      ctx.beginPath();
      ctx.moveTo(16, wy);
      ctx.lineTo(w - 16, wy);
      ctx.stroke();
    }
  } else {
    // Plaster / Art-Deco / Colonial panel moldings
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(24, 14, w - 48, wallH - 42);
  }

  // Rich Wainscoting / Baseboard Panels
  ctx.fillStyle = pal.wainscot;
  ctx.fillRect(16, wallH - 24, w - 32, 24);
  for (let wx = 24; wx < w - 36; wx += 42) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.strokeRect(wx, wallH - 20, 34, 16);
  }
  ctx.fillStyle = pal.trim;
  ctx.fillRect(16, wallH - 25, w - 32, 3);
  ctx.fillRect(16, wallH - 4, w - 32, 4);

  // Crown Molding / Ceiling Beam
  ctx.fillStyle = pal.wainscot;
  ctx.fillRect(0, 0, w, 10);
  ctx.fillStyle = pal.trim;
  ctx.fillRect(0, 10, w, 2.5);

  // ---------------------------------------------------------------------------
  // 3. WINDOWS, SHUTTERS & SUNLIT SHAFTS (Driven by windowLayout)
  // ---------------------------------------------------------------------------
  const winPositions = getWindowPositions(interior);
  if (winPositions.length > 0) {
    const isClerestory = interior.windowLayout === 'high_clerestory';
    const isWide = interior.windowLayout === 'wide_panoramic';
    const winW = isWide ? 72 : isClerestory ? 36 : 48;
    const winH = isClerestory ? 28 : 48;
    const winY = isClerestory ? 18 : 20;

    for (const wx of winPositions) {
      const isColonial =
        interior.theme === 'colonial_office' ||
        interior.theme === 'batavia_hall' ||
        interior.theme === 'radio_studio' ||
        interior.theme === 'pesisir_harbor' ||
        interior.theme === 'betawi_kebaya' ||
        interior.theme === 'student_dorm' ||
        interior.theme === 'menteng_villa';

      if (isColonial && !isClerestory) {
        ctx.fillStyle =
          interior.theme === 'radio_studio'
            ? '#78350f'
            : interior.theme === 'betawi_kebaya' || interior.theme === 'student_dorm'
            ? '#15803d'
            : '#1e3a5f';
        ctx.fillRect(wx - winW / 2 - 12, winY, 11, winH);
        ctx.fillRect(wx + winW / 2 + 1, winY, 11, winH);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1;
        for (let ly = winY + 5; ly < winY + winH - 4; ly += 6) {
          ctx.beginPath();
          ctx.moveTo(wx - winW / 2 - 10, ly);
          ctx.lineTo(wx - winW / 2 - 3, ly);
          ctx.moveTo(wx + winW / 2 + 3, ly);
          ctx.lineTo(wx + winW / 2 + 10, ly);
          ctx.stroke();
        }
      }

      const winGrad = ctx.createLinearGradient(wx, winY, wx, winY + winH);
      winGrad.addColorStop(0, '#bae6fd');
      winGrad.addColorStop(0.55, '#fef08a');
      winGrad.addColorStop(1, '#fde047');
      ctx.fillStyle = winGrad;
      ctx.beginPath();
      ctx.roundRect(wx - winW / 2, winY, winW, winH, isColonial ? [14, 14, 2, 2] : 4);
      ctx.fill();

      ctx.strokeStyle = '#3f1d0b';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wx, winY);
      ctx.lineTo(wx, winY + winH);
      ctx.moveTo(wx - winW / 2, winY + winH / 2);
      ctx.lineTo(wx + winW / 2, winY + winH / 2);
      ctx.stroke();

      const shimmer = 0.88 + Math.sin(animTimer * 1.8 + wx) * 0.12;
      const beamGrad = ctx.createLinearGradient(wx, wallH, wx + 28, wallH + 155);
      beamGrad.addColorStop(0, pal.windowGlow);
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.save();
      ctx.globalAlpha = shimmer;
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(wx - winW / 2, wallH);
      ctx.lineTo(wx + winW / 2, wallH);
      ctx.lineTo(wx + winW / 2 + 40, wallH + 150);
      ctx.lineTo(wx - winW / 2 + 16, wallH + 150);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (interior.theme === 'cave') {
    ctx.fillStyle = '#0f172a';
    for (let sx = 46; sx < w - 40; sx += 58) {
      const sh = 18 + (sx % 19);
      ctx.beginPath();
      ctx.moveTo(sx - 8, 8);
      ctx.lineTo(sx + 8, 8);
      ctx.lineTo(sx, 8 + sh);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.25)';
    ctx.lineWidth = 2;
    for (let rx = 70; rx < w - 60; rx += 110) {
      ctx.beginPath();
      ctx.moveTo(rx, 16);
      ctx.lineTo(rx + 14, 48);
      ctx.lineTo(rx + 4, 78);
      ctx.stroke();
    }
  }

  // ---------------------------------------------------------------------------
  // 4. WALL SCONCES (OIL LAMPS), PAINTINGS & ERA CENTERPIECE
  // ---------------------------------------------------------------------------
  // Flanking brass wall sconces with flickering warm flame
  const sconceXs = [w * 0.36, w * 0.64];
  for (const sx of sconceXs) {
    const fl = 0.8 + Math.sin(animTimer * 9 + sx) * 0.2;
    ctx.fillStyle = `rgba(251, 146, 60, ${0.22 * fl})`;
    ctx.beginPath();
    ctx.arc(sx, 40, 18, 0, Math.PI * 2);
    ctx.fill();

    // Brass bracket
    ctx.fillStyle = '#d97706';
    ctx.fillRect(sx - 2, 42, 4, 12);
    ctx.fillRect(sx - 6, 42, 12, 3);
    // Warm glass lantern flame
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.ellipse(sx, 36, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.ellipse(sx, 37, 2.2, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Side framed pictures / historical scrolls / wall maps
  if (w >= 640) {
    const picLeft = w * 0.095;
    const picRight = w * 0.905;
    // Left framed archipelago map or scroll
    ctx.fillStyle = '#451a03';
    ctx.fillRect(picLeft - 18, 24, 36, 28);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(picLeft - 14, 28, 28, 20);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(picLeft - 10, 34, 8, 5);
    ctx.fillRect(picLeft + 1, 37, 9, 4);

    // Right framed portrait / emblem
    ctx.fillStyle = '#451a03';
    ctx.fillRect(picRight - 16, 24, 32, 28);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(picRight - 12, 28, 24, 20);
    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(picRight, 38, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Centerpiece crest / clock / Sang Saka Merah Putih flag
  if (interior.eraId === 'ch5_proklamasi_1945' || interior.eraId === 'ch6_mempertahankan_kemerdekaan') {
    const fw = 68;
    const fh = 34;
    const fx = w / 2 - fw / 2;
    const fy = 22;
    // Flag shadow & gold frame
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(fx + 2, fy + 3, fw, fh);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(fx, fy, fw, fh / 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(fx, fy + fh / 2, fw, fh / 2);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(fx, fy, fw, fh);
    // Gold hanging cord
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(fx + 10, fy);
    ctx.lineTo(w / 2, 13);
    ctx.lineTo(fx + fw - 10, fy);
    ctx.stroke();
    if (interior.theme === 'radio_studio') {
      // Glowing ON AIR vintage neon plaque
      const onGlow = 0.75 + Math.sin(animTimer * 5) * 0.25;
      ctx.fillStyle = `rgba(220, 38, 38, ${onGlow})`;
      ctx.beginPath();
      ctx.roundRect(w / 2 - 28, 60, 56, 13, 3);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('● ON AIR', w / 2, 67);
    }
  } else if (interior.eraId === 'ch1_nusantara_kuno' || interior.eraId === 'ch2_kedatangan_eropa') {
    // Surya Majapahit Sunburst Medallion
    const cx = w / 2;
    const cy = 40;
    ctx.fillStyle = '#fbbf24';
    for (let r = 0; r < 8; r++) {
      const ang = (Math.PI * 2 * r) / 8 + animTimer * 0.15;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang - 0.15) * 12, cy + Math.sin(ang - 0.15) * 12);
      ctx.lineTo(cx + Math.cos(ang) * 21, cy + Math.sin(ang) * 21);
      ctx.lineTo(cx + Math.cos(ang + 0.15) * 12, cy + Math.sin(ang + 0.15) * 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Ornate Vintage Pendulum Wall Clock (Ch3 & Ch4)
    const cx = w / 2;
    const cy = 35;
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.roundRect(cx - 14, cy - 15, 28, 42, 6);
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Clock dial
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(cx, cy - 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 2);
    ctx.lineTo(cx, cy - 8);
    ctx.moveTo(cx, cy - 2);
    ctx.lineTo(cx + 5, cy - 1);
    ctx.stroke();
    // Swinging brass pendulum
    const swing = Math.sin(animTimer * 3) * 4;
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(cx, cy + 9);
    ctx.lineTo(cx + swing, cy + 21);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cx + swing, cy + 22, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------------------------------------------------------------------------
  // 5. SIDE WALLS, BOTTOM WALL & CARVED OPEN DOUBLE DOORS
  // ---------------------------------------------------------------------------
  ctx.fillStyle = pal.wainscot;
  ctx.fillRect(0, 0, 16, h);
  ctx.fillRect(w - 16, 0, 16, h);
  ctx.fillStyle = pal.trim;
  ctx.fillRect(14, wallH, 2, h - wallH - 14);
  ctx.fillRect(w - 16, wallH, 2, h - wallH - 14);

  const doorGapW = 90;
  const doorLeft = interior.doorX - doorGapW / 2;
  const doorRight = interior.doorX + doorGapW / 2;
  ctx.fillStyle = pal.wainscot;
  ctx.fillRect(0, h - 16, doorLeft, 16);
  ctx.fillRect(doorRight, h - 16, w - doorRight, 16);

  // Outer Wall Border
  ctx.strokeStyle = pal.trim;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 12);
  ctx.stroke();

  // Open Wooden Door Leaves flanking exit threshold
  ctx.fillStyle = '#5c2b14';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.4;
  ctx.fillRect(doorLeft - 8, h - 38, 10, 26);
  ctx.strokeRect(doorLeft - 8, h - 38, 10, 26);
  ctx.fillRect(doorRight - 2, h - 38, 10, 26);
  ctx.strokeRect(doorRight - 2, h - 38, 10, 26);

  // Exit Doorway Mat at South Edge
  const pulse = 0.75 + Math.sin(animTimer * 4) * 0.25;
  ctx.fillStyle = isNearExit ? `rgba(56, 189, 248, ${0.4 * pulse})` : `rgba(251, 191, 36, ${0.24 * pulse})`;
  ctx.beginPath();
  ctx.roundRect(doorLeft + 4, h - 38, doorGapW - 8, 32, 6);
  ctx.fill();
  ctx.strokeStyle = isNearExit ? '#38bdf8' : '#f59e0b';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('▼ KELUAR [E]', interior.doorX, h - 22);

  // Elegant Top Diorama Nameplate Plaque (Title + Subtitle)
  ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
  const nameW = ctx.measureText(interior.name.toUpperCase()).width;
  ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
  const subW = ctx.measureText(interior.subtitle).width;
  const titleW = Math.max(260, Math.max(nameW, subW) + 46);

  ctx.fillStyle = 'rgba(12, 16, 28, 0.94)';
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(w / 2 - titleW / 2, -32, titleW, 38, 10);
  ctx.fill();
  ctx.stroke();

  // Gold corner rivets on plaque
  ctx.fillStyle = pal.accent;
  ctx.fillRect(w / 2 - titleW / 2 + 6, -26, 4, 4);
  ctx.fillRect(w / 2 + titleW / 2 - 10, -26, 4, 4);

  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(interior.name.toUpperCase(), w / 2, -18);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 9.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(interior.subtitle, w / 2, -4);

  ctx.restore();
}

/** Renders floor threshold mat and separated artifact chamber dais inside a partitioned house */
export function renderInteriorChamberFloor(
  ctx: CanvasRenderingContext2D,
  interior: BuildingInterior,
  animTimer: number,
  hasRevealedArtifact: boolean
) {
  if (!interior.partitions || interior.partitions.length === 0) return;
  ctx.save();

  // Floor threshold & glowing archway mat for inner doorway
  if (interior.innerDoorway) {
    const d = interior.innerDoorway;
    const pulse = 0.72 + Math.sin(animTimer * 3.5) * 0.28;
    ctx.fillStyle = hasRevealedArtifact
      ? `rgba(251, 191, 36, ${0.18 * pulse})`
      : 'rgba(148, 163, 184, 0.14)';
    ctx.beginPath();
    ctx.roundRect(d.x, d.y, d.width, d.height, 4);
    ctx.fill();

    ctx.strokeStyle = hasRevealedArtifact ? `rgba(251, 191, 36, ${0.55 * pulse})` : 'rgba(217, 119, 6, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    if (d.label) {
      ctx.font = 'bold 9.5px "Plus Jakarta Sans", sans-serif';
      const tw = ctx.measureText(d.label).width;
      const lx = d.x + d.width / 2;
      const ly = d.y + d.height / 2;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.beginPath();
      ctx.roundRect(lx - tw / 2 - 7, ly - 8, tw + 14, 16, 4);
      ctx.fill();
      ctx.fillStyle = hasRevealedArtifact ? '#fde68a' : '#cbd5e1';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d.label, lx, ly + 0.5);
    }
  }

  // Subtle floor dais & spotlight pad under the separated chamber's artifact spot
  if (interior.artifactPos) {
    const ax = interior.artifactPos.x;
    const ay = interior.artifactPos.y + 18;
    const pulse = 0.8 + Math.sin(animTimer * 3) * 0.2;
    const padGrad = ctx.createRadialGradient(ax, ay, 4, ax, ay, 56);
    padGrad.addColorStop(0, hasRevealedArtifact ? `rgba(251, 191, 36, ${0.28 * pulse})` : 'rgba(148, 163, 184, 0.12)');
    padGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = padGrad;
    ctx.beginPath();
    ctx.ellipse(ax, ay, 56, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    // Carved octagon/oval inlaid floor border
    ctx.strokeStyle = hasRevealedArtifact ? 'rgba(251, 191, 36, 0.55)' : 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(ax, ay, 36, 18, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

/** Renders a single 2.5D partition wall segment (can be Y-sorted with player and furniture) */
export function renderInteriorPartitionWall(
  ctx: CanvasRenderingContext2D,
  seg: { x: number; y: number; width: number; height: number },
  theme: InteriorTheme
) {
  const pal = THEME_PALETTES[theme];
  ctx.save();

  // Contact shadow along south/east side
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.fillRect(seg.x + 3, seg.y + 4, seg.width + 3, seg.height + 6);

  // Wall body (wainscot + wall face)
  ctx.fillStyle = pal.wainscot;
  ctx.beginPath();
  ctx.roundRect(seg.x, seg.y, seg.width, seg.height, 3);
  ctx.fill();

  // Top bevel crown molding
  ctx.fillStyle = pal.wallBottom;
  if (seg.width >= seg.height) {
    ctx.fillRect(seg.x + 1, seg.y + 2, seg.width - 2, Math.max(4, seg.height * 0.45));
    ctx.fillStyle = pal.trim;
    ctx.fillRect(seg.x, seg.y, seg.width, 3);
    ctx.fillRect(seg.x, seg.y + seg.height - 3, seg.width, 2.5);
  } else {
    ctx.fillRect(seg.x + 3, seg.y + 1, Math.max(4, seg.width - 6), seg.height - 2);
    ctx.fillStyle = pal.trim;
    ctx.fillRect(seg.x, seg.y, 2.5, seg.height);
    ctx.fillRect(seg.x + seg.width - 2.5, seg.y, 2.5, seg.height);
  }

  // Doorjamb brass caps at ends of segments
  ctx.fillStyle = '#d97706';
  ctx.fillRect(seg.x, seg.y, 4, 4);
  ctx.fillRect(seg.x + seg.width - 4, seg.y + seg.height - 4, 4, 4);

  ctx.restore();
}

export function renderInteriorProp(
  ctx: CanvasRenderingContext2D,
  prop: InteriorProp,
  animTimer: number,
  theme?: InteriorTheme
) {
  const { x, y, width: w, height: h, kind, label = '' } = prop;
  const pal = theme ? THEME_PALETTES[theme] : THEME_PALETTES.majapahit_wood;
  ctx.save();

  // ---------------------------------------------------------------------------
  // 1. WOVEN BATIK / PERANAKAN / COLONIAL / WOVEN MAT RUG
  // ---------------------------------------------------------------------------
  if (kind === 'rug') {
    const rugStyle = pal.defaultRug;
    if (rugStyle === 'woven_mat') {
      // Tikar pandan / woven straw mat with geometric side stripes
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 4);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      for (let sy = y + 8; sy < y + h - 6; sy += 10) {
        ctx.fillRect(x + 4, sy, w - 8, 3);
      }
      ctx.fillStyle = pal.rugPrimary;
      ctx.fillRect(x + 12, y, 10, h);
      ctx.fillRect(x + w - 22, y, 10, h);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.restore();
      return;
    }

    // Fringes along left & right edges
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 1.5;
    for (let fy = y + 6; fy < y + h - 4; fy += 6) {
      ctx.beginPath();
      ctx.moveTo(x - 4, fy);
      ctx.lineTo(x + 2, fy);
      ctx.moveTo(x + w - 2, fy);
      ctx.lineTo(x + w + 4, fy);
      ctx.stroke();
    }

    ctx.fillStyle = pal.rugPrimary;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, rugStyle === 'colonial_runner' ? 3 : 8);
    ctx.fill();

    ctx.strokeStyle = pal.rugSecondary;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 7, y + 7, w - 14, h - 14);
    ctx.strokeStyle = 'rgba(254, 243, 199, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 13, y + 13, w - 26, h - 26);

    const cx = x + w / 2;
    const cy = y + h / 2;
    if (rugStyle === 'peranakan') {
      // Floral Peranakan lotus medallion + corner rosettes
      ctx.fillStyle = 'rgba(253, 224, 71, 0.3)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, w * 0.22, h * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = pal.rugSecondary;
      ctx.stroke();
      ctx.fillStyle = '#f87171';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (rugStyle === 'colonial_runner') {
      // Crisp double-line rectangular colonial parlor pattern
      ctx.strokeStyle = pal.rugSecondary;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 22, y + 20, w - 44, h - 40);
    } else {
      // Center Nusantara / Royal diamond medallion motif
      ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.beginPath();
      ctx.moveTo(cx, cy - h * 0.24);
      ctx.lineTo(cx + w * 0.16, cy);
      ctx.lineTo(cx, cy + h * 0.24);
      ctx.lineTo(cx - w * 0.16, cy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.rugSecondary;
      ctx.stroke();
    }

    ctx.restore();
    return;
  }

  // Ground ambient drop shadow for solid furniture
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h - 1, w * 0.5, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  switch (kind) {
    case 'bed': {
      // Teak bedstead + carved headboard + corner posts
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 6);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x, y, 14, h); // carved headboard
      // Corner wooden posts
      ctx.fillStyle = '#b45309';
      ctx.fillRect(x + 1, y + 1, 6, 8);
      ctx.fillRect(x + 1, y + h - 9, 6, 8);
      ctx.fillRect(x + w - 7, y + 1, 6, 8);
      ctx.fillRect(x + w - 7, y + h - 9, 6, 8);

      // Mattress sheet
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(x + 10, y + 6, w - 16, h - 12, 4);
      ctx.fill();

      // Batik / embroidered quilt blanket
      const blanketColor = theme === 'colonial_office' ? '#1e40af' : '#991b1b';
      ctx.fillStyle = blanketColor;
      ctx.beginPath();
      ctx.roundRect(x + 38, y + 6, w - 44, h - 12, 4);
      ctx.fill();
      // Folded quilt rim + diamond batik pattern
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(x + 38, y + 6, 8, h - 12);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.beginPath();
      ctx.arc(x + 68, y + h / 2, 7, 0, Math.PI * 2);
      ctx.fill();

      // Dual shaded pillows
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.roundRect(x + 13, y + 10, 20, h / 2 - 12, 4);
      ctx.roundRect(x + 13, y + h / 2 + 2, 20, h / 2 - 12, 4);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      break;
    }

    case 'table':
    case 'map_table': {
      // Turned table legs
      ctx.fillStyle = '#451a03';
      ctx.fillRect(x + 8, y + h - 15, 7, 15);
      ctx.fillRect(x + w - 15, y + h - 15, 7, 15);
      // Apron thickness
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(x, y + 6, w, h - 14, 6);
      ctx.fill();
      // Polished tabletop
      ctx.fillStyle = '#a1521a';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h - 16, 6);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (kind === 'map_table') {
        // Unrolled Nusantara maritime parchment map + brass compass + candle
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(x + 12, y + 6, w - 24, h - 28, 3);
        ctx.fill();
        ctx.fillStyle = '#86efac';
        ctx.fillRect(x + 20, y + 12, 18, 10);
        ctx.fillRect(x + 48, y + 16, 26, 8);
        ctx.strokeStyle = '#dc2626';
        ctx.setLineDash([3, 2]);
        ctx.beginPath();
        ctx.moveTo(x + 18, y + 26);
        ctx.quadraticCurveTo(x + w / 2, y + 12, x + w - 22, y + 24);
        ctx.stroke();
        ctx.setLineDash([]);
        // Brass compass
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x + w - 20, y + 14, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (label.includes('Pengeras Suara')) {
        // Pegangsaan outdoor/indoor sound amplifier & microphone
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x + 14, y + 8, 28, 18);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x + 28, y + 17, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + w - 34, y + 6, 4, 22);
        ctx.beginPath();
        ctx.arc(x + w - 32, y + 6, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (label.includes('Ransum') || label.includes('Bungkus')) {
        // Banana leaves + wrapped nasi bungkus rations
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.roundRect(x + 12, y + 7, 34, 18, 4);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(x + 54, y + 9, 22, 14);
      } else {
        // Batik table runner + porcelain teapot & steaming tea cups
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(x + w * 0.25, y + 2, w * 0.5, h - 20);
        // Teapot
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(x + w * 0.42, y + 16, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x + w * 0.42 - 3, y + 13, 6, 3);
        // Tea cups
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(x + w * 0.64, y + 14, 4, 0, Math.PI * 2);
        ctx.arc(x + w * 0.58, y + 23, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'desk':
    case 'typewriter_desk': {
      // Executive wooden writing desk with 3D front drawers & pulls
      ctx.fillStyle = '#5c2b14';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 4);
      ctx.fill();
      // Desk surface
      ctx.fillStyle = '#9a4d1a';
      ctx.fillRect(x + 3, y + 3, w - 6, h * 0.54);
      // Green leather writing blotter
      ctx.fillStyle = '#14532d';
      ctx.fillRect(x + 16, y + 6, w - 32, h * 0.42);
      // Drawer fronts
      ctx.fillStyle = '#451a03';
      ctx.fillRect(x + 8, y + h * 0.62, w * 0.34, h * 0.28);
      ctx.fillRect(x + w * 0.58, y + h * 0.62, w * 0.34, h * 0.28);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x + w * 0.23, y + h * 0.73, 8, 3);
      ctx.fillRect(x + w * 0.73, y + h * 0.73, 8, 3);

      // Glowing vintage banker's / oil desk lamp at left corner
      const lGlow = 0.75 + Math.sin(animTimer * 5 + x) * 0.15;
      ctx.fillStyle = `rgba(253, 224, 71, ${0.28 * lGlow})`;
      ctx.beginPath();
      ctx.arc(x + 22, y + 14, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x + 20, y + 10, 4, 10);
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.roundRect(x + 15, y + 5, 14, 7, 3);
      ctx.fill();

      if (kind === 'typewriter_desk') {
        // Classic 1945 mechanical typewriter + typed paper page
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(x + w / 2 - 19, y + 11, 38, 20, 3);
        ctx.fill();
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x + w / 2 - 22, y + 9, 44, 5); // carriage bar
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + w / 2 - 12, y - 2, 24, 14); // paper sheet sticking up
        ctx.fillStyle = '#334155';
        ctx.fillRect(x + w / 2 - 9, y + 2, 18, 2);
        ctx.fillRect(x + w / 2 - 9, y + 6, 14, 2);
      } else {
        // Inkwell & manuscript parchment stack
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(x + w / 2 - 8, y + 10, 28, 18);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + w / 2 - 4, y + 14, 18, 2);
        ctx.fillRect(x + w / 2 - 4, y + 19, 14, 2);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(x + w - 24, y + 18, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'chest': {
      // Hardwood treasure / heirloom chest with domed top & brass bands
      ctx.fillStyle = '#5c2b14';
      ctx.beginPath();
      ctx.roundRect(x, y + 8, w, h - 8, 5);
      ctx.fill();
      ctx.fillStyle = '#9a4d1a';
      ctx.beginPath();
      ctx.roundRect(x + 2, y, w - 4, h * 0.46, 6);
      ctx.fill();
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Gold iron straps & clasp lock
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x + 12, y, 7, h);
      ctx.fillRect(x + w - 19, y, 7, h);
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.roundRect(x + w / 2 - 7, y + h * 0.34, 14, 13, 3);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x + w / 2 - 2, y + h * 0.41, 4, 5);
      break;
    }

    case 'bookshelf':
    case 'cabinet': {
      // Carved crown molding & mahogany bookcase / glass cabinet
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 4);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x - 2, y, w + 4, 5); // top cornice

      if (kind === 'bookshelf') {
        // Two visible shelves filled with books & scrolls
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(x + 6, y + 7, w - 12, h - 14);
        const shelfY1 = y + 8;
        const shelfH = (h - 20) / 2;
        const colors = ['#dc2626', '#2563eb', '#d97706', '#15803d', '#f59e0b', '#e2e8f0'];
        for (let row = 0; row < 2; row++) {
          const sy = shelfY1 + row * (shelfH + 3);
          for (let bx = x + 9; bx < x + w - 16; bx += 10) {
            ctx.fillStyle = colors[(Math.floor(bx) + row * 2) % colors.length];
            const bh = shelfH - 2 - (Math.floor(bx) % 3);
            ctx.fillRect(bx, sy + (shelfH - bh), 7.5, bh);
          }
          ctx.fillStyle = '#78350f';
          ctx.fillRect(x + 5, sy + shelfH, w - 10, 3);
        }
      } else if (label.includes('Jahit')) {
        // Ibu Fatmawati's sewing table with vintage Singer sewing machine & Merah Putih cloth!
        ctx.fillStyle = '#92400e';
        ctx.fillRect(x + 5, y + 6, w - 10, h - 12);
        // Red & white sewn fabric draped over front
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(x + 14, y + 18, 38, 18);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 14, y + 36, 38, 14);
        // Vintage black iron sewing machine
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + w - 58, y + 16, 40, 12);
        ctx.fillRect(x + w - 34, y + 6, 14, 14);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x + w - 20, y + 12, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Glass display cabinet with reflective panes & ceramics
        ctx.fillStyle = '#292524';
        ctx.fillRect(x + 6, y + 7, w - 12, h - 14);
        const doorW = (w - 18) / 2;
        ctx.fillStyle = '#334155';
        ctx.fillRect(x + 7, y + 8, doorW, h - 16);
        ctx.fillRect(x + 11 + doorW, y + 8, doorW, h - 16);
        // Glass diagonal sheen
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.32)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 12, y + h - 12);
        ctx.lineTo(x + 28, y + 12);
        ctx.moveTo(x + 16 + doorW, y + h - 12);
        ctx.lineTo(x + 32 + doorW, y + 12);
        ctx.stroke();
        // Brass knobs
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x + w / 2 - 6, y + h / 2, 2.5, 0, Math.PI * 2);
        ctx.arc(x + w / 2 + 6, y + h / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'hearth': {
      // Stone pawon hearth + glowing embers + dancing flames + iron kuali pot
      ctx.fillStyle = '#57534e';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 7);
      ctx.fill();
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Firebox pit
      const fx = x + w * 0.34;
      const fy = y + h * 0.56;
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.ellipse(fx, fy, 20, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Firewood logs
      ctx.fillStyle = '#78350f';
      ctx.fillRect(fx - 12, fy + 2, 24, 5);

      // Animated layered flames
      const flk = Math.sin(animTimer * 10 + x) * 2.5;
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.moveTo(fx - 12, fy + 4);
      ctx.quadraticCurveTo(fx - 6, fy - 16 + flk, fx, fy - 18 - flk);
      ctx.quadraticCurveTo(fx + 8, fy - 14 - flk, fx + 12, fy + 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(fx, fy - 3, 6 + flk * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Clay cauldron / kuali pot with steam curl
      const kx = x + w * 0.72;
      const ky = y + h * 0.5;
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.arc(kx, ky, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.ellipse(kx, ky - 4, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Subtle steam puff
      const stOffset = (animTimer * 14) % 14;
      ctx.fillStyle = `rgba(248, 250, 252, ${0.42 - stOffset * 0.025})`;
      ctx.beginPath();
      ctx.arc(kx + Math.sin(animTimer * 4) * 3, ky - 10 - stOffset, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'altar':
    case 'throne':
    case 'podium': {
      if (kind === 'podium' && label.includes('Tangga')) {
        // Grand Hotel Yamato carpeted staircase leading up to roof tower
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 4);
        ctx.fill();
        const steps = 6;
        const sh = (h - 6) / steps;
        for (let s = 0; s < steps; s++) {
          const sy = y + 3 + s * sh;
          ctx.fillStyle = s % 2 === 0 ? '#94a3b8' : '#cbd5e1';
          ctx.fillRect(x + 8, sy, w - 16, sh - 1);
          // Red velvet stair runner
          ctx.fillStyle = s % 2 === 0 ? '#991b1b' : '#b91c1c';
          ctx.fillRect(x + 22, sy, w - 44, sh - 1);
        }
        // Brass handrails
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(x + 6, y, 5, h);
        ctx.fillRect(x + w - 11, y, 5, h);
        break;
      }

      if (kind === 'throne') {
        // Majapahit Royal Dais & Gunungan Carved Golden Throne
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.roundRect(x, y + 12, w, h - 12, 6);
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Gunungan gold crest backrest
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(x + w * 0.25, y + 36);
        ctx.lineTo(x + w * 0.5, y - 6);
        ctx.lineTo(x + w * 0.75, y + 36);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.stroke();

        // Seat velvet cushion
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.roundRect(x + w * 0.3, y + 24, w * 0.4, h * 0.42, 4);
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.stroke();
      } else if (kind === 'podium') {
        // Historic STOVIA / orator podium with twin microphones
        ctx.fillStyle = '#5c2b14';
        ctx.beginPath();
        ctx.roundRect(x + 10, y + 8, w - 20, h - 10, 5);
        ctx.fill();
        ctx.fillStyle = '#92400e';
        ctx.fillRect(x + 6, y + 4, w - 12, 14);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + w / 2 - 1, y - 8, 2, 14);
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(x + w / 2, y - 9, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Stepped stone Candi Altar / Prasasti pedestal with glowing incense pedupaan
        ctx.fillStyle = '#44403c';
        ctx.beginPath();
        ctx.roundRect(x, y + 6, w, h - 6, 5);
        ctx.fill();
        ctx.fillStyle = '#78716c';
        ctx.beginPath();
        ctx.roundRect(x + 8, y, w - 16, h * 0.6, 4);
        ctx.fill();
        // Flower & incense offering plate
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h * 0.3, 12, 0, Math.PI * 2);
        ctx.fill();
        const incGlow = 0.75 + Math.sin(animTimer * 7) * 0.25;
        ctx.fillStyle = `rgba(249, 115, 22, ${incGlow})`;
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h * 0.26, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'crate': {
      // Wooden cargo crate + burlap spice sack side by side
      const crateW = w * 0.62;
      ctx.fillStyle = '#854d0e';
      ctx.beginPath();
      ctx.roundRect(x, y + 4, crateW, h - 4, 4);
      ctx.fill();
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 4, y + 8, crateW - 8, h - 12);
      ctx.beginPath();
      ctx.moveTo(x + 4, y + 8);
      ctx.lineTo(x + crateW - 4, y + h - 4);
      ctx.stroke();

      if (label.includes('Obat') || label.includes('Palang Merah')) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + crateW / 2 - 10, y + h / 2 - 8, 20, 16);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(x + crateW / 2 - 2, y + h / 2 - 6, 4, 12);
        ctx.fillRect(x + crateW / 2 - 6, y + h / 2 - 2, 12, 4);
      }

      // Burlap spice/rice sack next to crate
      const sackX = x + crateW + 4;
      const sackW = w - crateW - 4;
      ctx.fillStyle = '#d6b37c';
      ctx.beginPath();
      ctx.ellipse(sackX + sackW / 2, y + h * 0.56, sackW * 0.48, h * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Tied sack neck
      ctx.fillStyle = '#b45309';
      ctx.fillRect(sackX + sackW / 2 - 6, y + h * 0.2, 12, 4);
      break;
    }

    case 'radio_console': {
      // 1945 Vacuum-tube shortwave radio transmitter & studio microphone
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.roundRect(x, y + 6, w, h - 6, 6);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x + 3, y + 4, w - 6, 12);

      // Dark steel radio faceplate
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 12, y + 16, w - 24, h * 0.52);

      // Warm backlit frequency dial
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x + 18, y + 20, w * 0.34, 12);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(x + 18 + ((animTimer * 10) % (w * 0.28)), y + 20, 2, 12);

      // Glowing vacuum tubes / status bulbs
      const blink = Math.sin(animTimer * 7) > 0 ? '#ef4444' : '#f97316';
      ctx.fillStyle = blink;
      ctx.beginPath();
      ctx.arc(x + w - 42, y + 26, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(x + w - 26, y + 26, 4, 0, Math.PI * 2);
      ctx.fill();

      // Rotary knobs & speaker grille
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(x + 26, y + 40, 3.5, 0, Math.PI * 2);
      ctx.arc(x + 42, y + 40, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Standing studio microphone on right side
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x + w - 22, y - 4, 3, 14);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(x + w - 26, y - 10, 11, 9, 4);
      ctx.fill();
      break;
    }

    case 'weapon_rack': {
      // Armory rack holding spears / bambu runcing with Red-White ribbons
      ctx.fillStyle = '#451a03';
      ctx.fillRect(x, y + h - 12, w, 10);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x + 6, y + 10, 6, h - 18);
      ctx.fillRect(x + w - 12, y + 10, 6, h - 18);
      ctx.fillRect(x + 6, y + 16, w - 12, 5);

      const isBambu = label.includes('Bambu');
      for (let wx = x + 18; wx < x + w - 14; wx += 14) {
        ctx.strokeStyle = isBambu ? '#ca8a04' : '#78350f';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(wx, y + 3);
        ctx.lineTo(wx, y + h - 9);
        ctx.stroke();

        // Gleaming blade tip or sharpened bamboo point
        ctx.fillStyle = isBambu ? '#fef08a' : '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(wx - 3, y + 4);
        ctx.lineTo(wx, y - 5);
        ctx.lineTo(wx + 3, y + 4);
        ctx.closePath();
        ctx.fill();

        if (isBambu) {
          // Red & White cloth tie below spear tip
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(wx - 3, y + 7, 6, 3);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(wx - 3, y + 10, 6, 3);
        }
      }
      break;
    }

    case 'pottery_shelf': {
      // Teak shelf holding terracotta kendi & glazed porcelain jars
      ctx.fillStyle = '#5c2b14';
      ctx.beginPath();
      ctx.roundRect(x, y + 6, w, h - 6, 4);
      ctx.fill();
      ctx.fillStyle = '#92400e';
      ctx.fillRect(x + 4, y + 8, w - 8, 6);

      const jarCount = 3;
      const jarColors = ['#c2410c', '#0284c7', '#b45309'];
      for (let j = 0; j < jarCount; j++) {
        const jx = x + 22 + j * ((w - 44) / (jarCount - 1));
        const jy = y + h * 0.56;
        ctx.fillStyle = jarColors[j % jarColors.length];
        ctx.beginPath();
        ctx.ellipse(jx, jy, 10, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        // Rim & ceramic highlight
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.ellipse(jx, jy - 11, 5, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.beginPath();
        ctx.ellipse(jx - 3, jy - 3, 2, 5, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'pillar': {
      // Soko Guru teakwood / gilded royal column with carved stone umpak base
      ctx.fillStyle = '#57534e';
      ctx.fillRect(x + 2, y + h - 12, w - 4, 12);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x + 6, y, w - 12, h - 10);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(x + 9, y, 5, h - 10);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x + 4, y + h - 14, w - 8, 4);
      ctx.fillRect(x + 4, y, w - 8, 5);
      break;
    }

    case 'torch': {
      // Bronze standing oil brazier / obor
      const cx = x + w / 2;
      ctx.fillStyle = '#44403c';
      ctx.fillRect(cx - 5, y + 16, 10, h - 16);
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.ellipse(cx, y + 16, 11, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const tGlow = 0.78 + Math.sin(animTimer * 10 + x) * 0.22;
      ctx.fillStyle = `rgba(249, 115, 22, ${0.35 * tGlow})`;
      ctx.beginPath();
      ctx.arc(cx, y + 8, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(cx, y + 8, 7, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(cx, y + 10, 3.5, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'bench_long': {
      // Plump tufted colonial lobby sofa / teak bench with backrest & cushions
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 6);
      ctx.fill();
      // Backrest & armrests
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(x + 4, y + 4, w - 8, 12);
      ctx.fillRect(x + 4, y + 6, 10, h - 12);
      ctx.fillRect(x + w - 14, y + 6, 10, h - 12);
      // Tufted cushions
      ctx.fillStyle = '#b91c1c';
      const segW = (w - 32) / 3;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.roundRect(x + 15 + i * (segW + 1), y + 16, segW - 1, h - 22, 4);
        ctx.fill();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x + 8, y + h - 4, 6, 4);
      ctx.fillRect(x + w - 14, y + h - 4, 6, 4);
      break;
    }

    case 'dining_set': {
      // Teak dining table flanked by wooden stools/chairs & meal dishes
      const tx = x + 16;
      const tw = w - 32;
      const ty = y + 6;
      const th = h - 14;
      // Side stools
      ctx.fillStyle = '#78350f';
      [x + 2, x + w - 14].forEach((sx) => {
        ctx.fillRect(sx, y + 8, 12, 14);
        ctx.fillRect(sx, y + h - 22, 12, 14);
      });
      // Table body
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.roundRect(tx, ty, tw, th, 5);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Ceramic plates & teapot
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(tx + 16, ty + th / 2, 6, 0, Math.PI * 2);
      ctx.arc(tx + tw - 16, ty + th / 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(tx + tw / 2, ty + th / 2, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'study_board': {
      // Standing wooden chalkboard / strategy bulletin board with pinned notes
      ctx.fillStyle = '#451a03';
      ctx.fillRect(x + 8, y + h - 10, 8, 10);
      ctx.fillRect(x + w - 16, y + h - 10, 8, 10);
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h - 8, 4);
      ctx.fill();
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(x + 6, y + 6, w - 12, h - 20);
      // Chalk notes & pinned paper sheets
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(x + 12, y + 10, 22, 16);
      ctx.fillRect(x + w - 34, y + 12, 20, 14);
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.7)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x + 40, y + 14);
      ctx.lineTo(x + w - 42, y + 14);
      ctx.moveTo(x + 40, y + 22);
      ctx.lineTo(x + w - 48, y + 22);
      ctx.stroke();
      break;
    }

    case 'loom': {
      // Traditional Javanese wooden weaving loom (Alat Tenun Gedogan/ATBM) with lurik cloth
      ctx.fillStyle = '#5c280b';
      ctx.fillRect(x + 4, y + 4, 8, h - 6);
      ctx.fillRect(x + w - 12, y + 4, 8, h - 6);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(x, y + 10, w, 8);
      ctx.fillRect(x, y + h - 14, w, 8);
      // Woven colorful lurik/songket cloth stretched across frame
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(x + 14, y + 14, w - 28, h - 24);
      ctx.fillStyle = '#fbbf24';
      for (let lx = x + 18; lx < x + w - 18; lx += 10) {
        ctx.fillRect(lx, y + 14, 3, h - 24);
      }
      // Warp threads
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 0.8;
      for (let wy = y + 18; wy < y + h - 14; wy += 5) {
        ctx.beginPath();
        ctx.moveTo(x + 12, wy);
        ctx.lineTo(x + w - 12, wy);
        ctx.stroke();
      }
      break;
    }

    case 'water_jar': {
      // Pair of large terracotta Gentong / Tempayan water jars on wooden stand
      ctx.fillStyle = '#5c280b';
      ctx.fillRect(x + 4, y + h - 14, w - 8, 10);
      const count = 2;
      for (let i = 0; i < count; i++) {
        const jx = x + (i === 0 ? w * 0.3 : w * 0.7);
        const jy = y + h * 0.52;
        ctx.fillStyle = i === 0 ? '#c2410c' : '#9a3412';
        ctx.beginPath();
        ctx.ellipse(jx, jy, 14, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.ellipse(jx, jy - 11, 7, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'bunk_beds': {
      // Twin barracks / dormitory cots side-by-side
      const cotW = (w - 10) / 2;
      for (let i = 0; i < 2; i++) {
        const bx = x + i * (cotW + 10);
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.roundRect(bx, y, cotW, h, 4);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(bx + 5, y + 6, cotW - 10, h - 12);
        ctx.fillStyle = theme === 'student_dorm' ? '#0f766e' : '#3f6212';
        ctx.fillRect(bx + 5, y + 24, cotW - 10, h - 30);
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(bx + 8, y + 8, cotW - 16, 12, 3);
        ctx.fill();
      }
      break;
    }

    case 'screen_divider': {
      // Carved wooden folding room divider (Sketsel / Gebyok Sekat)
      const panels = 3;
      const pw = (w - 6) / panels;
      for (let i = 0; i < panels; i++) {
        const px = x + i * (pw + 3);
        const pyOffset = i % 2 === 1 ? -2 : 2;
        ctx.fillStyle = '#5c280b';
        ctx.beginPath();
        ctx.roundRect(px, y + pyOffset, pw, h - 4, 3);
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(px + 3, y + pyOffset + 4, pw - 6, h - 12);
        // Lattice diamond filigree
        ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.fillRect(px + pw * 0.35, y + pyOffset + 8, pw * 0.3, h - 20);
      }
      break;
    }
  }

  ctx.restore();
}

export function renderInteriorSearchSpotMarker(
  ctx: CanvasRenderingContext2D,
  spot: InteriorSearchSpot,
  options: {
    hasUnfoundArtifact: boolean;
    isNearby: boolean;
    wasChecked: boolean;
    animTimer: number;
  }
) {
  const { hasUnfoundArtifact, isNearby, wasChecked, animTimer } = options;
  ctx.save();

  const pulse = 0.74 + Math.sin(animTimer * 4.5 + spot.x) * 0.26;
  const ringR = isNearby ? 23 : 16;

  // Ground search indicator ring
  ctx.strokeStyle = hasUnfoundArtifact
    ? `rgba(251, 191, 36, ${0.85 * pulse})`
    : wasChecked
    ? 'rgba(148, 163, 184, 0.5)'
    : `rgba(56, 189, 248, ${0.75 * pulse})`;
  ctx.lineWidth = isNearby ? 2.6 : 1.7;
  ctx.setLineDash([4, 4]);
  ctx.lineDashOffset = -animTimer * 14;
  ctx.beginPath();
  ctx.ellipse(spot.x, spot.y, ringR, ringR * 0.6, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Floating icon bubble
  const bobY = spot.y - 24 + Math.sin(animTimer * 3.5 + spot.x) * 2.5;
  ctx.fillStyle = hasUnfoundArtifact ? 'rgba(120, 53, 15, 0.94)' : 'rgba(15, 23, 42, 0.88)';
  ctx.strokeStyle = hasUnfoundArtifact ? '#fbbf24' : wasChecked ? '#64748b' : '#38bdf8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(spot.x, bobY, 11.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(wasChecked ? '✓' : '🔍', spot.x, bobY + 0.5);

  // When player is nearby, display clean spot name pill above the bubble
  if (isNearby) {
    ctx.font = 'bold 10.5px "Plus Jakarta Sans", sans-serif';
    const tw = ctx.measureText(spot.label).width;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(spot.x - tw / 2 - 8, bobY - 29, tw + 16, 18, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(spot.label, spot.x, bobY - 20);
  }

  ctx.restore();
}

/** Atmospheric sunbeam dust motes, warm fixture glows, and diorama vignette inside rooms */
export function renderInteriorAtmosphereOverlay(
  ctx: CanvasRenderingContext2D,
  interior: BuildingInterior,
  player: PlayerState,
  animTimer: number
) {
  const w = interior.roomWidth;
  const h = interior.roomHeight;
  ctx.save();

  // 1. Floating golden dust motes drifting inside window sunbeams
  const winXs = getWindowPositions(interior);
  if (winXs.length > 0) {
    for (const wx of winXs) {
      for (let i = 0; i < 6; i++) {
        const t = animTimer * 0.55 + i * 1.13 + wx * 0.01;
        const mx = wx - 12 + ((i * 19 + Math.sin(t * 1.4) * 14) % 58);
        const my = INTERIOR_WALL_HEIGHT + 12 + ((t * 18 + i * 23) % 130);
        const alpha = 0.28 + Math.sin(t * 3) * 0.2;
        ctx.fillStyle = `rgba(254, 243, 199, ${Math.max(0.05, alpha)})`;
        ctx.beginPath();
        ctx.arc(mx, my, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 2. Warm radial glows over active light-emitting furniture (hearth, torch, altar, radio_console)
  for (const prop of interior.props) {
    if (prop.kind === 'hearth' || prop.kind === 'torch' || prop.kind === 'altar' || prop.kind === 'radio_console') {
      const cx = prop.x + prop.width / 2;
      const cy = prop.y + prop.height / 2;
      const r = prop.kind === 'hearth' ? 95 : 75;
      const flicker = 0.85 + Math.sin(animTimer * 6 + cx) * 0.15;
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
      const rgb = prop.kind === 'radio_console' ? '251, 146, 60' : '249, 115, 22';
      glow.addColorStop(0, `rgba(${rgb}, ${0.22 * flicker})`);
      glow.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Soft warm room vignette around room corners for diorama depth
  const vig = ctx.createRadialGradient(
    player.x,
    player.y,
    Math.min(w, h) * 0.25,
    w / 2,
    h / 2,
    Math.max(w, h) * 0.72
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(2, 6, 23, 0.34)');
  ctx.fillStyle = vig;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 12);
  ctx.fill();

  ctx.restore();
}
