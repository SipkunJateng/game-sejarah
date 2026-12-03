import { BuildingInterior, TileObject } from '../types/game';

/** Non-enclosed structural tiles that remain outdoors without an interior room */
const NON_ENTERABLE_SPRITES = new Set([
  'wood_dock',
  'stone_pier',
  'market_stall',
  'bamboo_flagpole',
  'heroes_monument',
  'sandbag_wall',
  'sugarcane_field'
]);

export function isBuildingEnterable(tile: TileObject): boolean {
  if (tile.type !== 'building' && tile.type !== 'monument') return false;
  if (NON_ENTERABLE_SPRITES.has(tile.spriteType)) return false;
  return Boolean(BUILDING_INTERIORS[tile.id]);
}

export function getBuildingDoorPosition(tile: TileObject): { x: number; y: number } {
  return {
    x: tile.x + tile.width / 2,
    y: tile.y + tile.height + 14
  };
}

export const BUILDING_INTERIORS: Record<string, BuildingInterior> = {
  // ============================================================================
  // BABAK 1: NUSANTARA KUNO (MAJAPAHIT 1350 M)
  // ============================================================================
  t1_house_1: {
    buildingId: 't1_house_1',
    name: 'Rumah Kampung Trowulan',
    subtitle: 'Pondok Pengrajin Tenun & Gerabah Majapahit • Abad ke-14',
    eraId: 'ch1_nusantara_kuno',
    theme: 'majapahit_wood',
    floorStyle: 'bamboo_mat',
    windowLayout: 'left_only',
    roomWidth: 580,
    roomHeight: 440,
    doorX: 290,
    doorY: 406,
    props: [
      { id: 'rug1', x: 185, y: 240, width: 200, height: 105, kind: 'rug', solid: false },
      { id: 'loom1', x: 46, y: 122, width: 128, height: 64, kind: 'loom', label: 'Alat Tenun Lurik' },
      { id: 'pottery1', x: 226, y: 112, width: 124, height: 54, kind: 'pottery_shelf', label: 'Rak Kendi Trowulan' },
      { id: 'hearth1', x: 422, y: 120, width: 112, height: 64, kind: 'hearth', label: 'Tungku Gerabah' },
      { id: 'water1', x: 452, y: 312, width: 82, height: 52, kind: 'water_jar', label: 'Gentong Air Brantas' },
      { id: 'bed1', x: 46, y: 300, width: 118, height: 66, kind: 'bed', label: 'Balai Bambu' }
    ],
    searchSpots: [
      {
        id: 'spot_t1h1_1',
        label: 'Alat Tenun Lurik',
        x: 110,
        y: 210,
        inspectNote: 'Kain tenun geringsing bermotif klasik sedang ditenun di atas kerangka kayu nangka.'
      },
      {
        id: 'spot_t1h1_2',
        label: 'Rak Kendi Trowulan',
        x: 288,
        y: 190,
        inspectNote: 'Gerabah terakota merah khas pengrajin Trowulan masih hangat dan beraroma tanah liat.'
      },
      {
        id: 'spot_t1h1_3',
        label: 'Gentong Air Brantas',
        x: 426,
        y: 338,
        inspectNote: 'Air jernih dari sumur bata Trowulan disimpan di dalam dua gentong tanah liat besar.'
      }
    ]
  },

  t1_house_2: {
    buildingId: 't1_house_2',
    name: 'Rumah Pangeran Anom',
    subtitle: 'Pendopo Saudagar & Ruang Simpan Pusaka Pasar Trowulan',
    eraId: 'ch1_nusantara_kuno',
    theme: 'majapahit_noble',
    floorStyle: 'herringbone',
    windowLayout: 'wide_panoramic',
    roomWidth: 720,
    roomHeight: 480,
    doorX: 230,
    doorY: 446,
    partitions: [
      { x: 440, y: 96, width: 20, height: 158 },
      { x: 440, y: 344, width: 20, height: 120 }
    ],
    innerDoorway: { x: 440, y: 254, width: 20, height: 90, label: 'Ruang Pusaka' },
    artifactPos: { x: 582, y: 255, chamberLabel: 'Ruang Simpan Saudagar' },
    props: [
      { id: 'rug1', x: 115, y: 225, width: 220, height: 135, kind: 'rug', solid: false },
      { id: 'rug2', x: 492, y: 195, width: 180, height: 150, kind: 'rug', solid: false },
      { id: 'bed1', x: 44, y: 118, width: 124, height: 68, kind: 'bed', label: 'Dipan Jati Ukir' },
      { id: 'bookshelf1', x: 244, y: 112, width: 148, height: 54, kind: 'bookshelf', label: 'Lemari Lontar Dagang' },
      { id: 'dining1', x: 148, y: 262, width: 130, height: 58, kind: 'dining_set', label: 'Meja Jamuan Saudagar' },
      { id: 'chest1', x: 538, y: 120, width: 88, height: 52, kind: 'chest', label: 'Peti Perunggu Saudagar' },
      { id: 'pottery1', x: 586, y: 382, width: 84, height: 52, kind: 'pottery_shelf', label: 'Guci Keramik Dinasti' }
    ],
    searchSpots: [
      {
        id: 'spot_t1h2_1',
        label: 'Lemari Lontar Dagang',
        x: 318,
        y: 190,
        inspectNote: 'Daftar catatan tukar rempah cengkeh Maluku dengan porselen dan sutra tersusun rapi.'
      },
      {
        id: 'spot_t1h2_2',
        label: 'Meja Jamuan Saudagar',
        x: 214,
        y: 344,
        inspectNote: 'Anak timbangan tembaga dan cawan porselen halus tertata untuk tamu dagang.'
      }
    ]
  },

  t_gate1: {
    buildingId: 't_gate1',
    name: 'Pelataran Suci Candi Bajang Ratu',
    subtitle: 'Sanggar Pustaka & Dharma Candi Majapahit',
    eraId: 'ch1_nusantara_kuno',
    theme: 'candi_stone',
    floorStyle: 'stone',
    windowLayout: 'high_clerestory',
    roomWidth: 700,
    roomHeight: 490,
    doorX: 350,
    doorY: 456,
    partitions: [
      { x: 16, y: 268, width: 284, height: 20 },
      { x: 400, y: 268, width: 284, height: 20 }
    ],
    innerDoorway: { x: 300, y: 268, width: 100, height: 20, label: 'Ruang Pustaka' },
    artifactPos: { x: 350, y: 196, chamberLabel: 'Sanggar Pustaka Lontar' },
    props: [
      { id: 'rug1', x: 245, y: 315, width: 210, height: 110, kind: 'rug', solid: false },
      { id: 'rug2', x: 230, y: 130, width: 240, height: 120, kind: 'rug', solid: false },
      { id: 'altar1', x: 56, y: 120, width: 136, height: 64, kind: 'altar', label: 'Altar Batu & Pedupaan' },
      { id: 'pottery1', x: 516, y: 122, width: 122, height: 56, kind: 'pottery_shelf', label: 'Kotak Lontar Pujangga' },
      { id: 'torch1', x: 76, y: 312, width: 38, height: 42, kind: 'torch' },
      { id: 'torch2', x: 586, y: 312, width: 38, height: 42, kind: 'torch' },
      { id: 'bookshelf1', x: 64, y: 392, width: 124, height: 54, kind: 'bookshelf', label: 'Rak Pustaka Kakawin' }
    ],
    searchSpots: [
      {
        id: 'spot_tgate_1',
        label: 'Altar Batu & Pedupaan',
        x: 124,
        y: 208,
        inspectNote: 'Asap dupa cendana mengepul lembut di hadapan relief kala pada altar candi.'
      },
      {
        id: 'spot_tgate_2',
        label: 'Rak Pustaka Kakawin',
        x: 212,
        y: 416,
        inspectNote: 'Gulungan naskah mantra dan catatan tata upacara raja tersimpan dalam kotak bambu.'
      }
    ]
  },

  t_palace1: {
    buildingId: 't_palace1',
    name: 'Balairung Keraton Majapahit',
    subtitle: 'Pendopo Agung & Bilik Pusaka Wilwatikta',
    eraId: 'ch1_nusantara_kuno',
    theme: 'majapahit_palace',
    floorStyle: 'wood',
    windowLayout: 'triple',
    roomWidth: 780,
    roomHeight: 520,
    doorX: 250,
    doorY: 486,
    partitions: [
      { x: 490, y: 96, width: 22, height: 170 },
      { x: 490, y: 362, width: 22, height: 142 }
    ],
    innerDoorway: { x: 490, y: 266, width: 22, height: 96, label: 'Bilik Pusaka' },
    artifactPos: { x: 638, y: 270, chamberLabel: 'Bilik Pusaka Wilwatikta' },
    props: [
      { id: 'rug1', x: 145, y: 215, width: 210, height: 215, kind: 'rug', solid: false },
      { id: 'rug2', x: 542, y: 205, width: 192, height: 160, kind: 'rug', solid: false },
      { id: 'throne1', x: 185, y: 114, width: 130, height: 74, kind: 'throne', label: 'Singgasana Wilwatikta' },
      { id: 'pillar1', x: 95, y: 210, width: 34, height: 42, kind: 'pillar' },
      { id: 'pillar2', x: 372, y: 210, width: 34, height: 42, kind: 'pillar' },
      { id: 'weapon1', x: 54, y: 122, width: 92, height: 54, kind: 'weapon_rack', label: 'Rak Tombak Senopati' },
      { id: 'altar1', x: 572, y: 118, width: 132, height: 60, kind: 'altar', label: 'Podium Prasasti Kerajaan' },
      { id: 'chest1', x: 640, y: 400, width: 88, height: 52, kind: 'chest', label: 'Peti Pusaka Keraton' }
    ],
    searchSpots: [
      {
        id: 'spot_tpalace_1',
        label: 'Singgasana Wilwatikta',
        x: 250,
        y: 212,
        inspectNote: 'Bantalan sutra keemasan lambang keagungan Prabu Hayam Wuruk dan Ratu Tribhuwana.'
      },
      {
        id: 'spot_tpalace_2',
        label: 'Peti Pusaka Keraton',
        x: 606,
        y: 424,
        inspectNote: 'Peti besi berlapis perunggu berisi gulungan peta armada laut Senopati Mpu Nala.'
      }
    ]
  },

  // ============================================================================
  // BABAK 2: KEDATANGAN EROPA (BANTEN 1596 M)
  // ============================================================================
  t2_customs: {
    buildingId: 't2_customs',
    name: 'Kantor Pabean Pelabuhan Banten',
    subtitle: 'Pos Pencatatan Kapal & Ruang Kartografi Terpisah',
    eraId: 'ch2_kedatangan_eropa',
    theme: 'colonial_office',
    floorStyle: 'marble',
    windowLayout: 'triple',
    roomWidth: 740,
    roomHeight: 490,
    doorX: 240,
    doorY: 456,
    partitions: [
      { x: 460, y: 96, width: 20, height: 162 },
      { x: 460, y: 350, width: 20, height: 124 }
    ],
    innerDoorway: { x: 460, y: 258, width: 20, height: 92, label: 'Ruang Peta' },
    artifactPos: { x: 602, y: 265, chamberLabel: 'Ruang Kartografi Maritim' },
    props: [
      { id: 'rug1', x: 135, y: 225, width: 210, height: 120, kind: 'rug', solid: false },
      { id: 'rug2', x: 510, y: 205, width: 184, height: 150, kind: 'rug', solid: false },
      { id: 'bookshelf1', x: 56, y: 114, width: 150, height: 56, kind: 'bookshelf', label: 'Arsip Manifest Kapal' },
      { id: 'desk1', x: 254, y: 120, width: 148, height: 64, kind: 'desk', label: 'Meja Syahbandar' },
      { id: 'chest1', x: 66, y: 332, width: 86, height: 52, kind: 'chest', label: 'Peti Bea Cukai' },
      { id: 'map1', x: 532, y: 122, width: 140, height: 68, kind: 'map_table', label: 'Meja Peta Navigasi' }
    ],
    searchSpots: [
      {
        id: 'spot_t2cust_1',
        label: 'Arsip Manifest Kapal',
        x: 130,
        y: 192,
        inspectNote: 'Catatan keluar-masuk jung Tiongkok, kapal Gujarat, dan dhow Arab di Karangantu.'
      },
      {
        id: 'spot_t2cust_2',
        label: 'Peti Bea Cukai',
        x: 174,
        y: 358,
        inspectNote: 'Keping mata uang real Spanyol dan picis timah Kesultanan Banten tersusun rapi.'
      }
    ]
  },

  t2_warehouse: {
    buildingId: 't2_warehouse',
    name: 'Gudang Rempah & Lada Kesultanan',
    subtitle: 'Penyimpanan Lada Hitam, Pala & Ruang Sampel Ekspor',
    eraId: 'ch2_kedatangan_eropa',
    theme: 'warehouse',
    floorStyle: 'wood',
    windowLayout: 'high_clerestory',
    roomWidth: 740,
    roomHeight: 490,
    doorX: 370,
    doorY: 456,
    partitions: [
      { x: 16, y: 266, width: 304, height: 20 },
      { x: 420, y: 266, width: 304, height: 20 }
    ],
    innerDoorway: { x: 320, y: 266, width: 100, height: 20, label: 'Gudang Ekspor' },
    artifactPos: { x: 370, y: 194, chamberLabel: 'Ruang Sampel Rempah Pilihan' },
    props: [
      { id: 'crate1', x: 58, y: 120, width: 122, height: 66, kind: 'crate', label: 'Tumpukan Karung Lada' },
      { id: 'crate2', x: 560, y: 120, width: 124, height: 66, kind: 'crate', label: 'Peti Cengkeh Maluku' },
      { id: 'chest1', x: 210, y: 118, width: 96, height: 56, kind: 'chest', label: 'Peti Segel Kesultanan' },
      { id: 'table1', x: 86, y: 326, width: 132, height: 58, kind: 'table', label: 'Meja Timbangan Kuningan' },
      { id: 'crate3', x: 520, y: 324, width: 118, height: 64, kind: 'crate', label: 'Peti Sampel Ekspor' }
    ],
    searchSpots: [
      {
        id: 'spot_t2wh_1',
        label: 'Meja Timbangan Kuningan',
        x: 244,
        y: 356,
        inspectNote: 'Aroma tajam lada hitam Lampung-Banten yang baru diturunkan dari perahu layar.'
      },
      {
        id: 'spot_t2wh_2',
        label: 'Peti Cengkeh Maluku',
        x: 620,
        y: 210,
        inspectNote: 'Karung goni berikat tali rami penuh cengkeh kering bernilai setara emas di Eropa.'
      }
    ]
  },

  t2_house_1: {
    buildingId: 't2_house_1',
    name: 'Wisma Syahbandar Banten',
    subtitle: 'Ruang Kerja Maritim & Serambi Pengawas Karangantu',
    eraId: 'ch2_kedatangan_eropa',
    theme: 'pesisir_harbor',
    floorStyle: 'herringbone',
    windowLayout: 'wide_panoramic',
    roomWidth: 660,
    roomHeight: 450,
    doorX: 195,
    doorY: 416,
    props: [
      { id: 'rug1', x: 85, y: 220, width: 220, height: 125, kind: 'rug', solid: false },
      { id: 'screen1', x: 370, y: 114, width: 24, height: 140, kind: 'screen_divider', label: 'Sekat Jati Pesisir' },
      { id: 'desk1', x: 58, y: 118, width: 142, height: 62, kind: 'desk', label: 'Meja Surat Syahbandar' },
      { id: 'bookshelf1', x: 222, y: 114, width: 132, height: 54, kind: 'bookshelf', label: 'Kitab Hukum Maritim' },
      { id: 'map1', x: 432, y: 120, width: 156, height: 68, kind: 'map_table', label: 'Peta Bandar Karangantu' },
      { id: 'bed1', x: 460, y: 294, width: 130, height: 68, kind: 'bed', label: 'Peraduan Kayu Jati' }
    ],
    searchSpots: [
      {
        id: 'spot_t2h1_1',
        label: 'Kitab Hukum Maritim',
        x: 288,
        y: 192,
        inspectNote: 'Salinan Undang-Undang Laut Malaka dan aturan tata niaga pelabuhan Banten tersusun rapi.'
      },
      {
        id: 'spot_t2h1_2',
        label: 'Meja Surat Syahbandar',
        x: 128,
        y: 204,
        inspectNote: 'Surat titah Sultan Maulana Muhammad tentang kewaspadaan terhadap kapal asing bertutup tinta merah.'
      },
      {
        id: 'spot_t2h1_3',
        label: 'Peta Bandar Karangantu',
        x: 510,
        y: 212,
        inspectNote: 'Tanda posisi sandar jung Tiongkok dan kapal Gujarat tercatat jelas di atas peta pesisir.'
      }
    ]
  },

  t2_house_2: {
    buildingId: 't2_house_2',
    name: 'Kediaman Saudagar Pesisir',
    subtitle: 'Galeri Sutra, Rempah & Kamar Singgah Nusantara',
    eraId: 'ch2_kedatangan_eropa',
    theme: 'merchant_peranakan',
    floorStyle: 'peranakan_tile',
    windowLayout: 'symmetric',
    roomWidth: 620,
    roomHeight: 470,
    doorX: 430,
    doorY: 436,
    props: [
      { id: 'rug1', x: 280, y: 230, width: 220, height: 125, kind: 'rug', solid: false },
      { id: 'screen1', x: 222, y: 235, width: 24, height: 138, kind: 'screen_divider', label: 'Sketsel Ukiran Cina' },
      { id: 'bed1', x: 48, y: 120, width: 126, height: 68, kind: 'bed', label: 'Balai Sutra Pesisir' },
      { id: 'chest1', x: 54, y: 292, width: 92, height: 54, kind: 'chest', label: 'Peti Kain Songket' },
      { id: 'pottery1', x: 274, y: 114, width: 136, height: 54, kind: 'pottery_shelf', label: 'Guci Minyak Kayu Putih' },
      { id: 'dining1', x: 356, y: 256, width: 146, height: 60, kind: 'dining_set', label: 'Meja Jamuan Teh' },
      { id: 'cabinet1', x: 446, y: 114, width: 120, height: 56, kind: 'cabinet', label: 'Bufet Porselen Canton' }
    ],
    searchSpots: [
      {
        id: 'spot_t2h2_1',
        label: 'Peti Kain Songket',
        x: 170,
        y: 318,
        inspectNote: 'Kain tenun benang emas Palembang dan batik pesisiran yang siap ditukar dengan rempah.'
      },
      {
        id: 'spot_t2h2_2',
        label: 'Guci Minyak Kayu Putih',
        x: 342,
        y: 192,
        inspectNote: 'Guci-guci kecil berisi minyak atsiri dan kapur barus dari Barus serta Ambon.'
      },
      {
        id: 'spot_t2h2_3',
        label: 'Meja Jamuan Teh',
        x: 428,
        y: 338,
        inspectNote: 'Sempoa kayu tua, teko porselen, dan catatan daftar pelabuhan singgah kapal Bugis.'
      }
    ]
  },

  // ============================================================================
  // BABAK 3: PERANG JAWA (DIPONEGORO 1825 M)
  // ============================================================================
  t3_house_1: {
    buildingId: 't3_house_1',
    name: 'Rumah Joglo Tegalrejo',
    subtitle: 'Omah Ndalem & Pawon Keluarga Tani Desa Tegalrejo',
    eraId: 'ch3_masa_penjajahan',
    theme: 'village_joglo',
    floorStyle: 'wood',
    windowLayout: 'symmetric',
    roomWidth: 640,
    roomHeight: 460,
    doorX: 320,
    doorY: 426,
    props: [
      { id: 'rug1', x: 210, y: 232, width: 220, height: 115, kind: 'rug', solid: false },
      { id: 'pillar1', x: 190, y: 205, width: 28, height: 36, kind: 'pillar' },
      { id: 'pillar2', x: 422, y: 205, width: 28, height: 36, kind: 'pillar' },
      { id: 'bed1', x: 48, y: 120, width: 124, height: 68, kind: 'bed', label: 'Amben Bambu' },
      { id: 'loom1', x: 252, y: 116, width: 136, height: 58, kind: 'loom', label: 'Alat Tenun Desa' },
      { id: 'hearth1', x: 468, y: 118, width: 118, height: 66, kind: 'hearth', label: 'Pawon Kayu Bakar' },
      { id: 'water1', x: 492, y: 318, width: 88, height: 52, kind: 'water_jar', label: 'Gentong Air Sumur' },
      { id: 'dining1', x: 256, y: 266, width: 128, height: 56, kind: 'dining_set', label: 'Meja Singkong Rebus' }
    ],
    searchSpots: [
      {
        id: 'spot_t3h1_1',
        label: 'Amben Bambu',
        x: 110,
        y: 210,
        inspectNote: 'Caping anyaman bambu dan cangkul yang biasa dipakai Pak Karto sejak fajar menyingsing.'
      },
      {
        id: 'spot_t3h1_2',
        label: 'Pawon Kayu Bakar',
        x: 526,
        y: 208,
        inspectNote: 'Panci tanah liat masih mengepulkan aroma jahe dan gula aren untuk menghangatkan badan.'
      },
      {
        id: 'spot_t3h1_3',
        label: 'Meja Singkong Rebus',
        x: 320,
        y: 344,
        inspectNote: 'Bekal sederhana rakyat desa di tengah beratnya pajak tanam paksa kolonial.'
      }
    ]
  },

  t3_house_2: {
    buildingId: 't3_house_2',
    name: 'Pondok Pasukan Selarong',
    subtitle: 'Barak Tidur Prajurit & Gudang Ransum Laskar 1825',
    eraId: 'ch3_masa_penjajahan',
    theme: 'guerrilla_barrack',
    floorStyle: 'bamboo_mat',
    windowLayout: 'right_only',
    roomWidth: 680,
    roomHeight: 430,
    doorX: 190,
    doorY: 396,
    props: [
      { id: 'rug1', x: 64, y: 225, width: 220, height: 110, kind: 'rug', solid: false },
      { id: 'bunk1', x: 430, y: 116, width: 196, height: 74, kind: 'bunk_beds', label: 'Dipan Tidur Laskar' },
      { id: 'weapon1', x: 54, y: 118, width: 126, height: 54, kind: 'weapon_rack', label: 'Rak Bambu Runcing' },
      { id: 'crate1', x: 228, y: 120, width: 120, height: 66, kind: 'crate', label: 'Lumbung Gabah' },
      { id: 'hearth1', x: 506, y: 288, width: 116, height: 64, kind: 'hearth', label: 'Kuali Wedang Jahe' },
      { id: 'water1', x: 382, y: 304, width: 84, height: 52, kind: 'water_jar', label: 'Tempayan Air Minum' }
    ],
    searchSpots: [
      {
        id: 'spot_t3h2_1',
        label: 'Rak Bambu Runcing',
        x: 116,
        y: 196,
        inspectNote: 'Bilah bambu pilihan diraut tajam oleh para santri pendukung laskar Pangeran Diponegoro.'
      },
      {
        id: 'spot_t3h2_2',
        label: 'Lumbung Gabah',
        x: 288,
        y: 210,
        inspectNote: 'Cadangan beras dan palawija yang disumbangkan secara sukarela oleh desa-desa sekitar.'
      },
      {
        id: 'spot_t3h2_3',
        label: 'Kuali Wedang Jahe',
        x: 484,
        y: 320,
        inspectNote: 'Bara kayu jati menjaga minuman hangat siap dibagikan untuk penjaga malam.'
      }
    ]
  },

  t3_shack: {
    buildingId: 't3_shack',
    name: 'Pos Mandor Desa',
    subtitle: 'Pos Pencatatan & Ruang Arsip Cultuurstelsel',
    eraId: 'ch3_masa_penjajahan',
    theme: 'bamboo_outpost',
    floorStyle: 'bamboo_mat',
    windowLayout: 'left_only',
    roomWidth: 700,
    roomHeight: 470,
    doorX: 225,
    doorY: 436,
    partitions: [
      { x: 430, y: 96, width: 20, height: 152 },
      { x: 430, y: 340, width: 20, height: 114 }
    ],
    innerDoorway: { x: 430, y: 248, width: 20, height: 92, label: 'Ruang Arsip' },
    artifactPos: { x: 567, y: 262, chamberLabel: 'Ruang Arsip Mandor' },
    props: [
      { id: 'rug1', x: 115, y: 225, width: 200, height: 115, kind: 'rug', solid: false },
      { id: 'rug2', x: 480, y: 200, width: 174, height: 145, kind: 'rug', solid: false },
      { id: 'cabinet1', x: 64, y: 114, width: 120, height: 56, kind: 'cabinet', label: 'Lemari Buku Setoran' },
      { id: 'crate1', x: 254, y: 120, width: 120, height: 66, kind: 'crate', label: 'Peti Pajak Tebu' },
      { id: 'table1', x: 94, y: 274, width: 96, height: 52, kind: 'table', label: 'Meja Timbang Hasil Bumi' },
      { id: 'desk1', x: 494, y: 118, width: 146, height: 62, kind: 'desk', label: 'Meja Arsip Mandor' }
    ],
    searchSpots: [
      {
        id: 'spot_t3shack_1',
        label: 'Lemari Buku Setoran',
        x: 124,
        y: 192,
        inspectNote: 'Tumpukan buku kwitansi pajak tanah dan denda keterlambatan panen milik pejabat kolonial.'
      },
      {
        id: 'spot_t3shack_2',
        label: 'Peti Pajak Tebu',
        x: 314,
        y: 210,
        inspectNote: 'Karung gula mentah berlabel maskapai dagang kolonial yang siap diangkut ke gudang kota.'
      }
    ]
  },

  t3_cave: {
    buildingId: 't3_cave',
    name: 'Markas Dalam Gua Selarong',
    subtitle: 'Tempat Semadi & Musyawarah Perang Jawa',
    eraId: 'ch3_masa_penjajahan',
    theme: 'cave',
    floorStyle: 'stone',
    windowLayout: 'none',
    roomWidth: 680,
    roomHeight: 470,
    doorX: 340,
    doorY: 436,
    props: [
      { id: 'rug1', x: 230, y: 225, width: 220, height: 125, kind: 'rug', solid: false },
      { id: 'torch1', x: 86, y: 128, width: 38, height: 42, kind: 'torch' },
      { id: 'torch2', x: 556, y: 128, width: 38, height: 42, kind: 'torch' },
      { id: 'altar1', x: 265, y: 120, width: 150, height: 64, kind: 'altar', label: 'Batu Semadi Selarong' },
      { id: 'map1', x: 274, y: 254, width: 132, height: 70, kind: 'map_table', label: 'Peta Bukit Kapur' },
      { id: 'chest1', x: 74, y: 292, width: 88, height: 52, kind: 'chest', label: 'Peti Surat Ulama' }
    ],
    searchSpots: [
      {
        id: 'spot_t3cave_1',
        label: 'Batu Semadi Selarong',
        x: 340,
        y: 206,
        inspectNote: 'Batu kapur datar yang menjadi tempat Pangeran Diponegoro bermunajat dan menyusun tekad perjuangan.'
      },
      {
        id: 'spot_t3cave_2',
        label: 'Peta Bukit Kapur',
        x: 248,
        y: 288,
        inspectNote: 'Sketsa jalur rahasia lereng selatan Yogyakarta dan sungai Progo yang tak terpetakan oleh Belanda.'
      },
      {
        id: 'spot_t3cave_3',
        label: 'Peti Surat Ulama',
        x: 184,
        y: 320,
        inspectNote: 'Korespondensi rahasia Kyai Mojo dan para ulama pendukung dari Kedu serta Bagelen.'
      }
    ]
  },

  t3_tent: {
    buildingId: 't3_tent',
    name: 'Tenda Komando Diponegoro',
    subtitle: 'Markas Taktik Gerilya & Bilik Pusaka 1825',
    eraId: 'ch3_masa_penjajahan',
    theme: 'military_tent',
    floorStyle: 'earth',
    windowLayout: 'none',
    roomWidth: 720,
    roomHeight: 490,
    doorX: 360,
    doorY: 456,
    partitions: [
      { x: 16, y: 266, width: 294, height: 20 },
      { x: 410, y: 266, width: 294, height: 20 }
    ],
    innerDoorway: { x: 310, y: 266, width: 100, height: 20, label: 'Bilik Pusaka' },
    artifactPos: { x: 360, y: 194, chamberLabel: 'Bilik Pusaka Pangeran' },
    props: [
      { id: 'rug1', x: 245, y: 310, width: 230, height: 115, kind: 'rug', solid: false },
      { id: 'rug2', x: 245, y: 135, width: 230, height: 115, kind: 'rug', solid: false },
      { id: 'weapon1', x: 68, y: 120, width: 110, height: 56, kind: 'weapon_rack', label: 'Rak Keris & Tombak' },
      { id: 'chest1', x: 544, y: 122, width: 96, height: 56, kind: 'chest', label: 'Peti Pusaka Pangeran' },
      { id: 'map1', x: 76, y: 320, width: 148, height: 72, kind: 'map_table', label: 'Meja Strategi Benteng Stelsel' },
      { id: 'desk1', x: 500, y: 322, width: 144, height: 60, kind: 'desk', label: 'Meja Jubah Putih' }
    ],
    searchSpots: [
      {
        id: 'spot_t3tent_1',
        label: 'Meja Strategi Benteng Stelsel',
        x: 242,
        y: 356,
        inspectNote: 'Tanda panah pergerakan pasukan Sentot Alibasya mengecoh blokade Jenderal De Kock.'
      },
      {
        id: 'spot_t3tent_2',
        label: 'Rak Keris & Tombak',
        x: 122,
        y: 198,
        inspectNote: 'Tombak kebesaran prajurit berkuda berhias kain merah-putih berjajar rapi.'
      }
    ]
  },

  t3_watchtower: {
    buildingId: 't3_watchtower',
    name: 'Pos Pengintai Bukit',
    subtitle: 'Gardu Atas Menara Pantau Jalur Pasukan Kolonial',
    eraId: 'ch3_masa_penjajahan',
    theme: 'bamboo_outpost',
    floorStyle: 'wood',
    windowLayout: 'triple',
    roomWidth: 520,
    roomHeight: 410,
    doorX: 260,
    doorY: 376,
    props: [
      { id: 'rug1', x: 170, y: 210, width: 180, height: 100, kind: 'rug', solid: false },
      { id: 'weapon1', x: 46, y: 116, width: 100, height: 54, kind: 'weapon_rack', label: 'Rak Tombak Jaga' },
      { id: 'board1', x: 196, y: 114, width: 128, height: 56, kind: 'study_board', label: 'Papan Sandi Kentongan' },
      { id: 'crate1', x: 366, y: 118, width: 106, height: 60, kind: 'crate', label: 'Peti Obor Malam' }
    ],
    searchSpots: [
      {
        id: 'spot_t3watch_1',
        label: 'Papan Sandi Kentongan',
        x: 260,
        y: 196,
        inspectNote: 'Sandi ketukan kentongan bambu digunakan untuk memberi sinyal jika patroli musuh mendekat.'
      },
      {
        id: 'spot_t3watch_2',
        label: 'Rak Tombak Jaga',
        x: 96,
        y: 196,
        inspectNote: 'Bambu runcing dan teropong kuningan tua milik pengintai bukit.'
      },
      {
        id: 'spot_t3watch_3',
        label: 'Peti Obor Malam',
        x: 418,
        y: 204,
        inspectNote: 'Bambu obor berlumur damar siap dinyalakan sebagai tanda bahaya dari puncak bukit.'
      }
    ]
  },

  // ============================================================================
  // BABAK 4: KEBANGKITAN NASIONAL (BATAVIA 1908–1928 M)
  // ============================================================================
  t4_stovia: {
    buildingId: 't4_stovia',
    name: 'Gedung STOVIA (Sekolah Dokter Jawa)',
    subtitle: 'Ruang Kuliah & Ruang Pers Pergerakan 1908',
    eraId: 'ch4_kebangkitan_nasional',
    theme: 'colonial_office',
    floorStyle: 'marble',
    windowLayout: 'triple',
    roomWidth: 760,
    roomHeight: 500,
    doorX: 245,
    doorY: 466,
    partitions: [
      { x: 480, y: 96, width: 20, height: 168 },
      { x: 480, y: 360, width: 20, height: 124 }
    ],
    innerDoorway: { x: 480, y: 264, width: 20, height: 96, label: 'Ruang Pers' },
    artifactPos: { x: 622, y: 268, chamberLabel: 'Ruang Baca Pers Pergerakan' },
    props: [
      { id: 'rug1', x: 135, y: 225, width: 220, height: 135, kind: 'rug', solid: false },
      { id: 'rug2', x: 530, y: 205, width: 184, height: 155, kind: 'rug', solid: false },
      { id: 'bookshelf1', x: 56, y: 114, width: 156, height: 56, kind: 'bookshelf', label: 'Lemari Pustaka Medis' },
      { id: 'desk1', x: 264, y: 118, width: 156, height: 62, kind: 'desk', label: 'Meja Belajar Dr. Soetomo' },
      { id: 'bench1', x: 76, y: 304, width: 140, height: 48, kind: 'bench_long', label: 'Bangku Diskusi Mahasiswa' },
      { id: 'board1', x: 542, y: 114, width: 156, height: 56, kind: 'study_board', label: 'Papan Pers Pergerakan' },
      { id: 'table1', x: 564, y: 394, width: 118, height: 56, kind: 'table', label: 'Meja Baca Ruang Timur' }
    ],
    searchSpots: [
      {
        id: 'spot_t4stovia_1',
        label: 'Meja Belajar Dr. Soetomo',
        x: 342,
        y: 204,
        inspectNote: 'Diktat anatomi kedokteran bersebelahan dengan catatan rapat perdana Budi Utomo 20 Mei 1908.'
      },
      {
        id: 'spot_t4stovia_2',
        label: 'Lemari Pustaka Medis',
        x: 134,
        y: 192,
        inspectNote: 'Buku ilmu kesehatan rakyat dan ensiklopedia botani obat Nusantara tersusun rapi.'
      }
    ]
  },

  t4_kramat106: {
    buildingId: 't4_kramat106',
    name: 'Gedung Kramat 106 (Sumpah Pemuda)',
    subtitle: 'Aula Delegasi & Ruang Pengesahan Ikrar Pemuda 1928',
    eraId: 'ch4_kebangkitan_nasional',
    theme: 'batavia_hall',
    floorStyle: 'marble',
    windowLayout: 'wide_panoramic',
    roomWidth: 760,
    roomHeight: 510,
    doorX: 380,
    doorY: 476,
    partitions: [
      { x: 16, y: 272, width: 314, height: 20 },
      { x: 430, y: 272, width: 314, height: 20 }
    ],
    innerDoorway: { x: 330, y: 272, width: 100, height: 20, label: 'Aula Ikrar' },
    artifactPos: { x: 380, y: 196, chamberLabel: 'Ruang Ikrar Sumpah Pemuda' },
    props: [
      { id: 'rug1', x: 260, y: 320, width: 240, height: 115, kind: 'rug', solid: false },
      { id: 'rug2', x: 255, y: 130, width: 250, height: 124, kind: 'rug', solid: false },
      { id: 'bookshelf1', x: 62, y: 114, width: 150, height: 56, kind: 'bookshelf', label: 'Arsip Jong Java & Sumatranen' },
      { id: 'cabinet1', x: 548, y: 114, width: 148, height: 56, kind: 'cabinet', label: 'Lemari Partitur Biola' },
      { id: 'bench1', x: 74, y: 338, width: 146, height: 48, kind: 'bench_long', label: 'Kursi Delegasi Barat' },
      { id: 'bench2', x: 540, y: 338, width: 146, height: 48, kind: 'bench_long', label: 'Kursi Delegasi Timur' }
    ],
    searchSpots: [
      {
        id: 'spot_t4kramat_1',
        label: 'Arsip Jong Java & Sumatranen',
        x: 138,
        y: 194,
        inspectNote: 'Bendera kecil Jong Java, Jong Sumatranen Bond, Jong Celebes, dan Sekar Rukun yang melebur bersatu.'
      },
      {
        id: 'spot_t4kramat_2',
        label: 'Lemari Partitur Biola',
        x: 620,
        y: 194,
        inspectNote: 'Partitur lagu "Indonesia Raya" gubahan W.R. Supratman yang diperdengarkan pertama kali di aula ini.'
      }
    ]
  },

  t4_house_1: {
    buildingId: 't4_house_1',
    name: 'Rumah Warga Kwitang',
    subtitle: 'Ruang Tengah Betawi & Teras Kopi Batavia Awal Abad ke-20',
    eraId: 'ch4_kebangkitan_nasional',
    theme: 'betawi_kebaya',
    floorStyle: 'peranakan_tile',
    windowLayout: 'symmetric',
    roomWidth: 630,
    roomHeight: 450,
    doorX: 315,
    doorY: 416,
    props: [
      { id: 'rug1', x: 205, y: 230, width: 220, height: 115, kind: 'rug', solid: false },
      { id: 'bed1', x: 46, y: 118, width: 124, height: 68, kind: 'bed', label: 'Ranjang Rotan Betawi' },
      { id: 'cabinet1', x: 244, y: 114, width: 140, height: 54, kind: 'cabinet', label: 'Bufet Kayu Jati' },
      { id: 'hearth1', x: 458, y: 118, width: 118, height: 64, kind: 'hearth', label: 'Dapur Kopi Tubruk' },
      { id: 'dining1', x: 248, y: 262, width: 134, height: 56, kind: 'dining_set', label: 'Meja Koran Pagi' },
      { id: 'bench1', x: 48, y: 312, width: 130, height: 48, kind: 'bench_long', label: 'Bangku Tamu Betawi' }
    ],
    searchSpots: [
      {
        id: 'spot_t4h1_1',
        label: 'Bufet Kayu Jati',
        x: 314,
        y: 192,
        inspectNote: 'Piring keramik peranakan dan radio kristal tua tersimpan rapi di lemari kaca.'
      },
      {
        id: 'spot_t4h1_2',
        label: 'Meja Koran Pagi',
        x: 315,
        y: 342,
        inspectNote: 'Surat kabar berbahasa Melayu terbitan Batavia memuat berita pergerakan kaum pelajar.'
      },
      {
        id: 'spot_t4h1_3',
        label: 'Dapur Kopi Tubruk',
        x: 516,
        y: 206,
        inspectNote: 'Aroma kopi sangrai hangat menemani diskusi warga Kwitang setiap sore.'
      }
    ]
  },

  t4_house_2: {
    buildingId: 't4_house_2',
    name: 'Rumah Pondokan Pelajar',
    subtitle: 'Kamar Asrama & Ruang Diskusi Pemuda Pergerakan',
    eraId: 'ch4_kebangkitan_nasional',
    theme: 'student_dorm',
    floorStyle: 'wood',
    windowLayout: 'triple',
    roomWidth: 670,
    roomHeight: 440,
    doorX: 460,
    doorY: 406,
    props: [
      { id: 'rug1', x: 325, y: 220, width: 225, height: 115, kind: 'rug', solid: false },
      { id: 'screen1', x: 262, y: 224, width: 22, height: 145, kind: 'screen_divider', label: 'Sekat Kamar Asrama' },
      { id: 'bunk1', x: 46, y: 118, width: 190, height: 74, kind: 'bunk_beds', label: 'Ranjang Asrama' },
      { id: 'chest1', x: 58, y: 298, width: 88, height: 50, kind: 'chest', label: 'Koper Kulit Pelajar' },
      { id: 'bookshelf1', x: 310, y: 114, width: 148, height: 54, kind: 'bookshelf', label: 'Rak Buku Pemuda' },
      { id: 'board1', x: 484, y: 114, width: 136, height: 56, kind: 'study_board', label: 'Papan Diskusi Pelajar' },
      { id: 'desk1', x: 460, y: 256, width: 142, height: 60, kind: 'desk', label: 'Meja Draf Pidato' }
    ],
    searchSpots: [
      {
        id: 'spot_t4h2_1',
        label: 'Rak Buku Pemuda',
        x: 384,
        y: 192,
        inspectNote: 'Pamflet perhimpunan pelajar dan kamus bahasa Indonesia-Belanda penuh catatan pinggir.'
      },
      {
        id: 'spot_t4h2_2',
        label: 'Meja Draf Pidato',
        x: 392,
        y: 286,
        inspectNote: 'Draf pidato persatuan pemuda yang ditulis hingga larut malam di bawah lampu teplok.'
      },
      {
        id: 'spot_t4h2_3',
        label: 'Koper Kulit Pelajar',
        x: 170,
        y: 322,
        inspectNote: 'Jas tutup putih bersih khas mahasiswa STOVIA dan peci beludru hitam tersusun rapi.'
      }
    ]
  },

  // ============================================================================
  // BABAK 5: PROKLAMASI 1945 (PEGANGSAAN TIMUR 56)
  // ============================================================================
  t5_house_1: {
    buildingId: 't5_house_1',
    name: 'Rumah Djiaw Kie Siong (Rengasdengklok)',
    subtitle: 'Bilik Istirahat Bung Karno & Ruang Musyawarah 16 Agustus 1945',
    eraId: 'ch5_proklamasi_1945',
    theme: 'rengasdengklok_cottage',
    floorStyle: 'wood',
    windowLayout: 'wide_panoramic',
    roomWidth: 660,
    roomHeight: 450,
    doorX: 190,
    doorY: 416,
    props: [
      { id: 'rug1', x: 95, y: 225, width: 215, height: 115, kind: 'rug', solid: false },
      { id: 'screen1', x: 374, y: 116, width: 22, height: 145, kind: 'screen_divider', label: 'Sekat Kayu Djiaw' },
      { id: 'dining1', x: 76, y: 248, width: 136, height: 58, kind: 'dining_set', label: 'Meja Musyawarah Pemuda' },
      { id: 'cabinet1', x: 116, y: 114, width: 140, height: 54, kind: 'cabinet', label: 'Lemari Keluarga Djiaw' },
      { id: 'hearth1', x: 432, y: 118, width: 116, height: 64, kind: 'hearth', label: 'Dapur Hangat Rengasdengklok' },
      { id: 'bed1', x: 472, y: 288, width: 130, height: 68, kind: 'bed', label: 'Kamar Istirahat Bung Karno' },
      { id: 'water1', x: 318, y: 316, width: 84, height: 52, kind: 'water_jar', label: 'Tempayan Pesisir' }
    ],
    searchSpots: [
      {
        id: 'spot_t5h1_1',
        label: 'Kamar Istirahat Bung Karno',
        x: 450,
        y: 320,
        inspectNote: 'Tempat Soekarno-Hatta dan keluarga beristirahat sejenak sebelum bertolak kembali ke Jakarta.'
      },
      {
        id: 'spot_t5h1_2',
        label: 'Meja Musyawarah Pemuda',
        x: 236,
        y: 278,
        inspectNote: 'Tempat para pemuda mendesak agar proklamasi segera diumumkan tanpa campur tangan Jepang.'
      },
      {
        id: 'spot_t5h1_3',
        label: 'Lemari Keluarga Djiaw',
        x: 186,
        y: 192,
        inspectNote: 'Cangkir teh dan lentera minyak keluarga Djiaw Kie Siong yang menjaga kerahasiaan tamu negara.'
      }
    ]
  },

  t5_house_maeda: {
    buildingId: 't5_house_maeda',
    name: 'Kediaman Laksamana Maeda',
    subtitle: 'Ruang Tamu & Ruang Perumusan Teks Proklamasi (Jl. Imam Bonjol 1)',
    eraId: 'ch5_proklamasi_1945',
    theme: 'colonial_office',
    floorStyle: 'terrazzo',
    windowLayout: 'triple',
    roomWidth: 760,
    roomHeight: 500,
    doorX: 245,
    doorY: 466,
    partitions: [
      { x: 480, y: 96, width: 20, height: 168 },
      { x: 480, y: 360, width: 20, height: 124 }
    ],
    innerDoorway: { x: 480, y: 264, width: 20, height: 96, label: 'Ruang Perumusan' },
    artifactPos: { x: 622, y: 268, chamberLabel: 'Ruang Perumusan Naskah' },
    props: [
      { id: 'rug1', x: 135, y: 225, width: 220, height: 135, kind: 'rug', solid: false },
      { id: 'rug2', x: 526, y: 205, width: 192, height: 155, kind: 'rug', solid: false },
      { id: 'bookshelf1', x: 56, y: 114, width: 154, height: 56, kind: 'bookshelf', label: 'Pustaka Laksamana' },
      { id: 'typewriter1', x: 260, y: 120, width: 162, height: 64, kind: 'typewriter_desk', label: 'Meja Ketik Sayuti Melik' },
      { id: 'table1', x: 74, y: 290, width: 130, height: 64, kind: 'table', label: 'Meja Bundar Ruang Depan' },
      { id: 'cabinet1', x: 548, y: 114, width: 148, height: 56, kind: 'cabinet', label: 'Lemari Arsip Dini Hari' }
    ],
    searchSpots: [
      {
        id: 'spot_t5maeda_1',
        label: 'Meja Ketik Sayuti Melik',
        x: 340,
        y: 206,
        inspectNote: 'Meja di bawah tangga tempat Sayuti Melik menyalin draf menggunakan mesin ketik pinjaman.'
      },
      {
        id: 'spot_t5maeda_2',
        label: 'Pustaka Laksamana',
        x: 132,
        y: 194,
        inspectNote: 'Buku-buku hukum internasional dan peta Kepulauan Hindia tersusun tenang di ruang kerja.'
      }
    ]
  },

  t5_pegangsaan: {
    buildingId: 't5_pegangsaan',
    name: 'Gedung Pegangsaan Timur 56',
    subtitle: 'Serambi Upacara & Ruang Naskah Otentik • 17 Agustus 1945',
    eraId: 'ch5_proklamasi_1945',
    theme: 'batavia_hall',
    floorStyle: 'marble',
    windowLayout: 'triple',
    roomWidth: 760,
    roomHeight: 500,
    doorX: 380,
    doorY: 466,
    partitions: [
      { x: 16, y: 268, width: 314, height: 20 },
      { x: 430, y: 268, width: 314, height: 20 }
    ],
    innerDoorway: { x: 330, y: 268, width: 100, height: 20, label: 'Ruang Naskah' },
    artifactPos: { x: 380, y: 194, chamberLabel: 'Ruang Naskah Otentik Proklamasi' },
    props: [
      { id: 'rug1', x: 255, y: 314, width: 250, height: 115, kind: 'rug', solid: false },
      { id: 'rug2', x: 255, y: 126, width: 250, height: 124, kind: 'rug', solid: false },
      { id: 'cabinet1', x: 64, y: 114, width: 146, height: 56, kind: 'cabinet', label: 'Meja Jahit Ibu Fatmawati' },
      { id: 'bookshelf1', x: 550, y: 114, width: 150, height: 56, kind: 'bookshelf', label: 'Arsip Kenegaraan RI' },
      { id: 'typewriter1', x: 74, y: 320, width: 160, height: 64, kind: 'typewriter_desk', label: 'Meja Mesin Ketik' },
      { id: 'table1', x: 540, y: 326, width: 122, height: 56, kind: 'table', label: 'Meja Pengeras Suara' }
    ],
    searchSpots: [
      {
        id: 'spot_t5peg_1',
        label: 'Meja Jahit Ibu Fatmawati',
        x: 136,
        y: 196,
        inspectNote: 'Sisa potongan kain katun merah dan putih dari bendera pusaka jahitan tangan Ibu Fatmawati.'
      },
      {
        id: 'spot_t5peg_2',
        label: 'Meja Pengeras Suara',
        x: 516,
        y: 356,
        inspectNote: 'Mikrofon berdiri dan aki baterai yang dipinjam dari toko radio untuk upacara pukul 10.00 WIB.'
      }
    ]
  },

  t5_house_2: {
    buildingId: 't5_house_2',
    name: 'Rumah Pemuda Menteng 31',
    subtitle: 'Ruang Percetakan Stensil & Pemantauan Berita Merdeka 1945',
    eraId: 'ch5_proklamasi_1945',
    theme: 'menteng_villa',
    floorStyle: 'terrazzo',
    windowLayout: 'wide_panoramic',
    roomWidth: 650,
    roomHeight: 460,
    doorX: 205,
    doorY: 426,
    props: [
      { id: 'rug1', x: 96, y: 228, width: 225, height: 115, kind: 'rug', solid: false },
      { id: 'screen1', x: 382, y: 116, width: 22, height: 145, kind: 'screen_divider', label: 'Sekat Ruang Stensil' },
      { id: 'desk1', x: 56, y: 118, width: 146, height: 62, kind: 'desk', label: 'Meja Cetak Selebaran' },
      { id: 'board1', x: 224, y: 114, width: 138, height: 56, kind: 'study_board', label: 'Papan Kurir Menteng 31' },
      { id: 'radio1', x: 460, y: 118, width: 134, height: 64, kind: 'radio_console', label: 'Radio Pemantau Berita' },
      { id: 'chest1', x: 492, y: 310, width: 96, height: 54, kind: 'chest', label: 'Peti Pita Merah Putih' },
      { id: 'bench1', x: 56, y: 304, width: 116, height: 48, kind: 'bench_long', label: 'Bangku Pemuda Pelopor' }
    ],
    searchSpots: [
      {
        id: 'spot_t5h2_1',
        label: 'Meja Cetak Selebaran',
        x: 128,
        y: 204,
        inspectNote: 'Tumpukan selebaran kertas stensil bertuliskan "Indonesia Sudah Merdeka!" siap ditempel di dinding kota.'
      },
      {
        id: 'spot_t5h2_2',
        label: 'Peti Pita Merah Putih',
        x: 466,
        y: 336,
        inspectNote: 'Ratusan pita lengan Merah Putih sebagai tanda pengenal Barisan Pelopor dan pemuda pejuang.'
      },
      {
        id: 'spot_t5h2_3',
        label: 'Radio Pemantau Berita',
        x: 526,
        y: 206,
        inspectNote: 'Pemuda Menteng 31 menyadap siaran berita kekalahan Sekutu sebelum Proklamasi.'
      }
    ]
  },

  // ============================================================================
  // BABAK 6: PERTEMPURAN SURABAYA (10 NOVEMBER 1945)
  // ============================================================================
  t6_yamato: {
    buildingId: 't6_yamato',
    name: 'Hotel Yamato Surabaya',
    subtitle: 'Lobi Hotel & Ruang Akses Menara Bendera (Jl. Tunjungan)',
    eraId: 'ch6_mempertahankan_kemerdekaan',
    theme: 'colonial_office',
    floorStyle: 'marble',
    windowLayout: 'wide_panoramic',
    roomWidth: 760,
    roomHeight: 500,
    doorX: 380,
    doorY: 466,
    partitions: [
      { x: 16, y: 268, width: 314, height: 20 },
      { x: 430, y: 268, width: 314, height: 20 }
    ],
    innerDoorway: { x: 330, y: 268, width: 100, height: 20, label: 'Akses Menara' },
    artifactPos: { x: 380, y: 194, chamberLabel: 'Ruang Tangga Menara Atas' },
    props: [
      { id: 'rug1', x: 255, y: 314, width: 250, height: 115, kind: 'rug', solid: false },
      { id: 'rug2', x: 260, y: 130, width: 240, height: 120, kind: 'rug', solid: false },
      { id: 'podium1', x: 86, y: 116, width: 110, height: 64, kind: 'podium', label: 'Tangga Menara Atas' },
      { id: 'cabinet1', x: 548, y: 116, width: 146, height: 56, kind: 'cabinet', label: 'Lemari Kaca Lobi' },
      { id: 'desk1', x: 74, y: 320, width: 152, height: 64, kind: 'desk', label: 'Meja Resepsionis Hotel' },
      { id: 'bench1', x: 536, y: 330, width: 146, height: 48, kind: 'bench_long', label: 'Sofa Lobi Barat' }
    ],
    searchSpots: [
      {
        id: 'spot_t6yam_1',
        label: 'Meja Resepsionis Hotel',
        x: 250,
        y: 356,
        inspectNote: 'Buku tamu hotel terbuka pada halaman 19 September 1945 saat perundingan berjalan tegang.'
      },
      {
        id: 'spot_t6yam_2',
        label: 'Lemari Kaca Lobi',
        x: 620,
        y: 194,
        inspectNote: 'Kunci-kunci kamar besi bergantungan rapi di ruang akses menara.'
      }
    ]
  },

  t6_house_1: {
    buildingId: 't6_house_1',
    name: 'Rumah Posko Laskar Rakyat',
    subtitle: 'Markas Barikade & Ruang Fatwa Komando Pemuda',
    eraId: 'ch6_mempertahankan_kemerdekaan',
    theme: 'laskar_post',
    floorStyle: 'brick',
    windowLayout: 'right_only',
    roomWidth: 720,
    roomHeight: 480,
    doorX: 230,
    doorY: 446,
    partitions: [
      { x: 440, y: 96, width: 20, height: 158 },
      { x: 440, y: 344, width: 20, height: 120 }
    ],
    innerDoorway: { x: 440, y: 254, width: 20, height: 90, label: 'Ruang Komando' },
    artifactPos: { x: 582, y: 262, chamberLabel: 'Ruang Fatwa & Komando' },
    props: [
      { id: 'rug1', x: 115, y: 225, width: 220, height: 135, kind: 'rug', solid: false },
      { id: 'rug2', x: 492, y: 198, width: 180, height: 150, kind: 'rug', solid: false },
      { id: 'weapon1', x: 58, y: 120, width: 112, height: 56, kind: 'weapon_rack', label: 'Rak Bambu Runcing' },
      { id: 'crate1', x: 264, y: 120, width: 118, height: 66, kind: 'crate', label: 'Peti Obat Palang Merah' },
      { id: 'board1', x: 64, y: 290, width: 126, height: 56, kind: 'study_board', label: 'Papan Strategi Barikade' },
      { id: 'desk1', x: 508, y: 118, width: 146, height: 62, kind: 'desk', label: 'Meja Pos Komando Pemuda' }
    ],
    searchSpots: [
      {
        id: 'spot_t6h1_1',
        label: 'Rak Bambu Runcing',
        x: 114,
        y: 200,
        inspectNote: 'Puluhan bambu runcing ikat pita Merah Putih disiapkan untuk mempertahankan Jembatan Merah.'
      },
      {
        id: 'spot_t6h1_2',
        label: 'Peti Obat Palang Merah',
        x: 322,
        y: 210,
        inspectNote: 'Gulungan perban, yodium, dan tas medis bertanda Palang Merah untuk para pejuang terluka.'
      }
    ]
  },

  t6_house_2: {
    buildingId: 't6_house_2',
    name: 'Dapur Umum Pejuang Surabaya',
    subtitle: 'Pos Masak Ransum & Gudang Pangan Arek-Arek Suroboyo',
    eraId: 'ch6_mempertahankan_kemerdekaan',
    theme: 'dapur_umum',
    floorStyle: 'brick',
    windowLayout: 'high_clerestory',
    roomWidth: 690,
    roomHeight: 440,
    doorX: 480,
    doorY: 406,
    props: [
      { id: 'rug1', x: 350, y: 222, width: 220, height: 115, kind: 'rug', solid: false },
      { id: 'hearth1', x: 54, y: 116, width: 128, height: 66, kind: 'hearth', label: 'Tungku Nasi Bungkus' },
      { id: 'hearth2', x: 54, y: 290, width: 124, height: 64, kind: 'hearth', label: 'Tungku Sayur & Lauk' },
      { id: 'water1', x: 228, y: 118, width: 92, height: 54, kind: 'water_jar', label: 'Gentong Air Bersih' },
      { id: 'crate1', x: 516, y: 118, width: 122, height: 66, kind: 'crate', label: 'Karung Beras & Gula' },
      { id: 'dining1', x: 376, y: 248, width: 144, height: 58, kind: 'dining_set', label: 'Meja Bungkus Ransum' },
      { id: 'pottery1', x: 358, y: 114, width: 132, height: 54, kind: 'pottery_shelf', label: 'Rak Kendi & Peralatan' }
    ],
    searchSpots: [
      {
        id: 'spot_t6h2_1',
        label: 'Tungku Nasi Bungkus',
        x: 118,
        y: 206,
        inspectNote: 'Api tungku menyala sejak subuh memasak ribuan porsi nasi bungkus untuk garis depan.'
      },
      {
        id: 'spot_t6h2_2',
        label: 'Meja Bungkus Ransum',
        x: 348,
        y: 278,
        inspectNote: 'Daun pisang dan ikatan tali mendong tersusun rapi untuk dibagikan ke tiap barikade.'
      },
      {
        id: 'spot_t6h2_3',
        label: 'Karung Beras & Gula',
        x: 576,
        y: 208,
        inspectNote: 'Sumbangan pangan dari warga kampung Surabaya yang bahu-membahu membela kota pahlawan.'
      }
    ]
  },

  t6_radio_station: {
    buildingId: 't6_radio_station',
    name: 'Studio Radio Jl. Mawar Surabaya',
    subtitle: 'Ruang Persiapan & Bilik Siaran Pemancar Rakyat',
    eraId: 'ch6_mempertahankan_kemerdekaan',
    theme: 'radio_studio',
    floorStyle: 'wood',
    windowLayout: 'left_only',
    roomWidth: 740,
    roomHeight: 490,
    doorX: 245,
    doorY: 456,
    partitions: [
      { x: 470, y: 96, width: 20, height: 162 },
      { x: 470, y: 350, width: 20, height: 124 }
    ],
    innerDoorway: { x: 470, y: 258, width: 20, height: 92, label: 'Bilik Siaran' },
    artifactPos: { x: 607, y: 264, chamberLabel: 'Ruang Siaran Pemancar' },
    props: [
      { id: 'rug1', x: 130, y: 225, width: 220, height: 130, kind: 'rug', solid: false },
      { id: 'rug2', x: 518, y: 202, width: 178, height: 150, kind: 'rug', solid: false },
      { id: 'desk1', x: 58, y: 120, width: 146, height: 62, kind: 'desk', label: 'Meja Naskah Pidato' },
      { id: 'crate1', x: 274, y: 120, width: 132, height: 66, kind: 'crate', label: 'Peti Aki & Kabel Antena' },
      { id: 'table1', x: 96, y: 288, width: 108, height: 54, kind: 'table', label: 'Meja Siaran Mikrofon' },
      { id: 'radio1', x: 527, y: 116, width: 160, height: 70, kind: 'radio_console', label: 'Pemancar Radio Utama' }
    ],
    searchSpots: [
      {
        id: 'spot_t6rad_1',
        label: 'Meja Naskah Pidato',
        x: 130,
        y: 206,
        inspectNote: 'Catatan pidato berapi-api Bung Tomo yang menggugah semangat seluruh arek-arek Surabaya.'
      },
      {
        id: 'spot_t6rad_2',
        label: 'Peti Aki & Kabel Antena',
        x: 340,
        y: 210,
        inspectNote: 'Baterai cadangan agar siaran suara merdeka tetap mengudara meski listrik kota dipadamkan.'
      }
    ]
  }
};
