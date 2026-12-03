// ============================================================================
// ARCHITECTURAL & STRUCTURE RENDERER FOR HISTORICAL ERAS
// Provides era-authentic, detailed, and visually captivating designs for
// houses, palaces, temples, colonial offices, schools, and historical monuments.
// ============================================================================

import { TileObject } from '../types/game';

/** Helper: Draw crisp historic architectural signboard badge above roofs */
function drawBuildingBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color = '#f59e0b'
) {
  ctx.save();
  ctx.font = 'bold 10.5px "Plus Jakarta Sans", sans-serif';
  const tw = ctx.measureText(text).width;
  const bw = tw + 16;
  const bh = 20;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x - bw / 2, y - bh, bw, bh, 5);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - bh / 2 + 0.5);
  ctx.restore();
}

/** Helper: Draw realistic terracotta clay roof tiles (Genteng Kodok / Pelana / Limasan) */
function drawClayTileSurface(
  ctx: CanvasRenderingContext2D,
  drawPath: () => void,
  topY: number,
  botY: number,
  leftTopX: number,
  rightTopX: number,
  leftBotX: number,
  rightBotX: number,
  palette: { top: string; mid: string; bot: string; ridge: string } = {
    top: '#c2410c',
    mid: '#9a3412',
    bot: '#7c2d12',
    ridge: '#fed7aa'
  }
) {
  ctx.save();
  const grad = ctx.createLinearGradient(0, topY, 0, botY);
  grad.addColorStop(0, palette.top);
  grad.addColorStop(0.55, palette.mid);
  grad.addColorStop(1, palette.bot);
  ctx.fillStyle = grad;
  drawPath();
  ctx.fill();

  ctx.clip();
  // Horizontal shingle courses
  ctx.strokeStyle = 'rgba(28, 12, 5, 0.34)';
  ctx.lineWidth = 1.2;
  const rows = Math.max(3, Math.floor((botY - topY) / 7));
  for (let r = 1; r < rows; r++) {
    const t = r / rows;
    const ry = topY + (botY - topY) * t;
    const lx = leftTopX + (leftBotX - leftTopX) * t - 8;
    const rx = rightTopX + (rightBotX - rightTopX) * t + 8;
    ctx.beginPath();
    ctx.moveTo(lx, ry);
    ctx.lineTo(rx, ry);
    ctx.stroke();
  }
  // Vertical staggered tile flutes
  const span = Math.max(rightBotX - leftBotX, rightTopX - leftTopX);
  const cols = Math.max(6, Math.floor(span / 14));
  ctx.strokeStyle = 'rgba(255, 237, 213, 0.16)';
  ctx.lineWidth = 1;
  for (let c = 0; c <= cols; c++) {
    const f = c / cols;
    const tx = leftTopX + (rightTopX - leftTopX) * f;
    const bx = leftBotX + (rightBotX - leftBotX) * f;
    ctx.beginPath();
    ctx.moveTo(tx, topY);
    ctx.lineTo(bx, botY);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp roof outline
  ctx.save();
  ctx.strokeStyle = palette.ridge;
  ctx.lineWidth = 1.5;
  drawPath();
  ctx.stroke();
  ctx.restore();
}

/** Helper: Draw authentic colonial/Indonesian louvered shutter window (Jendela Krepyak) */
function drawKrepyakWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  options: { shutterColor?: string; glassColor?: string; arched?: boolean; frameColor?: string } = {}
) {
  const shutterColor = options.shutterColor ?? '#14532d';
  const glassColor = options.glassColor ?? '#fef08a';
  const frameColor = options.frameColor ?? '#475569';
  const arched = options.arched ?? false;

  ctx.save();
  // Stone/wood outer frame & sill
  ctx.fillStyle = frameColor;
  ctx.beginPath();
  if (arched) {
    ctx.roundRect(x - 2, y - 2, w + 4, h + 4, [w / 2, w / 2, 2, 2]);
  } else {
    ctx.roundRect(x - 2, y - 2, w + 4, h + 4, 2);
  }
  ctx.fill();

  // Glass interior
  ctx.fillStyle = glassColor;
  ctx.beginPath();
  if (arched) {
    ctx.roundRect(x, y, w, h, [w / 2 - 1, w / 2 - 1, 1, 1]);
  } else {
    ctx.rect(x, y, w, h);
  }
  ctx.fill();

  // Window crossbars (muntins)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.45);
  ctx.lineTo(x + w, y + h * 0.45);
  ctx.stroke();

  // Open louvered krepyak shutters flanking left & right
  const sw = Math.max(4, Math.min(7, w * 0.26));
  ctx.fillStyle = shutterColor;
  ctx.fillRect(x - sw - 1, y + 2, sw, h - 2);
  ctx.fillRect(x + w + 1, y + 2, sw, h - 2);

  // Louver slats on shutters
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 0.8;
  for (let ly = y + 5; ly < y + h - 3; ly += 4) {
    ctx.beginPath();
    ctx.moveTo(x - sw, ly);
    ctx.lineTo(x - 2, ly);
    ctx.moveTo(x + w + 2, ly);
    ctx.lineTo(x + w + sw, ly);
    ctx.stroke();
  }

  // Sill ledge
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x - 4, y + h + 1, w + 8, 3);
  ctx.restore();
}

