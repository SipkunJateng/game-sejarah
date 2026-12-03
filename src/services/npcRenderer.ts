import { NPC } from '../types/game';

/**
 * Historical NPC Character Renderer
 * Renders each historical figure with authentic period attire, accessories,
 * headgear, facial characteristics, and symbolic historical items.
 */
export function renderHistoricalNPC(
  ctx: CanvasRenderingContext2D,
  npc: NPC,
  animTimer: number,
  isQuestTarget: boolean
): boolean {
  ctx.save();
  const idleBob = Math.sin(animTimer * 3 + npc.x) * 2;
  const x = npc.x;
  const y = npc.y + idleBob;
  const dir = npc.direction || 'down';
  const flipX = dir === 'left' ? -1 : 1;

  // 1. Shadow beneath NPC
  ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.beginPath();
  ctx.ellipse(x, npc.y + 22, 16, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw Specific Characters based on NPC ID
  switch (npc.id) {
    case 'npc_gajah_mada':
      drawGajahMada(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_mpu_prapanca':
      drawMpuPrapanca(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_ki_canggu':
    case 'npc_ki_ageng':
    case 'npc_syahbandar_banten':
      drawSyahbandar(ctx, x, y, animTimer, flipX, npc.id);
      break;
    case 'npc_saudagar_gujarat':
      drawSaudagarGujarat(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_pak_karto':
      drawPakKarto(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_kyai_mojo':
      drawKyaiMojo(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_diponegoro':
      drawPangeranDiponegoro(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_soetomo':
      drawDrSoetomo(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_wr_supratman':
      drawWrSupratman(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_sukarni':
      drawSukarni(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_sayuti_melik':
      drawSayutiMelik(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_soekarno':
      drawSoekarnoHatta(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_cak_durasim':
      drawArekSuroboyo(ctx, x, y, animTimer, flipX);
      break;
    case 'npc_bung_tomo':
      drawBungTomo(ctx, x, y, animTimer, flipX);
      break;
    default:
      drawGenericHistoricalNPC(ctx, x, y, animTimer, flipX, npc);
      break;
  }

  // Quest Notification Indicator
  const indicator = isQuestTarget ? '!' : npc.questIndicator;
  if (indicator) {
    const bubbleY = npc.y - 52 + Math.sin(animTimer * 6) * 3;
    const bubbleColor = isQuestTarget ? '#f59e0b' : '#38bdf8';

    // Glow
    ctx.fillStyle = isQuestTarget ? 'rgba(245, 158, 11, 0.3)' : 'rgba(56, 189, 248, 0.3)';
    ctx.beginPath();
    ctx.arc(x, bubbleY, 18, 0, Math.PI * 2);
    ctx.fill();

    // Bubble
    ctx.fillStyle = bubbleColor;
    ctx.beginPath();
    ctx.arc(x, bubbleY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Text
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(indicator, x, bubbleY);
  }

  // Name & Title Labels with clean readable pill
  const nameY = npc.y + 36;
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  const nameW = ctx.measureText(npc.name).width;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.roundRect(x - nameW / 2 - 8, nameY - 9, nameW + 16, 18, 6);
  ctx.fill();
  ctx.strokeStyle = isQuestTarget ? '#f59e0b' : 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(npc.name, x, nameY);

  // Subtitle
  ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText(npc.title, x, nameY + 14);

  ctx.restore();
  return true;
}

// ==========================================
// 1. MAHAPATIH GAJAH MADA
// ==========================================
function drawGajahMada(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Broad Muscular Torso (Tanned bronze skin)
  ctx.fillStyle = '#c28555';
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 10, 26, 20, 4);
  ctx.fill();

  // Red & Gold Royal Songket Kain Jarik (Lower Body)
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(x - 12, y + 8, 24, 14);

  // Gold embroidery stripes
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(x - 12, y + 12, 24, 3);
  ctx.fillRect(x - 12, y + 18, 24, 2);

  // Golden Waist Belt & Buckle (Pending Emas)
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x - 13, y + 6, 26, 4);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(x - 4, y + 5, 8, 6);

  // Golden Chest Ornament / Pectoral Necklace (Kalung Praba Majapahit)
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.moveTo(x - 9, y - 8);
  ctx.lineTo(x + 9, y - 8);
  ctx.lineTo(x, y - 1);
  ctx.closePath();
  ctx.fill();

  // Golden Shoulder & Upper Arm Bands (Kelat Bahu Emas)
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(x - 15, y - 6, 3, 7);
  ctx.fillRect(x + 12, y - 6, 3, 7);

  // Muscular Arms
  ctx.fillStyle = '#c28555';
  ctx.fillRect(x - 16, y - 1, 4, 12);
  ctx.fillRect(x + 12, y - 1, 4, 12);

  // Head (Tanned skin)
  ctx.fillStyle = '#c28555';
  ctx.beginPath();
  ctx.arc(x, y - 20, 11, 0, Math.PI * 2);
  ctx.fill();

  // Resolute Warrior Jaw & Stern Mustache
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 16);
  ctx.quadraticCurveTo(x, y - 14, x + 6, y - 16);
  ctx.quadraticCurveTo(x, y - 18, x - 6, y - 16);
  ctx.fill();

  // Warrior Eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 5, y - 22, 3, 2.5);
  ctx.fillRect(x + 2, y - 22, 3, 2.5);

  // Majestic Golden Headband & Royal Hair Crown (Kuluk Praba Emas)
  ctx.fillStyle = '#1e293b'; // Black hair tied up
  ctx.beginPath();
  ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
  ctx.fill();

  // Golden Crest
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.moveTo(x - 11, y - 25);
  ctx.lineTo(x + 11, y - 25);
  ctx.lineTo(x, y - 35);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ef4444'; // Central Ruby gem
  ctx.beginPath();
  ctx.arc(x, y - 27, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Keris Pusaka tucked at back waist
  ctx.save();
  ctx.translate(x + 10 * flipX, y + 4);
  ctx.rotate(0.3 * flipX);
  ctx.fillStyle = '#78350f'; // Sheath
  ctx.fillRect(0, 0, 4, 16);
  ctx.fillStyle = '#fbbf24'; // Gold dragon hilt
  ctx.beginPath();
  ctx.arc(2, -3, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ==========================================
// 2. MPU PRAPANCA (PUJANGGA AGUNG)
// ==========================================
function drawMpuPrapanca(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Saffron/Purple Priestly Robes (Kasogatan Dharmadyaksa)
  ctx.fillStyle = '#581c87';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 8, 24, 30, 6);
  ctx.fill();

  // Saffron Orange Priestly Sash across shoulder
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 8);
  ctx.lineTo(x - 6, y - 8);
  ctx.lineTo(x + 10, y + 20);
  ctx.lineTo(x + 4, y + 20);
  ctx.closePath();
  ctx.fill();

  // Head (Warm skin tone)
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Serene eyes & sacred forehead tilak
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 4, y - 21, 2.5, 2);
  ctx.fillRect(x + 1.5, y - 21, 2.5, 2);
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(x - 1, y - 26, 2, 4);

  // Buddhist Sage Topknot Hair (Gelung Mahkota Pendeta) + Jasmine garland
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x, y - 27, 6, 0, Math.PI * 2);
  ctx.fill();

  // White Jasmine Flower garland
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - 4, y - 25, 2, 0, Math.PI * 2);
  ctx.arc(x, y - 25, 2, 0, Math.PI * 2);
  ctx.arc(x + 4, y - 25, 2, 0, Math.PI * 2);
  ctx.fill();

  // Holding Lontar Palm Leaf Manuscript
  ctx.fillStyle = '#d97706'; // Dried palm leaf
  ctx.fillRect(x - 14, y + 2, 28, 6);
  ctx.fillStyle = '#dc2626'; // Red binding string
  ctx.fillRect(x - 2, y + 1, 4, 8);
}

// ==========================================
// 3. SYAHBANDAR (KI AGENG CANGGU / KI DAMPU AWANG)
// ==========================================
function drawSyahbandar(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number, id: string) {
  // Traditional Maritime Coastal Beskap / Robe
  ctx.fillStyle = id.includes('banten') ? '#0369a1' : '#78350f';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 9, 24, 28, 6);
  ctx.fill();

  // Batik Sarong Cloth
  ctx.fillStyle = '#d97706';
  ctx.fillRect(x - 11, y + 12, 22, 10);

  // Leather Utility Belt
  ctx.fillStyle = '#451a03';
  ctx.fillRect(x - 12, y + 6, 24, 4);

  // Head
  ctx.fillStyle = '#f5c59e';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Distinguished Grey/Black Beard & Mustache
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 16);
  ctx.lineTo(x + 5, y - 16);
  ctx.lineTo(x, y - 11);
  ctx.closePath();
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 4, y - 21, 2, 2);
  ctx.fillRect(x + 2, y - 21, 2, 2);

  // Javanese / Bantenese Blangkon / Udeng Iket Kepala
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 11, y - 24, 22, 4);

  // Udeng back knot (Mondholan)
  ctx.beginPath();
  ctx.arc(x + 9 * flipX, y - 22, 4, 0, Math.PI * 2);
  ctx.fill();

  // Holding Port Ledger Scroll / Compass
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(x + 8 * flipX, y, 6, 12);
}

// ==========================================
// 4. SAUDAGAR GUJARAT (SULEIMAN AL-HADDAD)
// ==========================================
function drawSaudagarGujarat(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Rich Emerald & Gold Kaftan / Kurta
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 10, 26, 31, 6);
  ctx.fill();

  // Gold Brocade Trim
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(x - 2, y - 10, 4, 30);
  ctx.fillRect(x - 12, y + 8, 24, 3);

  // Head (Warm olive skin)
  ctx.fillStyle = '#e2b388';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Neat Trimmed Dark Beard
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x, y - 16, 7, 0, Math.PI);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 4, y - 22, 2.5, 2);
  ctx.fillRect(x + 1.5, y - 22, 2.5, 2);

  // Silk White & Gold Turban with Emerald Gem Brooch
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(x, y - 26, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 12, y - 26, 24, 5);

  // Emerald jewel on turban
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(x, y - 28, 3, 0, Math.PI * 2);
  ctx.fill();

  // Holding Aromatic Spice Pouch
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.arc(x - 10 * flipX, y + 6, 5, 0, Math.PI * 2);
  ctx.fill();
}

// ==========================================
// 5. PAK KARTO (PETANI DESA)
// ==========================================
function drawPakKarto(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Traditional Rustic Striped Lurik Shirt
  ctx.fillStyle = '#57534e';
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 8, 22, 26, 4);
  ctx.fill();

  // Striped pattern
  ctx.fillStyle = '#a8a29e';
  ctx.fillRect(x - 8, y - 8, 2, 26);
  ctx.fillRect(x - 2, y - 8, 2, 26);
  ctx.fillRect(x + 4, y - 8, 2, 26);

  // Rolled-up Farm Pants
  ctx.fillStyle = '#292524';
  ctx.fillRect(x - 9, y + 12, 18, 10);

  // Head (Sun-tanned skin)
  ctx.fillStyle = '#b47b4d';
  ctx.beginPath();
  ctx.arc(x, y - 19, 10, 0, Math.PI * 2);
  ctx.fill();

  // Friendly weathered face
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(x - 4, y - 20, 2, 2);
  ctx.fillRect(x + 2, y - 20, 2, 2);

  // Traditional Woven Conical Caping Hat
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 22);
  ctx.lineTo(x + 16, y - 22);
  ctx.lineTo(x, y - 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Holding Farming Tool (Cangkul / Arit)
  ctx.fillStyle = '#78350f'; // Wooden handle
  ctx.fillRect(x + 10 * flipX, y - 14, 3, 30);
  ctx.fillStyle = '#94a3b8'; // Iron blade
  ctx.fillRect(x + 7 * flipX, y - 16, 9, 4);
}

