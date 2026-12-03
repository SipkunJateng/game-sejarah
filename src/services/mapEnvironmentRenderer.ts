// ============================================================================
// MAP ENVIRONMENT & TERRAIN RENDERER
// Transforms bare maps into lush, authentic, richly textured historical worlds
// with era-specific grounds, pathways, courtyard pads, flora, and clean framing.
// ============================================================================

import { Chapter } from '../types/game';

/** Helper: Draw a bordered courtyard pad + optional connecting path to main road */
function drawCourtyardPad(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  borderColor: string,
  fillColor: string,
  pathRect?: { x: number; y: number; w: number; h: number }
) {
  if (pathRect) {
    ctx.fillStyle = borderColor;
    ctx.beginPath();
    ctx.roundRect(pathRect.x - 4, pathRect.y - 4, pathRect.w + 8, pathRect.h + 8, 8);
    ctx.fill();
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.roundRect(pathRect.x, pathRect.y, pathRect.w, pathRect.h, 6);
    ctx.fill();
  }

  ctx.fillStyle = borderColor;
  ctx.beginPath();
  ctx.roundRect(x - 5, y - 5, w + 10, h + 10, 14);
  ctx.fill();

  ctx.fillStyle = fillColor;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
}

/** Helper: Soft world-edge framing vignette so map borders feel clean and intentional */
function drawWorldEdgeFraming(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const edgeSize = 36;
  const topGrad = ctx.createLinearGradient(0, 0, 0, edgeSize);
  topGrad.addColorStop(0, 'rgba(2, 6, 23, 0.55)');
  topGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, w, edgeSize);

  const botGrad = ctx.createLinearGradient(0, h - edgeSize, 0, h);
  botGrad.addColorStop(0, 'rgba(2, 6, 23, 0)');
  botGrad.addColorStop(1, 'rgba(2, 6, 23, 0.55)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, h - edgeSize, w, edgeSize);

  const leftGrad = ctx.createLinearGradient(0, 0, edgeSize, 0);
  leftGrad.addColorStop(0, 'rgba(2, 6, 23, 0.5)');
  leftGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, edgeSize, h);

  const rightGrad = ctx.createLinearGradient(w - edgeSize, 0, w, 0);
  rightGrad.addColorStop(0, 'rgba(2, 6, 23, 0)');
  rightGrad.addColorStop(1, 'rgba(2, 6, 23, 0.5)');
  ctx.fillStyle = rightGrad;
  ctx.fillRect(w - edgeSize, 0, edgeSize, h);
}

/**
 * 1. PRIMARY TERRAIN RENDERER
 * Paints rich, layered ground, pathways, water, and agricultural/urban features
 */
export function renderEraTerrain(
  ctx: CanvasRenderingContext2D,
  chapter: Chapter,
  animTimer: number
) {
  const w = chapter.mapWidth;
  const h = chapter.mapHeight;

  ctx.save();
  switch (chapter.id) {
    case 'ch1_nusantara_kuno':
      renderMajapahitTerrain(ctx, w, h, animTimer);
      break;
    case 'ch2_kedatangan_eropa':
      renderBantenHarborTerrain(ctx, w, h, animTimer);
      break;
    case 'ch3_masa_penjajahan':
      renderDiponegoroSelarongTerrain(ctx, w, h, animTimer);
      break;
    case 'ch4_kebangkitan_nasional':
      renderBataviaSTOVIATerrain(ctx, w, h, animTimer);
      break;
    case 'ch5_proklamasi_1945':
      renderPegangsaanCourtyardTerrain(ctx, w, h, animTimer);
      break;
    case 'ch6_mempertahankan_kemerdekaan':
      renderSurabayaBattleTerrain(ctx, w, h, animTimer);
      break;
    default:
      renderDefaultTerrain(ctx, w, h);
      break;
  }
  drawWorldEdgeFraming(ctx, w, h);
  ctx.restore();
}

