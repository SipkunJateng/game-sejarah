/**
 * Ambient Life System for Jejak Nusantara
 * Brings historical maps to life with:
 * 1. Fully-scaled, active historical citizens (equal in size to Ki Ageng Canggu, Mpu Prapanca, etc.)
 *    performing era-authentic activities (weighing spices, carrying bamboo baskets, reading period newspapers,
 *    stirring camp cauldrons, guarding with bamboo spears, holding ceremonial trays, and lively gossiping groups).
 * 2. Animated roaming cats wearing period-specific accessories (Majapahit gold bell, Banten sailor scarf,
 *    Diponegoro wooden beads, STOVIA dapper bow tie, 1945 Merdeka ribbon).
 */

import { Position, PlayerState } from '../types/game';
import { audioService } from './audioService';

// ============================================================================
// 1. DATA STRUCTURES & INTERFACES
// ============================================================================

export type CatBreed = 'calico' | 'black' | 'ginger_tabby' | 'white' | 'gray_tabby' | 'tuxedo';

export type ActivityType =
  | 'gossip'            // Ngerumpi bersama kelompok dengan balon obrolan
  | 'trading_spices'   // Menimbang lada / menakar rempah di pasar
  | 'carrying_basket'  // Memikul keranjang bambu berayun
  | 'reading_paper'    // Membaca koran kabar harian era pergerakan
  | 'stirring_kettle'  // Mengaduk kuali dapur umum / jamu hangat
  | 'holding_spear'    // Menjaga pos dengan bambu runcing
  | 'waving_flag'      // Mengibarkan Sang Saka Merah Putih
  | 'drinking_tea'     // Menyeruput kendi tanah liat / cangkir seng
  | 'patrol_walk';     // Berjalan patroli bolak-balik di jalan

export interface AmbientCitizen {
  id: string;
  name: string;
  role: string;
  eraId: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  patrolDist: number;
  facingDir: 'left' | 'right';
  activity: ActivityType;
  gender: 'male' | 'female';
  attireType: string;
  headwear?: string;
  accessory?: string;
  hairStyle?: string;
  skinTone: string;
  clothesPrimaryColor: string;
  clothesSecondaryColor: string;
  speechText?: string;
  speechTimer: number;
  dialogueList: string[];
  dialogueIdx: number;
  stepCycle: number;
}

export interface AmbientCat {
  id: string;
  name: string;
  eraId: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  patrolRangeX: number;
  patrolRangeY: number;
  targetX: number;
  targetY: number;
  dir: 'left' | 'right';
  state: 'walking' | 'idle_look' | 'licking_paw' | 'sitting' | 'purring';
  stateTimer: number;
  speed: number;
  breed: CatBreed;
  accessoryName: string;
  accessoryColor: string;
  bubbleText?: string;
  bubbleTimer: number;
  pawCycle: number;
}

// ============================================================================
// 2. ERA POPULATION CONFIGURATION (MORE CROWDED, FULL-SCALE & ACTIVE)
// ============================================================================