// ==========================================
// 6. KYAI MOJO (ULAMA & PENASIHAT)
// ==========================================
function drawKyaiMojo(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Forest Green Ulama Robe
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 9, 24, 30, 6);
  ctx.fill();

  // White inner garment
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x - 3, y - 9, 6, 20);

  // Head
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Wise Grey Beard
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.arc(x, y - 15, 6, 0, Math.PI);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 4, y - 21, 2, 2);
  ctx.fillRect(x + 2, y - 21, 2, 2);

  // Pristine White Islamic Scholar Turban (Serban Ulama)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y - 26, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 12, y - 26, 24, 5);

  // Prayer Tasbih Beads in Hand
  ctx.fillStyle = '#78350f';
  for (let b = 0; b < 5; b++) {
    ctx.beginPath();
    ctx.arc(x - 10 * flipX + (b % 2) * 2, y + 4 + b * 3, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ==========================================
// 7. PANGERAN DIPONEGORO (RADEN SALEH AUTHENTIC PORTRAIT)
// ==========================================
function drawPangeranDiponegoro(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Pristine White Ulama/Warrior Jubah Robe (Jubah Putih Bersejarah)
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 10, 26, 32, 6);
  ctx.fill();

  // Dark Green Velvet Inner Vest (Rompi Hijau Kebangsawanan)
  ctx.fillStyle = '#14532d';
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 10);
  ctx.lineTo(x + 8, y - 10);
  ctx.lineTo(x + 4, y + 8);
  ctx.lineTo(x - 4, y + 8);
  ctx.closePath();
  ctx.fill();

  // Crimson Waist Sash (Sabuk Cinde Merah)
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(x - 12, y + 6, 24, 5);

  // Keris Kyai Nogo Siluman tucked at waist with gold hilt
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(x - 7 * flipX, y + 7, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 9 * flipX, y + 10, 4, 10);

  // Head (Noble Javanese skin)
  ctx.fillStyle = '#f3c299';
  ctx.beginPath();
  ctx.arc(x, y - 21, 10.5, 0, Math.PI * 2);
  ctx.fill();

  // Piercing, visionary eyes & dignified expression
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 5, y - 22, 2.5, 2.5);
  ctx.fillRect(x + 2.5, y - 22, 2.5, 2.5);

  // Signature Pristine White Wrapped Turban (Serban Putih Perjuangan)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y - 27, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 13, y - 27, 26, 6);

  // Turban Cloth drape over shoulder
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(x + 9 * flipX, y - 24);
  ctx.lineTo(x + 13 * flipX, y - 12);
  ctx.lineTo(x + 8 * flipX, y - 12);
  ctx.closePath();
  ctx.fill();

  // Historic Commander Walking Stick (Tongkat Komando Pusaka Kyai Cokro)
  ctx.fillStyle = '#5c2c16'; // Polished dark mahogany wood
  ctx.fillRect(x + 14 * flipX, y - 18, 3.5, 38);

  // Gold rounded knob on stick
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(x + 15.5 * flipX, y - 19, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

// ==========================================
// 8. DR. SOETOMO (STOVIA 1908)
// ==========================================
function drawDrSoetomo(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Crisp White High-Collar STOVIA Medical Uniform (Jas Tutup Putih)
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 10, 24, 28, 5);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Black buttons down the front
  ctx.fillStyle = '#1e293b';
  for (let b = 0; b < 4; b++) {
    ctx.fillRect(x - 1, y - 7 + b * 5, 2, 2);
  }

  // Dark Trousers
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 10, y + 14, 20, 8);

  // Head
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Neat 1900s Physician Mustache
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 4, y - 16, 8, 2);

  // Round Wire-Rim Spectacles / Glasses (Kacamata Bulat Khas)
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x - 4, y - 21, 3.5, 0, Math.PI * 2);
  ctx.arc(x + 4, y - 21, 3.5, 0, Math.PI * 2);
  ctx.moveTo(x - 0.5, y - 21);
  ctx.lineTo(x + 0.5, y - 21);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 5, y - 21.5, 2, 2);
  ctx.fillRect(x + 3, y - 21.5, 2, 2);

  // Traditional Batik Blangkon with back bun (Mondholan)
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 11, y - 24, 22, 4);

  // Mondholan back bun
  ctx.beginPath();
  ctx.arc(x + 9 * flipX, y - 22, 4, 0, Math.PI * 2);
  ctx.fill();

  // Holding Medical Handbook / Stethoscope
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(x + 8 * flipX, y - 2, 6, 10);
}