// ----------------------------------------------------------------------------
// CHAPTER 1: MAJAPAHIT (1350 M) - Trowulan & Canggu
// ----------------------------------------------------------------------------
function renderMajapahitTerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  animTimer: number
) {
  // 1. Base Earth & Tropical Lawn
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#1c1917');
  baseGrad.addColorStop(0.5, '#292524');
  baseGrad.addColorStop(1, '#1c1917');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft Organic Grass Patches
  ctx.fillStyle = 'rgba(20, 83, 45, 0.22)';
  for (let i = 0; i < 18; i++) {
    const rx = ((i * 97) % (w - 200)) + 100;
    const ry = ((i * 67) % (h - 350)) + 80;
    const rw = 140 + ((i * 31) % 100);
    const rh = 90 + ((i * 23) % 70);
    ctx.beginPath();
    ctx.ellipse(rx, ry, rw / 2, rh / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. River Brantas at Southern Border (Synced exactly with t_riv1.y = 1000)
  const riverY = 1000;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, riverY - 28, w, 32);
  ctx.fillStyle = '#92400e';
  ctx.fillRect(0, riverY - 12, w, 16);

  const waterGrad = ctx.createLinearGradient(0, riverY, 0, h);
  waterGrad.addColorStop(0, '#0369a1');
  waterGrad.addColorStop(0.4, '#0284c7');
  waterGrad.addColorStop(1, '#075985');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, riverY, w, h - riverY);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.5;
  const flowOffset = (animTimer * 35) % 60;
  for (let wy = riverY + 18; wy < h; wy += 28) {
    ctx.beginPath();
    for (let wx = -40; wx < w + 40; wx += 50) {
      ctx.quadraticCurveTo(wx + flowOffset, wy - 5, wx + flowOffset + 25, wy);
    }
    ctx.stroke();
  }

  // 3. Connecting Courtyard Pads for Houses (cleanly off the main road)
  // Northwest house pad (t1_house_1 at 150,310, 140x110)
  drawCourtyardPad(ctx, 130, 295, 180, 150, '#451a03', '#6b2f12', {
    x: 195,
    y: 435,
    w: 50,
    h: 45
  });
  // Southeast house pad (t1_house_2 at 930,675, 150x115)
  drawCourtyardPad(ctx, 910, 660, 190, 155, '#451a03', '#6b2f12', {
    x: 980,
    y: 615,
    w: 50,
    h: 55
  });

  // 4. Ancient Red Brick Royal Road Network (y = 470..620)
  const roadY = 470;
  const roadH = 150;

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(80, roadY - 6, w - 160, roadH + 12, 16);
  ctx.fill();

  ctx.fillStyle = '#7c2d12';
  ctx.beginPath();
  ctx.roundRect(86, roadY, w - 172, roadH, 12);
  ctx.fill();

  ctx.strokeStyle = 'rgba(254, 202, 202, 0.14)';
  ctx.lineWidth = 1;
  for (let px = 96; px < w - 96; px += 36) {
    ctx.beginPath();
    ctx.moveTo(px, roadY);
    ctx.lineTo(px, roadY + roadH);
    ctx.stroke();
  }
  for (let py = roadY + 18; py < roadY + roadH; py += 18) {
    ctx.beginPath();
    ctx.moveTo(86, py);
    ctx.lineTo(w - 86, py);
    ctx.stroke();
  }

  ctx.fillStyle = '#991b1b';
  ctx.fillRect(86, roadY, w - 172, 6);
  ctx.fillRect(86, roadY + roadH - 6, w - 172, 6);

  // 5. North-South Candi Plaza & Path to Road
  drawCourtyardPad(ctx, 755, 225, 250, 245, '#451a03', '#7f1d1d', {
    x: 840,
    y: 440,
    w: 80,
    h: 36
  });

  // 6. Path to Canggu Port Dock (230..410, 615..925)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(224, 614, 192, 310, 12);
  ctx.fill();
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(230, 620, 180, 298, 10);
  ctx.fill();

  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2;
  for (let dy = 634; dy < 910; dy += 24) {
    ctx.beginPath();
    ctx.moveTo(234, dy);
    ctx.lineTo(406, dy);
    ctx.stroke();
  }

  // East Royal Pier Walkway to River Brantas Dock (connects cleanly to t_time_dock_ch1)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(1184, 614, 148, 308, 12);
  ctx.fill();
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(1190, 620, 136, 296, 10);
  ctx.fill();

  ctx.strokeStyle = '#291004';
  ctx.lineWidth = 2;
  for (let dy = 634; dy < 910; dy += 24) {
    ctx.beginPath();
    ctx.moveTo(1192, dy);
    ctx.lineTo(1324, dy);
    ctx.stroke();
  }

  ctx.fillStyle = '#92400e';
  ctx.fillRect(1188, 620, 5, 296);
  ctx.fillRect(1323, 620, 5, 296);

  // 7. Palatial Courtyard in Front of Balairung Keraton
  drawCourtyardPad(ctx, 1065, 145, 420, 325, '#451a03', '#7c2d12', {
    x: 1220,
    y: 440,
    w: 110,
    h: 38
  });

  const sunX = 1280;
  const sunY = 395;
  ctx.save();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(angle) * 38, sunY + Math.sin(angle) * 38);
    ctx.lineTo(sunX + Math.cos(angle) * 56, sunY + Math.sin(angle) * 56);
    ctx.stroke();
  }
  ctx.restore();

  // 8. Market Plaza Floor at Trowulan (connected cleanly up to main road)
  drawCourtyardPad(ctx, 475, 700, 380, 220, '#451a03', '#854d0e', {
    x: 615,
    y: 615,
    w: 90,
    h: 95
  });

  ctx.strokeStyle = 'rgba(253, 224, 71, 0.14)';
  ctx.lineWidth = 1;
  for (let mx = 490; mx < 845; mx += 30) {
    ctx.beginPath();
    ctx.moveTo(mx, 708);
    ctx.lineTo(mx, 912);
    ctx.stroke();
  }
}