/** 1. Balairung Keraton Majapahit (Authentic Javanese Joglo Pendopo on Trowulan Brick Plinth) */
export function renderMajapahitHall(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Ground Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 8, w / 2 + 18, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Stepped Terracotta Brick Plinth (Batur / Undak-undak Bata Merah Trowulan)
  const plinthH = 34;
  const plinthY = y + h - plinthH;
  ctx.fillStyle = '#7f1d1d';
  ctx.beginPath();
  ctx.roundRect(x - 10, plinthY + 4, w + 20, plinthH - 2, 4);
  ctx.fill();
  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.roundRect(x - 2, plinthY - 6, w + 4, plinthH - 4, 4);
  ctx.fill();

  // Terracotta brick joints
  ctx.strokeStyle = 'rgba(254, 202, 202, 0.22)';
  ctx.lineWidth = 1;
  for (let bx = x + 12; bx < x + w - 8; bx += 24) {
    ctx.beginPath();
    ctx.moveTo(bx, plinthY - 6);
    ctx.lineTo(bx, plinthY + plinthH - 10);
    ctx.stroke();
  }

  // Central Stone Steps flanked by Makara cheek walls
  const stepW = 74;
  const stepX = x + w / 2 - stepW / 2;
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(stepX, plinthY - 4, stepW, plinthH + 8);
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(stepX - 6, plinthY - 4, 8, plinthH + 8);
  ctx.fillRect(stepX + stepW - 2, plinthY - 4, 8, plinthH + 8);
  ctx.fillStyle = '#fca5a5';
  for (let sy = plinthY + 2; sy < plinthY + plinthH; sy += 9) {
    ctx.fillRect(stepX + 4, sy, stepW - 8, 2.5);
  }

  // 2. Open Pendopo Interior Floor & Royal Throne Dais
  const hallY = y + 54;
  const hallH = plinthY - hallY - 2;
  ctx.fillStyle = '#3f1706';
  ctx.fillRect(x + 12, hallY, w - 24, hallH);

  // Carved Tumpangsari ceiling shadow beam under eaves
  ctx.fillStyle = '#290f03';
  ctx.fillRect(x + 6, hallY, w - 12, 10);

  // Golden Royal Dais inside
  ctx.fillStyle = '#92400e';
  ctx.fillRect(x + w / 2 - 44, hallY + 14, 88, hallH - 16);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x + w / 2 - 34, hallY + 18, 68, hallH - 24);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x + w / 2 - 22, hallY + 22, 44, hallH - 32);

  // 3. Carved Teak Soko Pillars on Umpak Stone Bases
  const pillarCount = 6;
  const pSpacing = (w - 42) / (pillarCount - 1);
  for (let i = 0; i < pillarCount; i++) {
    const px = x + 21 + i * pSpacing;
    // Black carved stone umpak base
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(px - 8, plinthY - 4);
    ctx.lineTo(px + 8, plinthY - 4);
    ctx.lineTo(px + 6, plinthY - 12);
    ctx.lineTo(px - 6, plinthY - 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(px - 6, plinthY - 13, 12, 2);

    const woodGrad = ctx.createLinearGradient(px - 5, hallY, px + 5, hallY);
    woodGrad.addColorStop(0, '#78350f');
    woodGrad.addColorStop(0.5, '#b45309');
    woodGrad.addColorStop(1, '#451a03');
    ctx.fillStyle = woodGrad;
    ctx.fillRect(px - 4.5, hallY - 4, 9, hallH - 4);

    // Carved Javanese corbel bracket (Sunduk / Kili)
    ctx.fillStyle = '#d97706';
    ctx.fillRect(px - 10, hallY - 4, 20, 5);
  }

  // Crimson Royal Drapes on flanking columns
  ctx.fillStyle = 'rgba(185, 28, 28, 0.88)';
  ctx.fillRect(x + 16, hallY + 6, 16, hallH - 14);
  ctx.fillRect(x + w - 32, hallY + 6, 16, hallH - 14);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x + 16, hallY + hallH - 12, 16, 3);
  ctx.fillRect(x + w - 32, hallY + hallH - 12, 16, 3);

  // 4. Authentic Concave Javanese Joglo Roof (Penemper -> Penanggap -> Soaring Brunjung)
  const roofBotY = hallY + 6;
  const roofMidY = y + 28;
  const roofTopY = y - 14;

  // Lower gently sloped Penemper / Penanggap skirts (curved flared eaves)
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + w * 0.22, roofMidY);
      ctx.lineTo(x + w * 0.78, roofMidY);
      ctx.quadraticCurveTo(x + w * 0.92, roofBotY - 6, x + w + 22, roofBotY);
      ctx.lineTo(x - 22, roofBotY);
      ctx.quadraticCurveTo(x + w * 0.08, roofBotY - 6, x + w * 0.22, roofMidY);
      ctx.closePath();
    },
    roofMidY,
    roofBotY,
    x + w * 0.22,
    x + w * 0.78,
    x - 22,
    x + w + 22
  );

  // Carved wooden fascia trim (Lisplang Pendopo)
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x - 22, roofBotY - 2, w + 44, 3);

  // Upper steep pyramidal Brunjung Joglo crown
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + w * 0.41, roofTopY);
      ctx.lineTo(x + w * 0.59, roofTopY);
      ctx.quadraticCurveTo(x + w * 0.67, roofMidY - 8, x + w * 0.78, roofMidY + 2);
      ctx.lineTo(x + w * 0.22, roofMidY + 2);
      ctx.quadraticCurveTo(x + w * 0.33, roofMidY - 8, x + w * 0.41, roofTopY);
      ctx.closePath();
    },
    roofTopY,
    roofMidY + 2,
    x + w * 0.41,
    x + w * 0.59,
    x + w * 0.22,
    x + w * 0.78,
    { top: '#ea580c', mid: '#c2410c', bot: '#9a3412', ridge: '#fde68a' }
  );

  // 5. Golden Surya Majapahit Ridge Crest & Finials (Memolo / Makutha)
  ctx.fillStyle = '#451a03';
  ctx.fillRect(x + w * 0.39, roofTopY - 4, w * 0.22, 6);
  const finialX = x + w / 2;
  const finialY = roofTopY - 11;
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(finialX, finialY, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2;
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4 + Math.sin(animTimer * 2) * 0.05;
    ctx.beginPath();
    ctx.moveTo(finialX + Math.cos(angle) * 8.5, finialY + Math.sin(angle) * 8.5);
    ctx.lineTo(finialX + Math.cos(angle) * 15, finialY + Math.sin(angle) * 15);
    ctx.stroke();
  }

  // Hanging Brass Pendopo Lanterns
  [x + 42, x + w - 42].forEach((lx) => {
    ctx.fillStyle = '#b45309';
    ctx.fillRect(lx - 1.5, hallY, 3, 10);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.92)';
    ctx.beginPath();
    ctx.arc(lx, hallY + 12, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  drawBuildingBadge(ctx, 'BALAIRUNG KERATON MAJAPAHIT', x + w / 2, roofTopY - 22, '#fbbf24');
}

/** 2. Gapura Candi Bajang Ratu (Authentic Tall Slender Majapahit Red-Brick Paduraksa with Side Wings) */
export function renderCandiGate(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  // Base Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 6, w / 2 + 14, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Wide Stepped Terracotta Base Plinth (Kaki Candi)
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(x - 10, y + h - 20, w + 20, 20);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(x - 4, y + h - 30, w + 8, 12);
  ctx.strokeStyle = '#fca5a5';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 4, y + h - 30, w + 8, 2);

  // 2. Iconic Flanking Wing Walls (Sayap Gapura Bajang Ratu)
  const wingW = w * 0.26;
  const wingH = h * 0.42;
  const wingY = y + h - 30 - wingH;
  [x + 2, x + w - wingW - 2].forEach((wx, idx) => {
    const grad = ctx.createLinearGradient(wx, wingY, wx + wingW, wingY);
    grad.addColorStop(0, '#7f1d1d');
    grad.addColorStop(0.5, '#b91c1c');
    grad.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = grad;
    ctx.beginPath();
    if (idx === 0) {
      ctx.moveTo(wx, y + h - 30);
      ctx.lineTo(wx, wingY + 12);
      ctx.lineTo(wx + wingW, wingY);
      ctx.lineTo(wx + wingW, y + h - 30);
    } else {
      ctx.moveTo(wx, y + h - 30);
      ctx.lineTo(wx, wingY);
      ctx.lineTo(wx + wingW, wingY + 12);
      ctx.lineTo(wx + wingW, y + h - 30);
    }
    ctx.closePath();
    ctx.fill();
    // Carved cornice moldings on wing
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(wx + 2, wingY + 14, wingW - 4, 4);
    ctx.fillRect(wx + 2, wingY + 28, wingW - 4, 4);
  });

  // 3. Slender Central Paduraksa Tower Body & Soaring 6-Tier Stepped Roof (Atap Meru)
  const bodyW = w * 0.56;
  const bodyX = cx - bodyW / 2;
  const bodyTopY = y + 26;
  const bodyGrad = ctx.createLinearGradient(bodyX, bodyTopY, bodyX + bodyW, bodyTopY);
  bodyGrad.addColorStop(0, '#7f1d1d');
  bodyGrad.addColorStop(0.35, '#b91c1c');
  bodyGrad.addColorStop(0.65, '#dc2626');
  bodyGrad.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(bodyX, bodyTopY, bodyW, h - 56);

  // Soaring 6-Tier Tapering Roof Spire with Corner Antefixes (Simbar)
  const spireBaseY = bodyTopY + 10;
  const spireTopY = y - 24;
  const tiers = 6;
  for (let i = 0; i < tiers; i++) {
    const tierW = bodyW + 10 - i * ((bodyW - 14) / tiers);
    const tierH = (spireBaseY - spireTopY) / tiers;
    const tierX = cx - tierW / 2;
    const tierY = spireBaseY - (i + 1) * tierH;

    ctx.fillStyle = i % 2 === 0 ? '#991b1b' : '#b91c1c';
    ctx.fillRect(tierX, tierY, tierW, tierH + 1);
    ctx.fillStyle = '#fca5a5';
    ctx.fillRect(tierX - 2, tierY, tierW + 4, 2);

    // Characteristic triangular corner antefixes (Simbar)
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(tierX - 3, tierY + tierH);
    ctx.lineTo(tierX + 3, tierY - 4);
    ctx.lineTo(tierX + 7, tierY + tierH);
    ctx.moveTo(tierX + tierW + 3, tierY + tierH);
    ctx.lineTo(tierX + tierW - 3, tierY - 4);
    ctx.lineTo(tierX + tierW - 7, tierY + tierH);
    ctx.fill();
  }

  // Crowned Rectangular/Stepped Majapahit Stone Finial (Kemuncak)
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(cx - 8, spireTopY - 8, 16, 10);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(cx - 5, spireTopY - 12, 10, 5);

  // 4. Tall Narrow Paduraksa Portal Opening & Relief Kala Above
  const archW = 34;
  const archH = 74;
  const archX = cx - archW / 2;
  const archY = y + h - archH;

  // Stepped brick doorway frame
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(archX - 5, archY - 6, archW + 10, archH + 6);

  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.moveTo(archX, archY + archH);
  ctx.lineTo(archX, archY + 14);
  ctx.lineTo(archX + 8, archY + 4);
  ctx.lineTo(archX + archW - 8, archY + 4);
  ctx.lineTo(archX + archW, archY + 14);
  ctx.lineTo(archX + archW, archY + archH);
  ctx.closePath();
  ctx.fill();

  const innerGlow = ctx.createRadialGradient(cx, archY + 34, 4, cx, archY + 34, 22);
  innerGlow.addColorStop(0, 'rgba(251, 191, 36, 0.82)');
  innerGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = innerGlow;
  ctx.beginPath();
  ctx.arc(cx, archY + 34, 22, 0, Math.PI * 2);
  ctx.fill();

  // Carved Kala lintel relief
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.roundRect(cx - 12, archY - 8, 24, 9, 3);
  ctx.fill();
  ctx.fillStyle = '#78350f';
  ctx.fillRect(cx - 8, archY - 5, 4, 3);
  ctx.fillRect(cx + 4, archY - 5, 4, 3);

  // Flanking Incense Braziers
  [x + 12, x + w - 12].forEach((bx, idx) => {
    ctx.fillStyle = '#451a03';
    ctx.fillRect(bx - 5, y + h - 18, 10, 18);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(bx - 7, y + h - 22, 14, 5);
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(bx, y + h - 24, 3, 0, Math.PI * 2);
    ctx.fill();
    const smokeY = y + h - 28 - ((animTimer * 20 + idx * 10) % 20);
    const smokeX = bx + Math.sin(animTimer * 3 + idx) * 3;
    ctx.fillStyle = 'rgba(254, 215, 170, 0.4)';
    ctx.beginPath();
    ctx.arc(smokeX, smokeY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  drawBuildingBadge(ctx, 'GAPURA CANDI BAJANG RATU', cx, spireTopY - 18, '#ef4444');
}

/** 3. Lapak Pasar Tradisional (Market Stall) */
export function renderMarketStall(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 4, w / 2 + 6, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  const counterH = 36;
  const counterY = y + h - counterH;
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(x + 6, counterY, w - 12, counterH, 4);
  ctx.fill();

  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  for (let bx = x + 16; bx < x + w - 10; bx += 14) {
    ctx.beginPath();
    ctx.moveTo(bx, counterY);
    ctx.lineTo(bx, counterY + counterH);
    ctx.stroke();
  }

  const goods = ['#ef4444', '#f59e0b', '#84cc16', '#a855f7', '#fb923c'];
  goods.forEach((col, idx) => {
    const gx = x + 18 + idx * ((w - 36) / (goods.length - 1));
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.ellipse(gx, counterY + 4, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(gx, counterY - 2, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#451a03';
  ctx.fillRect(x + 8, y + 16, 6, h - 16);
  ctx.fillRect(x + w - 14, y + 16, 6, h - 16);

  const awningH = 34;
  const awningY = y + 6;
  const stripes = 7;
  const stripeW = w / stripes;

  for (let s = 0; s < stripes; s++) {
    const sx = x + s * stripeW;
    ctx.fillStyle = s % 2 === 0 ? '#b91c1c' : '#fef08a';
    ctx.beginPath();
    ctx.moveTo(sx, awningY);
    ctx.lineTo(sx + stripeW, awningY);
    ctx.lineTo(sx + stripeW - 2, awningY + awningH);
    ctx.lineTo(sx - 2, awningY + awningH);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sx + stripeW / 2, awningY + awningH, stripeW / 2, 0, Math.PI);
    ctx.fill();
  }

  const lanX = x + w / 2;
  const lanY = awningY + awningH + 12;
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(lanX, awningY + awningH);
  ctx.lineTo(lanX, lanY - 4);
  ctx.stroke();

  ctx.fillStyle = 'rgba(251, 191, 36, 0.95)';
  ctx.beginPath();
  ctx.arc(lanX, lanY, 5, 0, Math.PI * 2);
  ctx.fill();

  drawBuildingBadge(ctx, 'KIOS PASAR RAKYAT', x + w / 2, y - 2, '#f59e0b');
}

/** 4. Kantor Pabean Banten (Authentic 16th-17th c. Dutch Harbor Loji with Stepped Trapgevel & Tiled Roof) */
export function renderColonialOffice(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  // Ground Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 14, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Coral-Stone Base Plinth & Pitched Clay-Tile Side Roofs
  const facadeY = y + 36;
  const facadeH = h - 36;

  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 6);
      ctx.lineTo(x + w - 12, y + 6);
      ctx.lineTo(x + w + 10, facadeY + 4);
      ctx.lineTo(x - 10, facadeY + 4);
      ctx.closePath();
    },
    y + 6,
    facadeY + 4,
    x + 12,
    x + w - 12,
    x - 10,
    x + w + 10
  );

  // Whitewashed lime-plaster main facade
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(x, facadeY, w, facadeH, 3);
  ctx.fill();

  // Dark grey coral-stone foundation plinth
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x, y + h - 14, w, 14);

  // Corner Stone Quoins
  ctx.fillStyle = '#cbd5e1';
  for (let qy = facadeY + 4; qy < y + h - 18; qy += 16) {
    ctx.fillRect(x, qy, 8, 9);
    ctx.fillRect(x + w - 8, qy, 8, 9);
  }

  // 2. Iconic Authentic Dutch Stepped Brick Gable (Trapgevel) in Center
  const gW = w * 0.46;
  const gX = cx - gW / 2;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(gX, facadeY - 12, gW, 14);
  const steps = 4;
  for (let g = 0; g < steps; g++) {
    const sw = gW - g * (gW * 0.22);
    const sx = cx - sw / 2;
    const sy = facadeY - 12 - (g + 1) * 8;
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(sx, sy, sw, 9);
    // Red-brick & sandstone coping cap on every step
    ctx.fillStyle = '#b45309';
    ctx.fillRect(sx - 2, sy, sw + 4, 3);
  }

  // Harbor Compass Clock Medallion in Gable
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, facadeY - 16, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 3. Flanking Arched Windows with Dark Green Louver Shutters
  const winW = 24;
  const winH = 38;
  [x + 26, x + w - 26 - winW].forEach((wx) => {
    drawKrepyakWindow(ctx, wx, facadeY + 18, winW, winH, {
      shutterColor: '#14532d',
      glassColor: '#fef08a',
      arched: true,
      frameColor: '#94a3b8'
    });
  });

  // 4. Heavy Teak Harbor Entrance Door + Front Stone Steps
  const doorW = 36;
  const doorH = 52;
  const doorX = cx - doorW / 2;
  const doorY = y + h - doorH;

  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.roundRect(doorX - 4, doorY - 4, doorW + 8, doorH + 4, [18, 18, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [16, 16, 0, 0]);
  ctx.fill();

  // Fanlight transom above door
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(cx, doorY + 14, 12, Math.PI, 0);
  ctx.fill();

  // Brass Handle
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(doorX + doorW - 6, doorY + doorH * 0.58, 2.5, 0, Math.PI * 2);
  ctx.fill();

  drawBuildingBadge(ctx, 'KANTOR PABEAN BANTEN', cx, y - 14, '#0284c7');
}

/** 5. Gudang Kayu Rempah & Lada (Authentic Colonial Pakhuis Timber-and-Brick Warehouse) */
export function renderWoodWarehouse(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  const wallY = y + 40;
  const wallH = h - 40;

  // Exposed brick foundation base + teak plank upper walls
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x, wallY, w, wallH);
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(x, y + h - 26, w, 26);

  // Heavy Timber Frame (Vakwerk) Posts & Braces
  ctx.fillStyle = '#451a03';
  ctx.fillRect(x, wallY, 8, wallH);
  ctx.fillRect(x + w - 8, wallY, 8, wallH);
  ctx.fillRect(x, wallY + 26, w, 5);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.4;
  for (let py = wallY + 8; py < y + h - 26; py += 9) {
    ctx.beginPath();
    ctx.moveTo(x + 8, py);
    ctx.lineTo(x + w - 8, py);
    ctx.stroke();
  }

  // Steep Clay-Tiled Gable Roof
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 18, y);
      ctx.lineTo(x + w - 18, y);
      ctx.lineTo(x + w + 14, wallY + 6);
      ctx.lineTo(x - 14, wallY + 6);
      ctx.closePath();
    },
    y,
    wallY + 6,
    x + 18,
    x + w - 18,
    x - 14,
    x + w + 14
  );

  // Center Timber Pulley Hoist Dormer (Katrol Gudang)
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx - 22, y + 6, 44, 34);
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.moveTo(cx - 26, y + 8);
  ctx.lineTo(cx, y - 10);
  ctx.lineTo(cx + 26, y + 8);
  ctx.closePath();
  ctx.fill();
  // Extending pulley beam & hanging spice crate
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx - 3, y - 4, 6, 18);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, y + 10);
  ctx.lineTo(cx, y + 32);
  ctx.stroke();

  // Double Cargo Barn Doors
  const doorW = 72;
  const doorH = 64;
  const doorX = cx - doorW / 2;
  const doorY = y + h - doorH;
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(doorX, doorY, doorW, doorH);

  // Stacked Spice Sacks inside
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.roundRect(doorX + 10, doorY + 18, 22, 14, 4);
  ctx.roundRect(doorX + 28, doorY + 30, 26, 16, 4);
  ctx.roundRect(doorX + 10, doorY + 38, 28, 18, 4);
  ctx.fill();

  ctx.fillStyle = '#854d0e';
  ctx.fillRect(doorX - 12, doorY, doorW / 2, doorH);
  ctx.fillRect(doorX + doorW / 2 + 12, doorY, doorW / 2, doorH);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2;
  ctx.strokeRect(doorX - 12, doorY, doorW / 2, doorH);
  ctx.strokeRect(doorX + doorW / 2 + 12, doorY, doorW / 2, doorH);

  // Spice Barrels outside
  [x + 18, x + 38, x + w - 36].forEach((bx) => {
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.roundRect(bx, y + h - 26, 17, 24, 4);
    ctx.fill();
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(bx, y + h - 22, 17, 3);
    ctx.strokeRect(bx, y + h - 10, 17, 3);
  });

  drawBuildingBadge(ctx, 'GUDANG REMPAH & LADA', cx, y - 14, '#d97706');
}