// ==========================================
// 9. W.R. SUPRATMAN (KOMPONIS INDONESIA RAYA)
// ==========================================
function drawWrSupratman(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Elegant 1928 Vintage Black European Suit & White Shirt
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 10, 24, 28, 5);
  ctx.fill();

  // White Collar Shirt & Black Necktie
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 10);
  ctx.lineTo(x + 4, y - 10);
  ctx.lineTo(x, y - 2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#dc2626'; // Red necktie
  ctx.fillRect(x - 1, y - 8, 2, 9);

  // Head
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Artistic passionate eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 4, y - 21, 2, 2);
  ctx.fillRect(x + 2, y - 21, 2, 2);

  // Combed-back 1920s vintage hairstyle
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
  ctx.fill();

  // Signature Wooden Violin & Bow (Biola Legendaris W.R. Supratman)
  ctx.save();
  ctx.translate(x - 8 * flipX, y - 4);
  ctx.rotate(-0.35 * flipX);

  // Violin Body
  ctx.fillStyle = '#b45309'; // Polished brown spruce wood
  ctx.beginPath();
  ctx.roundRect(-4, 0, 9, 14, 4);
  ctx.fill();

  // Violin Neck
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-1, -7, 3, 8);

  // Horsehair Bow
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(-8, 3, 18, 1.5);
  ctx.restore();
}

