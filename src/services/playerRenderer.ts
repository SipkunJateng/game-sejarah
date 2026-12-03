import { PlayerState } from '../types/game';

export interface OutfitConfig {
  id: string;
  name: string;
  subtitle: string;
  coatPrimary: string;
  coatSecondary: string;
  trimGold: string;
  scarfColor: string;
  scarfAccent: string;
  trousersColor: string;
  bootColor: string;
  headgearType: 'goggles' | 'udeng' | 'peci';
}

export const PLAYER_OUTFITS: Record<string, OutfitConfig> = {
  explorer: {
    id: 'explorer',
    name: 'Penjelajah Kronos',
    subtitle: 'Mantel Ekspedisi Lintas Waktu & Selendang Batik Merah',
    coatPrimary: '#1e3a8a', // Deep royal indigo coat
    coatSecondary: '#78350f', // Warm leather shoulder mantle
    trimGold: '#fbbf24',
    scarfColor: '#dc2626',
    scarfAccent: '#fde047',
    trousersColor: '#1e293b',
    bootColor: '#451a03',
    headgearType: 'goggles'
  },
  ksatria: {
    id: 'ksatria',
    name: 'Ksatria Surya Nusantara',
    subtitle: 'Busana Songket Kerajaan & Destar Emas Majapahit',
    coatPrimary: '#7f1d1d', // Royal crimson tunic
    coatSecondary: '#b45309', // Golden bronze pauldrons
    trimGold: '#fde047',
    scarfColor: '#d97706',
    scarfAccent: '#fef08a',
    trousersColor: '#292524',
    bootColor: '#451a03',
    headgearType: 'udeng'
  },
  cendekia: {
    id: 'cendekia',
    name: 'Cendekia Pejuang',
    subtitle: 'Jas Klasik Pergerakan Nasional & Peci Beludru Hitam',
    coatPrimary: '#f8fafc', // Crisp cream-white jacket
    coatSecondary: '#334155', // Slate lapel trim
    trimGold: '#f59e0b',
    scarfColor: '#b91c1c',
    scarfAccent: '#ffffff',
    trousersColor: '#0f172a',
    bootColor: '#1c1917',
    headgearType: 'peci'
  }
};

/**
 * Renders the Main Character (MC) on the HTML5 2D Canvas with rich 2.5D proportions,
 * directional poses (down, up, left, right), swinging arms & legs, fluttering batik scarf,
 * explorer satchel/backpack, blinking expressive eyes, and outfit customization.
 */