/** 6. Markas Gua Selarong (Karst Rock Cave Outpost) */
export function renderSelarongCave(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 6, w / 2 + 14, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(x - 10, y + h);
  ctx.lineTo(x + 10, y + 20);
  ctx.lineTo(x + w * 0.4, y);
  ctx.lineTo(x + w * 0.8, y + 10);
  ctx.lineTo(x + w + 14, y + h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 40);
  ctx.lineTo(x + 60, y + 20);
  ctx.lineTo(x + 90, y + 50);
  ctx.fill();

  ctx.fillStyle = '#15803d';
  ctx.fillRect(x + 18, y + 24, 24, 6);
  ctx.fillRect(x + w - 48, y + 36, 30, 6);

  const caveW = w * 0.55;
  const caveH = h * 0.65;
  const caveX = x + (w - caveW) / 2;
  const caveY = y + h - caveH;

  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.ellipse(caveX + caveW / 2, caveY + caveH - 10, caveW / 2, caveH * 0.65, 0, Math.PI, 0);
  ctx.fill();

  const fireX = caveX + caveW / 2;
  const fireY = caveY + caveH - 12;
  const campGlow = ctx.createRadialGradient(fireX, fireY, 2, fireX, fireY, 32);
  campGlow.addColorStop(0, 'rgba(249, 115, 22, 0.9)');
  campGlow.addColorStop(0.5, 'rgba(239, 68, 68, 0.4)');
  campGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = campGlow;
  ctx.beginPath();
  ctx.arc(fireX, fireY, 32, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(fireX, fireY - 4, 5 + Math.sin(animTimer * 10) * 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + h - 34);
  ctx.lineTo(x + 44, y + h);
  ctx.moveTo(x + 44, y + h - 34);
  ctx.lineTo(x + 16, y + h);
  ctx.stroke();

  drawBuildingBadge(ctx, 'MARKAS GUA SELARONG', x + w / 2, y + 4, '#f97316');
}

/** 7. Tenda Komando Diponegoro (Authentic Javanese Royal Ridge Pavilion Marquee Tent) */
export function renderMilitaryTent(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tension guy ropes & wooden pegs on flanks
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 10, y + 52);
  ctx.lineTo(x - 16, y + h - 4);
  ctx.moveTo(x + w - 10, y + 52);
  ctx.lineTo(x + w + 16, y + h - 4);
  ctx.stroke();

  // Vertical tent wall canvas skirt
  const eaveY = y + 52;
  ctx.fillStyle = '#064e3b';
  ctx.fillRect(x + 4, eaveY, w - 8, h - 52);
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 4, eaveY, w - 8, h - 52);

  // Sloped Ridge Marquee Canopy Roof
  const tentGrad = ctx.createLinearGradient(x, y + 8, x, eaveY);
  tentGrad.addColorStop(0, '#15803d');
  tentGrad.addColorStop(0.55, '#166534');
  tentGrad.addColorStop(1, '#14532d');
  ctx.fillStyle = tentGrad;
  ctx.beginPath();
  ctx.moveTo(x + 36, y + 8);
  ctx.lineTo(x + w - 36, y + 8);
  ctx.lineTo(x + w + 10, eaveY + 4);
  ctx.lineTo(x - 10, eaveY + 4);
  ctx.closePath();
  ctx.fill();

  // Scalloped Golden Valance Edge along eave
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x - 10, eaveY + 2, w + 20, 4);

  // Twin Royal Brass Pole Finials along ridge
  [x + 36, x + w - 36].forEach((px) => {
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(px, y - 8);
    ctx.lineTo(px + 4, y + 8);
    ctx.lineTo(px - 4, y + 8);
    ctx.closePath();
    ctx.fill();
  });

  // Open Draped Front Entrance Flap
  const flapW = 62;
  const flapH = 66;
  const flapX = cx - flapW / 2;
  const flapY = y + h - flapH;
  ctx.fillStyle = '#022c22';
  ctx.fillRect(flapX, flapY, flapW, flapH);

  // Tied-back emerald curtains flanking entrance
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.moveTo(flapX, flapY);
  ctx.lineTo(flapX + 18, flapY);
  ctx.quadraticCurveTo(flapX + 6, flapY + flapH / 2, flapX, flapY + flapH);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(flapX + flapW, flapY);
  ctx.lineTo(flapX + flapW - 18, flapY);
  ctx.quadraticCurveTo(flapX + flapW - 6, flapY + flapH / 2, flapX + flapW, flapY + flapH);
  ctx.closePath();
  ctx.fill();

  // Red War Map Table & Glowing Lantern inside
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(cx - 16, flapY + 28, 32, 12);
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(cx, flapY + 22, 4, 0, Math.PI * 2);
  ctx.fill();

  drawBuildingBadge(ctx, 'TENDA KOMANDO DIPONEGORO', cx, y - 10, '#22c55e');
}

/** 8. Pos Mandor / Menara Pengintai Bukit (Differentiated by tile.id) */
export function renderWoodenShack(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { id, x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  if (id === 't3_watchtower') {
    // Tall Elevated Wooden Hill Watchtower (Menara Pengintai Bukit)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(cx, y + h + 6, w / 2 + 12, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    const deckY = y + h * 0.46;
    const cabinY = y + 26;

    // 4 Timber Stilts & Cross-Braces
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x + 12, deckY, 8, y + h - deckY);
    ctx.fillRect(x + w - 20, deckY, 8, y + h - deckY);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 16, deckY + 6);
    ctx.lineTo(x + w - 16, y + h - 6);
    ctx.moveTo(x + w - 16, deckY + 6);
    ctx.lineTo(x + 16, y + h - 6);
    ctx.stroke();

    // Base stone step pad & wooden ladder to deck
    ctx.fillStyle = '#475569';
    ctx.fillRect(cx - 18, y + h - 8, 36, 8);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(cx - 10, deckY, 3, h - (deckY - y));
    ctx.fillRect(cx + 7, deckY, 3, h - (deckY - y));
    for (let ry = deckY + 8; ry < y + h - 4; ry += 10) {
      ctx.fillRect(cx - 10, ry, 20, 2.5);
    }

    // Elevated Observation Deck & Timber Balustrade
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 2, deckY - 6, w - 4, 8);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4, deckY - 16, w - 8, 10);

    // Lookout Guard Cabin
    ctx.fillStyle = '#5c280b';
    ctx.fillRect(x + 12, cabinY, w - 24, deckY - cabinY - 6);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(cx - 14, cabinY + 8, 28, 16);
    ctx.strokeStyle = '#451a03';
    ctx.strokeRect(cx - 14, cabinY + 8, 28, 16);

    // Steep Pyramidal Thatch Lookout Roof
    ctx.fillStyle = '#713f12';
    ctx.beginPath();
    ctx.moveTo(cx, y - 14);
    ctx.lineTo(x + w + 8, cabinY + 4);
    ctx.lineTo(x - 8, cabinY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Signal Pennant Pole on Peak
    const wave = Math.sin(animTimer * 5) * 2.5;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, y - 14);
    ctx.lineTo(cx, y - 34);
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(cx, y - 34, 18, 5 + wave * 0.4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx, y - 29 + wave * 0.4, 18, 5);

    drawBuildingBadge(ctx, tile.name ? tile.name.toUpperCase() : 'POS PENGINTAI BUKIT', cx, y - 38, '#f59e0b');
    return;
  }

  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 6, w / 2 + 8, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Low river-stone plinth
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x + 4, y + h - 8, w - 8, 8);

  // Woven Gedek Bamboo Walls
  const wallY = y + 32;
  const wallH = h - 40;
  ctx.fillStyle = '#a16207';
  ctx.fillRect(x + 8, wallY, w - 16, wallH);

  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1;
  for (let wx = x + 12; wx < x + w - 12; wx += 12) {
    ctx.beginPath();
    ctx.moveTo(wx, wallY);
    ctx.lineTo(wx + 10, wallY + wallH);
    ctx.moveTo(wx + 10, wallY);
    ctx.lineTo(wx, wallY + wallH);
    ctx.stroke();
  }

  // Pitched Kampung Rumbia Thatch Roof (Atap Kampung)
  ctx.fillStyle = '#713f12';
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 4);
  ctx.lineTo(x + w - 14, y + 4);
  ctx.lineTo(x + w + 10, wallY + 4);
  ctx.lineTo(x - 10, wallY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Bamboo Thatch Ridge Texture
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.35)';
  ctx.lineWidth = 1.2;
  for (let rx = x + 16; rx < x + w - 14; rx += 10) {
    ctx.beginPath();
    ctx.moveTo(rx, y + 5);
    ctx.lineTo(rx - 4, wallY + 3);
    ctx.stroke();
  }

  // Wooden Door & Lattice Window
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx - 12, wallY + 12, 24, wallH - 12);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x + 14, wallY + 12, 16, 16);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 14, wallY + 12, 16, 16);

  // Hanging Kentongan bamboo slit drum on porch post
  ctx.fillStyle = '#ca8a04';
  ctx.fillRect(x + w - 22, wallY + 12, 5, 16);
  ctx.fillStyle = '#9a3412';
  ctx.beginPath();
  ctx.ellipse(x + w - 16, y + h - 8, 7, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  drawBuildingBadge(ctx, tile.name ? tile.name.toUpperCase() : 'RUMAH PENDUDUK DESA', cx, y - 6, '#ca8a04');
}