// ==========================================
// 10. SUKARNI KARTODIWIRJO (PEMUDA MENTENG 31)
// ==========================================
function drawSukarni(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Khaki-green Youth Combat Shirt with rolled sleeves
  ctx.fillStyle = '#3f6212';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 9, 24, 27, 5);
  ctx.fill();

  // Red & White Ribbon on Chest (Pita Pejuang Merah Putih)
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 8, y - 6, 4, 6);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 4, y - 6, 4, 6);

  // Head
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Fierce Determined Youth Eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 4, y - 21, 2.5, 2);
  ctx.fillRect(x + 2, y - 21, 2.5, 2);

  // Youth Hairstyle with Red-White Headband
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
  ctx.fill();

  // Red White Headband
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 10, y - 23, 20, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 10, y - 20.5, 20, 2);

  // Clenched Fist raised in spirit of independence
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x + 12 * flipX, y - 8, 4, 0, Math.PI * 2);
  ctx.fill();
}

// ==========================================
// 11. SAYUTI MELIK (PENGETIK NASKAH)
// ==========================================
function drawSayutiMelik(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Beige Work Shirt with Dark Suspenders
  ctx.fillStyle = '#d6d3d1';
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 9, 24, 27, 5);
  ctx.fill();

  // Dark Suspenders
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 8, y - 9, 2.5, 27);
  ctx.fillRect(x + 5.5, y - 9, 2.5, 27);

  // Head
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Round glasses
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x - 3.5, y - 21, 3, 0, Math.PI * 2);
  ctx.arc(x + 3.5, y - 21, 3, 0, Math.PI * 2);
  ctx.stroke();

  // 1940s Hair
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
  ctx.fill();

  // Standing with Portable Typewriter (Mesin Ketik Proklamasi)
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 6 * flipX, y + 2, 14, 10);
  ctx.fillStyle = '#f8fafc'; // Paper in typewriter roller
  ctx.fillRect(x + 9 * flipX, y - 4, 8, 6);
}