// ----------------------------------------------------------------------------
// CHAPTER 2: PELABUHAN BANTEN (1596 M)
// ----------------------------------------------------------------------------
function renderBantenHarborTerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  animTimer: number
) {
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#0f172a');
  baseGrad.addColorStop(0.6, '#1e293b');
  baseGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle green coastal turf patches on north shore
  ctx.fillStyle = 'rgba(20, 83, 45, 0.16)';
  for (let i = 0; i < 10; i++) {
    const gx = 160 + i * 140;
    const gy = i % 2 === 0 ? 220 : 710;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 95, 50, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Southern Sea Shoreline (Synced cleanly with t2_sea.y = 860)
  const oceanY = 860;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, oceanY - 40, w, 45);
  ctx.fillStyle = '#92400e';
  ctx.fillRect(0, oceanY - 18, w, 22);

  const oceanGrad = ctx.createLinearGradient(0, oceanY, 0, h);
  oceanGrad.addColorStop(0, '#0369a1');
  oceanGrad.addColorStop(0.3, '#0284c7');
  oceanGrad.addColorStop(0.8, '#0c4a6e');
  oceanGrad.addColorStop(1, '#082f49');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, oceanY, w, h - oceanY);

  const waveCycle = (animTimer * 30) % 80;
  ctx.fillStyle = 'rgba(240, 249, 255, 0.35)';
  ctx.beginPath();
  for (let x = 0; x <= w; x += 30) {
    const waveSin = Math.sin((x + waveCycle * 4) * 0.04) * 6;
    if (x === 0) ctx.moveTo(x, oceanY + waveSin);
    else ctx.lineTo(x, oceanY + waveSin);
  }
  ctx.lineTo(w, oceanY + 18);
  ctx.lineTo(0, oceanY + 18);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.8;
  for (let oy = oceanY + 38; oy < h; oy += 36) {
    ctx.beginPath();
    for (let ox = -30; ox < w + 30; ox += 45) {
      ctx.quadraticCurveTo(ox + waveCycle, oy - 6, ox + waveCycle + 22, oy);
    }
    ctx.stroke();
  }

  // Harbor Connecting Avenue from Promenade down to Pier
  drawCourtyardPad(ctx, 290, 625, 130, 140, '#1e293b', '#334155');

  // Wooden Pier & Boardwalk System (matches t2_pier at 120..640, 765..880)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(110, 756, 540, 132, 10);
  ctx.fill();
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(116, 762, 528, 120, 8);
  ctx.fill();

  ctx.strokeStyle = '#291004';
  ctx.lineWidth = 2.5;
  for (let bx = 124; bx < 638; bx += 22) {
    ctx.beginPath();
    ctx.moveTo(bx, 762);
    ctx.lineTo(bx, 882);
    ctx.stroke();
  }

  ctx.fillStyle = '#92400e';
  ctx.fillRect(116, 762, 528, 5);
  ctx.fillRect(116, 877, 528, 5);

  // North Building Courtyards (Customs, Wisma Syahbandar, Warehouse)
  drawCourtyardPad(ctx, 345, 300, 270, 175, '#1e293b', '#334155');
  drawCourtyardPad(ctx, 645, 320, 175, 155, '#1e293b', '#475569');
  drawCourtyardPad(ctx, 855, 300, 310, 175, '#1e293b', '#334155');

  // South Courtyard for Kediaman Saudagar Pesisir (t2_house_2 at 1020,665)
  drawCourtyardPad(ctx, 1000, 650, 185, 145, '#1e293b', '#475569', {
    x: 1065,
    y: 625,
    w: 55,
    h: 35
  });

  // Harbor Trading Promenade (cleanly unobstructed, y = 475..635)
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(210, 470, 1050, 170, 16);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(218, 478, 1034, 154, 12);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.lineWidth = 1;
  for (let cx = 230; cx < 1245; cx += 28) {
    ctx.beginPath();
    ctx.moveTo(cx, 480);
    ctx.lineTo(cx, 630);
    ctx.stroke();
  }

  // Unified Eastern Cavalry Courtyard & Horse Paddock (centered cleanly on timePortal 1380, 550)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(1245, 465, 265, 180, 16);
  ctx.fill();
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(1253, 473, 249, 164, 12);
  ctx.fill();

  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 2;
  ctx.strokeRect(1258, 478, 239, 154);

  // Connecting stone threshold from Promenade into Paddock
  ctx.fillStyle = '#475569';
  ctx.fillRect(1235, 520, 22, 70);
}