/** 9. Gedung STOVIA (Authentic Museum Kebangkitan Nasional: Long White Indische Colonnade + Red Terracotta Limasan Roof + Central Neoclassical Pediment) */
export function renderColonialSchool(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 16, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Broad Red Terracotta Hipped Roof (Atap Limasan Genteng Merah STOVIA)
  const roofTopY = y + 4;
  const eaveY = y + 46;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 28, roofTopY);
      ctx.lineTo(x + w - 28, roofTopY);
      ctx.lineTo(x + w + 12, eaveY);
      ctx.lineTo(x - 12, eaveY);
      ctx.closePath();
    },
    roofTopY,
    eaveY,
    x + 28,
    x + w - 28,
    x - 12,
    x + w + 12,
    { top: '#b91c1c', mid: '#991b1b', bot: '#7f1d1d', ridge: '#fecaca' }
  );

  // 2. White Neoclassical Indische Main Facade + Terracotta Plinth
  const facadeY = eaveY;
  const facadeH = h - 46;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x, facadeY, w, facadeH);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x, y + h - 10, w, 10);

  // Arched Colonnade Galeri Bays on Left & Right Wings
  const wingCols = [x + 18, x + 52, x + 86, x + w - 86, x + w - 52, x + w - 18];
  wingCols.forEach((colX) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(colX - 4, facadeY, 8, facadeH - 10);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.strokeRect(colX - 4, facadeY, 8, facadeH - 10);
  });

  // Recessed Arched Windows behind Left & Right Wings
  drawKrepyakWindow(ctx, x + 27, facadeY + 22, 18, 36, { arched: true });
  drawKrepyakWindow(ctx, x + 61, facadeY + 22, 18, 36, { arched: true });
  drawKrepyakWindow(ctx, x + w - 79, facadeY + 22, 18, 36, { arched: true });
  drawKrepyakWindow(ctx, x + w - 45, facadeY + 22, 18, 36, { arched: true });

  // 3. Central Projecting Neoclassical Portico & Triangular Pediment (Pintu Utama STOVIA)
  const portW = w * 0.34;
  const portX = cx - portW / 2;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(portX, facadeY - 4, portW, facadeH + 4);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(portX, facadeY - 4, portW, facadeH + 4);

  // Triangular Pediment crowning center portico
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(portX - 8, facadeY - 4);
  ctx.lineTo(cx, y - 6);
  ctx.lineTo(portX + portW + 8, facadeY - 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Clock / Medical Emblem in Pediment
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, facadeY - 16, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 4 Tuscan Columns on Central Portico
  for (let c = 0; c < 4; c++) {
    const px = portX + 8 + c * ((portW - 16) / 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px - 3.5, facadeY, 7, facadeH - 10);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.strokeRect(px - 3.5, facadeY, 7, facadeH - 10);
  }

  // Grand Arched Double Door & Wide Stone Steps
  const doorW = 36;
  const doorH = 50;
  const doorX = cx - doorW / 2;
  const doorY = y + h - doorH - 8;
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [16, 16, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(cx, doorY + 14, 12, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(doorX - 6, y + h - 8, doorW + 12, 8);

  drawBuildingBadge(ctx, 'GEDUNG STOVIA (SEKOLAH DOKTER JAWA)', cx, y - 12, '#7c3aed');
}

/** 10. Gedung Kramat 106 - Museum Sumpah Pemuda (Authentic Wide White Indische Veranda Mansion) */
export function renderHistoricHouse(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 16, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Steep Terracotta Limasan Hipped Roof (Iconic high-pitched Indische roof)
  const roofTopY = y - 6;
  const eaveY = y + 48;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 34, roofTopY);
      ctx.lineTo(x + w - 34, roofTopY);
      ctx.lineTo(x + w + 16, eaveY);
      ctx.lineTo(x - 16, eaveY);
      ctx.closePath();
    },
    roofTopY,
    eaveY,
    x + 34,
    x + w - 34,
    x - 16,
    x + w + 16
  );

  // White Fascia Board (Lisplang Kolonial)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 16, eaveY - 3, w + 32, 4);

  // 2. Whitewashed Indische Front Veranda Body
  const verY = eaveY + 1;
  const verH = h - 49;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x, verY, w, verH);

  // Terracotta Tiled Porch Floor & Front Steps
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(x - 6, y + h - 16, w + 12, 16);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(cx - 32, y + h - 12, 64, 12);

  // Symmetric Tall Louvered Windows Behind Veranda
  [x + 34, x + 84, x + w - 108, x + w - 58].forEach((wx) => {
    drawKrepyakWindow(ctx, wx, verY + 18, 24, 42, { arched: true, shutterColor: '#14532d' });
  });

  // Classic Central Double French Doors with Stained-Glass Fanlight
  const doorW = 46;
  const doorH = 58;
  const doorX = cx - doorW / 2;
  const doorY = y + h - doorH - 14;
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [20, 20, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(cx, doorY + 16, 16, Math.PI, 0);
  ctx.fill();

  // 6 White Doric Veranda Columns
  const pillarCount = 6;
  const pSpacing = (w - 28) / (pillarCount - 1);
  for (let p = 0; p < pillarCount; p++) {
    const px = x + 14 + p * pSpacing;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px - 4.5, verY, 9, verH - 12);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.strokeRect(px - 4.5, verY, 9, verH - 12);
    // Column base & capital
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(px - 6, verY, 12, 4);
    ctx.fillRect(px - 6, y + h - 18, 12, 4);
  }

  // Ceremonial Red-White Bunting on Veranda Balustrade (left & right of center steps)
  const balY = y + h - 26;
  [
    [x + 12, cx - 40],
    [cx + 40, x + w - 12]
  ].forEach(([bx1, bx2]) => {
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(bx1, balY, bx2 - bx1, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx1, balY + 5, bx2 - bx1, 5);
  });

  // Potted Palms Flanking Front Steps
  [cx - 46, cx + 34].forEach((plantX) => {
    ctx.fillStyle = '#9a3412';
    ctx.beginPath();
    ctx.roundRect(plantX, y + h - 14, 12, 12, 2);
    ctx.fill();
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(plantX + 6, y + h - 18, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  drawBuildingBadge(ctx, 'GEDUNG KRAMAT 106 (SUMPAH PEMUDA)', cx, roofTopY - 8, '#eab308');
}

/** 11. Kediaman Laksamana Maeda (Authentic Museum Perumusan Naskah Proklamasi — 2-Story 1920s Art-Deco / Nieuwe Bouwen Villa) */
export function renderColonialMansion(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 16, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Upper-Story Steep Red Terracotta Hipped Roof
  const roofTopY = y - 16;
  const upperY = y + 20;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 42, roofTopY);
      ctx.lineTo(x + w - 42, roofTopY);
      ctx.lineTo(x + w - 8, upperY + 4);
      ctx.lineTo(x + 8, upperY + 4);
      ctx.closePath();
    },
    roofTopY,
    upperY + 4,
    x + 42,
    x + w - 42,
    x + 8,
    x + w - 8
  );

  // 2. Two-Story Cream Stucco Art-Deco Body (Jl. Imam Bonjol No. 1)
  const bodyH = h - 20;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(x + 4, upperY, w - 8, bodyH, 3);
  ctx.fill();

  // Dark basalt stone base plinth
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 4, y + h - 14, w - 8, 14);

  // Signature Horizontal Art-Deco Concrete Sunshade Canopies (Luifel) between floors!
  const midFloorY = upperY + 58;
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x - 6, midFloorY, w + 12, 7);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x - 4, midFloorY + 7, w + 8, 3);

  // Upper Floor Multi-Pane Steel/Wood Windows
  const winXs = [x + 24, x + 74, x + w - 110, x + w - 60];
  winXs.forEach((wx) => {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(wx, upperY + 14, 34, 34);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(wx + 2, upperY + 16, 30, 30);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(wx + 17, upperY + 16);
    ctx.lineTo(wx + 17, upperY + 46);
    ctx.moveTo(wx + 2, upperY + 31);
    ctx.lineTo(wx + 32, upperY + 31);
    ctx.stroke();
  });

  // Iconic Vertical Stepped Art-Deco Stairwell Fin / Tower Rib in Center-Upper Facade
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(cx - 26, upperY - 6, 52, 64);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - 26, upperY - 6, 52, 64);
  // Vertical Art-Deco stained-glass stairwell window
  ctx.fillStyle = '#fde047';
  ctx.fillRect(cx - 10, upperY + 6, 20, 44);
  ctx.strokeStyle = '#1e293b';
  ctx.strokeRect(cx - 10, upperY + 6, 20, 44);

  // Ground-Floor Drafting Room Bay Windows (glowing warm midnight yellow)
  [x + 20, x + w - 82].forEach((bx) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(bx, midFloorY + 16, 62, 50);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(bx + 3, midFloorY + 19, 56, 44);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    for (let mx = bx + 21; mx < bx + 55; mx += 18) {
      ctx.beginPath();
      ctx.moveTo(mx, midFloorY + 19);
      ctx.lineTo(mx, midFloorY + 63);
      ctx.stroke();
    }
  });

  // 3. Projecting Covered Porte-Cochère Entrance Canopy (Serambi Mobil Tamu)
  const portW = 92;
  const portX = cx - portW / 2;
  const portY = midFloorY + 12;
  const portH = y + h - portY;

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(portX - 10, portY, portW + 20, 10);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(portX - 8, portY + 10, portW + 16, 3);
  // Square Porte-Cochère Pillars
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(portX - 4, portY + 12, 10, portH - 12);
  ctx.fillRect(portX + portW - 6, portY + 12, 10, portH - 12);
  ctx.strokeStyle = '#94a3b8';
  ctx.strokeRect(portX - 4, portY + 12, 10, portH - 12);
  ctx.strokeRect(portX + portW - 6, portY + 12, 10, portH - 12);

  // Recessed Main Double Door
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(cx - 20, y + h - 54, 40, 54);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(cx - 18, y + h - 52, 36, 10);

  drawBuildingBadge(ctx, 'KEDIAMAN LAKSAMANA MAEDA', cx, roofTopY - 8, '#f59e0b');
}

/** 12. Rumah Pegangsaan Timur 56 (Authentic Rumah Proklamasi — White Indische Veranda Pavilion) */
export function renderHistoricVeranda(ctx: CanvasRenderingContext2D, tile: TileObject, _animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 18, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Iconic Steep Dark-Terracotta Limasan Roof Sloping into Front Serambi
  const roofTopY = y - 6;
  const eaveY = y + 58;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 36, roofTopY);
      ctx.lineTo(x + w - 36, roofTopY);
      ctx.lineTo(x + w + 18, eaveY);
      ctx.lineTo(x - 18, eaveY);
      ctx.closePath();
    },
    roofTopY,
    eaveY,
    x + 36,
    x + w - 36,
    x - 18,
    x + w + 18,
    { top: '#9a3412', mid: '#7c2d12', bot: '#581c0c', ridge: '#fed7aa' }
  );

  // White Fascia Rim
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 18, eaveY - 3, w + 36, 4);

  // 2. White Indische Pavilion Walls & Deep Shaded Veranda
  const verY = eaveY + 1;
  const verH = h - 59;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, verY, w, verH);

  // Subtle depth shadow under veranda eaves
  const eavesShadow = ctx.createLinearGradient(0, verY, 0, verY + 28);
  eavesShadow.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
  eavesShadow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = eavesShadow;
  ctx.fillRect(x, verY, w, 28);

  // Wide Concrete Terrace Plinth & Broad Central Steps
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x - 8, y + h - 20, w + 16, 20);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(cx - 44, y + h - 14, 88, 14);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(cx - 44, y + h - 6, 88, 3);

  // Flanking Green Krepyak Shuttered French Windows
  [x + 28, x + 76, x + w - 102, x + w - 54].forEach((wx) => {
    drawKrepyakWindow(ctx, wx, verY + 26, 24, 52, { shutterColor: '#14532d', glassColor: '#fef9c3' });
  });

  // Grand Central Double Entrance Doors
  const doorW = 48;
  const doorH = 74;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(cx - doorW / 2, y + h - doorH - 18, doorW, doorH);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(cx - doorW / 2 + 4, y + h - doorH - 14, doorW - 8, 14);

  // Iconic Paired White Square Porch Columns of Pegangsaan Timur 56
  const pairXs = [x + 16, x + w * 0.34, x + w * 0.66, x + w - 16];
  pairXs.forEach((px) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px - 6, verY, 5, verH - 18);
    ctx.fillRect(px + 1, verY, 5, verH - 18);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(px - 6, verY, 5, verH - 18);
    ctx.strokeRect(px + 1, verY, 5, verH - 18);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(px - 8, y + h - 22, 16, 4);
  });

  // Simple Historic Microphone Table right in front of the center steps
  const podX = cx;
  const podY = y + h - 16;
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(podX - 16, podY - 22, 32, 22, 3);
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(podX, podY - 22);
  ctx.lineTo(podX, podY - 38);
  ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(podX - 5, podY - 40, 3.8, 0, Math.PI * 2);
  ctx.arc(podX + 5, podY - 40, 3.8, 0, Math.PI * 2);
  ctx.fill();

  drawBuildingBadge(ctx, 'PEGANGSAAN TIMUR 56 (RUMAH PROKLAMASI)', cx, roofTopY - 8, '#dc2626');
}

/** 13. Hotel Yamato Surabaya (Authentic Hotel Majapahit — Red-Tiled Colonial Wings + Arched Arcade + Central Crown Tower & Torn Flag) */
export function renderYamatoHotel(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 18, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Flanking Symmetrical Colonial Hotel Wings with Terracotta Hipped Roofs
  const wingRoofTop = y + 18;
  const wingEaveY = y + 52;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 18, wingRoofTop);
      ctx.lineTo(x + w - 18, wingRoofTop);
      ctx.lineTo(x + w + 10, wingEaveY);
      ctx.lineTo(x - 10, wingEaveY);
      ctx.closePath();
    },
    wingRoofTop,
    wingEaveY,
    x + 18,
    x + w - 18,
    x - 10,
    x + w + 10
  );

  // Cream/White Stucco Wing Walls
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x, wingEaveY, w, h - 52);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, wingEaveY, w, h - 52);

  // Arched Veranda Arcade Windows on Wings
  const wingWinXs = [x + 22, x + 64, x + w - 92, x + w - 50];
  wingWinXs.forEach((wx) => {
    drawKrepyakWindow(ctx, wx, wingEaveY + 26, 26, 44, { arched: true, shutterColor: '#1e293b' });
  });

  // 2. Iconic Central Elevated Art-Deco Tower & Stepped Crown Pediment
  const towerW = w * 0.34;
  const towerX = cx - towerW / 2;
  const towerTopY = y - 14;

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(towerX, y + h);
  ctx.lineTo(towerX, y + 6);
  ctx.lineTo(towerX + 16, y + 6);
  ctx.lineTo(towerX + 16, towerTopY);
  ctx.lineTo(cx, towerTopY - 12);
  ctx.lineTo(towerX + towerW - 16, towerTopY);
  ctx.lineTo(towerX + towerW - 16, y + 6);
  ctx.lineTo(towerX + towerW, y + 6);
  ctx.lineTo(towerX + towerW, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ornate Central Tower Arch Window & Upper Balcony Terrace
  drawKrepyakWindow(ctx, cx - 16, y + 10, 32, 38, { arched: true, shutterColor: '#1e293b' });

  const balY = y + 58;
  ctx.fillStyle = '#334155';
  ctx.fillRect(towerX - 8, balY, towerW + 16, 16);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(towerX - 8, balY, towerW + 16, 16);

  // 3. Rooftop Central Flagpole Flying the Torn Sang Merah Putih
  const poleTopY = towerTopY - 48;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, towerTopY - 12);
  ctx.lineTo(cx, poleTopY);
  ctx.stroke();

  const flagWave = Math.sin(animTimer * 6) * 3.5;
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(cx, poleTopY, 32, 9 + flagWave);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx, poleTopY + 9 + flagWave, 32, 9);

  // 4. Grand Hotel Lobby Canopy & Red Entrance Carpet
  const lobbyW = 86;
  const lobbyH = 54;
  const lobbyX = cx - lobbyW / 2;
  const lobbyY = y + h - lobbyH;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(lobbyX, lobbyY, lobbyW, lobbyH);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(lobbyX - 8, lobbyY - 6, lobbyW + 16, 12);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HOTEL YAMATO', cx, lobbyY);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(lobbyX + 24, lobbyY + 14, 38, lobbyH - 14);

  drawBuildingBadge(ctx, 'HOTEL YAMATO (HOTEL ORANJE)', cx, towerTopY - 20, '#ea580c');
}