// ==========================================
// 12. IR. SOEKARNO & DRS. MOHAMMAD HATTA
// ==========================================
function drawSoekarnoHatta(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // 1. Bung Karno (Primary Proclamator)
  // Pristine White Safari Suit with 4 Front Flap Pockets & Epaulets
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 10, 26, 28, 5);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Safari Pockets
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x - 10, y - 6, 6, 5);
  ctx.fillRect(x + 4, y - 6, 6, 5);
  ctx.fillRect(x - 10, y + 6, 6, 6);
  ctx.fillRect(x + 4, y + 6, 6, 6);

  // Black Tie / Collar
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 1.5, y - 9, 3, 7);

  // Head (Tanned Indonesian skin tone)
  ctx.fillStyle = '#f5c59e';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10.5, 0, Math.PI * 2);
  ctx.fill();

  // Charismatic Eyes & Glasses
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 5, y - 21.5, 3, 2.5);
  ctx.fillRect(x + 2, y - 21.5, 3, 2.5);

  // Signature Tall Black Velvet Peci / Kopiah
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 34, 22, 14, 2);
  ctx.fill();

  // Golden inner velvet gleam
  ctx.fillStyle = '#334155';
  ctx.fillRect(x - 9, y - 33, 18, 2);

  // Holding the Sacred Paper of Proclamation (Naskah Proklamasi)
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.roundRect(x + 8 * flipX, y - 4, 10, 14, 2);
  ctx.fill();
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Text lines on paper
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 10 * flipX, y - 1, 6, 1.5);
  ctx.fillRect(x + 10 * flipX, y + 2, 6, 1.5);
  ctx.fillRect(x + 10 * flipX, y + 5, 5, 1.5);
}

