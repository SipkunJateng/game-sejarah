// Time Portal Era Vehicle Canvas Renderer
// Renders era-appropriate time vehicles and integrated staging accents on the 2.5D game map

export interface TimePortalProps {
  x: number;
  y: number;
  radius?: number;
}

export function renderEraTimeVehicle(
  ctx: CanvasRenderingContext2D,
  chapterId: string,
  portal: TimePortalProps,
  isReady: boolean,
  animTimer: number,
  isNearby: boolean = false
) {
  ctx.save();

  // Integrated Chrono Departure Ring / Staging Halo underneath vehicle
  renderChronoBoardingPad(ctx, chapterId, portal, isReady, animTimer, isNearby);

  switch (chapterId) {
    case 'ch1_nusantara_kuno':
      renderShipPortal(ctx, portal, isReady, animTimer);
      break;
    case 'ch2_kedatangan_eropa':
      renderHorsePortal(ctx, portal, isReady, animTimer);
      break;
    case 'ch3_masa_penjajahan':
      renderCarriagePortal(ctx, portal, isReady, animTimer);
      break;
    case 'ch4_kebangkitan_nasional':
      renderTrainPortal(ctx, portal, isReady, animTimer);
      break;
    case 'ch5_proklamasi_1945':
      renderCarPortal(ctx, portal, isReady, animTimer);
      break;
    case 'ch6_mempertahankan_kemerdekaan':
    default:
      renderPlanePortal(ctx, portal, isReady, animTimer);
      break;
  }

  // Draw Uniform Vehicle Departure Plaque
  renderVehicleBadge(ctx, chapterId, portal, isReady, animTimer, isNearby);
  ctx.restore();
}