/** 14. Studio Radio Pemberontakan Bung Tomo (Authentic Jl. Mawar No. 4 Surabaya Colonial House + Radio Tower & Sandbags) */
export function renderBrickBuilding(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const cx = x + w / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 8, w / 2 + 16, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Steep Terracotta Clay-Tile Hipped Roof (Jl. Mawar 4 1930s Indische Villa)
  const roofTopY = y;
  const eaveY = y + 48;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + 30, roofTopY);
      ctx.lineTo(x + w - 30, roofTopY);
      ctx.lineTo(x + w + 14, eaveY);
      ctx.lineTo(x - 14, eaveY);
      ctx.closePath();
    },
    roofTopY,
    eaveY,
    x + 30,
    x + w - 30,
    x - 14,
    x + w + 14
  );

  // Cream Stucco Walls with Red-Brick Trasram Lower Wainscot
  const wallY = eaveY;
  const wallH = h - 48;
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(x, wallY, w, wallH);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(x, y + h - 30, w, 30);

  // Krepyak Shuttered Windows glowing warm inside
  [x + 28, x + w - 58].forEach((wx) => {
    drawKrepyakWindow(ctx, wx, wallY + 26, 28, 42, { shutterColor: '#14532d', glassColor: '#fde047' });
  });

  // 2. Wartime Steel Lattice Radio Mast mounted beside roof ridge
  const towerX = x + w - 58;
  const towerTopY = y - 52;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(towerX - 12, roofTopY + 12);
  ctx.lineTo(towerX, towerTopY);
  ctx.lineTo(towerX + 12, roofTopY + 12);
  ctx.stroke();
  for (let sy = roofTopY + 8; sy > towerTopY; sy -= 11) {
    ctx.beginPath();
    ctx.moveTo(towerX - 7, sy);
    ctx.lineTo(towerX + 7, sy);
    ctx.stroke();
  }
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(towerX, towerTopY, 4, 0, Math.PI * 2);
  ctx.fill();

  for (let r = 0; r < 2; r++) {
    const waveRadius = ((animTimer * 40 + r * 20) % 45) + 6;
    const waveAlpha = Math.max(0, 0.9 - waveRadius / 45);
    ctx.strokeStyle = `rgba(251, 191, 36, ${waveAlpha})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(towerX, towerTopY, waveRadius, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.stroke();
  }

  // 3. Projecting Front Porch Gable & Columns
  const porchW = 76;
  const porchX = cx - porchW / 2;
  ctx.fillStyle = '#7c2d12';
  ctx.beginPath();
  ctx.moveTo(porchX - 8, wallY + 24);
  ctx.lineTo(cx, wallY - 4);
  ctx.lineTo(porchX + porchW + 8, wallY + 24);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(porchX, wallY + 24, 8, wallH - 24);
  ctx.fillRect(porchX + porchW - 8, wallY + 24, 8, wallH - 24);

  // Wooden Studio Door
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx - 19, y + h - 54, 38, 54);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(cx - 14, y + h - 48, 28, 12);

  // Wartime Sandbag Perimeter Bags on left & right of porch
  [x + 12, x + w - 48].forEach((sx) => {
    ctx.fillStyle = '#78716c';
    ctx.beginPath();
    ctx.roundRect(sx, y + h - 12, 18, 9, 3);
    ctx.roundRect(sx + 16, y + h - 12, 18, 9, 3);
    ctx.roundRect(sx + 8, y + h - 20, 18, 9, 3);
    ctx.fill();
  });

  // Vintage Radio Sign Plaque over Porch
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.roundRect(cx - 42, wallY + 8, 84, 15, 4);
  ctx.fill();
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#fed7aa';
  ctx.font = 'bold 8.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RADIO PEMBERONTAKAN', cx, wallY + 15.5);

  drawBuildingBadge(ctx, 'STUDIO RADIO JL. MAWAR 4', cx, roofTopY - 12, '#f97316');
}

/** 15. Monumen Tugu Pahlawan (Surabaya Heroes Monument) */
export function renderHeroesMonument(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Base Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 8, w / 2 + 10, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layered Octagonal Base Pedestal
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(x - 8, y + h - 24, w + 16, 24, 4);
  ctx.fill();
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.roundRect(x, y + h - 38, w, 16, 4);
  ctx.fill();

  // Fluted Tapering Obelisk Spire
  const obeliskTopY = y - 10;
  const obeliskGrad = ctx.createLinearGradient(x, y, x + w, y);
  obeliskGrad.addColorStop(0, '#cbd5e1');
  obeliskGrad.addColorStop(0.5, '#f8fafc');
  obeliskGrad.addColorStop(1, '#94a3b8');
  ctx.fillStyle = obeliskGrad;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + h - 38);
  ctx.lineTo(x + w / 2 - 4, obeliskTopY);
  ctx.lineTo(x + w / 2 + 4, obeliskTopY);
  ctx.lineTo(x + w - 4, y + h - 38);
  ctx.closePath();
  ctx.fill();

  // Flute relief grooves
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, obeliskTopY);
  ctx.lineTo(x + w / 2, y + h - 38);
  ctx.stroke();

  // Golden Flame of Freedom at Top
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(x + w / 2, obeliskTopY - 4, 6 + Math.sin(animTimer * 5) * 1.5, 0, Math.PI * 2);
  ctx.fill();

  drawBuildingBadge(ctx, 'MONUMEN TUGU PAHLAWAN', x + w / 2, y - 18, '#fbbf24');
}

/** 16. Tiang Bendera Bambu Proklamasi (Historic Bamboo Flagpole) */
export function renderBambooFlagpole(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Base
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x + w / 2 - 8, y + h - 10, 16, 10);

  // Bamboo Stalk
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + h);
  ctx.lineTo(x + w / 2, y);
  ctx.stroke();

  // Bamboo Node rings
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 2;
  for (let by = y + 15; by < y + h - 10; by += 20) {
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 4, by);
    ctx.lineTo(x + w / 2 + 4, by);
    ctx.stroke();
  }

  // Fluttering Sang Saka Merah Putih Flag
  const flagWave = Math.sin(animTimer * 5) * 3;
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x + w / 2, y + 4, 34, 11 + flagWave);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + w / 2, y + 15 + flagWave, 34, 11);
}

/** 17. Kapal Layar Galleon Eropa (16th Century Galleon) */
export function renderEuropeanGalleon(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Hull Shadow in Water
  ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h - 10, w / 2 + 10, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wooden Hull with High Sterncastle
  const hullY = y + 36;
  const hullH = h - 36;
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.moveTo(x, hullY + 14);
  ctx.lineTo(x + 20, hullY + hullH);
  ctx.lineTo(x + w - 20, hullY + hullH);
  ctx.lineTo(x + w, hullY);
  ctx.closePath();
  ctx.fill();

  // Gunports (Cannon ports)
  ctx.fillStyle = '#020617';
  for (let gx = x + 35; gx < x + w - 35; gx += 30) {
    ctx.fillRect(gx, hullY + 22, 10, 10);
    // Brass Cannon barrel
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(gx + 2, hullY + 25, 12, 4);
    ctx.fillStyle = '#020617';
  }

  // 3 Towering Masts & Billowing Sails
  const masts = [x + w * 0.25, x + w * 0.52, x + w * 0.78];
  masts.forEach((mx, idx) => {
    // Mast Pole
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(mx, hullY + 10);
    ctx.lineTo(mx, y - 35 + idx * 8);
    ctx.stroke();

    // Billowing Canvas Sails
    const sailWave = Math.sin(animTimer * 4 + idx) * 4;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
    ctx.beginPath();
    ctx.moveTo(mx - 24, y - 25 + idx * 8);
    ctx.quadraticCurveTo(mx + sailWave, y - 10 + idx * 8, mx + 24, y - 25 + idx * 8);
    ctx.lineTo(mx + 20, y + 10);
    ctx.quadraticCurveTo(mx + sailWave, y + 22, mx - 20, y + 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  });

  drawBuildingBadge(ctx, 'KAPAL DAGANG EROPA (GALLEON)', x + w / 2, y - 42, '#0284c7');
}

/** 18. Perahu Jung Nusantara (Traditional Trading Jung) */
export function renderJungBoat(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Shadow
  ctx.fillStyle = 'rgba(2, 6, 23, 0.4)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h - 8, w / 2 + 8, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Carved Teak Hull with Raised Prow
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.moveTo(x, y + 10);
  ctx.quadraticCurveTo(x + w / 2, y + h + 4, x + w, y + 10);
  ctx.lineTo(x + w - 10, y + 24);
  ctx.quadraticCurveTo(x + w / 2, y + h + 10, x + 10, y + 24);
  ctx.closePath();
  ctx.fill();

  // Dual Tanja Battened Sails
  const sailWave = Math.sin(animTimer * 4) * 3;
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 18, y - 24);
  ctx.lineTo(x + w / 2 + 22, y - 28);
  ctx.lineTo(x + w / 2 + 16, y + 10);
  ctx.lineTo(x + w / 2 - 24, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  drawBuildingBadge(ctx, 'JUNG NUSANTARA', x + w / 2, y - 32, '#f59e0b');
}

/** 19. Dermaga Kayu & Pelabuhan (Wooden Dock Pier) */
export function renderWoodDock(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Deck Planks
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.fill();

  // Horizontal Planks
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  for (let py = y + 10; py < y + h; py += 12) {
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }

  // Mooring Posts (Bollards with ropes)
  [x + 16, x + w - 16].forEach((px) => {
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.roundRect(px - 5, y + 4, 10, 16, 2);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(px, y + 6, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

/** 20. Barikade Karung Pasir & Bambu Runcing (Sandbag Barricade) */
export function renderSandbagWall(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Layered Burlap Sandbags
  const bagW = 28;
  const bagH = 14;
  const rows = Math.floor(h / bagH) + 1;
  const cols = Math.floor(w / bagW) + 1;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (bagW / 2);
    for (let c = 0; c < cols; c++) {
      const bx = x + c * bagW - offset;
      const by = y + r * (bagH - 2);
      ctx.fillStyle = (r + c) % 2 === 0 ? '#78716c' : '#57534e';
      ctx.beginPath();
      ctx.roundRect(bx, by, bagW - 2, bagH, 4);
      ctx.fill();
    }
  }

  // Sharp Bamboo Spikes (Bambu Runcing)
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 3;
  for (let sx = x + 10; sx < x + w - 10; sx += 24) {
    ctx.beginPath();
    ctx.moveTo(sx, y + h);
    ctx.lineTo(sx + 8, y - 8);
    ctx.stroke();
  }
}

/** 21. Sugarcane Field / Perkebunan Tebu Cultuurstelsel */
export function renderSugarcaneField(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;

  // Earth plot
  ctx.fillStyle = '#3f6212';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();

  // Dense sugarcane stalks waving
  const cols = 7;
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sx = x + 14 + c * ((w - 28) / (cols - 1));
      const sy = y + 16 + r * ((h - 32) / (rows - 1));
      const sway = Math.sin(animTimer * 3 + c) * 3;

      ctx.strokeStyle = '#65a30d';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy + 16);
      ctx.lineTo(sx + sway, sy - 8);
      ctx.stroke();

      ctx.fillStyle = '#84cc16';
      ctx.beginPath();
      ctx.arc(sx + sway, sy - 8, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** 22. Pohon Beringin & Palem Tropis (Banyan & Palm Trees) */
export function renderTreeObject(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h, spriteType } = tile;

  if (spriteType === 'oil_palm') {
    renderOilPalm(ctx, tile, animTimer);
    return;
  }

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 2, w / 2 + 6, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Trunk
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(x + w / 2 - 8, y + h / 2, 16, h / 2, 3);
  ctx.fill();

  const isPalm = spriteType === 'palm_tree';
  if (isPalm) {
    // Palm Fronds
    const fronds = 6;
    for (let f = 0; f < fronds; f++) {
      const angle = (f * Math.PI * 2) / fronds + Math.sin(animTimer * 2) * 0.05;
      const fx = x + w / 2 + Math.cos(angle) * (w / 2);
      const fy = y + h / 3 + Math.sin(angle) * (w / 3);

      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + h / 3);
      ctx.quadraticCurveTo(fx, fy - 10, fx, fy);
      ctx.stroke();
    }
  } else {
    // Multi-layered Lush Banyan Canopy
    const layers = [
      { col: '#14532d', r: w * 0.48, dx: 0, dy: 0 },
      { col: '#15803d', r: w * 0.42, dx: -6, dy: -6 },
      { col: '#16a34a', r: w * 0.36, dx: 6, dy: -10 }
    ];

    layers.forEach(({ col, r, dx, dy }) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x + w / 2 + dx, y + h / 2.8 + dy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

/** 23. Pohon Kelapa Sawit Nusantara (Elaeis Guineensis / Oil Palm) */
export function renderOilPalm(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { x, y, width: w, height: h } = tile;
  const centerX = x + w / 2;
  const baseY = y + h;
  const crownY = y + h * 0.38;

  // Ground Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.beginPath();
  ctx.ellipse(centerX, baseY + 4, w * 0.46, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Trunk with characteristic diamond-shaped petiole scars (pelepah sawit)
  const trunkW = Math.max(18, w * 0.18);
  const trunkH = baseY - crownY;

  // Trunk body
  const trunkGrad = ctx.createLinearGradient(centerX - trunkW / 2, crownY, centerX + trunkW / 2, crownY);
  trunkGrad.addColorStop(0, '#3e2723');
  trunkGrad.addColorStop(0.4, '#5d4037');
  trunkGrad.addColorStop(0.8, '#4e342e');
  trunkGrad.addColorStop(1, '#271c19');
  ctx.fillStyle = trunkGrad;
  ctx.beginPath();
  ctx.moveTo(centerX - trunkW * 0.42, crownY);
  ctx.lineTo(centerX + trunkW * 0.42, crownY);
  ctx.lineTo(centerX + trunkW * 0.55, baseY);
  ctx.lineTo(centerX - trunkW * 0.55, baseY);
  ctx.closePath();
  ctx.fill();

  // Diamond-patterned frond base scars
  ctx.strokeStyle = '#2d1b13';
  ctx.lineWidth = 1.6;
  const steps = 6;
  for (let s = 1; s <= steps; s++) {
    const py = crownY + (trunkH / (steps + 1)) * s;
    const currentW = trunkW * (0.42 + (0.13 * s) / steps);
    ctx.beginPath();
    ctx.moveTo(centerX - currentW, py);
    ctx.lineTo(centerX, py + 4);
    ctx.lineTo(centerX + currentW, py);
    ctx.stroke();

    // Small persistent petiole base stub
    ctx.fillStyle = '#1c1917';
    ctx.beginPath();
    ctx.arc(centerX, py + 3, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Ripe Oil Palm Fruit Bunches (Tandan Buah Sawit Merah Keemasan)
  const bunchOffsets = [
    { dx: -12, dy: 6, col: '#dc2626' },
    { dx: 10, dy: 8, col: '#ea580c' },
    { dx: -2, dy: 14, col: '#f59e0b' }
  ];

  for (const b of bunchOffsets) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(centerX + b.dx, crownY + b.dy + 4, 11, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dense cluster of oil palm berries
    ctx.fillStyle = b.col;
    ctx.beginPath();
    ctx.ellipse(centerX + b.dx, crownY + b.dy, 9, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Texture dots representing tight cluster fruits
    ctx.fillStyle = '#7c2d12';
    for (let i = -6; i <= 6; i += 4) {
      for (let j = -8; j <= 8; j += 4) {
        ctx.fillRect(centerX + b.dx + i, crownY + b.dy + j, 2, 2);
      }
    }
  }

  // 3. Sweeping Pinnate Palm Fronds (Pelepah Daun Sawit dengan Helai Hijau)
  const frondAngles = [
    -0.85, -0.6, -0.35, -0.1, 0.15, 0.4, 0.65, 0.9, 1.15, -1.1
  ];

  frondAngles.forEach((baseAngle, idx) => {
    ctx.save();
    const sway = Math.sin(animTimer * 1.8 + idx * 0.7) * 0.05;
    const angle = baseAngle * Math.PI * 0.55 + sway;
    const length = (w * 0.58) + (idx % 3) * 6;
    
    // Main spine (rib)
    const endX = centerX + Math.cos(angle) * length;
    const endY = crownY + Math.sin(angle) * (length * 0.65) + 10;
    const ctrlX = centerX + Math.cos(angle) * (length * 0.45);
    const ctrlY = crownY - 14 + Math.sin(angle) * (length * 0.2);

    ctx.strokeStyle = idx % 2 === 0 ? '#15803d' : '#166534';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(centerX, crownY);
    ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
    ctx.stroke();

    // Leaflets (sirip daun sawit) along the spine
    const pinnaeCount = 8;
    for (let p = 2; p <= pinnaeCount; p++) {
      const t = p / pinnaeCount;
      // Interpolate quadratic bezier
      const px = (1 - t) * (1 - t) * centerX + 2 * (1 - t) * t * ctrlX + t * t * endX;
      const py = (1 - t) * (1 - t) * crownY + 2 * (1 - t) * t * ctrlY + t * t * endY;

      // Leaflet pair left and right
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(angle + 1.2) * 10, py + Math.sin(angle + 1.2) * 10);
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(angle - 1.2) * 10, py + Math.sin(angle - 1.2) * 10);
      ctx.stroke();
    }
    ctx.restore();
  });

  // Young central spear leaf standing tall
  ctx.strokeStyle = '#86efac';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(centerX, crownY);
  ctx.lineTo(centerX + Math.sin(animTimer * 2) * 2, crownY - 26);
  ctx.stroke();
}

/** 24. Rumah Tradisional Nusantara (12 Distinct Houses — Each Building Has Its Own Authentic Exterior) */
export function renderTraditionalHouse(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number) {
  const { id, x, y, width: w, height: h, name } = tile;
  const cx = x + w / 2;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 6, w / 2 + 12, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  const flick = Math.sin(animTimer * 5 + x) * 0.14;
  const drawPorchLantern = (lx: number, ly: number, glowRgb = '251, 191, 36') => {
    ctx.fillStyle = '#451a03';
    ctx.fillRect(lx + 1, ly - 8, 2, 8);
    const lGrad = ctx.createRadialGradient(lx + 2, ly + 4, 2, lx + 2, ly + 4, 18);
    lGrad.addColorStop(0, `rgba(${glowRgb}, ${0.82 + flick})`);
    lGrad.addColorStop(1, `rgba(${glowRgb}, 0)`);
    ctx.fillStyle = lGrad;
    ctx.beginPath();
    ctx.arc(lx + 2, ly + 4, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(lx - 1, ly, 6, 7);
  };

  // --- 1. T1 HOUSE 2: RUMAH PANGERAN ANOM (Majapahit Nobleman Brick-Plinth Limasan & Gold Gebyok) ---
  if (id === 't1_house_2') {
    const plinthY = y + h - 22;
    const bodyY = y + h * 0.36;
    const bodyH = plinthY - bodyY;

    // Carved Trowulan red-brick batur plinth
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(x, plinthY + 8, w, 14);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x + 4, plinthY, w - 8, 12);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(cx - 22, plinthY - 2, 44, 24);

    // Dark carved teak gebyok with gold trim
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x + 10, bodyY, w - 20, bodyH);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 13, bodyY + 4, w - 26, bodyH - 6);

    // Ornate carved windows & gilded double door
    drawKrepyakWindow(ctx, x + 20, bodyY + 12, 18, 24, { shutterColor: '#7f1d1d', frameColor: '#fbbf24' });
    drawKrepyakWindow(ctx, x + w - 38, bodyY + 12, 18, 24, { shutterColor: '#7f1d1d', frameColor: '#fbbf24' });
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(cx - 15, bodyY + 8, 30, bodyH - 8);
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(cx - 15, bodyY + 8, 30, bodyH - 8);

    // Twin Majapahit royal red-gold banners beside porch
    [x + 6, x + w - 12].forEach((bx) => {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(bx, bodyY + 6, 6, 26);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(bx, bodyY + 28, 6, 4);
    });

    // Double-tiered Majapahit Tajug/Limasan roof
    const roofTopY = y - 6;
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.22, roofTopY + 18);
        ctx.lineTo(x + w * 0.78, roofTopY + 18);
        ctx.lineTo(x + w + 16, bodyY + 4);
        ctx.lineTo(x - 16, bodyY + 4);
        ctx.closePath();
      },
      roofTopY + 18,
      bodyY + 4,
      x + w * 0.22,
      x + w * 0.78,
      x - 16,
      x + w + 16,
      { top: '#b91c1c', mid: '#991b1b', bot: '#7f1d1d', ridge: '#fde68a' }
    );
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.36, roofTopY);
        ctx.lineTo(x + w * 0.64, roofTopY);
        ctx.lineTo(x + w * 0.78, roofTopY + 20);
        ctx.lineTo(x + w * 0.22, roofTopY + 20);
        ctx.closePath();
      },
      roofTopY,
      roofTopY + 20,
      x + w * 0.36,
      x + w * 0.64,
      x + w * 0.22,
      x + w * 0.78,
      { top: '#ea580c', mid: '#c2410c', bot: '#9a3412', ridge: '#fef08a' }
    );
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(cx - 18, roofTopY - 4, 36, 4);
    drawPorchLantern(cx + 20, bodyY + 14);
    drawBuildingBadge(ctx, name || 'Rumah Pangeran Anom', cx, roofTopY - 8, '#fbbf24');
    return;
  }

  // --- 2. T2 HOUSE 1: WISMA SYAHBANDAR BANTEN (Coastal Whitewashed Coral-Plaster Veranda) ---
  if (id === 't2_house_1') {
    const plinthY = y + h - 16;
    const wallY = y + 40;
    const wallH = plinthY - wallY;

    // Coral-stone base & harbor stone steps
    ctx.fillStyle = '#64748b';
    ctx.fillRect(x + 2, plinthY, w - 4, 16);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(cx - 20, plinthY + 2, 40, 14);

    // Whitewashed lime-plaster coastal walls with dark teak lower trim
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(x + 10, wallY, w - 20, wallH);
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(x + 10, plinthY - 14, w - 20, 14);

    // Sea-blue coastal louvered shutters & arched harbor door
    drawKrepyakWindow(ctx, x + 20, wallY + 12, 18, 24, { shutterColor: '#0369a1', frameColor: '#334155' });
    drawKrepyakWindow(ctx, x + w - 38, wallY + 12, 18, 24, { shutterColor: '#0369a1', frameColor: '#334155' });
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(cx - 14, wallY + 10, 28, wallH - 10, [14, 14, 0, 0]);
    ctx.fill();

    // Teak veranda posts
    [x + 10, x + w - 15].forEach((px) => {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(px, wallY + 2, 5, wallH);
    });

    // Steep coastal slate-terracotta hipped roof
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 28, y);
        ctx.lineTo(x + w - 28, y);
        ctx.lineTo(x + w + 14, wallY + 4);
        ctx.lineTo(x - 14, wallY + 4);
        ctx.closePath();
      },
      y,
      wallY + 4,
      x + 28,
      x + w - 28,
      x - 14,
      x + w + 14,
      { top: '#b45309', mid: '#92400e', bot: '#78350f', ridge: '#bae6fd' }
    );
    drawPorchLantern(cx + 20, wallY + 14, '56, 189, 248');
    drawBuildingBadge(ctx, name || 'Wisma Syahbandar', cx, y - 6, '#38bdf8');
    return;
  }

  // --- 3. T2 HOUSE 2: KEDIAMAN SAUDAGAR PESISIR (Swallowtail Pesisir-Peranakan Merchant House) ---
  if (id === 't2_house_2') {
    const plinthY = y + h - 14;
    const wallY = y + 40;
    const wallH = plinthY - wallY;

    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 4, plinthY, w - 8, 14);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(cx - 18, plinthY + 2, 36, 12);

    // Warm ochre & lacquered crimson timber facade
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(x + 12, wallY, w - 24, wallH);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x + 12, wallY, w - 24, 8);
    ctx.fillRect(x + 12, plinthY - 14, w - 24, 14);

    // Circular Moon-style Pesisir Windows & Crimson Door
    drawKrepyakWindow(ctx, x + 22, wallY + 13, 18, 22, { shutterColor: '#991b1b', frameColor: '#d97706' });
    drawKrepyakWindow(ctx, x + w - 40, wallY + 13, 18, 22, { shutterColor: '#991b1b', frameColor: '#d97706' });
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(cx - 13, wallY + 10, 26, wallH - 10);

    // Curved Swallowtail Ridge Roof (Atap Walungan Pesisir)
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 18, y - 4);
        ctx.quadraticCurveTo(cx, y + 8, x + w - 18, y - 4);
        ctx.lineTo(x + w + 14, wallY + 4);
        ctx.lineTo(x - 14, wallY + 4);
        ctx.closePath();
      },
      y - 4,
      wallY + 4,
      x + 18,
      x + w - 18,
      x - 14,
      x + w + 14,
      { top: '#334155', mid: '#1e293b', bot: '#0f172a', ridge: '#fbbf24' }
    );

    // Twin red silk lanterns & spice crate outside
    [x + 20, x + w - 24].forEach((lx) => {
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.ellipse(lx + 2, wallY + 12, 5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(lx, wallY + 4, 4, 2);
    });
    ctx.fillStyle = '#b45309';
    ctx.fillRect(x + 14, y + h - 16, 16, 14);
    drawBuildingBadge(ctx, name || 'Rumah Saudagar Pesisir', cx, y - 8, '#f59e0b');
    return;
  }

  // --- 4. T3 HOUSE 1: RUMAH JOGLO TEGALREJO (Authentic Javanese Joglo) ---
  if (id === 't3_house_1' || tile.spriteType === 'joglo_house') {
    const plinthY = y + h - 14;
    const wallY = y + 48;
    const wallH = plinthY - wallY;

    ctx.fillStyle = '#475569';
    ctx.fillRect(x + 2, plinthY, w - 4, 14);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(cx - 18, plinthY + 2, 36, 12);

    ctx.fillStyle = '#5c280b';
    ctx.fillRect(x + 12, wallY, w - 24, wallH);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 15, wallY + 4, w - 30, wallH - 6);

    drawKrepyakWindow(ctx, x + 20, wallY + 12, 18, 22, { shutterColor: '#451a03', frameColor: '#92400e' });
    drawKrepyakWindow(ctx, x + w - 38, wallY + 12, 18, 22, { shutterColor: '#451a03', frameColor: '#92400e' });
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(cx - 13, wallY + 10, 26, wallH - 10);
    ctx.strokeStyle = '#d97706';
    ctx.strokeRect(cx - 13, wallY + 10, 26, wallH - 10);

    [x + 10, x + w - 16].forEach((px) => {
      ctx.fillStyle = '#334155';
      ctx.fillRect(px - 2, plinthY - 4, 10, 6);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(px, wallY, 6, wallH);
    });

    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.24, y + 24);
        ctx.lineTo(x + w * 0.76, y + 24);
        ctx.quadraticCurveTo(x + w * 0.9, wallY - 2, x + w + 16, wallY + 4);
        ctx.lineTo(x - 16, wallY + 4);
        ctx.quadraticCurveTo(x + w * 0.1, wallY - 2, x + w * 0.24, y + 24);
        ctx.closePath();
      },
      y + 24,
      wallY + 4,
      x + w * 0.24,
      x + w * 0.76,
      x - 16,
      x + w + 16
    );
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.41, y - 8);
        ctx.lineTo(x + w * 0.59, y - 8);
        ctx.lineTo(x + w * 0.76, y + 26);
        ctx.lineTo(x + w * 0.24, y + 26);
        ctx.closePath();
      },
      y - 8,
      y + 26,
      x + w * 0.41,
      x + w * 0.59,
      x + w * 0.24,
      x + w * 0.76,
      { top: '#ea580c', mid: '#c2410c', bot: '#9a3412', ridge: '#fde68a' }
    );
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x + w * 0.38, y - 12, w * 0.24, 5);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x + w * 0.37, y - 15, 5, 6);
    ctx.fillRect(x + w * 0.63 - 5, y - 15, 5, 6);

    drawPorchLantern(cx + 18, wallY + 14);
    drawBuildingBadge(ctx, name || 'Rumah Joglo', cx, y - 18, '#f59e0b');
    return;
  }

  // --- 5. T3 HOUSE 2: PONDOK PASUKAN SELARONG (Rumbia-Thatched Bamboo Guerrilla Barrack + Spear Rack) ---
  if (id === 't3_house_2') {
    const plinthY = y + h - 12;
    const wallY = y + 40;
    const wallH = plinthY - wallY;

    // Packed earth & timber porch foundation
    ctx.fillStyle = '#57534e';
    ctx.fillRect(x + 4, plinthY, w - 8, 12);

    // Split-bamboo gedek walls with diagonal bracing
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x + 10, wallY, w - 20, wallH);
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2;
    for (let bx = x + 18; bx < x + w - 18; bx += 22) {
      ctx.beginPath();
      ctx.moveTo(bx, wallY);
      ctx.lineTo(bx, plinthY);
      ctx.stroke();
    }

    // Open barracks doorway & bamboo shuttered windows
    drawKrepyakWindow(ctx, x + 20, wallY + 12, 18, 20, { shutterColor: '#713f12', frameColor: '#451a03' });
    drawKrepyakWindow(ctx, x + w - 38, wallY + 12, 18, 20, { shutterColor: '#713f12', frameColor: '#451a03' });
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(cx - 14, wallY + 10, 28, wallH - 10);

    // Steep Rumbia Palm-Thatch Roof (Atap Rumbia / Ijuk)
    ctx.fillStyle = '#422006';
    ctx.beginPath();
    ctx.moveTo(x + 22, y - 2);
    ctx.lineTo(x + w - 22, y - 2);
    ctx.lineTo(x + w + 16, wallY + 6);
    ctx.lineTo(x - 16, wallY + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Thatch straw ribs
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.18)';
    ctx.lineWidth = 1.2;
    for (let tx = x + 10; tx < x + w - 8; tx += 11) {
      ctx.beginPath();
      ctx.moveTo(tx, y + 2);
      ctx.lineTo(tx - 6, wallY + 5);
      ctx.stroke();
    }

    // Stacked Bambu Runcing Spears leaning on porch flank
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2.4;
    for (let s = 0; s < 3; s++) {
      ctx.beginPath();
      ctx.moveTo(x + 12 + s * 5, y + h - 2);
      ctx.lineTo(x + 20 + s * 5, wallY + 6);
      ctx.stroke();
    }

    drawPorchLantern(cx + 18, wallY + 14);
    drawBuildingBadge(ctx, name || 'Pondok Pasukan Selarong', cx, y - 8, '#22c55e');
    return;
  }

  // --- 6. T4 HOUSE 1: RUMAH WARGA KWITANG (Authentic Betawi Rumah Kebaya + Gigi Balang + Langkan) ---
  if (id === 't4_house_1') {
    const plinthY = y + h - 14;
    const wallY = y + 40;
    const wallH = plinthY - wallY;

    ctx.fillStyle = '#c2410c';
    ctx.fillRect(x + 2, plinthY, w - 4, 14);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(cx - 18, plinthY + 3, 36, 11);

    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(x + 12, wallY, w - 24, wallH);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 12, plinthY - 18, w - 24, 18);

    drawKrepyakWindow(ctx, x + 22, wallY + 12, 18, 22, { shutterColor: '#15803d', frameColor: '#78350f' });
    drawKrepyakWindow(ctx, x + w - 40, wallY + 12, 18, 22, { shutterColor: '#15803d', frameColor: '#78350f' });
    ctx.fillStyle = '#451a03';
    ctx.fillRect(cx - 13, wallY + 10, 26, wallH - 10);

    [x + 10, x + w - 16].forEach((px) => {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(px, wallY, 6, wallH);
    });
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x + 12, plinthY - 12, cx - 22 - x, 4);
    ctx.fillRect(cx + 14, plinthY - 12, x + w - 12 - (cx + 14), 4);

    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 24, y + 2);
        ctx.lineTo(x + w - 24, y + 2);
        ctx.lineTo(x + w + 14, wallY + 4);
        ctx.lineTo(x - 14, wallY + 4);
        ctx.closePath();
      },
      y + 2,
      wallY + 4,
      x + 24,
      x + w - 24,
      x - 14,
      x + w + 14
    );

    ctx.fillStyle = '#fde047';
    for (let gx = x - 12; gx < x + w + 8; gx += 10) {
      ctx.beginPath();
      ctx.moveTo(gx, wallY + 3);
      ctx.lineTo(gx + 5, wallY + 10);
      ctx.lineTo(gx + 10, wallY + 3);
      ctx.closePath();
      ctx.fill();
    }

    drawPorchLantern(cx + 18, wallY + 14);
    drawBuildingBadge(ctx, name || 'Rumah Betawi Kwitang', cx, y - 6, '#f59e0b');
    return;
  }

  // --- 7. T4 HOUSE 2: RUMAH PONDOKAN PELAJAR (1920s Indische Kos Pelajar + Dormer Gable + Porch Awning) ---
  if (id === 't4_house_2') {
    const plinthY = y + h - 14;
    const wallY = y + 38;
    const wallH = plinthY - wallY;

    // Pale grey stone foundation & front steps
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + 4, plinthY, w - 8, 14);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(cx - 18, plinthY + 2, 36, 12);

    // Soft mint-cream plaster wall with dark green colonial trim
    ctx.fillStyle = '#ecfdf5';
    ctx.fillRect(x + 8, wallY, w - 16, wallH);
    ctx.fillStyle = '#14532d';
    ctx.fillRect(x + 8, plinthY - 12, w - 16, 12);

    // Tall study windows with glass transoms & green shutters
    drawKrepyakWindow(ctx, x + 18, wallY + 12, 20, 26, { shutterColor: '#166534', frameColor: '#334155', arched: true });
    drawKrepyakWindow(ctx, x + w - 38, wallY + 12, 20, 26, { shutterColor: '#166534', frameColor: '#334155', arched: true });
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(cx - 14, wallY + 10, 28, wallH - 10);

    // Striped colonial canvas porch awning over door
    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.moveTo(cx - 28, wallY + 4);
    ctx.lineTo(cx + 28, wallY + 4);
    ctx.lineTo(cx + 32, wallY + 16);
    ctx.lineTo(cx - 32, wallY + 16);
    ctx.closePath();
    ctx.fill();

    // Terracotta Dutch-gable roof with central ventilation dormer (Kijkvenster)
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 22, y + 2);
        ctx.lineTo(x + w - 22, y + 2);
        ctx.lineTo(x + w + 12, wallY + 4);
        ctx.lineTo(x - 12, wallY + 4);
        ctx.closePath();
      },
      y + 2,
      wallY + 4,
      x + 22,
      x + w - 22,
      x - 12,
      x + w + 12
    );
    // Central attic dormer gable
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(cx - 18, y + 26);
    ctx.lineTo(cx, y + 6);
    ctx.lineTo(cx + 18, y + 26);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(cx - 5, y + 16, 10, 8);

    drawPorchLantern(cx + 22, wallY + 18, '56, 189, 248');
    drawBuildingBadge(ctx, name || 'Pondokan Pelajar', cx, y - 6, '#38bdf8');
    return;
  }

  // --- 8. T5 HOUSE 1: RUMAH DJIAW KIE SIONG RENGASDENGKLOK (1945 Historic Wooden Panggung Cottage) ---
  if (id === 't5_house_1') {
    const floorY = y + h - 18;
    const wallY = y + 40;
    const wallH = floorY - wallY;

    for (let i = 0; i < 4; i++) {
      const px = x + 14 + i * ((w - 28) / 3);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(px - 4, floorY, 8, 18);
    }
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 8, floorY - 3, w - 16, 6);

    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(x + 12, wallY, w - 24, wallH);
    ctx.strokeStyle = 'rgba(254, 215, 170, 0.2)';
    ctx.lineWidth = 1;
    for (let ly = wallY + 7; ly < floorY; ly += 8) {
      ctx.beginPath();
      ctx.moveTo(x + 14, ly);
      ctx.lineTo(x + w - 14, ly);
      ctx.stroke();
    }

    drawKrepyakWindow(ctx, x + 22, wallY + 14, 18, 24, { shutterColor: '#14532d', frameColor: '#451a03' });
    drawKrepyakWindow(ctx, x + w - 40, wallY + 14, 18, 24, { shutterColor: '#14532d', frameColor: '#451a03' });
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(cx - 14, wallY + 12, 28, wallH - 12);
    for (let s = 0; s < 3; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#92400e' : '#78350f';
      ctx.fillRect(cx - 18, floorY + s * 6, 36, 5);
    }

    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 26, y + 2);
        ctx.lineTo(x + w - 26, y + 2);
        ctx.lineTo(x + w + 14, wallY + 6);
        ctx.lineTo(x - 14, wallY + 6);
        ctx.closePath();
      },
      y + 2,
      wallY + 6,
      x + 26,
      x + w - 26,
      x - 14,
      x + w + 14
    );

    [x + 10, x + w - 15].forEach((px) => {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(px, wallY + 4, 5, wallH);
    });

    drawPorchLantern(cx + 20, wallY + 14);
    drawBuildingBadge(ctx, name || 'Rumah Djiaw Kie Siong', cx, y - 6, '#f59e0b');
    return;
  }

  // --- 9. T5 HOUSE 2: RUMAH PEMUDA MENTENG 31 (1940s White Art-Deco Nieuwe Bouwen Youth Villa) ---
  if (id === 't5_house_2') {
    const plinthY = y + h - 14;
    const wallY = y + 34;
    const wallH = plinthY - wallY;

    ctx.fillStyle = '#475569';
    ctx.fillRect(x + 4, plinthY, w - 8, 14);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(cx - 18, plinthY + 2, 36, 12);

    // Crisp cream-white Art Deco stucco walls
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 8, wallY, w - 16, wallH);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 8, plinthY - 10, w - 16, 10);

    // Wide horizontal Art-Deco concrete canopy (Luifel) over center portico
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(cx - 32, wallY + 6, 64, 6);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(cx - 30, wallY + 12, 60, 2);

    // Steel-framed 1940s corner windows & dark wood door
    drawKrepyakWindow(ctx, x + 16, wallY + 14, 20, 24, { shutterColor: '#1e3a5f', frameColor: '#475569' });
    drawKrepyakWindow(ctx, x + w - 36, wallY + 14, 20, 24, { shutterColor: '#1e3a5f', frameColor: '#475569' });
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(cx - 13, wallY + 14, 26, wallH - 14);

    // Terracotta hipped roof + raised white Art-Deco stepped parapet crest
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 24, y);
        ctx.lineTo(x + w - 24, y);
        ctx.lineTo(x + w + 10, wallY + 2);
        ctx.lineTo(x - 10, wallY + 2);
        ctx.closePath();
      },
      y,
      wallY + 2,
      x + 24,
      x + w - 24,
      x - 10,
      x + w + 10
    );
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(cx - 18, y + 6, 36, 28);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(cx - 12, y + 12, 24, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 12, y + 17, 24, 5);

    drawPorchLantern(cx + 18, wallY + 18);
    drawBuildingBadge(ctx, name || 'Markas Menteng 31', cx, y - 6, '#ef4444');
    return;
  }

  // --- 10. T6 HOUSE 1: RUMAH POSKO LASKAR RAKYAT (Wartime Brick Command Post + Sandbags & Bambu Runcing) ---
  if (id === 't6_house_1') {
    const plinthY = y + h - 14;
    const wallY = y + 36;
    const wallH = plinthY - wallY;

    ctx.fillStyle = '#64748b';
    ctx.fillRect(x + 4, plinthY, w - 8, 14);

    // Weathered stucco & exposed red-brick fortress base
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(x + 10, wallY, w - 20, wallH);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x + 10, plinthY - 22, w - 20, 22);

    drawKrepyakWindow(ctx, x + 20, wallY + 10, 18, 22, { shutterColor: '#14532d', frameColor: '#451a03' });
    drawKrepyakWindow(ctx, x + w - 38, wallY + 10, 18, 22, { shutterColor: '#14532d', frameColor: '#451a03' });
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(cx - 14, wallY + 10, 28, wallH - 10);

    // Sandbag bunker stack on left/right corners of front porch
    [x + 6, x + w - 36].forEach((sx) => {
      ctx.fillStyle = '#78716c';
      ctx.beginPath();
      ctx.roundRect(sx, y + h - 10, 15, 7, 2);
      ctx.roundRect(sx + 13, y + h - 10, 15, 7, 2);
      ctx.roundRect(sx + 6, y + h - 16, 15, 7, 2);
      ctx.fill();
    });

    // Steep brick-red roof + Merah Putih flag banner
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 24, y);
        ctx.lineTo(x + w - 24, y);
        ctx.lineTo(x + w + 12, wallY + 4);
        ctx.lineTo(x - 12, wallY + 4);
        ctx.closePath();
      },
      y,
      wallY + 4,
      x + 24,
      x + w - 24,
      x - 12,
      x + w + 12,
      { top: '#991b1b', mid: '#7f1d1d', bot: '#581c0c', ridge: '#fed7aa' }
    );
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x + 18, wallY + 4, 16, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 18, wallY + 9, 16, 5);

    drawPorchLantern(cx + 18, wallY + 14);
    drawBuildingBadge(ctx, name || 'Posko Laskar Rakyat', cx, y - 6, '#ef4444');
    return;
  }

  // --- 11. T6 HOUSE 2: DAPUR UMUM PEJUANG SURABAYA (Wide Kampung Kitchen Pavilion + Chimney Smoke & Cauldron) ---
  if (id === 't6_house_2') {
    const plinthY = y + h - 12;
    const wallY = y + 40;
    const wallH = plinthY - wallY;

    // Brick kitchen chimney rising above left roof slope + rising steam/smoke
    const chimX = x + 28;
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(chimX, y - 14, 14, 28);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(chimX - 2, y - 16, 18, 4);
    for (let s = 0; s < 3; s++) {
      const sy = y - 22 - ((animTimer * 18 + s * 10) % 24);
      const sx = chimX + 7 + Math.sin(animTimer * 3 + s) * 4;
      ctx.fillStyle = `rgba(226, 232, 240, ${0.42 - s * 0.1})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 5 + s * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brick base & open kitchen pavilion posts
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 4, plinthY, w - 8, 12);
    ctx.fillStyle = '#a16207';
    ctx.fillRect(x + 10, wallY, w - 20, wallH);
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(x + 10, plinthY - 14, w - 20, 14);

    // Wide service windows + kitchen door
    drawKrepyakWindow(ctx, x + 20, wallY + 12, 18, 22, { shutterColor: '#78350f', frameColor: '#451a03' });
    drawKrepyakWindow(ctx, x + w - 38, wallY + 12, 18, 22, { shutterColor: '#78350f', frameColor: '#451a03' });
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(cx - 14, wallY + 10, 28, wallH - 10);

    // Kampung clay-tile gable roof
    drawClayTileSurface(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(x + 16, y + 4);
        ctx.lineTo(x + w - 16, y + 4);
        ctx.lineTo(x + w + 14, wallY + 4);
        ctx.lineTo(x - 14, wallY + 4);
        ctx.closePath();
      },
      y + 4,
      wallY + 4,
      x + 16,
      x + w - 16,
      x - 14,
      x + w + 14
    );

    // Stacked firewood & iron kuali cauldron beside door
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + w - 28, y + h - 14, 18, 10);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(x + 22, y + h - 8, 7, 0, Math.PI * 2);
    ctx.fill();

    drawPorchLantern(cx + 18, wallY + 14);
    drawBuildingBadge(ctx, name || 'Dapur Umum Pejuang', cx, y - 6, '#f97316');
    return;
  }

  // --- 12. DEFAULT (T1 HOUSE 1): RUMAH KAMPUNG TROWULAN (Elevated Teak Stilts, Bamboo Gedek & Clay Gentong) ---
  const stiltsY = y + h - 22;
  const stiltsH = 22;
  const pillarCount = 5;

  for (let i = 0; i < pillarCount; i++) {
    const px = x + 16 + i * ((w - 32) / (pillarCount - 1));
    ctx.fillStyle = '#475569';
    ctx.fillRect(px - 6, y + h - 6, 12, 6);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(px - 3, stiltsY, 6, stiltsH);
  }

  const bodyY = y + h * 0.4;
  const bodyH = stiltsY - bodyY;
  const wallGrad = ctx.createLinearGradient(x, bodyY, x + w, bodyY);
  wallGrad.addColorStop(0, '#78350f');
  wallGrad.addColorStop(0.5, '#92400e');
  wallGrad.addColorStop(1, '#78350f');
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(x + 10, bodyY, w - 20, bodyH, 3);
  ctx.fill();

  ctx.strokeStyle = 'rgba(254, 215, 170, 0.22)';
  ctx.lineWidth = 1;
  for (let ly = bodyY + 8; ly < stiltsY; ly += 8) {
    ctx.beginPath();
    ctx.moveTo(x + 12, ly);
    ctx.lineTo(x + w - 12, ly);
    ctx.stroke();
  }

  drawKrepyakWindow(ctx, x + 22, bodyY + 10, 18, 22, { shutterColor: '#78350f', frameColor: '#451a03' });
  drawKrepyakWindow(ctx, x + w - 40, bodyY + 10, 18, 22, { shutterColor: '#78350f', frameColor: '#451a03' });

  const doorW = 30;
  const doorX = cx - doorW / 2;
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(doorX, bodyY + 5, doorW, bodyH - 5);

  for (let s = 0; s < 4; s++) {
    const sy = stiltsY + s * (stiltsH / 4);
    const sw = doorW + 10 - s * 2;
    ctx.fillStyle = s % 2 === 0 ? '#9a3412' : '#7c2d12';
    ctx.fillRect(cx - sw / 2, sy, sw, stiltsH / 4 + 1);
  }

  // Clay Gentong Water Jar
  ctx.fillStyle = '#c2410c';
  ctx.beginPath();
  ctx.ellipse(doorX - 14, y + h - 8, 7, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  const roofTopY = y;
  const roofMidY = bodyY + 4;
  drawClayTileSurface(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x + w * 0.26, roofTopY);
      ctx.lineTo(x + w * 0.74, roofTopY);
      ctx.quadraticCurveTo(x + w * 0.9, roofMidY - 8, x + w + 16, roofMidY);
      ctx.lineTo(x - 16, roofMidY);
      ctx.quadraticCurveTo(x + w * 0.1, roofMidY - 8, x + w * 0.26, roofTopY);
      ctx.closePath();
    },
    roofTopY,
    roofMidY,
    x + w * 0.26,
    x + w * 0.74,
    x - 16,
    x + w + 16
  );

  ctx.fillStyle = '#451a03';
  ctx.fillRect(x + w * 0.23, roofTopY - 4, w * 0.54, 5);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(x + w * 0.22, roofTopY - 6, 7, 7);
  ctx.fillRect(x + w * 0.78 - 7, roofTopY - 6, 7, 7);
  ctx.fillRect(x - 16, roofMidY - 2, w + 32, 3);

  drawPorchLantern(doorX + doorW + 8, bodyY + 14);
  drawBuildingBadge(ctx, name || '🏡 Rumah Warga', cx, roofTopY - 8, '#f59e0b');
}