export const ERA_CITIZENS_CONFIG: Record<string, AmbientCitizen[]> = {
  // --------------------------------------------------------------------------
  // BABAK 1: NUSANTARA KUNO (MAJAPAHIT 1350 M)
  // --------------------------------------------------------------------------
  ch1_nusantara_kuno: [
    // 1 & 2: Dayang Kraton & Putri Desa Ngerumpi di pelataran Candi
    {
      id: 'cit_ch1_dayang1',
      name: 'Nyi Sekar Melati',
      role: 'Dayang Candi Bajang Ratu',
      eraId: 'ch1_nusantara_kuno',
      x: 640,
      y: 430,
      startX: 640,
      startY: 430,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kemben_majapahit',
      hairStyle: 'sanggul_melati',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#991b1b', // Marun Majapahit
      clothesSecondaryColor: '#f59e0b', // Selendang kuning sutra
      speechTimer: 0,
      dialogueIdx: 0,
      dialogueList: [
        'Mpu Prapanca sedang menulis pupuh Negarakertagama di lontar...',
        'Dupa cendana kiriman Pulau Timor harum sekali di pelataran!',
        'Prabu Hayam Wuruk adil mengayomi seluruh kepulauan Nusantara.'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch1_dayang2',
      name: 'Dyah Gayatri',
      role: 'Pemudi Puri Wilwatikta',
      eraId: 'ch1_nusantara_kuno',
      x: 680,
      y: 430,
      startX: 680,
      startY: 430,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kemben_majapahit',
      hairStyle: 'sanggul_melati',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#b45309',
      clothesSecondaryColor: '#fef08a',
      speechTimer: 2.8,
      dialogueIdx: 0,
      dialogueList: [
        'Benar sekali, panen padi lumbung Trowulan tahun ini sangat melimpah.',
        'Sumpah Palapa Patih Gajah Mada menggetarkan seluruh samudera raya.'
      ],
      stepCycle: 0
    },
    // 3: Pedagang Rempah Pasar Rakyat (Menimbang Lada & Pala)
    {
      id: 'cit_ch1_trader1',
      name: 'Ki Juru Pasar',
      role: 'Pedagang Rempah Trowulan',
      eraId: 'ch1_nusantara_kuno',
      x: 492,
      y: 825,
      startX: 492,
      startY: 825,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'trading_spices',
      gender: 'male',
      attireType: 'lurik_udeng_kuno',
      headwear: 'udeng_jawa_kuno',
      skinTone: '#e2a36e',
      clothesPrimaryColor: '#78350f',
      clothesSecondaryColor: '#d97706',
      speechTimer: 1.5,
      dialogueIdx: 0,
      dialogueList: [
        'Koin gobog tembaga ditukar cengkeh Maluku dan kayu manis!',
        'Timbangan dacin ini pas tak kurang sesenti pun, monggo!'
      ],
      stepCycle: 0
    },
    // 4: Kuli Dermaga Memikul Keranjang Beras dari Perahu
    {
      id: 'cit_ch1_porter',
      name: 'Wayan Pande',
      role: 'Kuli Angkut Pelabuhan Brantas',
      eraId: 'ch1_nusantara_kuno',
      x: 390,
      y: 948,
      startX: 390,
      startY: 948,
      patrolDist: 140,
      facingDir: 'right',
      activity: 'carrying_basket',
      gender: 'male',
      attireType: 'lurik_udeng_kuno',
      headwear: 'udeng_jawa_kuno',
      skinTone: '#c7834a',
      clothesPrimaryColor: '#451a03',
      clothesSecondaryColor: '#b45309',
      speechTimer: 3.2,
      dialogueIdx: 0,
      dialogueList: [
        'Beras lumbung Brantas siap dimuat ke kapal Jung Samudera!',
        'Hati-hati langkah di dermaga kayu, muatan sedang penuh.'
      ],
      stepCycle: 0
    },
    // 5: Nelayan Menyeruput Kendi Air di tepi Dermaga
    {
      id: 'cit_ch1_fisherman',
      name: 'Ki Sadran',
      role: 'Nelayan Sungai Brantas',
      eraId: 'ch1_nusantara_kuno',
      x: 210,
      y: 890,
      startX: 210,
      startY: 890,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'drinking_tea',
      gender: 'male',
      attireType: 'lurik_udeng_kuno',
      headwear: 'udeng_jawa_kuno',
      skinTone: '#b45309',
      clothesPrimaryColor: '#1c1917',
      clothesSecondaryColor: '#78350f',
      speechTimer: 0.8,
      dialogueIdx: 0,
      dialogueList: [
        'Segarnya air kendi tanah liat setelah seharian mendayung sampan!',
        'Sungai Brantas tenang, angin barat berhembus baik.'
      ],
      stepCycle: 0
    },
    // 6: Pengawal Prajurit Balairung Menjaga dengan Tombak
    {
      id: 'cit_ch1_guard',
      name: 'Prajurit Senopati',
      role: 'Penjaga Balairung Majapahit',
      eraId: 'ch1_nusantara_kuno',
      x: 1040,
      y: 350,
      startX: 1040,
      startY: 350,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'holding_spear',
      gender: 'male',
      attireType: 'baju_prajurit_kuno',
      headwear: 'udeng_jawa_kuno',
      skinTone: '#d97706',
      clothesPrimaryColor: '#7f1d1d',
      clothesSecondaryColor: '#fbbf24',
      speechTimer: 4.0,
      dialogueIdx: 0,
      dialogueList: [
        'Hormat pada Sang Mahapatih Gajah Mada!',
        'Keamanan balairung kraton terjaga teguh siang dan malam.'
      ],
      stepCycle: 0
    },
    // 7: Pengrajin Tembikar Menyusun Kendi
    {
      id: 'cit_ch1_artisan',
      name: 'Mpu Soka',
      role: 'Pengrajin Gerabah Trowulan',
      eraId: 'ch1_nusantara_kuno',
      x: 1025,
      y: 440,
      startX: 1025,
      startY: 440,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'trading_spices',
      gender: 'male',
      attireType: 'lurik_udeng_kuno',
      headwear: 'udeng_jawa_kuno',
      skinTone: '#a16207',
      clothesPrimaryColor: '#78350f',
      clothesSecondaryColor: '#ca8a04',
      speechTimer: 2.1,
      dialogueIdx: 0,
      dialogueList: [
        'Tembikar tanah liat merah Trowulan tahan api dan sangat halus!',
        'Celengan babi tembikar ini favorit anak-anak saudagar pasar.'
      ],
      stepCycle: 0
    }
  ],

  // --------------------------------------------------------------------------
  // BABAK 2: KEDATANGAN EROPA (BANTEN 1596 M)
  // --------------------------------------------------------------------------
  ch2_kedatangan_eropa: [
    // 1 & 2: Saudagar Melayu & Pelaut Pesisir Ngerumpi di Dermaga
    {
      id: 'cit_ch2_saudagar1',
      name: 'Encik Mansur',
      role: 'Saudagar Lada Kesultanan',
      eraId: 'ch2_kedatangan_eropa',
      x: 480,
      y: 745,
      startX: 480,
      startY: 745,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'male',
      attireType: 'teluk_belanga_banten',
      headwear: 'peci_songket_emas',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#047857', // Hijau Zamrud
      clothesSecondaryColor: '#f59e0b', // Songket Emas
      speechTimer: 0,
      dialogueIdx: 0,
      dialogueList: [
        'Kapal Cornelis de Houtman berlabuh dengan sikap angkuh di teluk!',
        'Harga lada hitam kita bernilai emas di seberang samudera.',
        'Sultan Maulana Muhammad memperkuat benteng meriam pesisir.'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch2_saudagar2',
      name: 'Nakhoda Daeng',
      role: 'Pelaut Pinisi Bugis-Banten',
      eraId: 'ch2_kedatangan_eropa',
      x: 520,
      y: 745,
      startX: 520,
      startY: 745,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'male',
      attireType: 'teluk_belanga_banten',
      headwear: 'destar_maritim',
      skinTone: '#d97706',
      clothesPrimaryColor: '#1e3a8a', // Biru Laut
      clothesSecondaryColor: '#fbbf24',
      speechTimer: 2.5,
      dialogueIdx: 0,
      dialogueList: [
        'Tetap waspada kawan, pelabuhan Karangantu harus tetap berdaulat!',
        'Armada pinisi kita siap berlayar mengawal rempah Nusantara.'
      ],
      stepCycle: 0
    },
    // 3 & 4: Ibu-Ibu Pemilah Rempah Ngerumpi di Gudang Cengkeh
    {
      id: 'cit_ch2_sorter1',
      name: 'Siti Zubaidah',
      role: 'Pemilah Lada Pesisir',
      eraId: 'ch2_kedatangan_eropa',
      x: 930,
      y: 492,
      startX: 930,
      startY: 492,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kurung_pesisir',
      hairStyle: 'selendang_pesisir',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#701a75',
      clothesSecondaryColor: '#f472b6',
      speechTimer: 1.0,
      dialogueIdx: 0,
      dialogueList: [
        'Lada hitam Banten kering sempurna dan butirannya padat berkilau!',
        'Pedagang Gujarat dan Persia selalu ramah bertransaksi di pasar.'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch2_sorter2',
      name: 'Aminah',
      role: 'Perajin Tenun Banten',
      eraId: 'ch2_kedatangan_eropa',
      x: 970,
      y: 492,
      startX: 970,
      startY: 492,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kurung_pesisir',
      hairStyle: 'selendang_pesisir',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#0e7490',
      clothesSecondaryColor: '#67e8f9',
      speechTimer: 3.5,
      dialogueIdx: 0,
      dialogueList: [
        'Kain tenun songket ini dipesan oleh saudagar dari Malaka.',
        'Alhamdulillah rezeki pelabuhan Banten senantiasa berlimpah.'
      ],
      stepCycle: 0
    },
    // 5: Kuli Memikul Karung Rempah di Tepi Dermaga
    {
      id: 'cit_ch2_porter',
      name: 'Badar',
      role: 'Kuli Muat Gudang Pabean',
      eraId: 'ch2_kedatangan_eropa',
      x: 320,
      y: 822,
      startX: 320,
      startY: 822,
      patrolDist: 150,
      facingDir: 'right',
      activity: 'carrying_basket',
      gender: 'male',
      attireType: 'teluk_belanga_banten',
      headwear: 'peci_songket_emas',
      skinTone: '#c7834a',
      clothesPrimaryColor: '#78350f',
      clothesSecondaryColor: '#ca8a04',
      speechTimer: 1.8,
      dialogueIdx: 0,
      dialogueList: [
        'Satu karung lada hitam seberat 50 kati siap diangkut ke gudang!',
        'Ramai sekali kapal asing sandar di teluk Banten hari ini.'
      ],
      stepCycle: 0
    },
    // 6: Pengawal Kesultanan Menjaga Paviliun
    {
      id: 'cit_ch2_guard',
      name: 'Tubagus Salim',
      role: 'Pengawal Keraton Surosowan',
      eraId: 'ch2_kedatangan_eropa',
      x: 1185,
      y: 435,
      startX: 1185,
      startY: 435,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'holding_spear',
      gender: 'male',
      attireType: 'teluk_belanga_banten',
      headwear: 'peci_songket_emas',
      skinTone: '#d97706',
      clothesPrimaryColor: '#1e3a8a',
      clothesSecondaryColor: '#f59e0b',
      speechTimer: 4.2,
      dialogueIdx: 0,
      dialogueList: [
        'Kedaulatan Kesultanan Banten tidak boleh diganggu gugat!',
        'Meriam Ki Amuk di benteng siap siaga menjaga teluk.'
      ],
      stepCycle: 0
    }
  ],

  // --------------------------------------------------------------------------
  // BABAK 3: PERANG JAWA (DIPONEGORO 1825 M)
  // --------------------------------------------------------------------------
  ch3_masa_penjajahan: [
    // 1 & 2: Pengikut Gerilya Diponegoro Ngerumpi Siasat Perang
    {
      id: 'cit_ch3_guerilla1',
      name: 'Kyai Khasan',
      role: 'Santri Pengikut Diponegoro',
      eraId: 'ch3_masa_penjajahan',
      x: 405,
      y: 455,
      startX: 405,
      startY: 455,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'male',
      attireType: 'surjan_lurik',
      headwear: 'blangkon_mataraman',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#292524',
      clothesSecondaryColor: '#78716c',
      speechTimer: 0,
      dialogueIdx: 0,
      dialogueList: [
        'Pangeran Diponegoro memimpin siasat gerilya dari Goa Selarong!',
        'Rakyat bersatu menolak patok batas kolonial di makam leluhur.',
        'Kiai Mojo dan Sentot Alibasya mengobarkan semangat perlawanan!'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch3_guerilla2',
      name: 'Raden Prawiro',
      role: 'Prajurit Berkuda Selarong',
      eraId: 'ch3_masa_penjajahan',
      x: 445,
      y: 455,
      startX: 445,
      startY: 455,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'male',
      attireType: 'surjan_lurik',
      headwear: 'blangkon_mataraman',
      skinTone: '#e2a36e',
      clothesPrimaryColor: '#451a03',
      clothesSecondaryColor: '#a8a29e',
      speechTimer: 2.2,
      dialogueIdx: 0,
      dialogueList: [
        'Kuda hitam Pangeran melompati jurang dengan gagah berani.',
        'Sembunyikan lumbung pangan dan logistik di bukit kapur!'
      ],
      stepCycle: 0
    },
    // 3 & 4: Ibu Dapur Umum Menyeduh Wedang Jahe & Mengaduk Kuali
    {
      id: 'cit_ch3_cook1',
      name: 'Mbok Darmi',
      role: 'Ibu Dapur Logistik',
      eraId: 'ch3_masa_penjajahan',
      x: 880,
      y: 835,
      startX: 880,
      startY: 835,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'stirring_kettle',
      gender: 'female',
      attireType: 'kebaya_lurik_desa',
      hairStyle: 'sanggul_jarik',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#451a03',
      clothesSecondaryColor: '#ca8a04',
      speechTimer: 1.2,
      dialogueIdx: 0,
      dialogueList: [
        'Hangatnya wedang jahe dan ubi rebus untuk para pejuang malam.',
        'Kuali besar ini tak pernah padam mengepulkan doa dan ransum.'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch3_cook2',
      name: 'Suminah',
      role: 'Pemudi Desa Tegalrejo',
      eraId: 'ch3_masa_penjajahan',
      x: 920,
      y: 835,
      startX: 920,
      startY: 835,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kebaya_lurik_desa',
      hairStyle: 'sanggul_jarik',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#581c87',
      clothesSecondaryColor: '#c084fc',
      speechTimer: 3.6,
      dialogueIdx: 0,
      dialogueList: [
        'Doa seluruh rakyat desa menyertai perjuangan keadilan Pangeran.',
        'Kain jarik lurik ini ditenun dari kapas kebun sendiri.'
      ],
      stepCycle: 0
    },
    // 5: Petani Desa Memikul Cangkul & Palawija
    {
      id: 'cit_ch3_farmer',
      name: 'Pak Karto Tani',
      role: 'Petani Pesisir Kali Progo',
      eraId: 'ch3_masa_penjajahan',
      x: 575,
      y: 760,
      startX: 575,
      startY: 760,
      patrolDist: 100,
      facingDir: 'right',
      activity: 'carrying_basket',
      gender: 'male',
      attireType: 'surjan_lurik',
      headwear: 'blangkon_mataraman',
      skinTone: '#c7834a',
      clothesPrimaryColor: '#292524',
      clothesSecondaryColor: '#78350f',
      speechTimer: 2.0,
      dialogueIdx: 0,
      dialogueList: [
        'Singkong dan palawija siap kami kirimkan ke pasukan Selarong.',
        'Tanah tumpah darah ini milik rakyat dan leluhur kita!'
      ],
      stepCycle: 0
    },
    // 6: Pengintai Bukit Mengamati Jalur Kolonial
    {
      id: 'cit_ch3_scout',
      name: 'Suro Sentot',
      role: 'Pengintai Bukit Selarong',
      eraId: 'ch3_masa_penjajahan',
      x: 1065,
      y: 435,
      startX: 1065,
      startY: 435,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'holding_spear',
      gender: 'male',
      attireType: 'surjan_lurik',
      headwear: 'blangkon_mataraman',
      skinTone: '#a16207',
      clothesPrimaryColor: '#1c1917',
      clothesSecondaryColor: '#b45309',
      speechTimer: 4.5,
      dialogueIdx: 0,
      dialogueList: [
        'Jalur perbukitan kapur aman, pasukan patroli kolonial tak berani mendekat.',
        'Waspada selalu saat malam tiba di lereng bukit.'
      ],
      stepCycle: 0
    }
  ],

  // --------------------------------------------------------------------------
  // BABAK 4: KEBANGKITAN NASIONAL (BATAVIA 1908–1928 M)
  // --------------------------------------------------------------------------
  ch4_kebangkitan_nasional: [
    // 1 & 2: Mahasiswa STOVIA Berjas Tutup Putih Ngerumpi di Kampus
    {
      id: 'cit_ch4_stovia1',
      name: 'Mas Gunawan',
      role: 'Mahasiswa Kedokteran STOVIA',
      eraId: 'ch4_kebangkitan_nasional',
      x: 365,
      y: 455,
      startX: 365,
      startY: 455,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'male',
      attireType: 'jas_tutup_stovia',
      headwear: 'peci_beludru_hitam',
      accessory: 'kacamata_bulat',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#f8fafc', // Jas Tutup Putih STOVIA
      clothesSecondaryColor: '#e2e8f0',
      speechTimer: 0,
      dialogueIdx: 0,
      dialogueList: [
        'Dr. Soetomo memelopori Budi Utomo: pendidikan kunci kemajuan bangsa!',
        'Sebagai calon dokter pribumi, kita obati rakyat dengan tulus ikhlas.',
        'Zaman kebangkitan pikiran dan nurani bangsa telah dimulai!'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch4_stovia2',
      name: 'Mas Suwardi',
      role: 'Penulis Muda STOVIA',
      eraId: 'ch4_kebangkitan_nasional',
      x: 405,
      y: 455,
      startX: 405,
      startY: 455,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'male',
      attireType: 'jas_tutup_stovia',
      headwear: 'peci_beludru_hitam',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#f1f5f9',
      clothesSecondaryColor: '#cbd5e1',
      speechTimer: 2.5,
      dialogueIdx: 0,
      dialogueList: [
        'Surat kabar De Locomotief memuat gaung kebangkitan intelektual kita.',
        'Jas tutup putih ini lambang tekad pemuda membela harga diri rakyat.'
      ],
      stepCycle: 0
    },
    // 3: Mahasiswa Membaca Koran Sejarah Pergerakan
    {
      id: 'cit_ch4_reader',
      name: 'Tirto Adi',
      role: 'Jurnalis Pergerakan',
      eraId: 'ch4_kebangkitan_nasional',
      x: 530,
      y: 455,
      startX: 530,
      startY: 455,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'reading_paper',
      gender: 'male',
      attireType: 'jas_tutup_stovia',
      headwear: 'peci_beludru_hitam',
      skinTone: '#e2a36e',
      clothesPrimaryColor: '#f8fafc',
      clothesSecondaryColor: '#cbd5e1',
      speechTimer: 1.2,
      dialogueIdx: 0,
      dialogueList: [
        'Koran Medan Prijaji: Suara pers bumiputera yang merdeka dan jujur!',
        'Rakyat mulai membaca dan tersadar akan hak-hak kemanusiaan.'
      ],
      stepCycle: 0
    },
    // 4 & 5: Aktivis Sumpah Pemuda Kramat 106 Ngerumpi
    {
      id: 'cit_ch4_sumpah1',
      name: 'Sugondo Djojopuspito',
      role: 'Ketua Kongres Pemuda II',
      eraId: 'ch4_kebangkitan_nasional',
      x: 1020,
      y: 450,
      startX: 1020,
      startY: 450,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'male',
      attireType: 'jas_modern_1928',
      headwear: 'peci_beludru_hitam',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#334155',
      clothesSecondaryColor: '#94a3b8',
      speechTimer: 0.8,
      dialogueIdx: 0,
      dialogueList: [
        'Satu Nusa, Satu Bangsa, Satu Bahasa: INDONESIA!',
        'Lagu kebangsaan gubahan W.R. Supratman menggetarkan sanubari.',
        'Tinggalkan sekat kedaerahan, kita bersatu di Kramat 106!'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch4_sumpah2',
      name: 'Nona Poernomowulan',
      role: 'Aktivis Putri Pergerakan',
      eraId: 'ch4_kebangkitan_nasional',
      x: 1060,
      y: 450,
      startX: 1060,
      startY: 450,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kebaya_encim_modern',
      hairStyle: 'sanggul_modern',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#fdf4ff',
      clothesSecondaryColor: '#a855f7',
      speechTimer: 3.2,
      dialogueIdx: 0,
      dialogueList: [
        'Perempuan Indonesia berdiri sejajar memajukan peradaban bangsa.',
        'Koran Indonesia Moeda laris manis dibaca para pemuda!'
      ],
      stepCycle: 0
    },
    // 6: Kurir Sepeda Pengantar Berita Berjalan Patroli
    {
      id: 'cit_ch4_courier',
      name: 'Bung Rasid',
      role: 'Kurir Pers Batavia',
      eraId: 'ch4_kebangkitan_nasional',
      x: 620,
      y: 530,
      startX: 620,
      startY: 530,
      patrolDist: 180,
      facingDir: 'right',
      activity: 'patrol_walk',
      gender: 'male',
      attireType: 'jas_modern_1928',
      headwear: 'peci_beludru_hitam',
      skinTone: '#d97706',
      clothesPrimaryColor: '#475569',
      clothesSecondaryColor: '#f8fafc',
      speechTimer: 1.5,
      dialogueIdx: 0,
      dialogueList: [
        'Warta pagi Batavia! Berita Kongres Pemuda dan kabar Nusantara!',
        'Surat edaran pemuda siap didistribusikan ke seluruh asrama.'
      ],
      stepCycle: 0
    }
  ],

  // --------------------------------------------------------------------------
  // BABAK 5: PROKLAMASI 1945 (PEGANGSAAN TIMUR 56)
  // --------------------------------------------------------------------------
  ch5_proklamasi_1945: [
    // 1 & 2: Pemuda Menteng 31 & Barisan Pelopor Ngerumpi
    {
      id: 'cit_ch5_youth1',
      name: 'Bung Sukarni',
      role: 'Pemuda Menteng 31',
      eraId: 'ch5_proklamasi_1945',
      x: 425,
      y: 460,
      startX: 425,
      startY: 460,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'male',
      attireType: 'safari_pejuang_1945',
      headwear: 'peci_hitam_merahputih',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#78350f', // Kemeja Safari Cokelat
      clothesSecondaryColor: '#ef4444', // Pita Merah Putih
      speechTimer: 0,
      dialogueIdx: 0,
      dialogueList: [
        'Tepat pukul 10 pagi ini, Bung Karno akan membacakan Proklamasi!',
        'Semalam teks disusun dengan tekad bulat di hadapan para tokoh.',
        'Pasang pita Merah Putih di lenganmu, jangan ada gentar!'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch5_youth2',
      name: 'Bung Chaerul',
      role: 'Barisan Pelopor 1945',
      eraId: 'ch5_proklamasi_1945',
      x: 465,
      y: 460,
      startX: 465,
      startY: 460,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'male',
      attireType: 'safari_pejuang_1945',
      headwear: 'peci_hitam_merahputih',
      skinTone: '#e2a36e',
      clothesPrimaryColor: '#451a03',
      clothesSecondaryColor: '#ffffff',
      speechTimer: 2.6,
      dialogueIdx: 0,
      dialogueList: [
        'Kawat radio siap menyebarkan berita kemerdekaan ke seantero bumi!',
        'Kibarkan Sang Saka di tiang bambu halaman Pegangsaan 56!'
      ],
      stepCycle: 0
    },
    // 3: Pemuda Mengibarkan Bendera Merah Putih
    {
      id: 'cit_ch5_flagger',
      name: 'Latief Hendraningrat',
      role: 'Pengibar Sang Saka Merah Putih',
      eraId: 'ch5_proklamasi_1945',
      x: 555,
      y: 460,
      startX: 555,
      startY: 460,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'waving_flag',
      gender: 'male',
      attireType: 'safari_pejuang_1945',
      headwear: 'peci_hitam_merahputih',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#78350f',
      clothesSecondaryColor: '#ef4444',
      speechTimer: 1.4,
      dialogueIdx: 0,
      dialogueList: [
        'Berkibarlah Sang Saka Merah Putih di bawah langit merdeka!',
        'Indonesia Merdeka, berdaulat adil dan makmur!'
      ],
      stepCycle: 0
    },
    // 4 & 5: Dapur Umum Kemerdekaan Mengaduk Teko Kopi & Menyiapkan Ketan
    {
      id: 'cit_ch5_cook1',
      name: 'Ibu SK Trimurti',
      role: 'Tokoh Pergerakan & Wartawati',
      eraId: 'ch5_proklamasi_1945',
      x: 675,
      y: 760,
      startX: 675,
      startY: 760,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'female',
      attireType: 'kebaya_perjuangan',
      hairStyle: 'sanggul_pejuang',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#ffffff',
      clothesSecondaryColor: '#dc2626',
      speechTimer: 0.6,
      dialogueIdx: 0,
      dialogueList: [
        'Ibu Fatmawati menjahit Sang Saka dengan penuh air mata haru.',
        'Kain katun merah dan putih berpadu indah menjadi panji kehormatan.'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch5_cook2',
      name: 'Ibu Rahayu',
      role: 'Dapur Dwiwarna Pegangsaan',
      eraId: 'ch5_proklamasi_1945',
      x: 715,
      y: 760,
      startX: 715,
      startY: 760,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'stirring_kettle',
      gender: 'female',
      attireType: 'kebaya_perjuangan',
      hairStyle: 'sanggul_pejuang',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#b45309',
      clothesSecondaryColor: '#fde047',
      speechTimer: 3.4,
      dialogueIdx: 0,
      dialogueList: [
        'Kopi tubruk panas dan ketan kelapa siap untuk para hadirin upacara.',
        'Hari yang kita nantikan selama ratusan tahun telah tiba!'
      ],
      stepCycle: 0
    },
    // 6: Laskar Penjaga Memegang Radio Komunikasi
    {
      id: 'cit_ch5_guard',
      name: 'Bung Yusuf',
      role: 'Operator Radio Gelora',
      eraId: 'ch5_proklamasi_1945',
      x: 320,
      y: 540,
      startX: 320,
      startY: 540,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'drinking_tea',
      gender: 'male',
      attireType: 'safari_pejuang_1945',
      headwear: 'peci_hitam_merahputih',
      skinTone: '#d97706',
      clothesPrimaryColor: '#334155',
      clothesSecondaryColor: '#ffffff',
      speechTimer: 2.1,
      dialogueIdx: 0,
      dialogueList: [
        'Kawat kantor berita Domei siap mengudarakan warta kemerdekaan!',
        'Jaga pintu gerbang Pegangsaan 56, jangan sampai ada gangguan.'
      ],
      stepCycle: 0
    }
  ],

  // --------------------------------------------------------------------------
  // BABAK 6: PERTEMPURAN SURABAYA (10 NOVEMBER 1945)
  // --------------------------------------------------------------------------
  ch6_mempertahankan_kemerdekaan: [
    // 1 & 2: Arek-Arek Suroboyo & Laskar BKR Ngerumpi di Barikade
    {
      id: 'cit_ch6_arek1',
      name: 'Cak Karyo',
      role: 'Arek Suroboyo BKR',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 355,
      y: 795,
      startX: 355,
      startY: 795,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'male',
      attireType: 'pejuang_surabaya_peta',
      headwear: 'ikat_kepala_merahputih',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#15803d', // Hijau Tentara PETA
      clothesSecondaryColor: '#dc2626', // Ikat Merah Putih
      speechTimer: 0,
      dialogueIdx: 0,
      dialogueList: [
        'Pidato Bung Tomo di radio menggelora: Allahu Akbar! Merdeka!',
        'Biarpun sekutu bawa kapal perang dan meriam, kita tak mundur!',
        'Robek warna biru bendera Belanda di puncak Hotel Yamato!'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch6_arek2',
      name: 'Cak Gito',
      role: 'Laskar Pemuda Surabaya',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 395,
      y: 795,
      startX: 395,
      startY: 795,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'male',
      attireType: 'pejuang_surabaya_peta',
      headwear: 'ikat_kepala_merahputih',
      skinTone: '#e2a36e',
      clothesPrimaryColor: '#166534',
      clothesSecondaryColor: '#ffffff',
      speechTimer: 2.8,
      dialogueIdx: 0,
      dialogueList: [
        'Semboyan kita satu: Lebih baik hancur lebur daripada dijajah!',
        'Surabaya milik arek-arek pejuang, Merdeka atau Mati!'
      ],
      stepCycle: 0
    },
    // 3: Pejuang Mengasah Bambu Runcing
    {
      id: 'cit_ch6_spearman',
      name: 'Cak Slamet',
      role: 'Laskar Bambu Runcing',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 295,
      y: 755,
      startX: 295,
      startY: 755,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'holding_spear',
      gender: 'male',
      attireType: 'pejuang_surabaya_peta',
      headwear: 'ikat_kepala_merahputih',
      skinTone: '#c7834a',
      clothesPrimaryColor: '#14532d',
      clothesSecondaryColor: '#ef4444',
      speechTimer: 1.2,
      dialogueIdx: 0,
      dialogueList: [
        'Ujung bambu kuning ini tajam setajam tekad membela kehormatan!',
        'Arek Suroboyo pantang lari dari garis depan pertempuran.'
      ],
      stepCycle: 0
    },
    // 4 & 5: Posko Palang Merah (PMI) Merawat Obat & Kassa
    {
      id: 'cit_ch6_pmi1',
      name: 'Neng Astuti',
      role: 'Perawat Palang Merah Remaja',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 975,
      y: 455,
      startX: 975,
      startY: 455,
      patrolDist: 0,
      facingDir: 'right',
      activity: 'gossip',
      gender: 'female',
      attireType: 'pmi_surabaya_1945',
      hairStyle: 'kuncir_pmi',
      skinTone: '#fbd5b5',
      clothesPrimaryColor: '#f8fafc', // Putih Palang Merah
      clothesSecondaryColor: '#dc2626',
      speechTimer: 0.8,
      dialogueIdx: 0,
      dialogueList: [
        'Bawakan perban dan obat merah ke barikade Jembatan Merah!',
        'Kuatkan hati kawan-kawan, medis siap mendampingi setiap langkah pejuang.'
      ],
      stepCycle: 0
    },
    {
      id: 'cit_ch6_pmi2',
      name: 'Bambang',
      role: 'Kurir Sandi Morse PMI',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 1015,
      y: 455,
      startX: 1015,
      startY: 455,
      patrolDist: 0,
      facingDir: 'left',
      activity: 'gossip',
      gender: 'male',
      attireType: 'kurir_surabaya_1945',
      headwear: 'topi_pet_pejuang',
      skinTone: '#f5c59e',
      clothesPrimaryColor: '#78350f',
      clothesSecondaryColor: '#ef4444',
      speechTimer: 3.5,
      dialogueIdx: 0,
      dialogueList: [
        'Kirim warta radio ke seluruh pelosok: Surabaya berjuang gigih!',
        'Darah arek-arek mengalir demi kehormatan Sang Saka Merah Putih.'
      ],
      stepCycle: 0
    },
    // 6: Pejuang Patroli Barikade Jembatan Merah
    {
      id: 'cit_ch6_patrol',
      name: 'Cak Sukro',
      role: 'Patroli Barikade Surabaya',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 640,
      y: 520,
      startX: 640,
      startY: 520,
      patrolDist: 180,
      facingDir: 'right',
      activity: 'patrol_walk',
      gender: 'male',
      attireType: 'pejuang_surabaya_peta',
      headwear: 'ikat_kepala_merahputih',
      skinTone: '#d97706',
      clothesPrimaryColor: '#166534',
      clothesSecondaryColor: '#f8fafc',
      speechTimer: 1.8,
      dialogueIdx: 0,
      dialogueList: [
        'Jaga barikade jalan! Jangan biarkan musuh menembus pos kota!',
        'Merdeka atau Mati! Surabaya tetap merdeka!'
      ],
      stepCycle: 0
    }
  ]
};

export const ERA_CATS_CONFIG: Record<string, Omit<AmbientCat, 'state' | 'stateTimer' | 'bubbleTimer' | 'pawCycle' | 'targetX' | 'targetY' | 'dir'>[]> = {
  ch1_nusantara_kuno: [
    {
      id: 'cat_ch1_1',
      name: 'Si Belang Trowulan',
      eraId: 'ch1_nusantara_kuno',
      x: 665,
      y: 875,
      startX: 665,
      startY: 875,
      patrolRangeX: 150,
      patrolRangeY: 45,
      speed: 38,
      breed: 'calico',
      accessoryName: 'Kerincingan Emas Majapahit',
      accessoryColor: '#f59e0b'
    },
    {
      id: 'cat_ch1_2',
      name: 'Si Ireng Gapura',
      eraId: 'ch1_nusantara_kuno',
      x: 880,
      y: 465,
      startX: 880,
      startY: 465,
      patrolRangeX: 130,
      patrolRangeY: 40,
      speed: 42,
      breed: 'black',
      accessoryName: 'Kalung Benang Tridatu Kuno',
      accessoryColor: '#ef4444'
    }
  ],
  ch2_kedatangan_eropa: [
    {
      id: 'cat_ch2_1',
      name: 'Si Rempah Pelabuhan',
      eraId: 'ch2_kedatangan_eropa',
      x: 540,
      y: 795,
      startX: 540,
      startY: 795,
      patrolRangeX: 140,
      patrolRangeY: 45,
      speed: 36,
      breed: 'ginger_tabby',
      accessoryName: 'Syal Sutra Pelaut Pesisir',
      accessoryColor: '#0284c7'
    },
    {
      id: 'cat_ch2_2',
      name: 'Si Putih Syahbandar',
      eraId: 'ch2_kedatangan_eropa',
      x: 860,
      y: 560,
      startX: 860,
      startY: 560,
      patrolRangeX: 130,
      patrolRangeY: 50,
      speed: 40,
      breed: 'white',
      accessoryName: 'Pita Kain Tenun Sutra Marun',
      accessoryColor: '#b91c1c'
    }
  ],
  ch3_masa_penjajahan: [
    {
      id: 'cat_ch3_1',
      name: 'Si Lurik Selarong',
      eraId: 'ch3_masa_penjajahan',
      x: 550,
      y: 480,
      startX: 550,
      startY: 480,
      patrolRangeX: 130,
      patrolRangeY: 40,
      speed: 35,
      breed: 'gray_tabby',
      accessoryName: 'Kalung Manik Kayu Pedesaan',
      accessoryColor: '#78350f'
    },
    {
      id: 'cat_ch3_2',
      name: 'Si Telon Tegalrejo',
      eraId: 'ch3_masa_penjajahan',
      x: 945,
      y: 845,
      startX: 945,
      startY: 845,
      patrolRangeX: 120,
      patrolRangeY: 40,
      speed: 38,
      breed: 'calico',
      accessoryName: 'Pita Selendang Lurik Desa',
      accessoryColor: '#451a03'
    }
  ],
  ch4_kebangkitan_nasional: [
    {
      id: 'cat_ch4_1',
      name: 'Si Mochi STOVIA',
      eraId: 'ch4_kebangkitan_nasional',
      x: 480,
      y: 470,
      startX: 480,
      startY: 470,
      patrolRangeX: 140,
      patrolRangeY: 40,
      speed: 40,
      breed: 'tuxedo',
      accessoryName: 'Dasi Kupu-Kupu Merah Necis',
      accessoryColor: '#dc2626'
    },
    {
      id: 'cat_ch4_2',
      name: 'Si Kembang Kramat 106',
      eraId: 'ch4_kebangkitan_nasional',
      x: 985,
      y: 470,
      startX: 985,
      startY: 470,
      patrolRangeX: 130,
      patrolRangeY: 40,
      speed: 38,
      breed: 'ginger_tabby',
      accessoryName: 'Lonceng Perak Cendekiawan',
      accessoryColor: '#e2e8f0'
    }
  ],
  ch5_proklamasi_1945: [
    {
      id: 'cat_ch5_1',
      name: 'Si Merdeka Pegangsaan',
      eraId: 'ch5_proklamasi_1945',
      x: 480,
      y: 520,
      startX: 480,
      startY: 520,
      patrolRangeX: 140,
      patrolRangeY: 50,
      speed: 42,
      breed: 'ginger_tabby',
      accessoryName: 'Pita Kalung Merah Putih Pejuang',
      accessoryColor: '#ef4444'
    },
    {
      id: 'cat_ch5_2',
      name: 'Si Pandu Kemerdekaan',
      eraId: 'ch5_proklamasi_1945',
      x: 1040,
      y: 490,
      startX: 1040,
      startY: 490,
      patrolRangeX: 120,
      patrolRangeY: 45,
      speed: 37,
      breed: 'white',
      accessoryName: 'Lencana Pita Dwiwarna',
      accessoryColor: '#ffffff'
    }
  ],
  ch6_mempertahankan_kemerdekaan: [
    {
      id: 'cat_ch6_1',
      name: 'Si Arek Suroboyo',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 535,
      y: 515,
      startX: 535,
      startY: 515,
      patrolRangeX: 160,
      patrolRangeY: 45,
      speed: 45,
      breed: 'gray_tabby',
      accessoryName: 'Pita Merah-Putih Pejuang BKR',
      accessoryColor: '#dc2626'
    },
    {
      id: 'cat_ch6_2',
      name: 'Si Berani Yamato',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      x: 965,
      y: 470,
      startX: 965,
      startY: 470,
      patrolRangeX: 120,
      patrolRangeY: 40,
      speed: 40,
      breed: 'black',
      accessoryName: 'Ikat Pita Merah Putih Gagah',
      accessoryColor: '#ef4444'
    }
  ]
};

// ============================================================================
// 3. AMBIENT LIFE SYSTEM CLASS
// ============================================================================

export class AmbientLifeSystem {
  public currentEraId = 'ch1_nusantara_kuno';
  public citizens: AmbientCitizen[] = [];
  public cats: AmbientCat[] = [];

  constructor() {
    this.setEra(this.currentEraId);
  }

  public setEra(eraId: string) {
    this.currentEraId = eraId;

    // Load Citizens
    const citizenConfigs = ERA_CITIZENS_CONFIG[eraId] || ERA_CITIZENS_CONFIG['ch1_nusantara_kuno'];
    this.citizens = JSON.parse(JSON.stringify(citizenConfigs));

    // Load Cats
    const catConfigs = ERA_CATS_CONFIG[eraId] || ERA_CATS_CONFIG['ch1_nusantara_kuno'];
    this.cats = catConfigs.map(c => ({
      ...c,
      targetX: c.startX + (Math.random() - 0.5) * c.patrolRangeX,
      targetY: c.startY + (Math.random() - 0.5) * c.patrolRangeY,
      dir: Math.random() > 0.5 ? 'right' : 'left',
      state: 'walking',
      stateTimer: 2 + Math.random() * 3,
      bubbleTimer: 0,
      pawCycle: Math.random() * 10
    }));
  }

  // --- UPDATE LOOP ---
  public update(dt: number, player: PlayerState) {
    // 1. Update Citizens Activities & Walking Patrols
    for (const c of this.citizens) {
      c.speechTimer += dt;
      if (c.speechTimer >= 6.0) {
        c.speechTimer = 0;
        c.dialogueIdx = (c.dialogueIdx + 1) % c.dialogueList.length;
      }

      // If citizen is on patrol walk or carrying baskets
      if (c.activity === 'patrol_walk' || (c.activity === 'carrying_basket' && c.patrolDist > 0)) {
        c.stepCycle += dt * 6;
        const targetX = c.facingDir === 'right' ? c.startX + c.patrolDist : c.startX;
        const dx = targetX - c.x;

        if (Math.abs(dx) > 3) {
          const moveStep = Math.sign(dx) * Math.min(Math.abs(dx), 32 * dt);
          c.x += moveStep;
        } else {
          // Flip direction and wait briefly
          c.facingDir = c.facingDir === 'right' ? 'left' : 'right';
        }
      }
    }

    // 2. Update Roaming Cats
    for (const cat of this.cats) {
      cat.stateTimer -= dt;
      cat.bubbleTimer -= dt;

      // Distance to Player for Meow Interaction
      const distToPlayer = Math.hypot(player.x - cat.x, player.y - cat.y);
      const isPlayerNear = distToPlayer < 75;

      if (isPlayerNear && cat.state !== 'purring' && Math.random() < 0.04) {
        cat.state = 'purring';
        cat.stateTimer = 3.5;
        cat.dir = player.x > cat.x ? 'right' : 'left';
        cat.bubbleText = Math.random() > 0.5 ? 'Meow~ 🐾' : 'Purr... ❤️';
        cat.bubbleTimer = 2.8;
        audioService.playCatMeowSound();
      }

      if (cat.state === 'walking') {
        const dx = cat.targetX - cat.x;
        const dy = cat.targetY - cat.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 4) {
          cat.dir = dx >= 0 ? 'right' : 'left';
          const step = Math.min(dist, cat.speed * dt);
          cat.x += (dx / dist) * step;
          cat.y += (dy / dist) * step;
          cat.pawCycle += dt * 10;
        } else {
          // Reached waypoint: switch state
          const states: AmbientCat['state'][] = ['idle_look', 'licking_paw', 'sitting'];
          cat.state = states[Math.floor(Math.random() * states.length)];
          cat.stateTimer = 2.5 + Math.random() * 4.0;

          if (Math.random() < 0.45 && cat.bubbleTimer <= 0) {
            const bubbles = ['Meow~', '🐾', 'Purr...', '🐟', '✨'];
            cat.bubbleText = bubbles[Math.floor(Math.random() * bubbles.length)];
            cat.bubbleTimer = 2.5;
          }
        }

        if (cat.stateTimer <= 0) {
          cat.state = 'idle_look';
          cat.stateTimer = 2.0 + Math.random() * 3.0;
        }
      } else {
        if (cat.stateTimer <= 0) {
          cat.targetX = cat.startX + (Math.random() - 0.5) * cat.patrolRangeX;
          cat.targetY = cat.startY + (Math.random() - 0.5) * cat.patrolRangeY;
          cat.state = 'walking';
          cat.stateTimer = 3.5 + Math.random() * 4.0;
        }
      }
    }
  }

  // --- RENDER PIPELINE ---
  public render(ctx: CanvasRenderingContext2D, animTimer: number, _player: PlayerState) {
    // 1. Render All Active Ambient Citizens (EXACT SAME SCALE AS KI AGENG CANGGU)
    for (const citizen of this.citizens) {
      this.renderFullScaleCitizen(ctx, citizen, animTimer);
    }

    // 2. Render Roaming Cats
    for (const cat of this.cats) {
      this.renderCat(ctx, cat, animTimer);
    }
  }

  // ============================================================================
  // 4. RENDERING: FULL-SCALE ACTIVE CITIZENS (SAMA BESAR DENGAN KI AGENG CANGGU)
  // ============================================================================

  public renderFullScaleCitizen(
    ctx: CanvasRenderingContext2D,
    c: AmbientCitizen,
    animTimer: number
  ) {
    ctx.save();

    const x = c.x;
    // Idle bobbing matching Ki Ageng Canggu (animTimer * 3)
    const idleBob = Math.sin(animTimer * 3 + x) * 1.8;
    const y = c.y + idleBob;
    const flipX = c.facingDir === 'left' ? -1 : 1;

    // 1. Shadow beneath Citizen (identical size to Ki Ageng Canggu: 16 x 6)
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x, c.y + 22, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Torso / Body (identical size to Ki Ageng Canggu: roundRect(x-12, y-9, 24, 28, 6))
    ctx.fillStyle = c.clothesPrimaryColor;
    ctx.beginPath();
    ctx.roundRect(x - 12, y - 9, 24, 28, 6);
    ctx.fill();

    // 3. Lower Body / Kain Sarung Batik / Celana Pejuang / Celana STOVIA (identical to Ki Ageng: 22 x 10)
    ctx.fillStyle = c.clothesSecondaryColor;
    ctx.fillRect(x - 11, y + 12, 22, 10);

    // Decorative Belt / Stagen Pinggang
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x - 12, y + 6, 24, 4);

    // 4. Head (identical to Ki Ageng Canggu: radius 10, y - 20)
    ctx.fillStyle = c.skinTone;
    ctx.beginPath();
    ctx.arc(x, y - 20, 10, 0, Math.PI * 2);
    ctx.fill();

    // Eyes & Expressions
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - 4, y - 21, 2, 2);
    ctx.fillRect(x + 2, y - 21, 2, 2);

    // Animated talking mouth if gossiping
    if (c.activity === 'gossip') {
      const isMouthOpen = Math.sin(animTimer * 8 + x) > 0.2;
      if (isMouthOpen) {
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(x - 2, y - 16, 4, 2.2);
      }
    }

    // 5. Era Headgear & Hair (Identical in scale to Ki Ageng Canggu's Udeng / Blangkon / Peci)
    this.renderCitizenHeadgear(ctx, x, y, c, flipX, animTimer);

    // 6. Citizen Specific Activity Props & Arm Gestures
    this.renderCitizenActivity(ctx, x, y, c, flipX, animTimer);

    ctx.restore();
  }

  private renderCitizenHeadgear(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    c: AmbientCitizen,
    flipX: number,
    animTimer: number
  ) {
    if (c.headwear === 'udeng_jawa_kuno') {
      // Majapahit Javanese Udeng headcloth (identical to Ki Ageng Canggu)
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(x - 11, y - 24, 22, 4);

      // Udeng back knot (Mondholan)
      ctx.beginPath();
      ctx.arc(x + 9 * flipX, y - 22, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.headwear === 'blangkon_mataraman') {
      // Yogyakarta Blangkon with back knot mondholan
      ctx.fillStyle = '#292524';
      ctx.beginPath();
      ctx.arc(x, y - 24, 10.5, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(x - 11, y - 24, 22, 4);

      ctx.beginPath();
      ctx.arc(x + 9 * flipX, y - 21, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.headwear === 'peci_beludru_hitam' || c.headwear === 'peci_songket_emas') {
      // National / Bantenese Songket Velvet Peci
      ctx.fillStyle = c.headwear === 'peci_songket_emas' ? '#047857' : '#0f172a';
      ctx.beginPath();
      ctx.roundRect(x - 10, y - 31, 20, 11, 2);
      ctx.fill();
      if (c.headwear === 'peci_songket_emas') {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x - 9, y - 23, 18, 2.5);
      }
    } else if (c.headwear === 'peci_hitam_merahputih') {
      // 1945 Pejuang Peci with Merah Putih emblem
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(x - 10, y - 31, 20, 11, 2);
      ctx.fill();
      // Red-white badge pin on side
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x + 4 * flipX, y - 27, 3, 2.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 4 * flipX, y - 24.5, 3, 2.5);
    } else if (c.headwear === 'ikat_kepala_merahputih') {
      // Surabaya Merdeka or Die red-white headband
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x - 11, y - 25, 22, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 11, y - 21, 22, 3);

      // Fluttering headband tails
      const sway = Math.sin(animTimer * 8 + x) * 3;
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x - 12 * flipX, y - 22 + sway, 4, 9);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 15 * flipX, y - 20 + sway, 3, 7);
    } else if (c.hairStyle === 'sanggul_melati' || c.hairStyle === 'sanggul_pejuang') {
      // Traditional Sanggul Bun with jasmine flowers
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
      ctx.fill();

      // Big classic Javanese Sanggul at back
      ctx.beginPath();
      ctx.arc(x - 9 * flipX, y - 20, 6, 0, Math.PI * 2);
      ctx.fill();

      // Jasmine garland (Ronce Melati)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x - 6 * flipX, y - 24, 2.5, 0, Math.PI * 2);
      ctx.arc(x - 8 * flipX, y - 20, 2.5, 0, Math.PI * 2);
      ctx.arc(x - 7 * flipX, y - 16, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.hairStyle === 'selendang_pesisir') {
      // Coastal head veil
      ctx.fillStyle = c.clothesPrimaryColor;
      ctx.beginPath();
      ctx.arc(x, y - 22, 11, Math.PI * 0.9, Math.PI * 0.1);
      ctx.fill();
    } else {
      // Default cropped hair
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(x, y - 24, 10, Math.PI, Math.PI * 2);
      ctx.fill();
    }
  }

  private renderCitizenActivity(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    c: AmbientCitizen,
    flipX: number,
    animTimer: number
  ) {
    switch (c.activity) {
      case 'trading_spices': {
        // Holding ancient brass balance scale (timbangan dacin kuno)
        const scaleSway = Math.sin(animTimer * 4 + x) * 3;
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.8;
        // Balance beam
        ctx.beginPath();
        ctx.moveTo(x + (8 * flipX) - 10, y + scaleSway);
        ctx.lineTo(x + (8 * flipX) + 10, y - scaleSway);
        ctx.stroke();

        // Scale pans
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(x + (8 * flipX) - 10, y + 8 + scaleSway, 4.5, 0, Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + (8 * flipX) + 10, y + 8 - scaleSway, 4.5, 0, Math.PI);
        ctx.fill();

        // Hand holding scale
        ctx.fillStyle = c.skinTone;
        ctx.beginPath();
        ctx.arc(x + 8 * flipX, y - 3, 3, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'carrying_basket': {
        // Bamboo shoulder pole (Pikulan Bambu) with 2 swaying woven baskets
        const poleBounce = Math.sin(c.stepCycle) * 3;
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x - 22, y - 4 + poleBounce);
        ctx.lineTo(x + 22, y - 4 - poleBounce);
        ctx.stroke();

        // Woven baskets on both sides
        const drawBasket = (bx: number, by: number) => {
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(bx, by - 6);
          ctx.lineTo(bx, by + 8);
          ctx.stroke();

          ctx.fillStyle = '#b45309';
          ctx.beginPath();
          ctx.roundRect(bx - 9, by + 8, 18, 12, 3);
          ctx.fill();

          // Basket contents (grains / rice / spices)
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.ellipse(bx, by + 8, 8, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        };

        drawBasket(x - 20, y - 4 + poleBounce);
        drawBasket(x + 20, y - 4 - poleBounce);
        break;
      }

      case 'reading_paper': {
        // Holding newspaper / gazette (Surat Kabar Sejarah)
        const paperSway = Math.sin(animTimer * 2 + x) * 1.5;
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.roundRect(x + (6 * flipX) - 10, y - 6 + paperSway, 20, 16, 2);
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Newspaper text lines
        ctx.fillStyle = '#334155';
        for (let ly = y - 2; ly <= y + 6; ly += 2.5) {
          ctx.fillRect(x + (6 * flipX) - 8, ly + paperSway, 16, 1.2);
        }

        // Hands holding paper
        ctx.fillStyle = c.skinTone;
        ctx.beginPath();
        ctx.arc(x + (6 * flipX) - 9, y + 2 + paperSway, 2.5, 0, Math.PI * 2);
        ctx.arc(x + (6 * flipX) + 9, y + 2 + paperSway, 2.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'stirring_kettle': {
        // Stirring large copper camp pot / kuali dapur umum
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.roundRect(x + (14 * flipX) - 12, y + 6, 24, 14, 4);
        ctx.fill();

        // Steam rising gently
        const steamAlpha = (Math.sin(animTimer * 5 + x) + 1) * 0.3;
        ctx.fillStyle = `rgba(241, 245, 249, ${steamAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x + 14 * flipX, y - 2, 4, 0, Math.PI * 2);
        ctx.arc(x + 16 * flipX, y - 8, 5, 0, Math.PI * 2);
        ctx.fill();

        // Stirring wooden paddle (centong kayu)
        const stirAngle = Math.sin(animTimer * 6) * 0.3;
        ctx.save();
        ctx.translate(x + 14 * flipX, y);
        ctx.rotate(stirAngle);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-1.5, -12, 3, 20);
        ctx.restore();
        break;
      }

      case 'holding_spear': {
        // Sharpened Bamboo Spear (Bambu Runcing) with Merdeka red-white ribbon
        const spearSway = Math.sin(animTimer * 3 + x) * 1.5;
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x + 11 * flipX, y + 16);
        ctx.lineTo(x + 11 * flipX, y - 36 + spearSway);
        ctx.stroke();

        // Sharpened diagonal tip
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(x + 11 * flipX, y - 36 + spearSway);
        ctx.lineTo(x + 13 * flipX, y - 44 + spearSway);
        ctx.lineTo(x + 9 * flipX, y - 36 + spearSway);
        ctx.closePath();
        ctx.fill();

        // Red-White ribbon tied under the spearhead
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + 8 * flipX, y - 34 + spearSway, 6, 2.5);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 8 * flipX, y - 31.5 + spearSway, 6, 2.5);
        break;
      }

      case 'waving_flag': {
        // Waving the national Sang Saka Merah Putih flag
        const wave = Math.sin(animTimer * 7 + x) * 3;
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x + 10 * flipX, y + 16);
        ctx.lineTo(x + 10 * flipX, y - 34);
        ctx.stroke();

        // Flag cloth fluttering
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(x + 10 * flipX, y - 34);
        ctx.quadraticCurveTo(x + 20 * flipX, y - 34 + wave, x + 28 * flipX, y - 34);
        ctx.lineTo(x + 28 * flipX, y - 24);
        ctx.quadraticCurveTo(x + 20 * flipX, y - 24 + wave, x + 10 * flipX, y - 24);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(x + 10 * flipX, y - 24);
        ctx.quadraticCurveTo(x + 20 * flipX, y - 24 + wave, x + 28 * flipX, y - 24);
        ctx.lineTo(x + 28 * flipX, y - 14);
        ctx.quadraticCurveTo(x + 20 * flipX, y - 14 + wave, x + 10 * flipX, y - 14);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'drinking_tea': {
        // Drinking from clay kendi or enamel metal mug
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(x + 7 * flipX, y - 7, 5, 0, Math.PI * 2);
        ctx.fill();

        // Holding hand
        ctx.fillStyle = c.skinTone;
        ctx.beginPath();
        ctx.arc(x + 6 * flipX, y - 6, 2.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'gossip':
      default: {
        // Gesticulating hands in animated conversation
        const wave = Math.sin(animTimer * 7 + x) * 3.5;
        ctx.fillStyle = c.skinTone;
        ctx.beginPath();
        ctx.arc(x + (8 * flipX), y - 2 + wave, 2.8, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
    }
  }

  // ============================================================================
  // 5. RENDERING: ROAMING CATS (KUCING BERLALULALANG)
  // ============================================================================

  public renderCat(ctx: CanvasRenderingContext2D, cat: AmbientCat, animTimer: number) {
    ctx.save();

    const isMoving = cat.state === 'walking';
    const isSitting = cat.state === 'sitting' || cat.state === 'purring' || cat.state === 'licking_paw';

    // 1. Soft Ground Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(cat.x, cat.y + 6, isSitting ? 9 : 12, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Direction flip
    const flip = cat.dir === 'left' ? -1 : 1;
    ctx.translate(cat.x, cat.y);
    ctx.scale(flip, 1);

    const coat = this.getCoatPalette(cat.breed);

    // 2. Animated Tail
    const tailSwing = Math.sin(animTimer * (isMoving ? 7 : 3) + cat.x) * (isMoving ? 0.35 : 0.2);
    ctx.save();
    ctx.translate(-7, isSitting ? -1 : -3);
    ctx.rotate(tailSwing);
    ctx.strokeStyle = coat.primary;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-6, -8, -3, -12);
    ctx.stroke();
    if (coat.accent) {
      ctx.strokeStyle = coat.accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-4, -9);
      ctx.lineTo(-3, -12);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Cat Legs & Paw Cycle
    if (isMoving) {
      const legWalk1 = Math.sin(cat.pawCycle) * 3;
      const legWalk2 = Math.cos(cat.pawCycle) * 3;

      ctx.fillStyle = coat.primary;
      ctx.fillRect(4 + legWalk1, 0, 2.2, 6);
      ctx.fillRect(2 - legWalk1, 0, 2.2, 6);
      ctx.fillRect(-5 + legWalk2, 0, 2.2, 6);
      ctx.fillRect(-7 - legWalk2, 0, 2.2, 6);

      ctx.fillStyle = coat.paws;
      ctx.fillRect(4 + legWalk1, 4.5, 2.4, 2);
      ctx.fillRect(2 - legWalk1, 4.5, 2.4, 2);
      ctx.fillRect(-5 + legWalk2, 4.5, 2.4, 2);
      ctx.fillRect(-7 - legWalk2, 4.5, 2.4, 2);
    } else {
      ctx.fillStyle = coat.primary;
      ctx.beginPath();
      ctx.roundRect(-7, 1, 6, 5, 2);
      ctx.roundRect(1, 1, 4, 5, 1.5);
      ctx.fill();
    }

    // 4. Cat Body
    ctx.fillStyle = coat.primary;
    ctx.beginPath();
    if (isSitting) {
      ctx.roundRect(-7, -8, 12, 10, 4);
    } else {
      ctx.roundRect(-8, -6, 15, 8, 3.5);
    }
    ctx.fill();

    // Coat patterns
    if (coat.secondary) {
      ctx.fillStyle = coat.secondary;
      ctx.beginPath();
      ctx.arc(-2, -4, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(3, -3, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (coat.accent) {
      ctx.fillStyle = coat.accent;
      ctx.beginPath();
      ctx.arc(-5, -3, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Cat Head
    const headX = isSitting ? 2 : 6;
    const headY = isSitting ? -11 : -7;
    const headBob = isMoving ? Math.sin(cat.pawCycle * 2) * 0.8 : 0;

    ctx.fillStyle = coat.primary;
    ctx.beginPath();
    ctx.arc(headX, headY + headBob, 5, 0, Math.PI * 2);
    ctx.fill();

    // Cat Pointed Ears
    ctx.beginPath();
    ctx.moveTo(headX - 3, headY - 4 + headBob);
    ctx.lineTo(headX - 1, headY - 9 + headBob);
    ctx.lineTo(headX + 1, headY - 4 + headBob);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(headX + 1, headY - 4 + headBob);
    ctx.lineTo(headX + 4, headY - 8.5 + headBob);
    ctx.lineTo(headX + 5, headY - 3 + headBob);
    ctx.fill();

    // Eyes
    const blink = Math.sin(animTimer * 1.5 + cat.x) > 0.92;
    ctx.fillStyle = blink ? '#334155' : coat.eyeColor;
    if (blink) {
      ctx.fillRect(headX + 1.5, headY - 1 + headBob, 2.5, 0.8);
    } else {
      ctx.beginPath();
      ctx.arc(headX + 2.5, headY - 1 + headBob, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(headX + 2.5, headY - 1.8 + headBob, 0.8, 1.6);
    }

    // Nose & Whiskers
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(headX + 4.2, headY + headBob, 1, 0.8);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(headX + 4, headY + headBob);
    ctx.lineTo(headX + 9, headY - 1.5 + headBob);
    ctx.moveTo(headX + 4, headY + 1 + headBob);
    ctx.lineTo(headX + 8.5, headY + 2 + headBob);
    ctx.stroke();

    // 6. Era-Specific Cat Accessory
    this.renderCatAccessory(ctx, headX - 1, headY + 3 + headBob, cat);

    ctx.restore();

    // 7. Cat Speech Bubble
    if (cat.bubbleTimer > 0 && cat.bubbleText) {
      const alpha = Math.min(1, cat.bubbleTimer / 0.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = cat.accessoryColor;
      ctx.lineWidth = 1;
      const bX = cat.x;
      const bY = cat.y - 24;

      ctx.beginPath();
      ctx.roundRect(bX - 22, bY - 9, 44, 18, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.beginPath();
      ctx.moveTo(bX - 3, bY + 9);
      ctx.lineTo(bX + 3, bY + 9);
      ctx.lineTo(bX, bY + 13);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(cat.bubbleText, bX, bY + 3);
      ctx.restore();
    }
  }

  private renderCatAccessory(
    ctx: CanvasRenderingContext2D,
    neckX: number,
    neckY: number,
    cat: AmbientCat
  ) {
    ctx.save();
    if (cat.eraId === 'ch1_nusantara_kuno') {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(neckX, neckY, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    } else if (cat.eraId === 'ch2_kedatangan_eropa') {
      ctx.fillStyle = cat.accessoryColor;
      ctx.beginPath();
      ctx.roundRect(neckX - 2, neckY - 1, 4, 3, 1);
      ctx.fill();
      ctx.fillRect(neckX - 3, neckY + 1, 2, 3);
    } else if (cat.eraId === 'ch4_kebangkitan_nasional') {
      ctx.fillStyle = cat.accessoryColor;
      ctx.beginPath();
      ctx.moveTo(neckX - 2.5, neckY - 1.5);
      ctx.lineTo(neckX + 2.5, neckY + 1.5);
      ctx.lineTo(neckX + 2.5, neckY - 1.5);
      ctx.lineTo(neckX - 2.5, neckY + 1.5);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(neckX - 2.5, neckY - 1, 5, 1.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(neckX - 2.5, neckY + 0.5, 5, 1.5);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(neckX - 1, neckY + 2, 2, 2.5);
    }
    ctx.restore();
  }

  private getCoatPalette(breed: CatBreed): {
    primary: string;
    secondary?: string;
    accent?: string;
    paws: string;
    eyeColor: string;
  } {
    switch (breed) {
      case 'calico':
        return {
          primary: '#ffffff',
          secondary: '#ea580c',
          accent: '#1e293b',
          paws: '#ffffff',
          eyeColor: '#22c55e'
        };
      case 'ginger_tabby':
        return {
          primary: '#f97316',
          secondary: '#ea580c',
          accent: '#fdba74',
          paws: '#ffffff',
          eyeColor: '#eab308'
        };
      case 'black':
        return {
          primary: '#0f172a',
          secondary: '#1e293b',
          paws: '#1e293b',
          eyeColor: '#eab308'
        };
      case 'white':
        return {
          primary: '#f8fafc',
          secondary: '#e2e8f0',
          paws: '#ffffff',
          eyeColor: '#38bdf8'
        };
      case 'tuxedo':
        return {
          primary: '#0f172a',
          secondary: '#f8fafc',
          paws: '#ffffff',
          eyeColor: '#22c55e'
        };
      case 'gray_tabby':
      default:
        return {
          primary: '#64748b',
          secondary: '#334155',
          paws: '#f1f5f9',
          eyeColor: '#84cc16'
        };
    }
  }
}