// ----------------------------------------------------------------------------
// CHAPTER 3: PERANG DIPONEGORO (1825 M)
// ----------------------------------------------------------------------------
function renderDiponegoroSelarongTerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  _animTimer: number
) {
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#1c1917');
  baseGrad.addColorStop(0.5, '#292524');
  baseGrad.addColorStop(1, '#1c1917');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Karst Limestone Rock Plateau beneath Cave Selarong
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.ellipse(850, 345, 200, 145, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.ellipse(850, 338, 165, 115, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(21, 128, 61, 0.22)';
  ctx.beginPath();
  ctx.ellipse(810, 355, 100, 40, -0.2, 0, Math.PI * 2);
  ctx.ellipse(900, 315, 80, 38, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Sugarcane field ground apron (matches t3_farm 250..490, 660..830)
  ctx.fillStyle = '#365314';
  ctx.beginPath();
  ctx.roundRect(240, 652, 260, 186, 16);
  ctx.fill();

  // Rice Paddy in South-West (cleanly south of houses & sugarcane)
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.roundRect(240, 880, 410, 200, 16);
  ctx.fill();

  ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
  ctx.beginPath();
  ctx.roundRect(252, 892, 386, 176, 12);
  ctx.fill();

  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(240, 880, 410, 200, 16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(445, 880);
  ctx.lineTo(445, 1080);
  ctx.stroke();

  // Village House & Pondok Courtyards (cleanly off the main dirt road)
  // North village shack pad (t3_shack at 485,345)
  drawCourtyardPad(ctx, 465, 330, 185, 140, '#451a03', '#572c08', {
    x: 525,
    y: 455,
    w: 60,
    h: 38
  });
  // Southwest Joglo pad (t3_house_1 at 75,685)
  drawCourtyardPad(ctx, 60, 670, 175, 150, '#451a03', '#572c08', {
    x: 120,
    y: 625,
    w: 55,
    h: 55
  });
  // South-center Pondok Selarong pad (t3_house_2 at 855,685)
  drawCourtyardPad(ctx, 835, 670, 185, 155, '#451a03', '#572c08', {
    x: 895,
    y: 625,
    w: 65,
    h: 55
  });

  // Main Country Dirt Road (y = 485..635)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(90, 480, w - 180, 160, 24);
  ctx.fill();
  ctx.fillStyle = '#572c08';
  ctx.beginPath();
  ctx.roundRect(98, 488, w - 196, 144, 20);
  ctx.fill();

  ctx.strokeStyle = 'rgba(28, 25, 23, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(110, 536);
  ctx.lineTo(w - 110, 536);
  ctx.moveTo(110, 584);
  ctx.lineTo(w - 110, 584);
  ctx.stroke();

  // Connecting trail from Cave Selarong down to road
  ctx.fillStyle = '#572c08';
  ctx.beginPath();
  ctx.roundRect(775, 415, 150, 82, 14);
  ctx.fill();

  // Diponegoro Headquarters Courtyard
  drawCourtyardPad(ctx, 1085, 215, 345, 260, '#451a03', '#78350f', {
    x: 1185,
    y: 455,
    w: 130,
    h: 40
  });

  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.roundRect(1170, 392, 160, 72, 8);
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.strokeRect(1170, 392, 160, 72);

  // Carriage Staging Bay (clean cobblestone turnaround aligned with timePortal 1360, 560)
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(1210, 495, 300, 130, 14);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(1218, 503, 284, 114, 10);
  ctx.fill();

  ctx.fillStyle = '#334155';
  for (let c = 1230; c < 1485; c += 30) {
    ctx.fillRect(c, 530, 18, 8);
    ctx.fillRect(c + 12, 578, 18, 8);
  }

  ctx.strokeStyle = '#ca8a0480';
  ctx.lineWidth = 2;
  ctx.strokeRect(1218, 503, 284, 114);
}

// ----------------------------------------------------------------------------
// CHAPTER 4: KEBANGKITAN NASIONAL (1908–1928)
// ----------------------------------------------------------------------------
function renderBataviaSTOVIATerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  _animTimer: number
) {
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  // Urban garden strips bordering north & south of Grand Boulevard
  ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
  ctx.beginPath();
  ctx.roundRect(80, 150, w - 160, 330, 20);
  ctx.roundRect(80, 700, w - 160, 260, 20);
  ctx.fill();

  // Grand Boulevard & Tramway (y = 500..680)
  const aveY = 500;
  const aveH = 180;

  ctx.fillStyle = '#3f3f46';
  ctx.fillRect(60, aveY - 10, w - 120, aveH + 20);
  ctx.fillStyle = '#27272a';
  ctx.fillRect(66, aveY, w - 132, aveH);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 70; x < w - 70; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, aveY);
    ctx.lineTo(x, aveY + aveH);
    ctx.stroke();
  }

  const rail1Y = aveY + 68; // 568
  const rail2Y = aveY + 112; // 612

  ctx.fillStyle = '#713f12';
  for (let tx = 80; tx < w - 80; tx += 20) {
    ctx.fillRect(tx, rail1Y - 6, 8, rail2Y - rail1Y + 12);
  }

  ctx.fillStyle = '#a1a1aa';
  ctx.fillRect(70, rail1Y, w - 140, 4);
  ctx.fillRect(70, rail2Y, w - 140, 4);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  for (let dx = 90; dx < w - 90; dx += 60) {
    ctx.fillRect(dx, aveY + 34, 30, 4);
    ctx.fillRect(dx, aveY + 144, 30, 4);
  }

  // STOVIA Courtyard & Walkway
  drawCourtyardPad(ctx, 285, 235, 390, 245, '#14532d', '#166534', {
    x: 420,
    y: 430,
    w: 120,
    h: 66
  });
  ctx.fillStyle = 'rgba(226, 232, 240, 0.22)';
  ctx.beginPath();
  ctx.roundRect(426, 435, 108, 60, 8);
  ctx.fill();

  // Garden Walkway & Park Bench Pad between STOVIA & Kramat 106
  drawCourtyardPad(ctx, 680, 415, 120, 70, '#3f3f46', '#52525b');

  // Kramat 106 Promenade
  drawCourtyardPad(ctx, 815, 215, 425, 265, '#3f3f46', '#52525b', {
    x: 960,
    y: 430,
    w: 140,
    h: 66
  });
  ctx.fillStyle = 'rgba(21, 128, 61, 0.24)';
  ctx.beginPath();
  ctx.roundRect(835, 422, 385, 52, 8);
  ctx.fill();

  // South Sidewalk Courtyards for Kwitang House & Pondokan Pelajar
  drawCourtyardPad(ctx, 130, 700, 185, 150, '#3f3f46', '#52525b', {
    x: 195,
    y: 678,
    w: 55,
    h: 30
  });
  drawCourtyardPad(ctx, 940, 700, 185, 150, '#3f3f46', '#52525b', {
    x: 1005,
    y: 678,
    w: 55,
    h: 30
  });

  // Stasiun Batavia Platform (cleanly aligned north of rail1Y = 568)
  ctx.fillStyle = '#3f3f46';
  ctx.beginPath();
  ctx.roundRect(1205, 484, 305, 76, 10);
  ctx.fill();
  ctx.fillStyle = '#52525b';
  ctx.beginPath();
  ctx.roundRect(1211, 490, 293, 64, 8);
  ctx.fill();

  ctx.fillStyle = '#eab308';
  ctx.fillRect(1211, 548, 293, 5);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1;
  for (let px = 1218; px < 1498; px += 22) {
    ctx.beginPath();
    ctx.moveTo(px, 490);
    ctx.lineTo(px, 548);
    ctx.stroke();
  }
}

// ----------------------------------------------------------------------------
// CHAPTER 5: DETIK-DETIK PROKLAMASI (1945 M)
// ----------------------------------------------------------------------------
function renderPegangsaanCourtyardTerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  _animTimer: number
) {
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#052e16';
  ctx.beginPath();
  ctx.roundRect(75, 75, w - 150, h - 150, 24);
  ctx.fill();
  ctx.fillStyle = 'rgba(20, 83, 45, 0.28)';
  for (let i = 0; i < 14; i++) {
    const gx = ((i * 113) % (w - 300)) + 150;
    const gy = ((i * 79) % (h - 300)) + 120;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 120, 70, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // North House Courtyards: Djiaw Kie Siong, Maeda, Pegangsaan 56
  drawCourtyardPad(ctx, 145, 300, 235, 165, '#27272a', '#3f3f46', {
    x: 220,
    y: 440,
    w: 70,
    h: 40
  });
  drawCourtyardPad(ctx, 695, 230, 370, 235, '#27272a', '#3f3f46', {
    x: 825,
    y: 440,
    w: 110,
    h: 40
  });
  drawCourtyardPad(ctx, 1080, 200, 385, 265, '#3f3f46', '#52525b', {
    x: 1210,
    y: 440,
    w: 120,
    h: 40
  });

  // South Courtyard: Rumah Pemuda Menteng 31 (t5_house_2 at 490,700)
  drawCourtyardPad(ctx, 470, 685, 185, 150, '#27272a', '#3f3f46', {
    x: 535,
    y: 660,
    w: 55,
    h: 35
  });

  // Circular Ceremonial Driveway Loop (y = 475..665)
  ctx.fillStyle = '#27272a';
  ctx.beginPath();
  ctx.roundRect(140, 475, w - 280, 190, 24);
  ctx.fill();
  ctx.fillStyle = '#3f3f46';
  ctx.beginPath();
  ctx.roundRect(150, 485, w - 300, 170, 18);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = 160; gx < w - 160; gx += 26) {
    ctx.beginPath();
    ctx.moveTo(gx, 490);
    ctx.lineTo(gx, 650);
    ctx.stroke();
  }

  // Flagpole Island centered cleanly at (1210, 540) matching t5_flagpole base
  const flagCircleX = 1210;
  const flagCircleY = 540;
  ctx.fillStyle = '#14532d';
  ctx.beginPath();
  ctx.arc(flagCircleX, flagCircleY, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(flagCircleX, flagCircleY, 48, 0, Math.PI * 2);
  ctx.stroke();

  // Pegangsaan Front Veranda Tile Accents
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  for (let vx = 1095; vx < 1450; vx += 36) {
    for (let vy = 350; vy < 440; vy += 20) {
      if ((vx + vy) % 72 === 0) {
        ctx.fillRect(vx, vy, 36, 20);
      }
    }
  }

  // Presidential Car Departure Bay (centered neatly around 1410, 565)
  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.roundRect(1295, 495, 225, 135, 14);
  ctx.fill();
  ctx.strokeStyle = '#ef444480';
  ctx.lineWidth = 2;
  ctx.strokeRect(1301, 501, 213, 123);

  ctx.fillStyle = '#ef4444';
  ctx.fillRect(1301, 497, 106, 4);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(1407, 497, 107, 4);
}

// ----------------------------------------------------------------------------
// CHAPTER 6: SURABAYA (10 NOVEMBER 1945)
// ----------------------------------------------------------------------------
function renderSurabayaBattleTerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  _animTimer: number
) {
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  // Subtle city block pavement zones
  ctx.fillStyle = 'rgba(39, 39, 42, 0.45)';
  ctx.beginPath();
  ctx.roundRect(70, 160, w - 140, 305, 18);
  ctx.roundRect(70, 695, 1030, 290, 18);
  ctx.fill();

  // Hotel Yamato Plaza (under Hotel Yamato 420..780)
  drawCourtyardPad(ctx, 395, 220, 410, 255, '#3f3f46', '#52525b');

  // Resolusi Jihad Command Courtyard
  drawCourtyardPad(ctx, 835, 370, 170, 105, '#27272a', '#3f3f46');

  // Studio Radio Bung Tomo Plaza (1060..1440)
  drawCourtyardPad(ctx, 1060, 205, 380, 270, '#3f3f46', '#52525b');

  // Tugu Pahlawan Ceremonial Plinth (northeast of avenue, centered on 1507, 415)
  ctx.fillStyle = '#3f3f46';
  ctx.beginPath();
  ctx.arc(1507, 412, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fbbf2480';
  ctx.lineWidth = 2;
  ctx.stroke();

  // South House Courtyards (Posko Laskar Rakyat & Dapur Umum)
  drawCourtyardPad(ctx, 115, 700, 185, 150, '#27272a', '#3f3f46', {
    x: 180,
    y: 678,
    w: 55,
    h: 30
  });
  drawCourtyardPad(ctx, 790, 700, 185, 150, '#27272a', '#3f3f46', {
    x: 855,
    y: 678,
    w: 55,
    h: 30
  });

  // Surabaya Tram Avenue (y = 480..680)
  const stY = 480;
  const stH = 200;

  ctx.fillStyle = '#3f3f46';
  ctx.fillRect(60, stY - 6, w - 120, stH + 12);
  ctx.fillStyle = '#292524';
  ctx.fillRect(60, stY, w - 120, stH);

  const rY1 = stY + 78; // 558
  const rY2 = stY + 128; // 608
  ctx.fillStyle = '#78716c';
  ctx.fillRect(60, rY1, w - 120, 4);
  ctx.fillRect(60, rY2, w - 120, 4);

  ctx.fillStyle = '#44403c';
  for (let rx = 70; rx < w - 70; rx += 22) {
    ctx.fillRect(rx, rY1 - 6, 8, rY2 - rY1 + 12);
  }

  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 1.5;
  for (let cx = 80; cx < w - 80; cx += 36) {
    ctx.beginPath();
    ctx.moveTo(cx, stY);
    ctx.lineTo(cx + 8, stY + stH);
    ctx.stroke();
  }

  // Atmospheric Brick Rubble strictly away from walkways/buildings
  const rubblePiles = [
    { x: 140, y: 425, w: 80, h: 38 },
    { x: 960, y: 425, w: 85, h: 40 },
    { x: 670, y: 702, w: 90, h: 38 }
  ];
  for (const rb of rubblePiles) {
    ctx.fillStyle = 'rgba(127, 29, 29, 0.25)';
    ctx.beginPath();
    ctx.ellipse(rb.x + rb.w / 2, rb.y + rb.h / 2, rb.w / 2, rb.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(rb.x + 12, rb.y + 10, 12, 7);
    ctx.fillRect(rb.x + 36, rb.y + 18, 14, 8);
    ctx.fillRect(rb.x + 56, rb.y + 9, 10, 6);
  }

  // Barricade Pad (aligned with t6_barricade 330..540, 715..770)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(318, 704, 234, 74, 8);
  ctx.fill();

  // Taxiway connecting Avenue down to Emergency Airstrip
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.roundRect(1260, 680, 160, 96, 8);
  ctx.fill();
  ctx.fillStyle = '#262626';
  ctx.beginPath();
  ctx.roundRect(1266, 684, 148, 88, 6);
  ctx.fill();

  ctx.strokeStyle = '#22c55e90';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(1340, 684);
  ctx.lineTo(1340, 770);
  ctx.stroke();
  ctx.setLineDash([]);

  // Emergency Airstrip Runway (centered on timePortal 1340, 890)
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.roundRect(1140, 770, 360, 240, 16);
  ctx.fill();
  ctx.fillStyle = '#262626';
  ctx.beginPath();
  ctx.roundRect(1148, 778, 344, 224, 12);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  for (let py = 795; py < 995; py += 28) {
    ctx.fillRect(1160, py, 42, 14);
  }

  ctx.fillStyle = 'rgba(234, 179, 8, 0.65)';
  for (let cx = 1225; cx < 1475; cx += 45) {
    ctx.fillRect(cx, 886, 28, 6);
  }

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1152, 782, 336, 216);
}

function renderDefaultTerrain(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, w, h);
}

