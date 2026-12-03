import { Artifact } from '../types/game';

/**
 * 2.5D Canvas Historical Artifact Renderer
 * Renders exquisitely detailed, authentic historical item sprites directly onto the canvas map.
 */
export function renderHistoricalArtifactMap(
  ctx: CanvasRenderingContext2D,
  art: Artifact,
  animTimer: number,
  isCurrentQuestTarget: boolean,
  inRoom: boolean = false
) {
  ctx.save();
  // Graceful floating vertical sine wave (noticeably more pronounced & lifted inside rooms)
  const floatAmp = inRoom ? 10 : 6;
  const floatLift = inRoom ? -8 : 0;
  const floatOffset = Math.sin(animTimer * 2.8 + art.x * 0.03) * floatAmp + floatLift;
  const floatY = art.y + floatOffset;
  const glowPulse = 0.84 + Math.sin(animTimer * 3.6 + art.x * 0.02) * 0.16;

  // 1. CELESTIAL LIGHT BEACON / INDOOR SPOTLIGHT CONE
  const beamHeight = inRoom ? 135 : isCurrentQuestTarget ? 340 : 250;
  const beamTopWidth = inRoom ? 16 : isCurrentQuestTarget ? 6 : 4;
  const beamWidth = inRoom ? 38 : isCurrentQuestTarget ? 24 : 16;
  const beamGrad = ctx.createLinearGradient(art.x, floatY + 12, art.x, floatY - beamHeight);
  beamGrad.addColorStop(0, inRoom ? 'rgba(253, 224, 71, 0.55)' : `${art.visualDetail.accentColor}cc`);
  beamGrad.addColorStop(0.35, isCurrentQuestTarget || inRoom ? '#fde04766' : `${art.visualDetail.accentColor}44`);
  beamGrad.addColorStop(0.75, `${art.visualDetail.accentColor}1c`);
  beamGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(art.x - beamWidth, floatY + 14);
  ctx.lineTo(art.x + beamWidth, floatY + 14);
  ctx.lineTo(art.x + beamTopWidth, floatY - beamHeight);
  ctx.lineTo(art.x - beamTopWidth, floatY - beamHeight);
  ctx.closePath();
  ctx.fill();

  // 2. GROUND DUAL SHOCKWAVE PULSE RINGS
  const maxPulse = inRoom ? 44 : 36;
  const pulse1 = (animTimer * (inRoom ? 28 : 25) + art.x) % maxPulse;
  const radius1 = (inRoom ? 14 : 12) + pulse1;
  const alpha1 = Math.max(0, (inRoom ? 0.95 : 0.85) - pulse1 / maxPulse);
  ctx.strokeStyle =
    isCurrentQuestTarget || inRoom
      ? `rgba(251, 191, 36, ${alpha1})`
      : `rgba(254, 240, 138, ${alpha1 * 0.75})`;
  ctx.lineWidth = isCurrentQuestTarget || inRoom ? 3 : 1.8;
  ctx.beginPath();
  ctx.ellipse(art.x, art.y + 22, radius1, radius1 * 0.44, 0, 0, Math.PI * 2);
  ctx.stroke();

  const pulse2 = (animTimer * (inRoom ? 28 : 25) + art.x + maxPulse / 2) % maxPulse;
  const radius2 = (inRoom ? 14 : 12) + pulse2;
  const alpha2 = Math.max(0, (inRoom ? 0.9 : 0.85) - pulse2 / maxPulse);
  ctx.strokeStyle = inRoom ? `rgba(56, 189, 248, ${alpha2 * 0.65})` : `rgba(255, 255, 255, ${alpha2 * 0.5})`;
  ctx.lineWidth = inRoom ? 1.8 : 1.2;
  ctx.beginPath();
  ctx.ellipse(art.x, art.y + 22, radius2, radius2 * 0.44, 0, 0, Math.PI * 2);
  ctx.stroke();

  // 3. GROUND SHADOW (Grows/shrinks cleanly with float height)
  const shadowScale = Math.max(0.62, 1 - (floatAmp - floatOffset) / 36);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.48)';
  ctx.beginPath();
  ctx.ellipse(art.x, art.y + 22, 24 * shadowScale, 9.5 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // 4. FLOATING PEDESTAL / RELIQUARY BASE
  ctx.save();
  ctx.translate(art.x, floatY + 17);
  drawItemPedestal(ctx, art.era, isCurrentQuestTarget || inRoom);
  ctx.restore();

  // 5. MULTI-LAYERED AMBIENT AURA GLOW
  const outerGlowR = (inRoom ? 68 : isCurrentQuestTarget ? 50 : 38) * glowPulse;
  const outerGrad = ctx.createRadialGradient(art.x, floatY, 4, art.x, floatY, outerGlowR);
  outerGrad.addColorStop(0, inRoom ? 'rgba(254, 240, 138, 0.72)' : isCurrentQuestTarget ? '#fef08a99' : `${art.visualDetail.accentColor}aa`);
  outerGrad.addColorStop(0.45, inRoom ? 'rgba(251, 191, 36, 0.34)' : `${art.visualDetail.accentColor}33`);
  outerGrad.addColorStop(0.75, inRoom ? 'rgba(56, 189, 248, 0.14)' : 'transparent');
  outerGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.arc(art.x, floatY, outerGlowR, 0, Math.PI * 2);
  ctx.fill();

  // Subtle rotating magic halo ring around the floating artifact
  if (inRoom || isCurrentQuestTarget) {
    ctx.save();
    ctx.strokeStyle = `rgba(253, 224, 71, ${0.42 * glowPulse})`;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -animTimer * 18;
    ctx.beginPath();
    ctx.ellipse(art.x, floatY + 2, 30, 16, Math.sin(animTimer * 0.9) * 0.14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 6. DRAW SPECIFIC HISTORICAL ITEM SPRITE (with subtle luminous bloom)
  ctx.save();
  ctx.translate(art.x, floatY);
  if (inRoom || isCurrentQuestTarget) {
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = inRoom ? 16 * glowPulse : 10;
  }
  drawHistoricalItemSprite(ctx, art.id, animTimer, isCurrentQuestTarget || inRoom);
  ctx.restore();

  // 7. ORBITING & RISING GLOWING STARDUST / SPARKLE PARTICLES
  const sparkCount = inRoom ? 9 : isCurrentQuestTarget ? 6 : 4;
  for (let i = 0; i < sparkCount; i++) {
    const sparkAngle = animTimer * (inRoom ? 2.4 : 2.8) + (i * Math.PI * 2) / sparkCount;
    const sparkDist = (inRoom ? 32 : 24) + Math.sin(animTimer * 4 + i * 1.3) * 7;
    const sx = art.x + Math.cos(sparkAngle) * sparkDist;
    const sy = floatY + Math.sin(sparkAngle) * sparkDist * 0.55 - (inRoom ? Math.sin(animTimer * 2.5 + i) * 6 : 0);

    // Soft glow halo on each orb
    const orbR = inRoom ? 6.5 : 4.2;
    const orbGrad = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, orbR);
    const coreColor = i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? '#ffffff' : '#7dd3fc';
    orbGrad.addColorStop(0, coreColor);
    orbGrad.addColorStop(0.45, i % 3 === 2 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(251, 191, 36, 0.65)');
    orbGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, orbR, 0, Math.PI * 2);
    ctx.fill();

    // Twinkling 4-point star flare on alternate particles inside rooms
    if (inRoom && i % 2 === 0) {
      const flareSize = 4.2 + Math.sin(animTimer * 7 + i * 2) * 1.8;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(sx, sy - flareSize);
      ctx.lineTo(sx + 1.2, sy - 1.2);
      ctx.lineTo(sx + flareSize, sy);
      ctx.lineTo(sx + 1.2, sy + 1.2);
      ctx.lineTo(sx, sy + flareSize);
      ctx.lineTo(sx - 1.2, sy + 1.2);
      ctx.lineTo(sx - flareSize, sy);
      ctx.lineTo(sx - 1.2, sy - 1.2);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Rising glowing motes floating gently upward inside rooms
  if (inRoom) {
    for (let m = 0; m < 6; m++) {
      const cycle = (animTimer * 0.7 + m * 0.37) % 1;
      const mx = art.x + Math.sin(animTimer * 2.2 + m * 2.1) * (16 + m * 2.5);
      const my = art.y + 18 - cycle * 74;
      const mAlpha = Math.sin(cycle * Math.PI) * 0.9;
      const mGlow = ctx.createRadialGradient(mx, my, 0.4, mx, my, 5);
      mGlow.addColorStop(0, `rgba(254, 249, 195, ${mAlpha})`);
      mGlow.addColorStop(0.5, `rgba(251, 191, 36, ${mAlpha * 0.55})`);
      mGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = mGlow;
      ctx.beginPath();
      ctx.arc(mx, my, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 8. OVERHEAD FLOATING NAME BADGE & INTERACTION PROMPT
  const badgeY = floatY - (inRoom ? 42 : 36);
  const labelText = isCurrentQuestTarget || inRoom ? `✨ ${art.name}` : art.name;
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  const labelW = ctx.measureText(labelText).width;

  // Badge background pill
  ctx.fillStyle = isCurrentQuestTarget || inRoom ? 'rgba(120, 53, 15, 0.94)' : 'rgba(15, 23, 42, 0.88)';
  ctx.strokeStyle = isCurrentQuestTarget || inRoom ? '#fbbf24' : 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = isCurrentQuestTarget || inRoom ? 2 : 1.2;
  ctx.beginPath();
  ctx.roundRect(art.x - labelW / 2 - 10, badgeY - 11, labelW + 20, 22, 11);
  ctx.fill();
  ctx.stroke();

  // Text
  ctx.fillStyle = isCurrentQuestTarget || inRoom ? '#fef08a' : '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(labelText, art.x, badgeY);

  // Small "[E] AMBIL" tag underneath badge
  const promptText = '[E] Ambil';
  ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
  const promptW = ctx.measureText(promptText).width;
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(art.x - promptW / 2 - 5, badgeY + 13, promptW + 10, 14, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(promptText, art.x, badgeY + 20);

  ctx.restore();
}

/** Draws an authentic 2.5D pedestal or cushion beneath the artifact */
function drawItemPedestal(ctx: CanvasRenderingContext2D, era: string, isTarget: boolean) {
  if (era === 'ch1_nusantara_kuno') {
    // Majapahit Gilded Terracotta / Lotus Petal Dais
    ctx.fillStyle = isTarget ? '#b45309' : '#78350f';
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Golden lotus rim
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Lotus petal points
    ctx.fillStyle = '#fbbf24';
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(i * 5.5, 2, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (era === 'ch2_kedatangan_eropa' || era === 'ch3_masa_penjajahan') {
    // Rich Royal Silk Velvet Cushion with Gold Braided Border
    ctx.fillStyle = '#881337'; // Royal crimson
    ctx.beginPath();
    ctx.roundRect(-20, -4, 40, 12, 6);
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Gold corner tassels
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-22, -1, 3, 4);
    ctx.fillRect(19, -1, 3, 4);
  } else {
    // Polished Mahogany Exhibition Mount / Archival Plinth
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isTarget ? '#38bdf8' : '#64748b';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
}

/** Renders individual historical artifact sprites on the canvas map */
function drawHistoricalItemSprite(
  ctx: CanvasRenderingContext2D,
  artifactId: string,
  animTimer: number,
  isTarget: boolean
) {
  switch (artifactId) {
    // ==========================================
    // CHAPTER 1: NUSANTARA KUNO (MAJAPAHIT)
    // ==========================================
    case 'art_koin_gobog': {
      // Bronze Majapahit Gobog Wayang Coin with Square Center Hole
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();

      // Golden raised coin rim
      ctx.strokeStyle = isTarget ? '#fbbf24' : '#d97706';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner circular bead ring
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.stroke();

      // Square center hole (Traditional Cash / Gobog Coin)
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-3.5, -3.5, 7, 7);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1;
      ctx.strokeRect(-3.5, -3.5, 7, 7);

      // Wayang silhouette engravings (Left and right of center hole)
      ctx.fillStyle = '#fde047';
      // Left figure (Semar / Wayang)
      ctx.beginPath();
      ctx.arc(-7, -2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-8.5, 0, 3, 5);

      // Right figure (Pohon Hayat / Tree of Life)
      ctx.beginPath();
      ctx.moveTo(7, -6);
      ctx.lineTo(9.5, 2);
      ctx.lineTo(4.5, 2);
      ctx.closePath();
      ctx.fill();

      // Rotating shine gleam
      const shineAngle = animTimer * 2.5;
      const sx = Math.cos(shineAngle) * 8;
      const sy = Math.sin(shineAngle) * 8;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(sx, sy, 1.6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'art_prasasti_trowulan': {
      // Ancient Sculpted Andesite Stone Tablet
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      // Stele arch shape
      ctx.moveTo(-14, 10);
      ctx.lineTo(-14, -10);
      ctx.quadraticCurveTo(0, -22, 14, -10);
      ctx.lineTo(14, 10);
      ctx.closePath();
      ctx.fill();

      // Stone border relief
      ctx.strokeStyle = isTarget ? '#f59e0b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Ancient Kawi / Sanskrit Inscription Lines (Glowing gold)
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.2;
      for (let y = -8; y <= 6; y += 4) {
        ctx.beginPath();
        ctx.moveTo(-9, y);
        ctx.lineTo(9, y);
        ctx.stroke();
      }

      // Surya Majapahit Sun Emblem at top arch
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, -12, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'art_negarakertagama':
    case 'art_kitab_negarakertagama': {
      // Ancient Bound Lontar Leaf Manuscript (Kakawin)
      ctx.fillStyle = '#d97706'; // Aged golden palm-leaf wood
      ctx.beginPath();
      ctx.roundRect(-18, -8, 36, 16, 3);
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Leaf slats
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-18, -2);
      ctx.lineTo(18, -2);
      ctx.moveTo(-18, 4);
      ctx.lineTo(18, 4);
      ctx.stroke();

      // Red binding twine & jade toggle
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, -10);
      ctx.lineTo(-6, 10);
      ctx.moveTo(6, -10);
      ctx.lineTo(6, 10);
      ctx.stroke();

      ctx.fillStyle = '#34d399'; // Jade bead
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'art_sumpah_palapa':
    case 'art_keris_majapahit':
    case 'art_keris_siluman':
    case 'art_keris_naga_siluman': {
      // Sacred Wavy Keris Blade with Golden Dragon Spine
      const isNaga = artifactId === 'art_keris_siluman' || artifactId === 'art_keris_naga_siluman';
      // Golden Wavy Blade (Luk)
      ctx.strokeStyle = isNaga ? '#f59e0b' : '#fde047';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.quadraticCurveTo(-4, 0, 0, -4);
      ctx.quadraticCurveTo(4, -8, 0, -12);
      ctx.quadraticCurveTo(-4, -16, 0, -22);
      ctx.stroke();

      // Steel center core
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Crossguard (Ganja Keris)
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.roundRect(-8, 6, 16, 4, 2);
      ctx.fill();

      // Carved Wooden / Ivory Hilt (Hulu Keris)
      ctx.fillStyle = isNaga ? '#78350f' : '#451a03';
      ctx.beginPath();
      ctx.roundRect(-3, 10, 6, 9, 3);
      ctx.fill();

      // Mendak Gem Ring
      ctx.fillStyle = isNaga ? '#ef4444' : '#38bdf8'; // Ruby or Sapphire ring
      ctx.beginPath();
      ctx.arc(0, 10, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    // ==========================================
    // CHAPTER 2: KEDATANGAN EROPA (BANTEN & MALUKU)
    // ==========================================
    case 'art_peta_marina':
    case 'art_peta_linschoten': {
      // Rolled Vintage Maritime Navigation Chart
      ctx.fillStyle = '#fef3c7'; // Antique parchment
      ctx.beginPath();
      ctx.roundRect(-16, -12, 32, 24, 2);
      ctx.fill();
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Wooden scroll roller rods
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-18, -13, 36, 3);
      ctx.fillRect(-18, 10, 36, 3);

      // Compass Rose / Windrose Star
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();

      // Navigation grid lines
      ctx.strokeStyle = 'rgba(146, 64, 14, 0.4)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-10, -8);
      ctx.lineTo(10, 8);
      ctx.moveTo(-10, 8);
      ctx.lineTo(10, -8);
      ctx.stroke();
      break;
    }

    case 'art_kotak_rempah':
    case 'art_lada_banten': {
      // Woven Rattan Basket with Shiny Black Peppercorns & Spices
      // Basket body
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(0, 4, 14, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Wicker weave accents
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1;
      ctx.strokeRect(-12, 0, 24, 4);

      // Mound of black peppercorns & golden nutmegs
      ctx.fillStyle = '#1e293b'; // Black pepper
      ctx.beginPath();
      ctx.ellipse(0, 0, 13, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Individual glistening peppercorns & nutmegs
      ctx.fillStyle = '#d97706'; // Golden nutmeg
      ctx.beginPath();
      ctx.arc(-4, -2, 3.5, 0, Math.PI * 2);
      ctx.arc(5, -1, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#020617'; // Black peppercorns
      ctx.beginPath();
      ctx.arc(0, -4, 2.5, 0, Math.PI * 2);
      ctx.arc(-8, 0, 2, 0, Math.PI * 2);
      ctx.arc(8, 1, 2, 0, Math.PI * 2);
      ctx.fill();

      // Cinnamon stick protruding
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-5, 0);
      ctx.lineTo(-12, -10);
      ctx.stroke();
      break;
    }

    case 'art_surat_sultan': {
      // Royal Sultanate Decree with Gold Trim & Wax Seal
      ctx.fillStyle = '#fefce8';
      ctx.beginPath();
      ctx.roundRect(-13, -15, 26, 30, 3);
      ctx.fill();
      ctx.strokeStyle = '#eab308'; // Gold border
      ctx.lineWidth = 2;
      ctx.stroke();

      // Royal Arabic-Malay Calligraphy Lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      for (let y = -8; y <= 6; y += 4) {
        ctx.beginPath();
        ctx.moveTo(-8, y);
        ctx.lineTo(8, y);
        ctx.stroke();
      }

      // Sultan's Red Wax Seal Stamp
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, 9, 3.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    // ==========================================
    // CHAPTER 3: MASA PENJAJAHAN (PERANG DIPONEGORO)
    // ==========================================
    case 'art_catatan_tanam_paksa':
    case 'art_arsip_cultuurstelsel': {
      // Colonial Ledger Portfolio & Dutch Wax Stamp
      ctx.fillStyle = '#1e3a8a'; // Blue colonial folio
      ctx.beginPath();
      ctx.roundRect(-14, -15, 28, 30, 3);
      ctx.fill();
      ctx.strokeStyle = '#d97706'; // Brass corners
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Document pages edge
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-10, -12, 20, 24);

      // Ledger lines
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      for (let y = -7; y <= 6; y += 4) {
        ctx.beginPath();
        ctx.moveTo(-7, y);
        ctx.lineTo(7, y);
        ctx.stroke();
      }

      // Official red stamp
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(3, 5, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'art_buku_max_havelaar': {
      // 1860 Hardcover Book with Embossed Gold Spine
      ctx.fillStyle = '#7f1d1d'; // Deep antique burgundy leather
      ctx.beginPath();
      ctx.roundRect(-14, -14, 28, 28, 4);
      ctx.fill();

      // Gold spine & corner embossements
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(-14, -14, 6, 28);
      ctx.stroke();

      // Gold Title Shield
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-4, -6, 14, 12);

      // Ribbon Bookmark
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.lineTo(4, 20);
      ctx.lineTo(0, 18);
      ctx.lineTo(-4, 20);
      ctx.closePath();
      ctx.fill();
      break;
    }

    // ==========================================
    // CHAPTER 4: KEBANGKITAN NASIONAL
    // ==========================================
    case 'art_medan_prijaji':
    case 'art_buku_stovia': {
      // STOVIA Medical Curriculum / Medan Prijaji Newspaper Portfolio
      ctx.fillStyle = '#0f172a'; // Dark leather binder
      ctx.beginPath();
      ctx.roundRect(-14, -14, 28, 28, 3);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Crest
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-3, -8, 6, 16);
      ctx.fillRect(-8, -3, 16, 6);

      // Gold central seal
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'art_naskah_sumpah_pemuda':
    case 'art_ikrar_sumpah_pemuda': {
      // Framed Historical Youth Pledge Charter
      ctx.fillStyle = '#451a03'; // Wooden mahogany frame
      ctx.beginPath();
      ctx.roundRect(-16, -14, 32, 28, 3);
      ctx.fill();

      // Parchment interior
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-12, -10, 24, 20);

      // Red and White Rosette Ribbon at top
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, -11, 4, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -11, 4, Math.PI, Math.PI * 2);
      ctx.fill();

      // 3-Clause Text Representation
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      for (let y = -5; y <= 5; y += 4) {
        ctx.beginPath();
        ctx.moveTo(-8, y);
        ctx.lineTo(8, y);
        ctx.stroke();
      }
      break;
    }

    case 'art_biola_wr_supratman': {
      // W.R. Supratman's Crafted Mahogany Violin
      // Violin body curves
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.ellipse(0, 4, 8, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.ellipse(0, -6, 6, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Neck & Scroll
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-2, -22, 4, 16);

      // Pegbox scroll
      ctx.beginPath();
      ctx.arc(0, -22, 3, 0, Math.PI * 2);
      ctx.fill();

      // Strings (Silver)
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(0, 10);
      ctx.stroke();

      // Animated floating music notes (♪ ♫)
      const noteOffset = Math.sin(animTimer * 5) * 4;
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('♪', 12, -10 + noteOffset);
      ctx.fillText('♫', -14, -14 - noteOffset);
      break;
    }

    // ==========================================
    // CHAPTER 5: PROKLAMASI 1945
    // ==========================================
    case 'art_naskah_klad_proklamasi':
    case 'art_naskah_proklamasi': {
      // Typed / Hand-written Declaration of Independence Document
      ctx.fillStyle = '#f8fafc'; // Ivory typed sheet
      ctx.beginPath();
      ctx.roundRect(-14, -16, 28, 32, 2);
      ctx.fill();
      ctx.strokeStyle = '#dc2626'; // National red border accent
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Heading "PROKLAMASI"
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-8, -12, 16, 3);

      // Sayuti Melik typed lines
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      for (let y = -6; y <= 6; y += 3.5) {
        ctx.beginPath();
        ctx.moveTo(-10, y);
        ctx.lineTo(10, y);
        ctx.stroke();
      }

      // Soekarno-Hatta signature
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.lineTo(8, 12);
      ctx.stroke();
      break;
    }

    case 'art_naskah_otentik_proklamasi':
    case 'art_mesin_tik_sayuti': {
      // Vintage 1940s Mechanical Typewriter
      // Base body
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(-15, -6, 30, 18, 4);
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Typewriter keys (rows of silver buttons)
      ctx.fillStyle = '#f1f5f9';
      for (let row = 0; row < 2; row++) {
        for (let col = -3; col <= 3; col++) {
          ctx.beginPath();
          ctx.arc(col * 3.5, 1 + row * 4, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Carriage roller platen
      ctx.fillStyle = '#020617';
      ctx.fillRect(-16, -11, 32, 5);

      // Paper fed in roller
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-10, -16, 20, 7);

      // Chrome carriage return lever
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-14, -11);
      ctx.lineTo(-18, -16);
      ctx.stroke();
      break;
    }

    case 'art_bendera_pusaka': {
      // Sang Saka Merah Putih Silk Flag
      // Flagpole
      ctx.strokeStyle = '#d97706'; // Polished brass pole
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-12, -20);
      ctx.lineTo(-12, 12);
      ctx.stroke();

      // Golden finial spear tip
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(-12, -21, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Red Top Half (Waving)
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-10, -19);
      ctx.lineTo(14, -19);
      ctx.lineTo(14, -8);
      ctx.lineTo(-10, -8);
      ctx.closePath();
      ctx.fill();

      // White Bottom Half
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-10, -8);
      ctx.lineTo(14, -8);
      ctx.lineTo(14, 3);
      ctx.lineTo(-10, 3);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.lineWidth = 1;
      ctx.strokeRect(-10, -19, 24, 22);
      break;
    }

    // ==========================================
    // CHAPTER 6: MEMPERTAHANKAN KEMERDEKAAN (SURABAYA)
    // ==========================================
    case 'art_sobekan_bendera':
    case 'art_robekan_bendera': {
      // Ripped Blue Strip of Dutch Flag leaving Merah Putih
      // Merah Putih Main Flag
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-10, -16, 22, 10);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-10, -6, 22, 10);

      // Torn edge zigzag
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(12, -16);
      ctx.lineTo(15, -11);
      ctx.lineTo(12, -6);
      ctx.fill();

      // Torn Blue Strip fallen to the side
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.roundRect(-8, 8, 20, 6, 2);
      ctx.fill();

      // Thread tears
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-5, 4);
      ctx.lineTo(-5, 8);
      ctx.moveTo(5, 4);
      ctx.lineTo(5, 8);
      ctx.stroke();
      break;
    }

    case 'art_resolusi_jihad': {
      // Historical Islamic Scholar Resolution Parchment (KH Hasyim Asy'ari)
      ctx.fillStyle = '#fefce8'; // Antique cream paper
      ctx.beginPath();
      ctx.roundRect(-14, -16, 28, 32, 3);
      ctx.fill();
      ctx.strokeStyle = '#15803d'; // Islamic emerald green border
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Golden inner border
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1;
      ctx.strokeRect(-11, -13, 22, 26);

      // Arabic Basmalah header calligraphy
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-8, -10);
      ctx.quadraticCurveTo(0, -12, 8, -10);
      ctx.stroke();

      // Decree text lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      for (let y = -5; y <= 5; y += 3.5) {
        ctx.beginPath();
        ctx.moveTo(-9, y);
        ctx.lineTo(9, y);
        ctx.stroke();
      }

      // Emerald Green & Gold Wax Seal Stamp
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, 9, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1;
      ctx.stroke();
      break;
    }

    case 'art_radio_bung_tomo': {
      // Vintage 1945 Chrome Bullet Studio Microphone
      // Stand base
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.ellipse(0, 10, 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vertical chrome stem
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.lineTo(0, -2);
      ctx.stroke();

      // Chrome capsule head
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.roundRect(-6, -18, 12, 16, 5);
      ctx.fill();

      // Chrome grille mesh
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1.2;
      for (let y = -15; y <= -5; y += 3) {
        ctx.beginPath();
        ctx.moveTo(-5, y);
        ctx.lineTo(5, y);
        ctx.stroke();
      }

      // Red "ON AIR" broadcast indicator
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -19, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Expanding radio waves
      const wave1 = (animTimer * 15) % 18;
      ctx.strokeStyle = `rgba(239, 68, 68, ${Math.max(0, 1 - wave1 / 18)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -18, 8 + wave1, -Math.PI * 0.7, -Math.PI * 0.3);
      ctx.stroke();
      break;
    }

    case 'art_bambu_runcing': {
      // Sharpened Bamboo Spear with Merah Putih Ribbon
      // Bamboo pole with nodes
      ctx.strokeStyle = '#15803d'; // Fresh seasoned green-bamboo
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, 16);
      ctx.lineTo(12, -18);
      ctx.stroke();

      // Bamboo nodes (rings)
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-3, 6);
      ctx.lineTo(0, 2);
      ctx.stroke();

      // Razor-sharp angled spear tip
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(10, -15);
      ctx.lineTo(16, -24);
      ctx.lineTo(13, -13);
      ctx.closePath();
      ctx.fill();

      // Tied Red and White Battle Ribbon
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-2, -4, 6, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(2, -2, 6, 4);

      // Battle embers
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(16 + Math.sin(animTimer * 6) * 3, -24 + Math.cos(animTimer * 6) * 3, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    // Default Fallback
    default: {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.stroke();
      break;
    }
  }
}