/** 25. Bangku Taman Kolonial Klasik (Colonial Park Bench) */
export function renderParkBench(ctx: CanvasRenderingContext2D, tile: TileObject) {
  const { x, y, width: w, height: h } = tile;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h - 2, w / 2 + 4, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wrought-iron legs & armrests
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 6, y + 6, 5, h - 8);
  ctx.fillRect(x + w - 11, y + 6, 5, h - 8);
  ctx.fillRect(x + 4, y + 14, 8, 4);
  ctx.fillRect(x + w - 12, y + 14, 8, 4);

  // Teak backrest slats
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 4, w - 8, 7, 2);
  ctx.roundRect(x + 4, y + 13, w - 8, 6, 2);
  ctx.fill();

  // Teak seat planks
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.roundRect(x + 2, y + 21, w - 4, 9, 2);
  ctx.fill();

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 8);
  ctx.lineTo(x + w - 6, y + 8);
  ctx.moveTo(x + 4, y + 25);
  ctx.lineTo(x + w - 4, y + 25);
  ctx.stroke();
}

/** Master Structure Dispatcher */
export function renderStructureTile(ctx: CanvasRenderingContext2D, tile: TileObject, animTimer: number): boolean {
  switch (tile.spriteType) {
    case 'majapahit_hall':
      renderMajapahitHall(ctx, tile, animTimer);
      return true;
    case 'candi_gate':
      renderCandiGate(ctx, tile, animTimer);
      return true;
    case 'market_stall':
      renderMarketStall(ctx, tile, animTimer);
      return true;
    case 'colonial_office':
      renderColonialOffice(ctx, tile, animTimer);
      return true;
    case 'wood_warehouse':
      renderWoodWarehouse(ctx, tile, animTimer);
      return true;
    case 'selarong_cave':
      renderSelarongCave(ctx, tile, animTimer);
      return true;
    case 'military_tent':
      renderMilitaryTent(ctx, tile, animTimer);
      return true;
    case 'wooden_shack':
      renderWoodenShack(ctx, tile, animTimer);
      return true;
    case 'colonial_school':
      renderColonialSchool(ctx, tile, animTimer);
      return true;
    case 'historic_house':
      renderHistoricHouse(ctx, tile, animTimer);
      return true;
    case 'colonial_mansion':
      renderColonialMansion(ctx, tile, animTimer);
      return true;
    case 'historic_veranda':
      renderHistoricVeranda(ctx, tile, animTimer);
      return true;
    case 'yamato_hotel':
      renderYamatoHotel(ctx, tile, animTimer);
      return true;
    case 'brick_building':
      renderBrickBuilding(ctx, tile, animTimer);
      return true;
    case 'heroes_monument':
      renderHeroesMonument(ctx, tile, animTimer);
      return true;
    case 'bamboo_flagpole':
      renderBambooFlagpole(ctx, tile, animTimer);
      return true;
    case 'european_galleon':
      renderEuropeanGalleon(ctx, tile, animTimer);
      return true;
    case 'jung_boat':
      renderJungBoat(ctx, tile, animTimer);
      return true;
    case 'wood_dock':
    case 'stone_pier':
      renderWoodDock(ctx, tile, animTimer);
      return true;
    case 'sandbag_wall':
      renderSandbagWall(ctx, tile, animTimer);
      return true;
    case 'sugarcane_field':
      renderSugarcaneField(ctx, tile, animTimer);
      return true;
    case 'park_bench':
      renderParkBench(ctx, tile);
      return true;
    case 'traditional_house':
    case 'village_hut':
    case 'kampung_house':
    case 'joglo_house':
      renderTraditionalHouse(ctx, tile, animTimer);
      return true;
    case 'oil_palm':
      renderOilPalm(ctx, tile, animTimer);
      return true;
    case 'banyan_tree':
    case 'palm_tree':
      renderTreeObject(ctx, tile, animTimer);
      return true;
    default:
      return false;
  }
}