export function renderMainCharacter(
  ctx: CanvasRenderingContext2D,
  p: PlayerState,
  animTimer: number
) {
  ctx.save();

  const outfit = PLAYER_OUTFITS[p.outfit] || PLAYER_OUTFITS.explorer;
  const isMoving = p.isMoving;
  const dir = p.direction || 'down';

  // Smooth rhythmic animations
  const walkCycle = isMoving ? animTimer * 13 : 0;
  const strideL = isMoving ? Math.sin(walkCycle) * 6.5 : 0;
  const strideR = isMoving ? -Math.sin(walkCycle) * 6.5 : 0;
  const armSwingL = isMoving ? -Math.sin(walkCycle) * 6 : 0;
  const armSwingR = isMoving ? Math.sin(walkCycle) * 6 : 0;
  const bodyBob = isMoving ? Math.abs(Math.sin(walkCycle)) * -2.8 : Math.sin(animTimer * 3.8) * 1.5;
  const scarfWave = Math.sin(animTimer * (isMoving ? 14 : 4.5)) * (isMoving ? 5 : 2);

  // Periodic natural eye blink every ~4.2 seconds
  const isBlinking = Math.sin(animTimer * 1.5) > 0.96;

  const x = p.x;
  const y = p.y;

  // 1. Radiant Golden-Sky Time-Traveler Ground Aura
  const auraRadius = 38 + Math.sin(animTimer * 4) * 2;
  const auraGrad = ctx.createRadialGradient(x, y + 6, 4, x, y + 6, auraRadius);
  auraGrad.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
  auraGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
  auraGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(x, y + 6, auraRadius, 0, Math.PI * 2);
  ctx.fill();

  // Subtle rotating compass ring under player feet
  ctx.save();
  ctx.translate(x, y + 22);
  ctx.scale(1, 0.42);
  ctx.rotate(animTimer * 0.8);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 2. Crisp Ground Shadow
  ctx.fillStyle = 'rgba(2, 6, 23, 0.38)';
  ctx.beginPath();
  ctx.ellipse(x, y + 23, 15, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Fluttering Batik Scarf Tail (drawn behind body when facing down/left/right)
  if (dir !== 'up') {
    ctx.save();
    const tailDir = dir === 'left' ? 1 : dir === 'right' ? -1 : 1;
    ctx.fillStyle = outfit.scarfColor;
    ctx.beginPath();
    ctx.moveTo(x + 6 * tailDir, y - 8 + bodyBob);
    ctx.quadraticCurveTo(
      x + (18 + scarfWave) * tailDir,
      y - 2 + bodyBob,
      x + (21 + scarfWave * 1.2) * tailDir,
      y + 7 + bodyBob
    );
    ctx.lineTo(x + (14 + scarfWave) * tailDir, y + 9 + bodyBob);
    ctx.quadraticCurveTo(
      x + 10 * tailDir,
      y + 1 + bodyBob,
      x + 4 * tailDir,
      y - 4 + bodyBob
    );
    ctx.closePath();
    ctx.fill();

    // Gold batik accent stripe on scarf tail
    ctx.strokeStyle = outfit.scarfAccent;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x + 8 * tailDir, y - 5 + bodyBob);
    ctx.quadraticCurveTo(
      x + (15 + scarfWave) * tailDir,
      y + 1 + bodyBob,
      x + (17 + scarfWave) * tailDir,
      y + 7 + bodyBob
    );
    ctx.stroke();
    ctx.restore();
  }

  // 4. Explorer Backpack (drawn behind torso when facing down/left/right)
  if (dir !== 'up') {
    const packOffsetX = dir === 'left' ? 7 : dir === 'right' ? -7 : 0;
    ctx.fillStyle = '#5c2c16';
    ctx.beginPath();
    ctx.roundRect(x - 11 + packOffsetX, y - 9 + bodyBob, 22, 18, 4);
    ctx.fill();

    // Rolled Map Scroll sticking out the top of the backpack
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.roundRect(x + 6 + packOffsetX * 0.6, y - 14 + bodyBob, 8, 5, 2);
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 5. Legs & Explorer Boots
  const leftLegX = dir === 'left' || dir === 'right' ? x - 3.5 : x - 9;
  const rightLegX = dir === 'left' || dir === 'right' ? x - 1.5 : x + 2;

  // Left Leg
  ctx.fillStyle = outfit.trousersColor;
  ctx.beginPath();
  ctx.roundRect(leftLegX, y + 10 + bodyBob * 0.3, 6.5, 9 + Math.max(-3, strideL * 0.6), 2);
  ctx.fill();

  // Left Boot
  ctx.fillStyle = outfit.bootColor;
  ctx.beginPath();
  ctx.roundRect(leftLegX - 1, y + 17 + strideL * 0.65, 8.5, 6, 2.5);
  ctx.fill();
  // Boot gold buckle/cuff
  ctx.fillStyle = outfit.trimGold;
  ctx.fillRect(leftLegX - 0.5, y + 17.5 + strideL * 0.65, 7.5, 1.8);

  // Right Leg
  ctx.fillStyle = outfit.trousersColor;
  ctx.beginPath();
  ctx.roundRect(rightLegX, y + 10 + bodyBob * 0.3, 6.5, 9 + Math.max(-3, strideR * 0.6), 2);
  ctx.fill();

  // Right Boot
  ctx.fillStyle = outfit.bootColor;
  ctx.beginPath();
  ctx.roundRect(rightLegX - 1, y + 17 + strideR * 0.65, 8.5, 6, 2.5);
  ctx.fill();
  ctx.fillStyle = outfit.trimGold;
  ctx.fillRect(rightLegX - 0.5, y + 17.5 + strideR * 0.65, 7.5, 1.8);

  // 6. Back Arm (when facing left or right)
  if (dir === 'left' || dir === 'right') {
    const backArmSwing = dir === 'left' ? armSwingR : armSwingL;
    ctx.save();
    ctx.translate(x, y - 4 + bodyBob);
    ctx.rotate(backArmSwing * 0.045);
    ctx.fillStyle = outfit.coatPrimary;
    ctx.beginPath();
    ctx.roundRect(-3.5, 0, 7, 13, 3);
    ctx.fill();
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(0, 14, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 7. Torso / Explorer Coat & Nusantara Vest
  const torsoW = dir === 'left' || dir === 'right' ? 20 : 25;
  ctx.fillStyle = outfit.coatPrimary;
  ctx.beginPath();
  ctx.roundRect(x - torsoW / 2, y - 10 + bodyBob, torsoW, 23, 6);
  ctx.fill();

  // Shoulder Mantle / Pauldrons
  ctx.fillStyle = outfit.coatSecondary;
  ctx.beginPath();
  ctx.roundRect(x - torsoW / 2 - 1, y - 10 + bodyBob, torsoW + 2, 7, 4);
  ctx.fill();

  // Gold Trim Border on Coat
  ctx.strokeStyle = outfit.trimGold;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x - torsoW / 2 + 0.5, y - 9.5 + bodyBob, torsoW - 1, 22, 5.5);
  ctx.stroke();

  if (dir !== 'up') {
    // Inner Tunic V-Neck & Collar
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(x - 4.5, y - 9 + bodyBob);
    ctx.lineTo(x + 4.5, y - 9 + bodyBob);
    ctx.lineTo(x, y - 2 + bodyBob);
    ctx.closePath();
    ctx.fill();

    // Crossbody Leather Satchel Strap
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 9 + bodyBob);
    ctx.lineTo(x + 8, y + 10 + bodyBob);
    ctx.stroke();

    // Explorer Utility Belt & Golden Buckle
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x - torsoW / 2, y + 7 + bodyBob, torsoW, 4);
    ctx.fillStyle = outfit.trimGold;
    ctx.beginPath();
    ctx.roundRect(x - 3.5, y + 6.2 + bodyBob, 7, 5.5, 1.5);
    ctx.fill();

    // Glowing Kronos Core Medallion on Chest
    const pulse = 3.8 + Math.sin(animTimer * 6) * 0.6;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(x, y + 0.5 + bodyBob, pulse + 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(x, y + 0.5 + bodyBob, pulse * 0.65, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // When facing UP: render detailed Explorer Backpack & Map Scroll on the back!
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.roundRect(x - 9, y - 7 + bodyBob, 18, 16, 4);
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Backpack flap & brass buckles
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.roundRect(x - 8, y - 7 + bodyBob, 16, 7, 3);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x - 5, y - 2 + bodyBob, 2.5, 4);
    ctx.fillRect(x + 2.5, y - 2 + bodyBob, 2.5, 4);

    // Rolled Parchment Scroll strapped to top of pack
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 10 + bodyBob, 20, 4.5, 2);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - 2, y - 10 + bodyBob, 4, 4.5);
  }

  // 8. Neck Scarf / Selendang Batik Collar
  ctx.fillStyle = outfit.scarfColor;
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 11.5 + bodyBob, 20, 5.5, 3);
  ctx.fill();
  ctx.strokeStyle = outfit.scarfAccent;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - 7, y - 8.8 + bodyBob);
  ctx.lineTo(x + 7, y - 8.8 + bodyBob);
  ctx.stroke();

  // 9. Arms & Hands (Swinging with walk cycle)
  if (dir === 'down' || dir === 'up') {
    // Left Arm
    ctx.save();
    ctx.translate(x - 14.5, y - 7 + bodyBob);
    ctx.fillStyle = outfit.coatPrimary;
    ctx.beginPath();
    ctx.roundRect(-2.5, armSwingL * 0.45, 5.5, 13, 2.5);
    ctx.fill();
    // Cuff
    ctx.fillStyle = outfit.trimGold;
    ctx.fillRect(-2.5, 9 + armSwingL * 0.45, 5.5, 2);
    // Hand
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(0.2, 13 + armSwingL * 0.45, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Right Arm
    ctx.save();
    ctx.translate(x + 14.5, y - 7 + bodyBob);
    ctx.fillStyle = outfit.coatPrimary;
    ctx.beginPath();
    ctx.roundRect(-3, armSwingR * 0.45, 5.5, 13, 2.5);
    ctx.fill();
    // Chrono Wristband
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-3, 9 + armSwingR * 0.45, 5.5, 2.2);
    // Hand
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(-0.2, 13 + armSwingR * 0.45, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Front Arm when facing left or right
    const frontArmSwing = dir === 'left' ? armSwingL : armSwingR;
    ctx.save();
    ctx.translate(x, y - 5 + bodyBob);
    ctx.rotate(frontArmSwing * 0.055);
    ctx.fillStyle = outfit.coatPrimary;
    ctx.beginPath();
    ctx.roundRect(-3.2, 0, 6.4, 13, 3);
    ctx.fill();
    ctx.fillStyle = outfit.trimGold;
    ctx.fillRect(-3.2, 9, 6.4, 2);
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(0, 13.5, 2.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 10. Head, Hair & Facial Expression
  const headY = y - 21 + bodyBob;
  const gazeX = dir === 'left' ? -3.2 : dir === 'right' ? 3.2 : 0;

  // Back Hair Volume
  ctx.fillStyle = '#1e1b18';
  ctx.beginPath();
  ctx.arc(x, headY - 1.5, 13.2, 0, Math.PI * 2);
  ctx.fill();

  if (dir !== 'up') {
    // Ears
    ctx.fillStyle = '#fdba74';
    ctx.beginPath();
    ctx.arc(x - 11.5, headY + 1, 2.8, 0, Math.PI * 2);
    ctx.arc(x + 11.5, headY + 1, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Face Contour (Warm Nusantara complexion)
    const faceGrad = ctx.createRadialGradient(x + gazeX * 0.4, headY - 1, 2, x, headY, 12);
    faceGrad.addColorStop(0, '#ffedd5');
    faceGrad.addColorStop(1, '#fed7aa');
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.arc(x, headY, 11.5, 0, Math.PI * 2);
    ctx.fill();

    // Subtle Warm Cheek Blush
    ctx.fillStyle = 'rgba(244, 63, 94, 0.25)';
    ctx.beginPath();
    ctx.ellipse(x - 6.2 + gazeX * 0.5, headY + 2.8, 2.5, 1.5, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 6.2 + gazeX * 0.5, headY + 2.8, 2.5, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = '#292524';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 6.5 + gazeX, headY - 3.2);
    ctx.lineTo(x - 2.5 + gazeX, headY - 3.6);
    ctx.moveTo(x + 2.5 + gazeX, headY - 3.6);
    ctx.lineTo(x + 6.5 + gazeX, headY - 3.2);
    ctx.stroke();

    // Eyes (with blink support & dual catchlights)
    if (isBlinking) {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x - 6 + gazeX, headY + 0.2);
      ctx.lineTo(x - 2.2 + gazeX, headY + 0.2);
      ctx.moveTo(x + 2.2 + gazeX, headY + 0.2);
      ctx.lineTo(x + 6 + gazeX, headY + 0.2);
      ctx.stroke();
    } else {
      // Eye whites
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(x - 6.5 + gazeX, headY - 2, 4.4, 4.6, 1.8);
      ctx.roundRect(x + 2.1 + gazeX, headY - 2, 4.4, 4.6, 1.8);
      ctx.fill();

      // Iris & Pupil (Deep warm espresso-amber)
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(x - 5.8 + gazeX * 1.15, headY - 1.5, 3.2, 3.8, 1.4);
      ctx.roundRect(x + 2.6 + gazeX * 1.15, headY - 1.5, 3.2, 3.8, 1.4);
      ctx.fill();

      // Bright Anime/RPG Eye Sparkle Catchlights
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x - 4.9 + gazeX * 1.15, headY - 0.5, 1.1, 0, Math.PI * 2);
      ctx.arc(x + 3.5 + gazeX * 1.15, headY - 0.5, 1.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(x - 3.6 + gazeX * 1.15, headY + 1.2, 0.6, 0, Math.PI * 2);
      ctx.arc(x + 4.8 + gazeX * 1.15, headY + 1.2, 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Confident Adventurer Smile
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x + gazeX * 0.7, headY + 3.2, 2.6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // 11. Stylized Layered Hair & Side Locks
  ctx.fillStyle = '#27201c';
  ctx.beginPath();
  ctx.arc(x, headY - 3, 12.6, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fill();

  if (dir !== 'up') {
    // Swept Front Hair Bangs
    ctx.fillStyle = '#27201c';
    ctx.beginPath();
    ctx.moveTo(x - 12, headY - 4);
    ctx.quadraticCurveTo(x - 6, headY + 1, x - 3, headY - 5);
    ctx.quadraticCurveTo(x + 1, headY + 1.5, x + 5, headY - 5);
    ctx.quadraticCurveTo(x + 9, headY + 0.5, x + 12, headY - 4);
    ctx.lineTo(x + 12, headY - 10);
    ctx.lineTo(x - 12, headY - 10);
    ctx.closePath();
    ctx.fill();

    // Side Hair Framing Locks
    ctx.beginPath();
    ctx.roundRect(x - 13, headY - 5, 3.8, 10, 2);
    ctx.roundRect(x + 9.2, headY - 5, 3.8, 10, 2);
    ctx.fill();
  } else {
    // Full Back Hair Spikes / Layers when facing UP
    ctx.fillStyle = '#1e1b18';
    ctx.beginPath();
    ctx.arc(x, headY, 12.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm Golden Rim Highlight on Hair Crown
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, headY - 3, 11.2, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // 12. Headgear based on Outfit (`goggles` | `udeng` | `peci`)
  if (outfit.headgearType === 'goggles') {
    // Brass Chrono-Aviator Goggles resting on forehead
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x - 12.2, headY - 9.5, 24.4, 3.5);

    if (dir !== 'up') {
      // Left Goggle Lens
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(x - 9.5 + gazeX * 0.4, headY - 11.5, 8.2, 6.2, 2.5);
      ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.roundRect(x - 8.2 + gazeX * 0.4, headY - 10.3, 5.6, 3.8, 1.5);
      ctx.fill();
      // Glint
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 7.5 + gazeX * 0.4, headY - 9.8, 2, 1.2);

      // Right Goggle Lens
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(x + 1.3 + gazeX * 0.4, headY - 11.5, 8.2, 6.2, 2.5);
      ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.roundRect(x + 2.6 + gazeX * 0.4, headY - 10.3, 5.6, 3.8, 1.5);
      ctx.fill();
      // Glint
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 3.3 + gazeX * 0.4, headY - 9.8, 2, 1.2);
    }
  } else if (outfit.headgearType === 'udeng') {
    // Royal Nusantara Udeng / Destar Ksatria with Gold Surya Pin
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.roundRect(x - 12.5, headY - 10.5, 25, 5, 2);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x - 12.5, headY - 7, 25, 1.5);

    // Golden Surya Crest on Center
    ctx.beginPath();
    ctx.moveTo(x, headY - 15);
    ctx.lineTo(x - 4.5, headY - 7);
    ctx.lineTo(x + 4.5, headY - 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(x, headY - 9.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (outfit.headgearType === 'peci') {
    // Iconic Black Velvet Peci Songkok with Golden Garuda Pin
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(x - 11.5, headY - 6.5);
    ctx.lineTo(x - 9.5, headY - 15.5);
    ctx.lineTo(x + 9.5, headY - 15.5);
    ctx.lineTo(x + 11.5, headY - 6.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Golden Emblem Pin on Peci
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(x - 4.5, headY - 11, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 13. Floating Player Nameplate
  const nameY = headY - 22;
  const nameText = p.characterName || 'Arga';
  ctx.font = 'bold 11.5px "Plus Jakarta Sans", sans-serif';
  const nameW = ctx.measureText(nameText).width;

  ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
  ctx.strokeStyle = outfit.trimGold;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x - nameW / 2 - 9, nameY - 10, nameW + 18, 17, 8.5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(nameText, x, nameY - 1);

  ctx.restore();
}