// ============================================================================
// 2. HISTORICAL ENVIRONMENTAL PROPS & ATMOSPHERE RENDERER
// ============================================================================
export function renderEraEnvironmentalProps(
  ctx: CanvasRenderingContext2D,
  chapter: Chapter,
  animTimer: number
) {
  ctx.save();
  switch (chapter.id) {
    case 'ch1_nusantara_kuno':
      renderMajapahitProps(ctx, animTimer);
      break;
    case 'ch2_kedatangan_eropa':
      renderBantenProps(ctx, animTimer);
      break;
    case 'ch3_masa_penjajahan':
      renderDiponegoroProps(ctx, animTimer);
      break;
    case 'ch4_kebangkitan_nasional':
      renderBataviaProps(ctx, animTimer);
      break;
    case 'ch5_proklamasi_1945':
      renderPegangsaanProps(ctx, animTimer);
      break;
    case 'ch6_mempertahankan_kemerdekaan':
      renderSurabayaProps(ctx, animTimer);
      break;
  }
  ctx.restore();
}

function renderMajapahitProps(ctx: CanvasRenderingContext2D, animTimer: number) {
  // Royal Umbrellas cleanly flanking Palace & Candi Gate (outside building footprints)
  const umbrellas = [
    { x: 1085, y: 295 },
    { x: 1475, y: 295 },
    { x: 765, y: 295 },
    { x: 995, y: 295 }
  ];
  for (const u of umbrellas) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(u.x, u.y + 60, 24, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#78350f';
    ctx.fillRect(u.x - 2.5, u.y, 5, 60);

    const sway = Math.sin(animTimer * 2 + u.x) * 2;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(u.x + sway, u.y, 26, Math.PI, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(u.x + sway, u.y, 26, Math.PI, 0);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(u.x - 2 + sway, u.y - 12, 4, 12);
  }

  // Stone Lamps along the Royal Road curbs (never blocking footpaths)
  const lamps = [
    { x: 260, y: 448 },
    { x: 600, y: 448 },
    { x: 735, y: 448 },
    { x: 1030, y: 448 },
    { x: 1440, y: 448 },
    { x: 190, y: 632 },
    { x: 560, y: 632 },
    { x: 1120, y: 632 }
  ];
  for (const lp of lamps) {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(lp.x - 8, lp.y + 4, 16, 12);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(lp.x - 10, lp.y + 14, 20, 6);

    ctx.fillStyle = '#451a03';
    ctx.fillRect(lp.x - 6, lp.y - 2, 12, 6);

    const flicker = Math.sin(animTimer * 8 + lp.x) * 1.8;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(lp.x, lp.y - 5 + flicker * 0.5, 5 + flicker * 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(lp.x, lp.y - 6 + flicker * 0.5, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Decorative Jasmine/Frangipani Trees cleanly in open grass areas (zero road/building overlap)
  const trees = [
    { x: 135, y: 710, size: 42 },
    { x: 645, y: 345, size: 36 },
    { x: 1470, y: 410, size: 38 },
    { x: 1445, y: 870, size: 44 }
  ];
  for (const tr of trees) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(tr.x, tr.y + tr.size + 10, tr.size, tr.size * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#78350f';
    ctx.fillRect(tr.x - 8, tr.y, 16, tr.size + 8);

    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(tr.x - 14, tr.y - 10, tr.size * 0.6, 0, Math.PI * 2);
    ctx.arc(tr.x + 16, tr.y - 14, tr.size * 0.65, 0, Math.PI * 2);
    ctx.arc(tr.x, tr.y - 26, tr.size * 0.75, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(tr.x - 6, tr.y - 28, tr.size * 0.45, 0, Math.PI * 2);
    ctx.fill();

    for (let f = 0; f < 5; f++) {
      const fx = tr.x + Math.sin(f * 2.3) * 32;
      const fy = tr.y + tr.size + Math.cos(f * 1.7) * 14;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(fx, fy, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Terracotta Market Pots cleanly lining the northern edge of Market Plaza
  const pots = [
    { x: 500, y: 722 },
    { x: 525, y: 726 },
    { x: 805, y: 722 },
    { x: 830, y: 726 }
  ];
  for (const pt of pots) {
    ctx.fillStyle = '#9a3412';
    ctx.beginPath();
    ctx.roundRect(pt.x - 7, pt.y - 12, 14, 16, 5);
    ctx.fill();
    ctx.fillStyle = '#c2410c';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y - 12, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function renderBantenProps(ctx: CanvasRenderingContext2D, animTimer: number) {
  // Spice & Pepper Sacks neatly along dock apron & beside Warehouse
  const sackPiles = [
    { x: 185, y: 736 },
    { x: 425, y: 736 },
    { x: 575, y: 736 },
    { x: 745, y: 632 },
    { x: 1170, y: 472 }
  ];
  for (const sp of sackPiles) {
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.roundRect(sp.x, sp.y, 28, 18, 5);
    ctx.roundRect(sp.x + 20, sp.y + 4, 26, 16, 5);
    ctx.roundRect(sp.x + 10, sp.y - 12, 28, 16, 5);
    ctx.fill();

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.strokeRect(sp.x + 12, sp.y + 2, 8, 14);
    ctx.strokeRect(sp.x + 20, sp.y - 10, 8, 12);
  }

  const barrels = [
    { x: 255, y: 745 },
    { x: 277, y: 749 },
    { x: 632, y: 742 },
    { x: 840, y: 628 },
    { x: 865, y: 628 }
  ];
  for (const br of barrels) {
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.roundRect(br.x - 9, br.y - 22, 18, 26, 5);
    ctx.fill();

    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2;
    ctx.strokeRect(br.x - 9, br.y - 18, 18, 4);
    ctx.strokeRect(br.x - 9, br.y - 6, 18, 4);
  }

  const bollards = [
    { x: 150, y: 880 },
    { x: 290, y: 880 },
    { x: 430, y: 880 },
    { x: 570, y: 880 }
  ];
  for (const b of bollards) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(b.x - 5, b.y - 14, 10, 14);
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.arc(b.x, b.y - 14, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(b.x, b.y - 2, 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Coastal Palm Trees cleanly away from buildings & roads
  const palms = [
    { x: 95, y: 470 },
    { x: 740, y: 710 },
    { x: 1495, y: 255 },
    { x: 1495, y: 715 }
  ];
  for (const pm of palms) {
    ctx.save();
    const wind = Math.sin(animTimer * 2 + pm.x) * 5;
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(pm.x, pm.y + 90);
    ctx.quadraticCurveTo(pm.x + 18, pm.y + 40, pm.x + wind, pm.y);
    ctx.stroke();

    const frondColors = ['#15803d', '#16a34a', '#22c55e'];
    for (let f = 0; f < 6; f++) {
      const angle = (f * Math.PI) / 3 + wind * 0.02;
      ctx.strokeStyle = frondColors[f % 3];
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(pm.x + wind, pm.y);
      ctx.quadraticCurveTo(
        pm.x + wind + Math.cos(angle) * 35,
        pm.y + Math.sin(angle) * 25,
        pm.x + wind + Math.cos(angle) * 60,
        pm.y + Math.sin(angle) * 45 + 10
      );
      ctx.stroke();
    }
    ctx.restore();
  }
}

function renderDiponegoroProps(ctx: CanvasRenderingContext2D, animTimer: number) {
  // Campfire cleanly east of Cave entrance (clear of Kyai Mojo at 825,445)
  const fireX = 935;
  const fireY = 455;

  ctx.fillStyle = '#475569';
  for (let s = 0; s < 8; s++) {
    const angle = (s * Math.PI) / 4;
    ctx.beginPath();
    ctx.arc(fireX + Math.cos(angle) * 16, fireY + Math.sin(angle) * 10, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#451a03';
  ctx.fillRect(fireX - 12, fireY - 4, 24, 6);
  ctx.fillRect(fireX - 6, fireY - 10, 12, 18);

  const fireFlicker = Math.sin(animTimer * 12) * 3;
  const fireGrad = ctx.createRadialGradient(fireX, fireY, 2, fireX, fireY, 38 + fireFlicker);
  fireGrad.addColorStop(0, 'rgba(249, 115, 22, 0.85)');
  fireGrad.addColorStop(0.5, 'rgba(239, 68, 68, 0.4)');
  fireGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = fireGrad;
  ctx.beginPath();
  ctx.arc(fireX, fireY, 38 + fireFlicker, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(fireX, fireY - 6, 6 + fireFlicker * 0.7, 0, Math.PI * 2);
  ctx.fill();

  // Bamboo Spear Racks cleanly flanking Cave & Diponegoro Command Tent
  const racks = [
    { x: 715, y: 420 },
    { x: 990, y: 420 },
    { x: 1090, y: 385 },
    { x: 1405, y: 385 }
  ];
  for (const rk of racks) {
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rk.x - 16, rk.y + 14);
    ctx.lineTo(rk.x, rk.y - 12);
    ctx.lineTo(rk.x + 16, rk.y + 14);
    ctx.moveTo(rk.x - 20, rk.y);
    ctx.lineTo(rk.x + 20, rk.y);
    ctx.stroke();

    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2;
    for (let sp = -12; sp <= 12; sp += 6) {
      ctx.beginPath();
      ctx.moveTo(rk.x + sp * 0.7, rk.y + 12);
      ctx.lineTo(rk.x + sp * 1.5, rk.y - 28);
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(rk.x + sp * 1.5 - 2, rk.y - 26, 4, 3);
    }
  }

  // Supply Hay Cart parked cleanly on north roadside pull-off beside Village Shack
  const cartX = 640;
  const cartY = 435;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cartX + 30, cartY + 22, 40, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#854d0e';
  ctx.fillRect(cartX, cartY - 14, 60, 26);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2;
  ctx.strokeRect(cartX, cartY - 14, 60, 26);

  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(cartX + 22, cartY - 16, 14, Math.PI, 0);
  ctx.arc(cartX + 42, cartY - 16, 16, Math.PI, 0);
  ctx.fill();

  [cartX + 12, cartX + 50].forEach(wx => {
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(wx, cartY + 12, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(wx - 14, cartY + 12);
    ctx.lineTo(wx + 14, cartY + 12);
    ctx.moveTo(wx, cartY - 2);
    ctx.lineTo(wx, cartY + 26);
    ctx.stroke();
  });

  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cartX + 60, cartY - 4);
  ctx.lineTo(cartX + 90, cartY + 8);
  ctx.stroke();

  // Weapon Stand beside Diponegoro Tent
  ctx.fillStyle = '#78350f';
  ctx.fillRect(1180, 412, 26, 14);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(1180, 412, 26, 14);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(1182, 410, 22, 6);
}

function renderBataviaProps(ctx: CanvasRenderingContext2D, _animTimer: number) {
  // Cast-iron Colonial Gas Lamps neatly along north & south boulevard sidewalks
  const gasLamps = [
    { x: 240, y: 492 },
    { x: 540, y: 492 },
    { x: 800, y: 492 },
    { x: 1080, y: 492 },
    { x: 1525, y: 492 },
    { x: 340, y: 696 },
    { x: 800, y: 696 },
    { x: 1320, y: 696 }
  ];
  for (const lp of gasLamps) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(lp.x - 2.5, lp.y - 45, 5, 45);

    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lp.x - 10, lp.y - 38);
    ctx.lineTo(lp.x + 10, lp.y - 38);
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.roundRect(lp.x - 6, lp.y - 56, 12, 14, 3);
    ctx.fill();
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(lp.x - 6, lp.y - 56, 12, 14);

    const lampGlow = ctx.createRadialGradient(lp.x, lp.y - 49, 2, lp.x, lp.y - 49, 30);
    lampGlow.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
    lampGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(lp.x, lp.y - 49, 30, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vintage Bicycles parked neatly along STOVIA & Kramat 106 walkway
  const bikes = [
    { x: 665, y: 445 },
    { x: 815, y: 445 }
  ];
  for (const bk of bikes) {
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bk.x - 14, bk.y, 10, 0, Math.PI * 2);
    ctx.arc(bk.x + 14, bk.y, 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bk.x - 14, bk.y);
    ctx.lineTo(bk.x - 2, bk.y - 14);
    ctx.lineTo(bk.x + 10, bk.y - 16);
    ctx.lineTo(bk.x + 14, bk.y);
    ctx.moveTo(bk.x - 2, bk.y - 14);
    ctx.lineTo(bk.x, bk.y);
    ctx.lineTo(bk.x - 14, bk.y);
    ctx.lineTo(bk.x + 10, bk.y - 16);
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    ctx.fillRect(bk.x - 6, bk.y - 16, 8, 3);
  }

  // Movement Bulletin Board neatly above park bench (clear of artifacts & NPCs)
  const boardX = 740;
  const boardY = 398;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(boardX - 18, boardY - 36, 36, 24);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(boardX - 15, boardY - 33, 30, 18);

  ctx.fillStyle = '#1c1917';
  ctx.fillRect(boardX - 13, boardY - 30, 26, 2);
  ctx.fillRect(boardX - 13, boardY - 26, 26, 1.5);
  ctx.fillRect(boardX - 13, boardY - 22, 20, 1.5);

  ctx.fillStyle = '#451a03';
  ctx.fillRect(boardX - 15, boardY - 12, 4, 14);
  ctx.fillRect(boardX + 11, boardY - 12, 4, 14);

  // Ornamental Garden Hedges flanking STOVIA & Kramat 106 borders
  const hedges = [
    { x: 295, y: 458 },
    { x: 335, y: 458 },
    { x: 840, y: 458 },
    { x: 880, y: 458 }
  ];
  for (const hg of hedges) {
    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.arc(hg.x, hg.y - 10, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(hg.x - 3, hg.y - 13, 7.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function renderPegangsaanProps(ctx: CanvasRenderingContext2D, _animTimer: number) {
  // Subtle spotlight halo around the real t5_flagpole tile at (1210, 540) — no duplicate flagpole!
  const spotGrad = ctx.createRadialGradient(1210, 480, 6, 1210, 480, 80);
  spotGrad.addColorStop(0, 'rgba(254, 240, 138, 0.35)');
  spotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = spotGrad;
  ctx.beginPath();
  ctx.arc(1210, 480, 80, 0, Math.PI * 2);
  ctx.fill();

  // Historic Proclamation Microphone Stand in front of Pegangsaan Veranda
  const micX = 1275;
  const micY = 425;
  ctx.fillStyle = '#09090b';
  ctx.fillRect(micX - 1.5, micY - 26, 3, 26);
  ctx.fillStyle = '#71717a';
  ctx.beginPath();
  ctx.arc(micX, micY - 28, 4, 0, Math.PI * 2);
  ctx.fill();

  // Lush Tropical Mango Trees neatly placed in open garden corners (never overlapping mansions!)
  const mangoTrees = [
    { x: 108, y: 270, r: 46 },
    { x: 1495, y: 295, r: 48 },
    { x: 205, y: 740, r: 48 },
    { x: 1425, y: 745, r: 52 }
  ];
  for (const mt of mangoTrees) {
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(mt.x, mt.y + mt.r + 10, mt.r, mt.r * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#27272a';
    ctx.fillRect(mt.x - 10, mt.y, 20, mt.r + 10);

    ctx.fillStyle = '#064e3b';
    ctx.beginPath();
    ctx.arc(mt.x - 16, mt.y - 14, mt.r * 0.7, 0, Math.PI * 2);
    ctx.arc(mt.x + 18, mt.y - 18, mt.r * 0.75, 0, Math.PI * 2);
    ctx.arc(mt.x, mt.y - 32, mt.r * 0.85, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#047857';
    ctx.beginPath();
    ctx.arc(mt.x - 8, mt.y - 30, mt.r * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Merah-Putih ceremonial bunting along Pegangsaan Veranda front border
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(1090, 455);
  ctx.quadraticCurveTo(1270, 470, 1455, 455);
  ctx.stroke();
}

function renderSurabayaProps(ctx: CanvasRenderingContext2D, animTimer: number) {
  // Wooden X Anti-Tank Barricades cleanly flanking south curb & sandbag line
  const crosses = [
    { x: 300, y: 742 },
    { x: 572, y: 742 },
    { x: 755, y: 705 }
  ];
  for (const cr of crosses) {
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cr.x - 16, cr.y + 16);
    ctx.lineTo(cr.x + 16, cr.y - 16);
    ctx.moveTo(cr.x + 16, cr.y + 16);
    ctx.lineTo(cr.x - 16, cr.y - 16);
    ctx.moveTo(cr.x, cr.y - 16);
    ctx.lineTo(cr.x, cr.y + 16);
    ctx.stroke();
  }

  // Heroic "MERDEKA ATAU MATI!" banner cleanly below sandbag barricade
  ctx.save();
  ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#ef4444';
  ctx.textAlign = 'center';
  ctx.fillText('MERDEKA ATAU MATI!', 435, 796);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 0.5;
  ctx.strokeText('MERDEKA ATAU MATI!', 435, 796);
  ctx.restore();

  // Bamboo Spears with Merah-Putih Pennants flanking Barricade & Radio Station
  const spears = [
    { x: 315, y: 705 },
    { x: 555, y: 705 },
    { x: 1065, y: 425 },
    { x: 1435, y: 425 }
  ];
  for (const sp of spears) {
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sp.x, sp.y + 14);
    ctx.lineTo(sp.x, sp.y - 32);
    ctx.stroke();
    const wave = Math.sin(animTimer * 6 + sp.x) * 3;
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(sp.x + 2, sp.y - 30, 16 + wave, 7);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sp.x + 2, sp.y - 23, 16 + wave, 7);
  }
}