// ==========================================
// 13. CAK DURASIM / AREK-AREK SUROBOYO
// ==========================================
function drawArekSuroboyo(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // Revolutionary Sleeveless Combat Shirt
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 9, 22, 27, 4);
  ctx.fill();

  // Crossed Ammunition / Utility Belts across chest
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 9);
  ctx.lineTo(x + 10, y + 16);
  ctx.lineTo(x + 7, y + 16);
  ctx.lineTo(x - 13, y - 9);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = '#e2b388';
  ctx.beginPath();
  ctx.arc(x, y - 19, 10, 0, Math.PI * 2);
  ctx.fill();

  // Bold fearless eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 4, y - 20, 2.5, 2);
  ctx.fillRect(x + 2, y - 20, 2.5, 2);

  // Red and White Warrior Headband (Pita Merah Putih di Dahi)
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x, y - 23, 10, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 11, y - 23, 22, 3);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 11, y - 20, 22, 2.5);

  // Iconic Bamboo Spear (Bambu Runcing dengan Bendera Merah Putih)
  ctx.fillStyle = '#ca8a04'; // Green-yellow bamboo
  ctx.fillRect(x + 12 * flipX, y - 36, 3, 56);

  // Sharpened Spear Tip
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.moveTo(x + 10.5 * flipX, y - 36);
  ctx.lineTo(x + 16.5 * flipX, y - 36);
  ctx.lineTo(x + 13.5 * flipX, y - 48);
  ctx.closePath();
  ctx.fill();

  // Small Merah Putih Pennant on spear
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x + 15 * flipX, y - 34, 8, 3.5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 15 * flipX, y - 30.5, 8, 3.5);
}

// ==========================================
// 14. BUNG TOMO (ORATOR PERTEMPURAN SURABAYA)
// ==========================================
function drawBungTomo(ctx: CanvasRenderingContext2D, x: number, y: number, animTimer: number, flipX: number) {
  // PETA / BKR Military Khaki-Green Jacket with open collar
  ctx.fillStyle = '#4d7c0f';
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 10, 26, 28, 5);
  ctx.fill();

  // Red & White Armband (Pita Merah Putih di Lengan)
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 15, y - 4, 4, 4);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 15, y, 4, 4);

  // Head (Fiery expressive face)
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10.5, 0, Math.PI * 2);
  ctx.fill();

  // Passionate Open Mouth Shouting "MERDEKA!"
  ctx.fillStyle = '#7f1d1d';
  ctx.beginPath();
  ctx.arc(x, y - 16, 3.5, 0, Math.PI);
  ctx.fill();

  // Fiery, commanding orator eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 5, y - 22, 2.5, 2.5);
  ctx.fillRect(x + 2.5, y - 22, 2.5, 2.5);

  // Signature Peaked Military Field Cap (Topi Komando Pejuang)
  ctx.fillStyle = '#365314'; // Military olive green
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 31, 22, 10, 2);
  ctx.fill();

  // Cap Peak Visor
  ctx.fillStyle = '#14532d';
  ctx.fillRect(x - 13, y - 23, 26, 3);

  // Red & White badge on cap
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 3, y - 29, 6, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 3, y - 26.5, 6, 2.5);

  // Broadcast Heavy Chrome Microphone (Mikrofon Siaran Radio Pemberontakan)
  ctx.fillStyle = '#94a3b8'; // Chrome stand
  ctx.fillRect(x + 10 * flipX, y - 16, 3, 28);

  // Vintage Radio Microphone Head
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(x + 11.5 * flipX, y - 20, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Raised Clenched Left Fist in solidarity
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x - 13 * flipX, y - 14, 4, 0, Math.PI * 2);
  ctx.fill();
}

// ==========================================
// GENERIC HISTORICAL FALLBACK
// ==========================================
function drawGenericHistoricalNPC(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  animTimer: number,
  flipX: number,
  npc: NPC
) {
  // Robe / Body
  ctx.fillStyle = npc.colorTheme;
  ctx.beginPath();
  ctx.roundRect(x - 12, y - 9, 24, 28, 6);
  ctx.fill();

  // Head
  ctx.fillStyle = '#fbd5b5';
  ctx.beginPath();
  ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 4, y - 21, 2, 2);
  ctx.fillRect(x + 2, y - 21, 2, 2);
}