// ----------------------------------------------------
// COHESIVE CHRONO BOARDING RING (GROUND HALO)
// ----------------------------------------------------
function renderChronoBoardingPad(
  ctx: CanvasRenderingContext2D,
  chapterId: string,
  portal: TimePortalProps,
  isReady: boolean,
  time: number,
  isNearby: boolean
) {
  const px = portal.x;
  const py = chapterId === 'ch1_nusantara_kuno' ? portal.y + 32 : portal.y + 12;
  const rx = chapterId === 'ch4_kebangkitan_nasional' ? 118 : 96;
  const ry = chapterId === 'ch1_nusantara_kuno' ? 38 : 34;

  ctx.save();
  if (isReady) {
    const pulse = 0.78 + Math.sin(time * 3.5) * 0.22;
    const boost = isNearby ? 1.25 : 1;

    // Soft Cyan Chrono Ground Glow
    const grad = ctx.createRadialGradient(px, py, 10, px, py, rx * 1.15);
    grad.addColorStop(0, `rgba(56, 189, 248, ${(0.24 * pulse * boost).toFixed(3)})`);
    grad.addColorStop(0.65, `rgba(14, 165, 233, ${(0.1 * pulse * boost).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(px, py, rx * 1.15, ry * 1.45, 0, 0, Math.PI * 2);
    ctx.fill();

    // Animated Chrono Ring Border
    ctx.strokeStyle = isNearby ? 'rgba(125, 211, 252, 0.92)' : `rgba(56, 189, 248, ${(0.55 * pulse).toFixed(3)})`;
    ctx.lineWidth = isNearby ? 2.8 : 2;
    ctx.setLineDash([10, 7]);
    ctx.lineDashOffset = -time * 24;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Inner Solid Accent Ring when nearby
    if (isNearby) {
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(px, py, rx - 8, ry - 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // Subtle locked marker pad
    ctx.strokeStyle = isNearby ? 'rgba(248, 113, 113, 0.75)' : 'rgba(148, 163, 184, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.ellipse(px, py, rx * 0.9, ry * 0.9, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// ----------------------------------------------------
// 1. ANCIENT ERA: KAPAL LAYAR JUNG SAMUDERA & DERMAGA
// Aligned cleanly with t_time_dock_ch1 (1170..1345, 920..1025) and River Brantas (y >= 1000)
// ----------------------------------------------------
function renderShipPortal(
  ctx: CanvasRenderingContext2D,
  portal: TimePortalProps,
  _isReady: boolean,
  time: number
) {
  const px = portal.x;
  const py = portal.y;

  // River wake ripples & mooring foam around hull
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 5; r++) {
    const rx = px - 70 + r * 48 + Math.sin(time * 3 + r * 1.4) * 10;
    const ry = py + 42 + (r % 3) * 14;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.quadraticCurveTo(rx + 22, ry + 4, rx + 44, ry);
    ctx.stroke();
  }

  // Mooring Bollards & Torch Lanterns anchored directly on t_time_dock_ch1 edge
  [-115, -65, -15].forEach(postX => {
    ctx.fillStyle = '#451a03';
    ctx.fillRect(px + postX - 4, py - 24, 8, 16);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(px + postX, py - 24, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(px + postX, py - 14, 5.5, 2.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Dockside Oil Torch Lanterns (Obor Minyak Dermaga)
  [-95, -35].forEach(lx => {
    ctx.fillStyle = '#57534e';
    ctx.fillRect(px + lx - 2, py - 48, 4, 22);
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(px + lx, py - 49, 5, 0, Math.PI);
    ctx.fill();

    const flameY = Math.sin(time * 8 + lx) * 2;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(px + lx, py - 54 + flameY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(px + lx, py - 55 + flameY, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Boarding Gangway Ramp connecting dock edge (x = px - 25, y = py + 4) to ship deck
  ctx.save();
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.moveTo(px - 28, py + 4);
  ctx.lineTo(px + 12, py + 24);
  ctx.lineTo(px + 12, py + 34);
  ctx.lineTo(px - 28, py + 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(px - 28, py - 2);
  ctx.lineTo(px + 12, py + 18);
  ctx.stroke();
  ctx.restore();

  // Ship Hull (Majapahit Pinisi / Jung) resting on River Brantas with gentle bobbing
  const bob = Math.sin(time * 3) * 2.5;
  const shipX = px + 62;
  const shipY = py + 44 + bob;

  ctx.save();
  ctx.translate(shipX, shipY);

  // Soft water shadow under hull
  ctx.fillStyle = 'rgba(2, 6, 23, 0.35)';
  ctx.beginPath();
  ctx.ellipse(8, 28, 92, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ship Hull
  ctx.fillStyle = '#5c2d13';
  ctx.beginPath();
  ctx.moveTo(-82, -10);
  ctx.bezierCurveTo(-62, 34, 62, 34, 92, -6);
  ctx.lineTo(106, -22);
  ctx.lineTo(78, -20);
  ctx.lineTo(-68, -20);
  ctx.lineTo(-82, -10);
  ctx.closePath();
  ctx.fill();

  // Upper hull decorative band
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.moveTo(-79, -18);
  ctx.lineTo(101, -20);
  ctx.lineTo(92, -12);
  ctx.lineTo(-75, -10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Golden Naga Bow Figurehead
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(104, -23, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Traditional Rudder Oar
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-72, -5);
  ctx.lineTo(-92, 24);
  ctx.stroke();

  // Dual Masts & Red-White Striped Sails
  [-28, 34].forEach((mastX, idx) => {
    const mastH = idx === 0 ? 70 : 58;
    ctx.fillStyle = '#451a03';
    ctx.fillRect(mastX - 3, -mastH - 14, 6, mastH);

    // Rigging stays
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(mastX, -mastH - 12);
    ctx.lineTo(mastX - 38, -18);
    ctx.moveTo(mastX, -mastH - 12);
    ctx.lineTo(mastX + 38, -18);
    ctx.stroke();

    // Billowing Sail
    const sailWave = Math.sin(time * 4 + idx * 1.5) * 4;
    ctx.fillStyle = idx === 0 ? '#f8fafc' : '#dc2626';
    ctx.beginPath();
    ctx.moveTo(mastX - 24, -mastH - 8);
    ctx.quadraticCurveTo(mastX + 15 + sailWave, -mastH / 2, mastX + 30, -16);
    ctx.lineTo(mastX - 18, -16);
    ctx.closePath();
    ctx.fill();

    // Sail stripe
    ctx.strokeStyle = idx === 0 ? '#dc2626' : '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mastX - 9, -mastH - 4);
    ctx.quadraticCurveTo(mastX + 13 + sailWave, -mastH / 2, mastX + 15, -16);
    ctx.stroke();

    // Golden Surya Majapahit Pennant Flag
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(mastX + 2, -mastH - 14);
    ctx.lineTo(mastX + 22, -mastH - 10);
    ctx.lineTo(mastX + 2, -mastH - 6);
    ctx.closePath();
    ctx.fill();
  });

  ctx.restore();
}

// ----------------------------------------------------
// 2. EXPLORATION ERA: KUDA KSATRIA WAKTU & POS KAVALERI
// Centered inside Eastern Cavalry Courtyard (1258..1497, 478..632)
// ----------------------------------------------------
function renderHorsePortal(
  ctx: CanvasRenderingContext2D,
  portal: TimePortalProps,
  _isReady: boolean,
  time: number
) {
  const px = portal.x;
  const py = portal.y;

  // Compact Sandy Training Ring centered inside courtyard
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.ellipse(px, py + 14, 98, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#854d0e';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Royal Sultanate Banner Standard (Panji Kesultanan Banten) at NW corner of paddock
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(px - 98, py + 18);
  ctx.lineTo(px - 98, py - 56);
  ctx.stroke();

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(px - 98, py - 58, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const bWave = Math.sin(time * 5) * 4;
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.moveTo(px - 98, py - 54);
  ctx.lineTo(px - 68 + bWave, py - 50);
  ctx.lineTo(px - 71 + bWave, py - 35);
  ctx.lineTo(px - 98, py - 39);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Wooden Hitching Fence & Rail neatly flanking the rear of the paddock
  ctx.fillStyle = '#78350f';
  ctx.fillRect(px - 82, py - 18, 166, 6);

  [-74, -8, 58].forEach(fenceX => {
    ctx.fillStyle = '#451a03';
    ctx.fillRect(px + fenceX - 3.5, py - 30, 7, 32);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(px + fenceX, py - 30, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Hay Bale & Feed Basket
  ctx.fillStyle = '#ca8a04';
  ctx.beginPath();
  ctx.roundRect(px + 56, py + 2, 30, 18, 4);
  ctx.fill();
  ctx.strokeStyle = '#a16207';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Stone Water Basin
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(px - 74, py + 10, 28, 15, 4);
  ctx.fill();
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(px - 72, py + 13, 24, 9);

  // Noble Warhorse (Kuda Ksatria)
  const horseX = px - 6;
  const breathe = Math.sin(time * 3.5) * 1.6;
  const horseY = py + breathe;

  ctx.save();
  ctx.translate(horseX, horseY);

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(2, 28, 36, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  const horseColor = '#451a03';

  // Tail
  const tailSway = Math.sin(time * 4) * 5;
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-36, -5);
  ctx.quadraticCurveTo(-54 + tailSway, 0, -64 + tailSway * 1.4, 14);
  ctx.stroke();

  // Legs
  ctx.strokeStyle = horseColor;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-24, 4);
  ctx.lineTo(-28, 25);
  ctx.moveTo(-16, 4);
  ctx.lineTo(-18, 25);
  ctx.moveTo(22, 4);
  ctx.lineTo(24, 25);
  ctx.moveTo(30, 4);
  ctx.lineTo(32, 25);
  ctx.stroke();

  ctx.fillStyle = '#f59e0b';
  [-28, -18, 24, 32].forEach(hx => {
    ctx.fillRect(hx - 3, 24, 6, 5);
  });

  // Torso
  ctx.fillStyle = horseColor;
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.beginPath();
  ctx.moveTo(22, -10);
  ctx.lineTo(42, -34);
  ctx.lineTo(32, -38);
  ctx.lineTo(12, -14);
  ctx.closePath();
  ctx.fill();

  // Head & Muzzle
  ctx.beginPath();
  ctx.moveTo(32, -38);
  ctx.lineTo(54, -31);
  ctx.lineTo(55, -23);
  ctx.lineTo(38, -23);
  ctx.closePath();
  ctx.fill();

  // Ears
  ctx.beginPath();
  ctx.moveTo(33, -38);
  ctx.lineTo(34, -46);
  ctx.lineTo(38, -38);
  ctx.closePath();
  ctx.fill();

  // Flowing Black Mane
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(35, -36);
  ctx.lineTo(26, -27);
  ctx.moveTo(28, -27);
  ctx.lineTo(20, -19);
  ctx.moveTo(22, -19);
  ctx.lineTo(14, -13);
  ctx.stroke();

  // Royal Crimson Saddle Cloth
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-14, -16, 28, 12);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.strokeRect(-14, -16, 28, 12);

  // Carved Saddle
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.ellipse(0, -14, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brass Stirrup
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(0, 4);
  ctx.arc(0, 6, 3, 0, Math.PI);
  ctx.stroke();

  // Gilded Bridle & Reins
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(48, -27);
  ctx.lineTo(10, -22);
  ctx.lineTo(-4, -16);
  ctx.stroke();

  ctx.restore();
}

// ----------------------------------------------------
// 3. COLONIAL ERA: KERETA KUDA PUSAKA (ANDONG MATARAM)
// Sits cleanly inside Carriage Staging Bay (1210..1510, 495..625)
// ----------------------------------------------------
function renderCarriagePortal(
  ctx: CanvasRenderingContext2D,
  portal: TimePortalProps,
  _isReady: boolean,
  _time: number
) {
  const px = portal.x;
  const py = portal.y;

  // Subtle wheel track ruts on the cobblestone staging bay
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(px - 120, py + 4);
  ctx.lineTo(px + 120, py + 4);
  ctx.moveTo(px - 120, py + 18);
  ctx.lineTo(px + 120, py + 18);
  ctx.stroke();

  // Historic Carved Wooden Signpost & Brass Lantern ("POS ANDONG") at NW bay corner
  ctx.fillStyle = '#78350f';
  ctx.fillRect(px - 134, py - 42, 7, 46);

  ctx.fillStyle = '#b45309';
  ctx.fillRect(px - 139, py - 53, 17, 13);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(px - 137, py - 51, 13, 9);

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(px - 132, py - 30, 26, 11, 3);
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Harnessed Horse Team
  const steerX = px + 68;
  const steerY = py - 4;

  // Shadow under horse
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(steerX, steerY + 24, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.ellipse(steerX, steerY, 28, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(steerX + 18, steerY - 6);
  ctx.lineTo(steerX + 34, steerY - 24);
  ctx.lineTo(steerX + 46, steerY - 18);
  ctx.lineTo(steerX + 26, steerY + 3);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(steerX - 18, steerY + 6);
  ctx.lineTo(steerX - 20, steerY + 22);
  ctx.moveTo(steerX + 18, steerY + 6);
  ctx.lineTo(steerX + 20, steerY + 22);
  ctx.stroke();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(steerX - 22, steerY + 21, 5, 4);
  ctx.fillRect(steerX + 18, steerY + 21, 5, 4);

  // Leather Harness Trace
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(steerX - 14, steerY);
  ctx.lineTo(px + 8, steerY);
  ctx.stroke();

  // Royal Carriage Body (Andong)
  const carrX = px - 40;
  const carrY = py - 12;

  // Shadow under carriage
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(carrX - 10, carrY + 30, 48, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(carrX - 48, carrY - 24, 72, 36, 6);
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Curved Canopy Roof
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.roundRect(carrX - 52, carrY - 30, 80, 8, 4);
  ctx.fill();

  // Side Window
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(carrX - 36, carrY - 18, 22, 16);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(carrX - 36, carrY - 18, 22, 16);

  // Coachman's Bench & Whip
  ctx.fillStyle = '#451a03';
  ctx.fillRect(carrX + 24, carrY - 16, 12, 18);
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(carrX + 30, carrY - 16);
  ctx.lineTo(carrX + 36, carrY - 36);
  ctx.stroke();

  // Brass Storm Lantern
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(carrX - 54, carrY - 14, 6, 10);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(carrX - 53, carrY - 12, 4, 6);

  // Spoked Wheels
  [-32, 12].forEach((wx, idx) => {
    const wheelR = idx === 0 ? 14 : 11;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(carrX + wx, carrY + 16, wheelR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      ctx.beginPath();
      ctx.moveTo(carrX + wx, carrY + 16);
      ctx.lineTo(carrX + wx + Math.cos(a) * wheelR, carrY + 16 + Math.sin(a) * wheelR);
      ctx.stroke();
    }
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(carrX + wx, carrY + 16, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

// ----------------------------------------------------
// 4. NATIONAL AWAKENING: KERETA API UAP KLASIK (NIS)
// Wheels sit natively on Grand Boulevard Tram Rails (rail1Y=560, rail2Y=605)
// Station Lamp stands squarely on Stasiun Batavia Platform (y=482..545)
// ----------------------------------------------------
function renderTrainPortal(
  ctx: CanvasRenderingContext2D,
  portal: TimePortalProps,
  isReady: boolean,
  time: number
) {
  const px = portal.x;
  const py = portal.y;

  // Cast-Iron Victorian Station Lamp Post anchored on platform north of track (y = 540)
  const lampX = px - 150;
  const lampBaseY = py - 44; // 582 - 44 = 538 (right on platform edge)
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(lampX - 3, lampBaseY - 46, 6, 46);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(lampX - 8, lampBaseY - 56, 16, 12);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(lampX - 6, lampBaseY - 54, 12, 8);

  // Soft lamp glow halo
  const lampGlow = ctx.createRadialGradient(lampX, lampBaseY - 50, 2, lampX, lampBaseY - 50, 24);
  lampGlow.addColorStop(0, 'rgba(254, 240, 138, 0.35)');
  lampGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.arc(lampX, lampBaseY - 50, 24, 0, Math.PI * 2);
  ctx.fill();

  // Coach & Locomotive baseline (wheels rest on rail2Y = 605 = py + 23)
  const idleChug = isReady ? Math.sin(time * 14) * 0.8 : 0;
  const trainY = py + idleChug;
  const coachX = px - 92;

  // Rail shadow beneath train
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.beginPath();
  ctx.ellipse(px - 10, py + 23, 136, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wooden Passenger Coach Behind Locomotive (Gerbong Kayu Klasik)
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(coachX - 48, trainY - 32, 60, 42, 3);
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Coach Clerestory Roof
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(coachX - 50, trainY - 36, 64, 5);

  // Coach Windows
  for (let w = 0; w < 3; w++) {
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(coachX - 42 + w * 18, trainY - 24, 12, 12);
    ctx.strokeStyle = '#451a03';
    ctx.strokeRect(coachX - 42 + w * 18, trainY - 24, 12, 12);
  }

  // Coach Wheels resting on rail2Y
  [coachX - 32, coachX - 4].forEach(cwx => {
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(cwx, py + 14, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(cwx, py + 14, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Coupler bar between coach and engine
  const trainX = px - 18;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(coachX + 12, trainY + 4);
  ctx.lineTo(trainX - 24, trainY + 4);
  ctx.stroke();

  // Locomotive Cylindrical Boiler Body + Dark Smokebox
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(trainX + 15, trainY - 28, 80, 38, [0, 10, 2, 0]);
  ctx.fill();
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.roundRect(trainX + 70, trainY - 28, 25, 38, [0, 10, 2, 0]);
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(trainX + 15, trainY - 28, 80, 38, [0, 10, 2, 0]);
  ctx.stroke();

  // Brass Steam Dome & Structural Bands
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(trainX + 36, trainY - 28, 4, 38);
  ctx.fillRect(trainX + 66, trainY - 28, 4, 38);
  ctx.beginPath();
  ctx.arc(trainX + 51, trainY - 29, 7, Math.PI, 0);
  ctx.fill();

  // Driver Cab + Masinis Silhouette
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(trainX - 25, trainY - 40, 42, 50);
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(trainX - 27, trainY - 44, 46, 5);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(trainX - 15, trainY - 30, 16, 15);
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(trainX - 7, trainY - 22, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Smokestack with Flared Crown
  ctx.fillStyle = '#09090b';
  ctx.fillRect(trainX + 75, trainY - 48, 13, 22);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(trainX + 71, trainY - 51, 21, 5);

  // Rising Animated Steam Puffs (kept below badge clearance)
  for (let p = 0; p < 3; p++) {
    const phase = ((time * 0.75 + p * 0.33) % 1);
    const sx = trainX + 81 - phase * 26;
    const sy = trainY - 55 - phase * 26;
    const sr = 6 + phase * 10;
    const sa = (1 - phase) * 0.58;
    ctx.fillStyle = `rgba(241, 245, 249, ${sa.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Locomotive Headlight & Pulsing Forward Beam
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(trainX + 95, trainY - 16, 10, 12);
  const beamAlpha = isReady ? 0.28 + Math.sin(time * 4) * 0.08 : 0.16;
  ctx.fillStyle = `rgba(254, 240, 138, ${beamAlpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.moveTo(trainX + 105, trainY - 10);
  ctx.lineTo(trainX + 158, trainY - 28);
  ctx.lineTo(trainX + 158, trainY + 14);
  ctx.closePath();
  ctx.fill();

  // Steam Cylinder Block & Cowcatcher
  ctx.fillStyle = '#334155';
  ctx.fillRect(trainX + 86, trainY + 2, 12, 11);
  ctx.fillStyle = '#b91c1c';
  ctx.beginPath();
  ctx.moveTo(trainX + 95, trainY + 10);
  ctx.lineTo(trainX + 112, trainY + 18);
  ctx.lineTo(trainX + 95, trainY + 18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Red Iron Driving Wheels with Spokes resting squarely on rail2Y
  [trainX + 28, trainX + 56, trainX + 84].forEach(wx => {
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.arc(wx, py + 12, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(wx, py + 12, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Connecting Drive Rod
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(trainX + 28, py + 12);
  ctx.lineTo(trainX + 92, py + 8);
  ctx.stroke();
}

// ----------------------------------------------------
// 5. PROCLAMATION 1945: MOBIL KLASIK PERJUANGAN
// Sits squarely inside Presidential Car Departure Bay (1295..1520, 495..630)
// without duplicating the Pegangsaan Timur flagpole
// ----------------------------------------------------
function renderCarPortal(
  ctx: CanvasRenderingContext2D,
  portal: TimePortalProps,
  _isReady: boolean,
  _time: number
) {
  const px = portal.x;
  const py = portal.y;

  // Crisp ceremonial guide lines & red-white corner bollards inside Departure Bay
  ctx.fillStyle = 'rgba(248, 250, 252, 0.6)';
  for (let r = -75; r <= 65; r += 36) {
    ctx.fillRect(px + r, py + 24, 18, 3);
  }

  [-46, 46].forEach((by, idx) => {
    const bx = px - 102;
    ctx.fillStyle = idx === 0 ? '#ef4444' : '#f8fafc';
    ctx.beginPath();
    ctx.arc(bx, py + by, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // 1945 Vintage Presidential Roadster centered in bay
  const carX = px;
  const carY = py + 2;

  ctx.save();
  ctx.translate(carX, carY);

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(2, 18, 72, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Headlight Light Cones
  ctx.fillStyle = 'rgba(254, 240, 138, 0.22)';
  ctx.beginPath();
  ctx.moveTo(70, -4);
  ctx.lineTo(118, -22);
  ctx.lineTo(118, 16);
  ctx.closePath();
  ctx.fill();

  // Car Body - Deep Midnight Navy Streamliner
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.moveTo(-65, -6);
  ctx.lineTo(-48, -24);
  ctx.lineTo(16, -24);
  ctx.lineTo(32, -14);
  ctx.lineTo(70, -11);
  ctx.lineTo(72, 0);
  ctx.lineTo(-65, 0);
  ctx.closePath();
  ctx.fill();

  // Chrome Side Molding Stripe
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-62, -4);
  ctx.lineTo(68, -4);
  ctx.stroke();

  // Pontoon Mudguards
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-38, 1, 17, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(44, 1, 17, Math.PI, 0);
  ctx.fill();

  // Chrome Radiator Grille
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(66, -11, 6, 12);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1;
  ctx.strokeRect(66, -11, 6, 12);

  // Split Curved Windshield
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(15, -24);
  ctx.lineTo(7, -36);
  ctx.stroke();

  // Diplomatic Miniature Merah-Putih Flag on Front Fender
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, -11);
  ctx.lineTo(64, -34);
  ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(64, -34, 15, 6);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(64, -28, 15, 6);

  // Classic White-Wall Wheels
  [-38, 44].forEach(wx => {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(wx, 8, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(wx, 8, 9, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(wx, 8, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

// ----------------------------------------------------
// 6. DEFENDING INDEPENDENCE: PESAWAT SAYAP MERDEKA (RI-001)
// Rests natively on Emergency Airstrip Runway (1140..1500, 760..1000)
// ----------------------------------------------------
function renderPlanePortal(
  ctx: CanvasRenderingContext2D,
  portal: TimePortalProps,
  isReady: boolean,
  time: number
) {
  const px = portal.x;
  const py = portal.y;

  // Striped Windsock positioned cleanly at NW runway apron shoulder (1182, 794)
  const sockX = px - 158;
  const sockBaseY = py - 52;
  const sockY = py - 86;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sockX, sockBaseY);
  ctx.lineTo(sockX, sockY);
  ctx.stroke();

  const sockWave = Math.sin(time * 5) * 4;
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.moveTo(sockX, sockY);
  ctx.lineTo(sockX + 26, sockY + 2 + sockWave);
  ctx.lineTo(sockX + 24, sockY + 12 + sockWave);
  ctx.lineTo(sockX, sockY + 14);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(sockX + 8, sockY + 1);
  ctx.lineTo(sockX + 16, sockY + 2 + sockWave * 0.6);
  ctx.lineTo(sockX + 15, sockY + 12 + sockWave * 0.6);
  ctx.lineTo(sockX + 8, sockY + 13);
  ctx.closePath();
  ctx.fill();

  // Historic Twin-Engine Monoplane (Dakota RI-001 Seulawah)
  const idleVib = isReady ? Math.sin(time * 28) * 0.6 : 0;
  const planeX = px - 6;
  const planeY = py - 4 + idleVib;

  const drawParkedProp = (prx: number, pry: number, rad: number, phaseOffset: number) => {
    const spin = time * (isReady ? 34 : 16) + phaseOffset;
    ctx.fillStyle = 'rgba(241, 245, 249, 0.22)';
    ctx.beginPath();
    ctx.ellipse(prx, pry, 3.5, rad, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    for (let b = 0; b < 3; b++) {
      const ang = spin + (b * Math.PI * 2) / 3;
      const tipY = Math.sin(ang) * rad;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(prx, pry);
      ctx.lineTo(prx + Math.cos(ang) * 1.5, pry + tipY);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(prx + Math.cos(ang) * 1.5, pry + tipY * 0.92, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(prx + 1, pry, 3.5, 0, Math.PI * 2);
    ctx.fill();
  };

  ctx.save();
  ctx.translate(planeX, planeY);

  // Runway shadow under wings & fuselage
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.beginPath();
  ctx.ellipse(-4, 26 - idleVib, 82, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wheel chocks & marshalling stop bar
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(4, 25 - idleVib, 15, 3);

  // Far Wing & Far Engine Nacelle
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.moveTo(6, -5);
  ctx.lineTo(-4, -32);
  ctx.lineTo(-22, -30);
  ctx.lineTo(-18, -5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(-2, -20, 20, 9, 3);
  ctx.fill();
  drawParkedProp(19, -15.5, 11, 1.2);

  // Far Horizontal Tailplane
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.moveTo(-60, -5);
  ctx.lineTo(-72, -16);
  ctx.lineTo(-80, -14);
  ctx.lineTo(-72, -4);
  ctx.closePath();
  ctx.fill();

  // Tail Fin & Indonesian Flag
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(-60, -6);
  ctx.lineTo(-84, -36);
  ctx.lineTo(-66, -36);
  ctx.lineTo(-48, -6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-80, -35, 14, 7.5);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-80, -27.5, 14, 7.5);

  // Blinking Tail Beacon
  const tailBeacon = Math.sin(time * 8) > 0.25;
  ctx.fillStyle = tailBeacon ? '#ef4444' : '#7f1d1d';
  ctx.beginPath();
  ctx.arc(-76, -37, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Aircraft Fuselage
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(-80, -6);
  ctx.quadraticCurveTo(0, -17, 64, -9);
  ctx.quadraticCurveTo(82, 0, 66, 9);
  ctx.quadraticCurveTo(0, 15, -72, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Merah-Putih Cheatline & Cabin Portholes
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-58, -3, 122, 3.5);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-58, 0.5, 122, 2);
  for (let p = 0; p < 4; p++) {
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(-44 + p * 16, -8, 6, 4);
  }

  // Cockpit Windows
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.moveTo(42, -10);
  ctx.lineTo(58, -7);
  ctx.lineTo(53, -2);
  ctx.lineTo(40, -4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7dd3fc';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Tailwheel & Main Landing Gear
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-66, 9, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(10, 8);
  ctx.lineTo(10, 22);
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(10, 22, 5, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Near Swept Wing, Engine Nacelle & Navigation Light
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.moveTo(-4, 0);
  ctx.lineTo(24, 30);
  ctx.lineTo(-14, 30);
  ctx.lineTo(-28, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Near Engine Cowling & Spinning Propeller
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(4, 7, 26, 11, 3.5);
  ctx.fill();
  drawParkedProp(32, 12.5, 14, 0);

  // Wingtip Green Strobe
  const wingAlpha = 0.55 + Math.sin(time * 9) * 0.45;
  ctx.fillStyle = `rgba(34, 197, 94, ${(wingAlpha * 0.35).toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(22, 28, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(22, 28, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ----------------------------------------------------
// UNIFORM VEHICLE STATUS BADGE (CLEAN, COMPACT & ELEVATED)
// ----------------------------------------------------
function renderVehicleBadge(
  ctx: CanvasRenderingContext2D,
  chapterId: string,
  portal: TimePortalProps,
  isReady: boolean,
  time: number,
  isNearby: boolean
) {
  let vehicleLabel = '';
  switch (chapterId) {
    case 'ch1_nusantara_kuno':
      vehicleLabel = 'KAPAL JUNG SAMUDERA';
      break;
    case 'ch2_kedatangan_eropa':
      vehicleLabel = 'KUDA KSATRIA WAKTU';
      break;
    case 'ch3_masa_penjajahan':
      vehicleLabel = 'KERETA KUDA PUSAKA';
      break;
    case 'ch4_kebangkitan_nasional':
      vehicleLabel = 'KERETA UAP BATAVIA';
      break;
    case 'ch5_proklamasi_1945':
      vehicleLabel = 'MOBIL PERJUANGAN 1945';
      break;
    case 'ch6_mempertahankan_kemerdekaan':
    default:
      vehicleLabel = 'PESAWAT SAYAP MERDEKA';
      break;
  }

  const statusText = isReady
    ? isNearby
      ? '[E / KETUK] BERANGKAT SEKARANG'
      : 'SIAP MENEMBUS WAKTU [E]'
    : 'TERKUNCI • SELESAIKAN MISI';

  const floatOffset = Math.sin(time * 3) * 3;
  const badgeY = portal.y - 104 + floatOffset;

  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  const titleW = ctx.measureText(vehicleLabel).width;
  ctx.font = '600 10.5px "Plus Jakarta Sans", sans-serif';
  const subW = ctx.measureText(statusText).width;

  const boxW = Math.max(titleW, subW) + 38;
  const boxH = 40;
  const boxX = portal.x - boxW / 2;
  const boxY = badgeY - boxH / 2;

  ctx.save();

  // Drop Shadow
  ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY + 3, boxW, boxH, 10);
  ctx.fill();

  // Plaque Surface
  ctx.fillStyle = isReady
    ? isNearby
      ? 'rgba(12, 74, 110, 0.96)'
      : 'rgba(15, 23, 42, 0.94)'
    : 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 10);
  ctx.fill();

  // Plaque Border
  ctx.strokeStyle = isReady
    ? isNearby
      ? '#7dd3fc'
      : '#38bdf8'
    : 'rgba(100, 116, 139, 0.6)';
  ctx.lineWidth = isReady ? (isNearby ? 2.2 : 1.6) : 1;
  ctx.stroke();

  // Top Accent Bar
  if (isReady) {
    ctx.fillStyle = isNearby ? '#facc15' : '#38bdf8';
    ctx.beginPath();
    ctx.roundRect(boxX + 12, boxY + 2, boxW - 24, 2.5, 2);
    ctx.fill();
  }

  // Downward Pointer Caret
  ctx.fillStyle = isReady
    ? isNearby
      ? 'rgba(12, 74, 110, 0.96)'
      : 'rgba(15, 23, 42, 0.94)'
    : 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.moveTo(portal.x - 6, boxY + boxH - 1);
  ctx.lineTo(portal.x + 6, boxY + boxH - 1);
  ctx.lineTo(portal.x, boxY + boxH + 6);
  ctx.closePath();
  ctx.fill();

  // Status Indicator Dot + Title Line
  ctx.fillStyle = isReady ? (isNearby ? '#facc15' : '#38bdf8') : '#64748b';
  ctx.beginPath();
  ctx.arc(portal.x - titleW / 2 - 8, badgeY - 7, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 11.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(vehicleLabel, portal.x + 4, badgeY - 7);

  // Subtitle Line
  ctx.fillStyle = isReady ? (isNearby ? '#fef08a' : '#7dd3fc') : '#94a3b8';
  ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(statusText, portal.x, badgeY + 9);

  ctx.restore();
}