/** Render welcoming doorway threshold glow & active quest/artifact indicator on enterable buildings */
export function renderBuildingDoorIndicator(
  ctx: CanvasRenderingContext2D,
  tile: TileObject,
  options: {
    hasActiveArtifact: boolean;
    isNearby: boolean;
    animTimer: number;
  }
) {
  const { hasActiveArtifact, isNearby, animTimer } = options;
  const doorX = tile.x + tile.width / 2;
  const doorY = tile.y + tile.height + 6;
  const pulse = 0.72 + Math.sin(animTimer * 4.2) * 0.28;

  ctx.save();

  // Warm stone/glow threshold mat in front of door
  ctx.fillStyle = hasActiveArtifact
    ? `rgba(251, 191, 36, ${0.32 * pulse})`
    : isNearby
    ? 'rgba(56, 189, 248, 0.34)'
    : 'rgba(251, 191, 36, 0.14)';
  ctx.beginPath();
  ctx.ellipse(doorX, doorY, isNearby ? 24 : 18, isNearby ? 9 : 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = hasActiveArtifact
    ? `rgba(251, 191, 36, ${0.85 * pulse})`
    : isNearby
    ? '#38bdf8'
    : 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = isNearby ? 2.2 : 1.3;
  ctx.stroke();

  if (hasActiveArtifact) {
    // Pulsing badge pointing player inside this house's separated artifact chamber
    const badgeY = tile.y + tile.height - 20 + Math.sin(animTimer * 3.8) * 3;
    const label = '✨ Artefak di Ruang Dalam';
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    const tw = ctx.measureText(label).width;
    const bw = tw + 18;

    ctx.fillStyle = 'rgba(120, 53, 15, 0.94)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(doorX - bw / 2, badgeY - 12, bw, 24, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, doorX, badgeY + 0.5);
  }

  ctx.restore();
}
