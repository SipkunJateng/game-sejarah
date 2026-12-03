import { Chapter, EraId } from '../types/game';

export const CHAPTERS_DATA: Chapter[] = [
  // ==========================================
  // CHAPTER 1: NUSANTARA KUNO (MAJAPAHIT 1350 M)
  // ==========================================
  {
    id: 'ch1_nusantara_kuno',
    number: 1,
    title: 'Nusantara Kuno',
    eraPeriod: 'Zaman Keemasan Kerajaan Majapahit',
    yearRange: '1350 – 1389 M',
    locationName: 'Ibu Kota Trowulan & Pelabuhan Canggu',
    description: 'Jelajahi peradaban maritim dan agraris Majapahit pada masa pemerintahan Prabu Hayam Wuruk dan Mahapatih Gajah Mada.',
    themeColor: '#d97706', // amber-600
    ambientType: 'ancient_temple',
    weather: 'golden_hour',
    mapWidth: 1600,
    mapHeight: 1200,
    playerSpawn: { x: 300, y: 700 },
    timePortal: { x: 1315, y: 985 },
    initialCutscene: [
      {
        title: 'Gerbang Abad ke-14 Terbuka',
        subtitle: 'Trowulan, Jawa Timur – 1350 Masehi',
        narrative: 'Kilatan cahaya dari artefak Kronos membawamu menembus kabut waktu 650 tahun ke masa lalu. Suara debur ombak Sungai Brantas dan gemerincing lonceng pedati mengiringi langkah pertamamu.',
        visualTheme: 'ancient_majapahit',
        historicalFact: 'Majapahit mencapai puncak kejayaan di bawah Prabu Hayam Wuruk dengan wilayah pengaruh mencakup sebagian besar Nusantara.'
      },
      {
        title: 'Pusat Perdagangan Dunia',
        subtitle: 'Pelabuhan Canggu & Trowulan',
        narrative: 'Kapal-kapal jung Nusantara bersandar membawa rempah-rempah Maluku, cendana Timor, dan beras pedalaman Jawa. Pedagang dari berbagai penjuru berkumpul dalam harmoni.',
        visualTheme: 'harbor_majapahit',
        historicalFact: 'Pelabuhan sungai seperti Canggu menjadi urat nadi perdagangan internasional yang menghubungkan pedalaman Jawa dengan dunia luar.'
      }
    ],
    completionCutscene: [
      {
        title: 'Pilar Persatuan Nusantara',
        subtitle: 'Warisan Sumpah Palapa Terukir',
        narrative: 'Kamu telah menyaksikan denyut kehidupan Majapahit, mempelajari Kakawin Negarakertagama, dan mendengar sendiri tekad Sumpah Palapa. Simbol persatuan Nusantara kini tersimpan di jurnalmu.',
        visualTheme: 'victory_majapahit',
        historicalFact: 'Sumpah Palapa yang diucapkan Gajah Mada pada 1336 M menjadi cikal bakal gagasan geopolitik persatuan kepulauan Nusantara.'
      }
    ],
    quest: {
      id: 'q1_majapahit_glory',
      chapterId: 'ch1_nusantara_kuno',
      title: 'Jejak Kejayaan Wilwatikta',
      description: 'Selidiki aktivitas pelabuhan Canggu, temukan koin mata uang rakyat, pelajari kitab kuno Negarakertagama, dan temui Mahapatih Gajah Mada.',
      isCompleted: false,
      currentStepIndex: 0,
      rewardArtifactId: 'art_sumpah_palapa',
      unlocksNextChapter: true,
      steps: [
        {
          id: 's1_1',
          instruction: 'Bicara dengan Ki Ageng Canggu di dermaga sungai',
          targetType: 'npc',
          targetId: 'npc_ki_canggu',
          targetName: 'Ki Ageng Canggu (Syahbandar)',
          isCompleted: false,
          hint: 'Ki Ageng Canggu berada di dekat dermaga perahu kayu di sisi selatan map.'
        },
        {
          id: 's1_2',
          instruction: 'Masuk ke Rumah Pangeran Anom & ambil Koin Gobog Wayang',
          targetType: 'artifact',
          targetId: 'art_koin_gobog',
          targetName: 'Koin Gobog Majapahit',
          isCompleted: false,
          hint: 'Masuki Rumah Pangeran Anom di sisi tenggara pasar lalu ambil koin di ruang simpan terpisah.'
        },
        {
          id: 's1_3',
          instruction: 'Kunjungi Mpu Prapanca di pendopo Candi Bajang Ratu',
          targetType: 'npc',
          targetId: 'npc_mpu_prapanca',
          targetName: 'Mpu Prapanca (Pujangga Keraton)',
          isCompleted: false,
          hint: 'Mpu Prapanca sedang menulis naskah lontar di dekat gapura bata merah.'
        },
        {
          id: 's1_4',
          instruction: 'Masuk ke Candi Bajang Ratu & ambil Lontar Negarakertagama',
          targetType: 'artifact',
          targetId: 'art_negarakertagama',
          targetName: 'Naskah Lontar Negarakertagama',
          isCompleted: false,
          hint: 'Masuk lewat gapura Candi Bajang Ratu dan ambil naskahnya di ruang pustaka terpisah.'
        },
        {
          id: 's1_5',
          instruction: 'Hadap Mahapatih Gajah Mada di Balairung Utama',
          targetType: 'npc',
          targetId: 'npc_gajah_mada',
          targetName: 'Mahapatih Gajah Mada',
          isCompleted: false,
          hint: 'Patih Gajah Mada berdiri gagah di depan Balairung Keraton Majapahit utara.'
        },
        {
          id: 's1_5b',
          instruction: 'Masuk ke Balairung Keraton & ambil Pusaka Sumpah Palapa',
          targetType: 'artifact',
          targetId: 'art_sumpah_palapa',
          targetName: 'Prasasti Sumpah Palapa & Keris Wilwatikta',
          isCompleted: false,
          hint: 'Masuki Balairung Keraton Majapahit dan ambil pusaka di ruang kehormatan terpisah.'
        },
        {
          id: 's1_6',
          instruction: 'Naiki Kapal Layar Jung Samudera Menuju Abad ke-16',
          targetType: 'location',
          targetId: 'portal_ch1',
          targetName: 'Kapal Layar Jung Samudera',
          isCompleted: false,
          hint: 'Kapal layar Jung Samudera megah telah bersandar di dermaga Sungai Brantas sisi tenggara.'
        }
      ]
    },
    npcs: [
      {
        id: 'npc_ki_canggu',
        name: 'Ki Ageng Canggu',
        title: 'Syahbandar Pelabuhan Brantas',
        role: 'Pengawas lalu lintas kapal dagang dan cukai pelabuhan Canggu.',
        x: 330,
        y: 845,
        direction: 'right',
        spriteStyle: 'merchant',
        portrait: 'anchor',
        colorTheme: '#0284c7',
        questIndicator: '!',
        historicalBio: 'Syahbandar memegang peranan krusial dalam mengatur arus perdagangan rempah Nusantara yang melalui jalur Sungai Brantas.',
        dialogueRootId: 'dlg_canggu_root',
        dialogues: {
          dlg_canggu_root: {
            id: 'dlg_canggu_root',
            speaker: 'Ki Ageng Canggu',
            speakerRole: 'Syahbandar Pelabuhan Canggu',
            portrait: 'anchor',
            text: 'Rahajeng rauh, pengelana muda! Selamat datang di Pelabuhan Canggu. Tiap hari puluhan jung dari Maluku membawa pala dan cengkeh, sementara kapal dari pedalaman membawa beras.',
            historicalNote: 'Pelabuhan Canggu di tepi Sungai Brantas adalah pintu gerbang ekonomi maritim Majapahit.',
            options: [
              {
                text: 'Bagaimana sistem pembayaran yang digunakan di pasar Majapahit?',
                nextNodeId: 'dlg_canggu_money'
              },
              {
                text: 'Saya sedang mencari bukti catatan sejarah peradaban ini.',
                nextNodeId: 'dlg_canggu_hint'
              }
            ]
          },
          dlg_canggu_money: {
            id: 'dlg_canggu_money',
            speaker: 'Ki Ageng Canggu',
            speakerRole: 'Syahbandar',
            portrait: 'anchor',
            text: 'Masyarakat kami menggunakan Koin Gobog berbahan perunggu bermotif wayang, serta uang kepeng Tiongkok. Masuklah ke Rumah Pangeran Anom di sisi tenggara pasar — koin itu disimpan di ruang simpan terpisah di dalamnya!',
            historicalNote: 'Uang Gobog Majapahit memadukan motif wayang lokal dengan bentuk koin berlubang tengah.',
            options: [
              {
                text: 'Terima kasih, saya akan masuk ke Rumah Pangeran Anom.',
                action: 'complete_step',
                payload: 's1_1'
              }
            ]
          },
          dlg_canggu_hint: {
            id: 'dlg_canggu_hint',
            speaker: 'Ki Ageng Canggu',
            speakerRole: 'Syahbandar',
            portrait: 'anchor',
            text: 'Periksa dulu Koin Gobog di ruang simpan terpisah dalam Rumah Pangeran Anom di sisi tenggara pasar, lalu kunjungilah Mpu Prapanca di Candi Bajang Ratu!',
            options: [
              {
                text: 'Baik, saya akan menuju Rumah Pangeran Anom terlebih dahulu.',
                action: 'complete_step',
                payload: 's1_1'
              }
            ]
          }
        }
      },
      {
        id: 'npc_mpu_prapanca',
        name: 'Mpu Prapanca',
        title: 'Pujangga Agung Keraton Majapahit',
        role: 'Penulis Kakawin Desawarnana / Negarakertagama (1365 M).',
        x: 745,
        y: 430,
        direction: 'down',
        spriteStyle: 'priest',
        portrait: 'scroll',
        colorTheme: '#7c3aed',
        questIndicator: '!',
        historicalBio: 'Mpu Prapanca adalah dharmadyaksa kasogatan (pejabat keagamaan Buddha) yang menyusun catatan rinci tentang susunan birokrasi, desa, dan wilayah pengaruh Majapahit.',
        dialogueRootId: 'dlg_prapanca_root',
        dialogues: {
          dlg_prapanca_root: {
            id: 'dlg_prapanca_root',
            speaker: 'Mpu Prapanca',
            speakerRole: 'Pujangga Keraton',
            portrait: 'scroll',
            text: 'Om Swastyastu. Aku sedang menyusun Kakawin Desawarnana pada helaian daun lontar ini. Kitab ini merekam perjalanan Prabu Hayam Wuruk keliling desa dan tata kelola negeri kita yang luas.',
            historicalNote: 'Kakawin Negarakertagama ditemukan kembali pada tahun 1894 di Puri Cakranegara Lombok dan menjadi sumber primer terbesar sejarah Majapahit.',
            options: [
              {
                text: 'Apa pesan terpenting dalam kitab yang sedang Anda tulis?',
                nextNodeId: 'dlg_prapanca_harmony'
              }
            ]
          },
          dlg_prapanca_harmony: {
            id: 'dlg_prapanca_harmony',
            speaker: 'Mpu Prapanca',
            speakerRole: 'Pujangga Keraton',
            portrait: 'scroll',
            text: 'Kitab ini menegaskan asas "Mitreka Satata" – persahabatan setara dengan kerajaan sahabat di Asia, serta persatuan nusantara di bawah hukum yang adil. Masuklah ke Candi Bajang Ratu di sebelahku, salinan lontarnya kusimpan di sanggar pustaka terpisah!',
            historicalNote: 'Konsep Mitreka Satata mencerminkan diplomasi damai Majapahit dengan kerajaan-kerajaan di Asia Tenggara seperti Siam, Champa, dan Kamboja.',
            options: [
              {
                text: 'Sebuah kehormatan besar. Saya akan mengambil naskahnya di dalam.',
                action: 'complete_step',
                payload: 's1_3'
              }
            ]
          }
        }
      },
      {
        id: 'npc_gajah_mada',
        name: 'Mahapatih Gajah Mada',
        title: 'Amangkubhumi Majapahit',
        role: 'Panglima tertinggi dan arsitek persatuan kepulauan Nusantara.',
        x: 1065,
        y: 382,
        direction: 'down',
        spriteStyle: 'general',
        portrait: 'shield',
        colorTheme: '#dc2626',
        questIndicator: '!',
        historicalBio: 'Diangkat sebagai Mahapatih pada masa Ratu Tribhuwana Tunggadewi, ia mengucapkan Sumpah Palapa untuk menyatukan seluruh kepulauan Nusantara.',
        dialogueRootId: 'dlg_mada_root',
        dialogues: {
          dlg_mada_root: {
            id: 'dlg_mada_root',
            speaker: 'Mahapatih Gajah Mada',
            speakerRole: 'Amangkubhumi Majapahit',
            portrait: 'shield',
            text: '"Lamun huwus kalah Nusantara isun amukti palapa..." Aku takkan beristirahat menikmati kenikmatan duniawi sebelum seluruh kepulauan Nusantara bersatu teguh!',
            historicalNote: 'Sumpah Palapa diucapkan pada upacara pengangkatan Gajah Mada sebagai Patih Amangkubhumi tahun 1336 M.',
            options: [
              {
                text: 'Bagaimana Majapahit menjaga persatuan wilayah seluas itu?',
                nextNodeId: 'dlg_mada_unity'
              }
            ]
          },
          dlg_mada_unity: {
            id: 'dlg_mada_unity',
            speaker: 'Mahapatih Gajah Mada',
            speakerRole: 'Amangkubhumi',
            portrait: 'shield',
            text: 'Bukan semata lewat kekuatan armada laut Senopati Mpu Nala, melainkan keadilan hukum dan perdagangan antarpulau. Masuklah ke Balairung Keraton di sebelahku — Prasasti Sumpah Palapa tersimpan di ruang kehormatan terpisah!',
            historicalNote: 'Majapahit memiliki kitab hukum perdata dan pidana yang disebut Kutaramanawa.',
            options: [
              {
                text: 'Saya akan masuk ke Balairung Keraton untuk mengambil pusakanya.',
                action: 'complete_step',
                payload: 's1_5'
              }
            ]
          }
        }
      }
    ],
    artifacts: [
      {
        id: 'art_koin_gobog',
        name: 'Koin Gobog Wayang Majapahit',
        year: 'Abad ke-14 M',
        location: 'Dalam Rumah Pangeran Anom (Dekat Pasar)',
        era: 'ch1_nusantara_kuno',
        type: 'artifact',
        buildingId: 't1_house_2',
        requiredStepId: 's1_1',
        x: 1005,
        y: 804,
        icon: 'coins',
        shortDesc: 'Mata uang perunggu berlubang segi empat bermotif tokoh pewayangan dan pohon hayat.',
        fullDesc: 'Koin Gobog (sering disebut uang gobog wayang) merupakan uang perunggu khas era Majapahit. Di samping sebagai alat tukar ekonomi bernilai tinggi, koin ini kerap digunakan dalam upacara adat dan persembahan keselamatan.',
        historicalSignificance: 'Membuktikan majunya sistem moneter, teknologi pengecoran logam, dan kearifan budaya lokal Nusantara pada abad pertengahan.',
        funFact: 'Lubang di tengah koin dirancang agar koin dapat diuntai menggunakan tali rami sehingga mudah dibawa dalam jumlah ratusan.',
        visualDetail: {
          baseColor: '#b45309',
          accentColor: '#fbbf24',
          shape: 'pottery'
        },
        collected: false
      },
      {
        id: 'art_negarakertagama',
        name: 'Naskah Lontar Negarakertagama',
        year: '1365 M',
        location: 'Dalam Candi Bajang Ratu',
        era: 'ch1_nusantara_kuno',
        type: 'document',
        buildingId: 't_gate1',
        requiredStepId: 's1_3',
        x: 880,
        y: 414,
        icon: 'book-open',
        shortDesc: 'Kitab kakawin sastra Jawa Kuno karya Mpu Prapanca pada lembaran daun lontar.',
        fullDesc: 'Karya sastra sejarah agung berisi 98 pupuh puisi dalam bahasa Jawa Kuno. Mengisahkan silsilah raja-raja Singasari-Majapahit, sistem peradilan, tata kota Trowulan, dan wilayah kepulauan yang menjalin hubungan dengan Majapahit.',
        historicalSignificance: 'Diakui oleh UNESCO dalam Memory of the World Register sebagai salah satu dokumen warisan ingatan dunia terpenting.',
        funFact: 'Negarakertagama adalah dokumen pertama yang mencantumkan frasa "Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa" yang kelak menjadi semboyan nasional Indonesia.',
        visualDetail: {
          baseColor: '#78350f',
          accentColor: '#fef08a',
          shape: 'scroll'
        },
        collected: false
      },
      {
        id: 'art_sumpah_palapa',
        name: 'Prasasti Sumpah Palapa & Keris Wilwatikta',
        year: '1336 M',
        location: 'Dalam Balairung Keraton Majapahit',
        era: 'ch1_nusantara_kuno',
        type: 'weapon',
        buildingId: 't_palace1',
        requiredStepId: 's1_5',
        x: 1280,
        y: 364,
        icon: 'award',
        shortDesc: 'Pusaka simbol ikrar persatuan kepulauan Nusantara oleh Mahapatih Gajah Mada.',
        fullDesc: 'Simbol tekad kenegaraan Gajah Mada di hadapan Ratu Tribhuwana Wijayatunggadewi untuk menyatukan Gurun, Seram, Tanjungpura, Haru, Pahang, Dompo, Bali, Sunda, Palembang, dan Tumasik.',
        historicalSignificance: 'Menjadi fondasi historis kesadaran wilayah kesatuan Republik Indonesia dari Sabang sampai Merauke.',
        funFact: 'Kata "Palapa" dalam bahasa Jawa Kuno bermakna rempah atau kenikmatan/istirahat istimewa.',
        visualDetail: {
          baseColor: '#991b1b',
          accentColor: '#fde047',
          shape: 'dagger'
        },
        collected: false
      }
    ],
    tiles: [
      { id: 't_riv1', x: 0, y: 1000, width: 1600, height: 200, type: 'water', spriteType: 'water_river', color: '#0369a1' },
      { id: 't_dock1', x: 240, y: 905, width: 220, height: 115, type: 'building', spriteType: 'wood_dock', color: '#78350f' },
      { id: 't_boat1', x: 220, y: 1050, width: 140, height: 65, type: 'boat', spriteType: 'jung_boat', color: '#92400e' },
      { id: 't_boat2', x: 430, y: 1065, width: 120, height: 60, type: 'boat', spriteType: 'jung_boat', color: '#b45309' },
      { id: 't_stall1', x: 510, y: 745, width: 140, height: 90, type: 'building', spriteType: 'market_stall', color: '#a16207' },
      { id: 't_stall2', x: 685, y: 745, width: 140, height: 90, type: 'building', spriteType: 'market_stall', color: '#854d0e' },
      { id: 't_gate1', x: 800, y: 260, width: 160, height: 140, type: 'monument', spriteType: 'candi_gate', color: '#b91c1c' },
      { id: 't_time_dock_ch1', x: 1170, y: 910, width: 185, height: 110, type: 'building', spriteType: 'wood_dock', color: '#78350f' },
      { id: 't_palace1', x: 1110, y: 170, width: 340, height: 180, type: 'building', spriteType: 'majapahit_hall', color: '#7c2d12' },
      { id: 't_tree1', x: 110, y: 140, width: 110, height: 130, type: 'tree', spriteType: 'banyan_tree', color: '#15803d' },
      { id: 't_tree2', x: 470, y: 290, width: 100, height: 120, type: 'tree', spriteType: 'palm_tree', color: '#16a34a' },
      { id: 't_tree3', x: 1420, y: 690, width: 120, height: 140, type: 'tree', spriteType: 'banyan_tree', color: '#166534' },
      { id: 't1_house_1', x: 150, y: 310, width: 140, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Rumah Kampung Trowulan', color: '#78350f' },
      { id: 't1_house_2', x: 930, y: 675, width: 150, height: 115, type: 'building', spriteType: 'traditional_house', name: 'Rumah Pangeran Anom', color: '#78350f' },
      { id: 't1_sawit_1', x: 350, y: 160, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't1_sawit_2', x: 610, y: 170, width: 95, height: 125, type: 'tree', spriteType: 'oil_palm', color: '#16a34a' },
      { id: 't1_sawit_3', x: 1095, y: 815, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't1_sawit_4', x: 870, y: 830, width: 85, height: 115, type: 'tree', spriteType: 'oil_palm', color: '#166534' }
    ],
    lights: [
      { x: 340, y: 880, radius: 160, color: '#f59e0b', intensity: 0.8, flicker: true },
      { x: 570, y: 800, radius: 140, color: '#f59e0b', intensity: 0.7, flicker: true },
      { x: 880, y: 380, radius: 180, color: '#ef4444', intensity: 0.85, flicker: true },
      { x: 1220, y: 290, radius: 220, color: '#fbbf24', intensity: 0.9, flicker: true },
      { x: 1315, y: 995, radius: 240, color: '#38bdf8', intensity: 0.95, flicker: false }
    ]
  },
  // ===================================================
  // CHAPTER 2: KEDATANGAN BANGSA EROPA (BANTEN 1596 M)
  // ===================================================
  {
    id: 'ch2_kedatangan_eropa',
    number: 2,
    title: 'Kedatangan Bangsa Eropa',
    eraPeriod: 'Era Jalur Rempah & Pelayaran Samudra',
    yearRange: '1511 – 1602 M',
    locationName: 'Pelabuhan Internasional Banten & Selat Sunda',
    description: 'Saksikan dinamika perdagangan rempah dunia saat kapal-kapal Portugis dan Belanda pertama kali berlabuh di pelabuhan Banten.',
    themeColor: '#0284c7', // sky-600
    ambientType: 'harbor_winds',
    weather: 'clear',
    mapWidth: 1600,
    mapHeight: 1200,
    playerSpawn: { x: 250, y: 555 },
    timePortal: { x: 1380, y: 550 },
    initialCutscene: [
      {
        title: 'Layar Putih di Cakrawala Selat Sunda',
        subtitle: 'Banten Girang – Juni 1596 M',
        narrative: 'Aroma cengkeh dan lada hitam tercium tajam di udara pelabuhan. Di kejauhan, empat kapal bertiang tinggi dengan bendera asing melempar jangkar di teluk Banten.',
        visualTheme: 'european_ships',
        historicalFact: 'Banten adalah emporium lada terbesar di Asia Tenggara pada abad ke-16, disinggahi pedagang Arab, Persia, Gujarat, Tiongkok, Portugis, dan Belanda.'
      }
    ],
    completionCutscene: [
      {
        title: 'Awal Perebutan Rempah Dunia',
        subtitle: 'Perubahan Arus Sejarah',
        narrative: 'Kamu telah memahami bagaimana kekayaan alam Nusantara menarik bangsa-bangsa dunia, dan bagaimana benih persaingan dagang dan monopoli mulai disemai.',
        visualTheme: 'victory_harbor',
        historicalFact: 'Persaingan antarperusahaan dagang Belanda kemudian melahirkan VOC (Vereenigde Oostindische Compagnie) pada tahun 1602.'
      }
    ],
    quest: {
      id: 'q2_spice_route',
      chapterId: 'ch2_kedatangan_eropa',
      title: 'Dinamika Jalur Rempah Internasional',
      description: 'Selidiki aktivitas pelabuhan Banten, amati peta navigasi samudra, periksa sampel lada & pala, dan pelajari pergeseran diplomasi niaga.',
      isCompleted: false,
      currentStepIndex: 0,
      rewardArtifactId: 'art_peta_marina',
      unlocksNextChapter: true,
      steps: [
        {
          id: 's2_1',
          instruction: 'Bicara dengan Syahbandar Banten (Ki Dampu Awang)',
          targetType: 'npc',
          targetId: 'npc_syahbandar_banten',
          targetName: 'Ki Dampu Awang (Syahbandar Banten)',
          isCompleted: false,
          hint: 'Syahbandar berdiri di depan menara pengawas dermaga.'
        },
        {
          id: 's2_2',
          instruction: 'Masuk ke Kantor Pabean & ambil Peta Navigasi Samudra',
          targetType: 'artifact',
          targetId: 'art_peta_marina',
          targetName: 'Peta Carta Marina 1595',
          isCompleted: false,
          hint: 'Masuki Kantor Pabean Banten lalu ambil peta navigasi di ruang arsip terpisah.'
        },
        {
          id: 's2_3',
          instruction: 'Masuk ke Gudang Rempah & ambil Peti Sampel Lada & Pala',
          targetType: 'artifact',
          targetId: 'art_kotak_rempah',
          targetName: 'Peti Lada Hitam Banten',
          isCompleted: false,
          hint: 'Masuki Gudang Rempah & Lada di sisi timur lalu ambil peti sampel di ruang brankas rempah.'
        },
        {
          id: 's2_4',
          instruction: 'Berdiskusi dengan Saudagar Gujarat (Suleiman Al-Haddad)',
          targetType: 'npc',
          targetId: 'npc_saudagar_gujarat',
          targetName: 'Suleiman Al-Haddad (Saudagar)',
          isCompleted: false,
          hint: 'Saudagar berkain serban berada di dekat Gudang Rempah sisi timur.'
        },
        {
          id: 's2_5',
          instruction: 'Tunggangi Kuda Ksatria Waktu Menuju Abad ke-19',
          targetType: 'location',
          targetId: 'portal_ch2',
          targetName: 'Kuda Ksatria Lintas Waktu',
          isCompleted: false,
          hint: 'Kuda ksatria lintas waktu telah bersiap di pos istal timur gerbang pelabuhan Banten.'
        }
      ]
    },
    npcs: [
      {
        id: 'npc_syahbandar_banten',
        name: 'Ki Dampu Awang',
        title: 'Syahbandar Kesultanan Banten',
        role: 'Otoritas pelabuhan yang mengatur regulasi perdagangan lintas bangsa.',
        x: 325,
        y: 505,
        direction: 'down',
        spriteStyle: 'diplomat',
        portrait: 'compass',
        colorTheme: '#0284c7',
        questIndicator: '!',
        historicalBio: 'Menjaga kedaulatan ekonomi Kesultanan Banten yang menjunjung prinsip pelabuhan terbuka bagi semua bangsa secara adil.',
        dialogueRootId: 'dlg_banten_root',
        dialogues: {
          dlg_banten_root: {
            id: 'dlg_banten_root',
            speaker: 'Ki Dampu Awang',
            speakerRole: 'Syahbandar Banten',
            portrait: 'compass',
            text: 'Salam sejahtera! Banten adalah pelabuhan merdeka. Siapa pun yang berdagang secara jujur dan membayar bea cukai diterima dengan lapang dada. Namun, kapal-kapal pimpinan Cornelis de Houtman bersikap angkuh!',
            historicalNote: 'Ekspedisi Belanda pertama pimpinan Cornelis de Houtman tiba di Banten pada 27 Juni 1596 namun menuai ketegangan karena sikap kasar para pelautnya.',
            options: [
              {
                text: 'Mengapa rempah-rempah Nusantara begitu dicari bangsa Eropa?',
                nextNodeId: 'dlg_banten_spices'
              }
            ]
          },
          dlg_banten_spices: {
            id: 'dlg_banten_spices',
            speaker: 'Ki Dampu Awang',
            speakerRole: 'Syahbandar Banten',
            portrait: 'compass',
            text: 'Lada, cengkeh, dan pala bernilai setara emas di pasar Eropa. Masuklah ke Kantor Pabean di sebelahku untuk memeriksa Peta Carta Marina di ruang arsip terpisah, lalu periksalah peti sampel rempah di Gudang Rempah timur!',
            options: [
              {
                text: 'Saya akan meneliti peta di Kantor Pabean dan Gudang Rempah.',
                action: 'complete_step',
                payload: 's2_1'
              }
            ]
          }
        }
      },
      {
        id: 'npc_saudagar_gujarat',
        name: 'Suleiman Al-Haddad',
        title: 'Saudagar Samudra Hindia',
        role: 'Pedagang tekstil sutra & permata dari Teluk Cambay.',
        x: 960,
        y: 525,
        direction: 'left',
        spriteStyle: 'merchant',
        portrait: 'globe',
        colorTheme: '#059669',
        questIndicator: '!',
        historicalBio: 'Pedagang muslim Gujarat telah ratusan tahun menghubungkan pelabuhan Nusantara dengan Timur Tengah, India, dan Afrika.',
        dialogueRootId: 'dlg_gujarat_root',
        dialogues: {
          dlg_gujarat_root: {
            id: 'dlg_gujarat_root',
            speaker: 'Suleiman Al-Haddad',
            speakerRole: 'Saudagar Gujarat',
            portrait: 'globe',
            text: 'Kedatangan armada Eropa dengan meriam besar di kapal mereka membawa pola baru. Mereka tidak sekadar berniaga, namun berniat memonopoli sumber rempah langsung dari asalnya.',
            historicalNote: 'Jalur perdagangan rempah kuno yang semula multikultural perlahan berubah akibat penetrasi militer kongsi dagang Eropa.',
            options: [
              {
                text: 'Terima kasih atas wawasan berharga tentang geopolitik masa ini.',
                action: 'complete_step',
                payload: 's2_4'
              }
            ]
          }
        }
      }
    ],
    artifacts: [
      {
        id: 'art_peta_marina',
        name: 'Peta Carta Marina & Jalur Pelayaran 1595',
        year: '1595 M',
        location: 'Dalam Kantor Pabean Pelabuhan Banten',
        era: 'ch2_kedatangan_eropa',
        type: 'document',
        buildingId: 't2_customs',
        requiredStepId: 's2_1',
        x: 480,
        y: 469,
        icon: 'map',
        shortDesc: 'Peta navigasi laut karya Jan Huyghen van Linschoten yang membuka rahasia rute Portugis ke Nusantara.',
        fullDesc: 'Buku dan peta "Itinerario" karya Linschoten membocorkan rahasia jalur pelayaran Portugis mengitari Tanjung Harapan menuju Nusantara, memicu gelombang ekspedisi bangsa-bangsa Eropa lainnya.',
        historicalSignificance: 'Dokumen kunci yang mengakhiri monopoli navigasi Portugis dan mengawali ekspedisi dagang Belanda dan Inggris ke Asia.',
        funFact: 'Sebelum peta ini diterbitkan, rute laut ke Hindia Timur dijaga sangat ketat oleh Portugis sebagai rahasia negara (Secretos de Estado).',
        visualDetail: {
          baseColor: '#0369a1',
          accentColor: '#e0f2fe',
          shape: 'scroll'
        },
        collected: false
      },
      {
        id: 'art_kotak_rempah',
        name: 'Peti Sampel Lada Hitam & Pala Banda',
        year: 'Abad ke-16 M',
        location: 'Dalam Gudang Rempah & Lada Banten',
        era: 'ch2_kedatangan_eropa',
        type: 'artifact',
        buildingId: 't2_warehouse',
        requiredStepId: 's2_2',
        x: 1010,
        y: 489,
        icon: 'package',
        shortDesc: 'Komoditas rempah emas hitam bernilai ekonomi tertinggi di dunia pada abad ke-16.',
        fullDesc: 'Lada hitam Banten dan buah pala Kepulauan Banda merupakan komoditas yang nilainya melampaui emas di pasar Eropa, menjadi alasan utama persaingan kekuatan maritim dunia.',
        historicalSignificance: 'Membentuk peta geopolitik kolonialisme dan jaringan perdagangan global modern.',
        funFact: 'Pala (Myristica fragrans) pada abad ke-16 hanya tumbuh di satu tempat di seluruh dunia: Kepulauan Banda di Maluku.',
        visualDetail: {
          baseColor: '#78350f',
          accentColor: '#fb923c',
          shape: 'pottery'
        },
        collected: false
      }
    ],
    tiles: [
      { id: 't2_sea', x: 0, y: 860, width: 1600, height: 340, type: 'water', spriteType: 'ocean_water', color: '#0284c7' },
      { id: 't2_galleon', x: 180, y: 915, width: 280, height: 140, type: 'boat', spriteType: 'european_galleon', color: '#7c2d12' },
      { id: 't2_customs', x: 360, y: 315, width: 240, height: 140, type: 'building', spriteType: 'colonial_office', color: '#f8fafc' },
      { id: 't2_warehouse', x: 870, y: 315, width: 280, height: 160, type: 'building', spriteType: 'wood_warehouse', color: '#854d0e' },
      { id: 't2_pier', x: 120, y: 765, width: 520, height: 115, type: 'building', spriteType: 'stone_pier', color: '#64748b' },
      { id: 't2_house_1', x: 660, y: 335, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Wisma Syahbandar Banten', color: '#78350f' },
      { id: 't2_house_2', x: 1020, y: 665, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Kediaman Saudagar Pesisir', color: '#78350f' },
      { id: 't2_sawit_1', x: 190, y: 200, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't2_sawit_2', x: 690, y: 180, width: 95, height: 125, type: 'tree', spriteType: 'oil_palm', color: '#16a34a' },
      { id: 't2_sawit_3', x: 1220, y: 200, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't2_sawit_4', x: 830, y: 695, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#166534' }
    ],
    lights: [
      { x: 420, y: 450, radius: 170, color: '#38bdf8', intensity: 0.8, flicker: false },
      { x: 960, y: 460, radius: 160, color: '#f59e0b', intensity: 0.75, flicker: true },
      { x: 1380, y: 550, radius: 220, color: '#0284c7', intensity: 0.95, flicker: false }
    ]
  },
  // ===============================================================
  // CHAPTER 3: MASA PENJAJAHAN & PERLAWANAN RAKYAT (YOGYAKARTA 1825 M)
  // ===============================================================
  {
    id: 'ch3_masa_penjajahan',
    number: 3,
    title: 'Masa Penjajahan & Perlawanan',
    eraPeriod: 'Perang Jawa & Sistem Tanam Paksa',
    yearRange: '1825 – 1870 M',
    locationName: 'Markas Perlawanan Selarong & Pedalaman Jawa',
    description: 'Pelajari perjuangan Pangeran Diponegoro dalam Perang Jawa (1825–1830) dan beban penderitaan rakyat pada masa Cultuurstelsel.',
    themeColor: '#b91c1c', // red-700
    ambientType: 'somber_colonial',
    weather: 'vintage_sepia',
    mapWidth: 1600,
    mapHeight: 1200,
    playerSpawn: { x: 230, y: 560 },
    timePortal: { x: 1360, y: 560 },
    initialCutscene: [
      {
        title: 'Api Perlawanan di Bumi Mataram',
        subtitle: 'Gua Selarong, Bantul – Juli 1825 M',
        narrative: 'Pemasangan patok jalan kolonial yang melintasi makam leluhur di Tegalrejo menyulut perlawanan besar. Pangeran Diponegoro memimpin rakyat, bangsawan, dan ulama dalam perang gerilya suci menegakkan keadilan.',
        visualTheme: 'diponegoro_war',
        historicalFact: 'Perang Jawa (1825–1830) menguras kas pemerintah Hindia Belanda hingga memaksa mereka menerapkan sistem Tanam Paksa pada 1830.'
      }
    ],
    completionCutscene: [
      {
        title: 'Jiwa Perjuangan Tak Pernah Padam',
        subtitle: 'Hikmah dari Perang Jawa',
        narrative: 'Meski perlawanan fisik dihentikan melalui tipu muslihat perundingan Magelang, semangat martabat bangsa tetap menyala dan menjadi inspirasi bagi generasi pejuang berikutnya.',
        visualTheme: 'victory_diponegoro',
        historicalFact: 'Buku Babad Diponegoro yang ditulis sang Pangeran di pengasingan Manado telah diakui UNESCO sebagai Warisan Ingatan Dunia.'
      }
    ],
    quest: {
      id: 'q3_diponegoro_struggle',
      chapterId: 'ch3_masa_penjajahan',
      title: 'Gelora Perlawanan Tanah Jawa',
      description: 'Dengarkan penderitaan petani akibat Tanam Paksa, amankan surat sandi gerilya di perbukitan, temui Kyai Mojo, dan hadap Pangeran Diponegoro.',
      isCompleted: false,
      currentStepIndex: 0,
      rewardArtifactId: 'art_keris_siluman',
      unlocksNextChapter: true,
      steps: [
        {
          id: 's3_1',
          instruction: 'Bicara dengan Pak Karto di ladang tebu',
          targetType: 'npc',
          targetId: 'npc_pak_karto',
          targetName: 'Pak Karto (Petani Desa)',
          isCompleted: false,
          hint: 'Pak Karto sedang beristirahat di tepi gubuk ladang tebu.'
        },
        {
          id: 's3_2',
          instruction: 'Masuk ke Pos Mandor Desa & ambil Dokumen Tanam Paksa',
          targetType: 'artifact',
          targetId: 'art_catatan_tanam_paksa',
          targetName: 'Catatan Kerja Rodi & Tanam Paksa',
          isCompleted: false,
          hint: 'Masuki rumah Pos Mandor Desa di sebelah barat Gua Selarong lalu ambil dokumen di ruang arsip terpisah.'
        },
        {
          id: 's3_3',
          instruction: 'Temui Kyai Mojo di pelataran Gua Selarong',
          targetType: 'npc',
          targetId: 'npc_kyai_mojo',
          targetName: 'Kyai Mojo (Ulama & Penasihat)',
          isCompleted: false,
          hint: 'Kyai Mojo berdiri di depan mulut gua batu perbukitan.'
        },
        {
          id: 's3_4',
          instruction: 'Hadap Pangeran Diponegoro di depan Tenda Komando',
          targetType: 'npc',
          targetId: 'npc_diponegoro',
          targetName: 'Pangeran Diponegoro',
          isCompleted: false,
          hint: 'Pangeran mengenakan jubah putih dan serban di dekat tenda komando utama.'
        },
        {
          id: 's3_4b',
          instruction: 'Masuk ke Tenda Komando Diponegoro & ambil Keris Kyai Nogo Siluman',
          targetType: 'artifact',
          targetId: 'art_keris_siluman',
          targetName: 'Pusaka Keris Kyai Nogo Siluman',
          isCompleted: false,
          hint: 'Masuki Tenda Komando Pangeran Diponegoro dan ambil pusaka keris di ruang pusaka terpisah.'
        },
        {
          id: 's3_5',
          instruction: 'Naiki Kereta Kuda Pusaka Menuju Era Kebangkitan Nasional (1908)',
          targetType: 'location',
          targetId: 'portal_ch3',
          targetName: 'Kereta Kuda Pusaka (Andong)',
          isCompleted: false,
          hint: 'Kereta kuda pusaka (Andong) telah bersiap di jalan perbukitan sisi timur markas gerilya.'
        }
      ]
    },
    npcs: [
      {
        id: 'npc_pak_karto',
        name: 'Pak Karto',
        title: 'Petani Desa Tegalrejo',
        role: 'Masyarakat agraris yang merasakan langsung penindasan pajak dan kerja paksa.',
        x: 390,
        y: 655,
        direction: 'right',
        spriteStyle: 'villager',
        portrait: 'user',
        colorTheme: '#78716c',
        questIndicator: '!',
        historicalBio: 'Masyarakat desa menanggung beban ganda kerja rodi dan penyerahan wajib hasil pertanian kepada pemerintah kolonial.',
        dialogueRootId: 'dlg_karto_root',
        dialogues: {
          dlg_karto_root: {
            id: 'dlg_karto_root',
            speaker: 'Pak Karto',
            speakerRole: 'Petani',
            portrait: 'user',
            text: 'Kami dipaksa menanam nila dan tebu untuk diekspor ke Eropa, sementara sawah padi kami terbengkalai. Catatan penindasan Tanam Paksa kini disimpan mandor di ruang arsip terpisah di dalam Pos Mandor Desa di sebelah utara!',
            historicalNote: 'Sistem Tanam Paksa (Cultuurstelsel) yang digagas Johannes van den Bosch pada 1830 mewajibkan petani menanam komoditas ekspor di seperlima tanah mereka.',
            options: [
              {
                text: 'Saya akan masuk ke Pos Mandor Desa untuk mengamankan catatan itu.',
                action: 'complete_step',
                payload: 's3_1'
              }
            ]
          }
        }
      },
      {
        id: 'npc_kyai_mojo',
        name: 'Kyai Mojo',
        title: 'Ulama & Panglima Spiritual',
        role: 'Penasihat keagamaan dan penyusun strategi moral pasukan Diponegoro.',
        x: 725,
        y: 455,
        direction: 'down',
        spriteStyle: 'priest',
        portrait: 'feather',
        colorTheme: '#15803d',
        questIndicator: '!',
        historicalBio: 'Kyai Mojo memimpin ratusan santri dan ulama bergabung dalam barisan perjuangan menegakkan tatanan masyarakat yang berkeadilan.',
        dialogueRootId: 'dlg_mojo_root',
        dialogues: {
          dlg_mojo_root: {
            id: 'dlg_mojo_root',
            speaker: 'Kyai Mojo',
            speakerRole: 'Ulama Pejuang',
            portrait: 'feather',
            text: 'Perjuangan kami bukan sekadar perang wilayah, melainkan perlawanan melawan kezaliman dan rusaknya martabat moral. Taktik gerilya dan dukungan rakyat adalah kekuatan utama kami.',
            historicalNote: 'Taktik gerilya Diponegoro berhasil membuat pasukan kolonial terpukul hingga Jenderal De Kock terpaksa menerapkan taktik Benteng Stelsel.',
            options: [
              {
                text: 'Mari kita sampaikan sandi pertahanan ini kepada Pangeran.',
                action: 'complete_step',
                payload: 's3_3'
              }
            ]
          }
        }
      },
      {
        id: 'npc_diponegoro',
        name: 'Pangeran Diponegoro',
        title: 'Pemimpin Perang Jawa',
        role: 'Tokoh utama perlawanan rakyat Jawa melawan dominasi kolonial Hindia Belanda.',
        x: 1110,
        y: 430,
        direction: 'down',
        spriteStyle: 'general',
        portrait: 'shield',
        colorTheme: '#dc2626',
        questIndicator: '!',
        historicalBio: 'Pangeran Diponegoro (1785–1855) adalah Pahlawan Nasional yang memimpin perang terbesar di tanah Jawa dengan kerugian pihak kolonial mencapai puluhan ribu prajurit.',
        dialogueRootId: 'dlg_dipo_root',
        dialogues: {
          dlg_dipo_root: {
            id: 'dlg_dipo_root',
            speaker: 'Pangeran Diponegoro',
            speakerRole: 'Pemimpin Perang Jawa',
            portrait: 'shield',
            text: 'Kebenaran tidak akan pernah padam oleh benteng-benteng meriam mereka. Masuklah ke dalam Tenda Komando utama di sebelahku — pusaka Keris Kyai Nogo Siluman tersimpan di bilik pusaka terpisah untuk menjunjung semangat perjuangan!',
            historicalNote: 'Keris Kyai Nogo Siluman milik Pangeran Diponegoro yang sempat dibawa ke Belanda berhasil dipulangkan ke Indonesia pada Maret 2020.',
            options: [
              {
                text: 'Saya akan masuk ke Tenda Komando untuk memuliakan pusaka itu.',
                action: 'complete_step',
                payload: 's3_4'
              }
            ]
          }
        }
      }
    ],
    artifacts: [
      {
        id: 'art_catatan_tanam_paksa',
        name: 'Catatan Kerja Rodi & Sistem Tanam Paksa',
        year: '1830 M',
        location: 'Dalam Pos Mandor Desa',
        era: 'ch3_masa_penjajahan',
        type: 'document',
        buildingId: 't3_shack',
        requiredStepId: 's3_1',
        x: 555,
        y: 459,
        icon: 'file-text',
        shortDesc: 'Dokumen administratif catatan kewajiban tanam tebu & kopi rakyat.',
        fullDesc: 'Arsip catatan kerja rodi yang membuktikan eksploitasi hasil bumi Nusantara oleh pemerintah kolonial, yang kelak dikritik tajam oleh Eduard Douwes Dekker (Multatuli) dalam novel Max Havelaar.',
        historicalSignificance: 'Memicu lahirnya Politik Etis di awal abad ke-20 sebagai kompensasi utang budi pemerintah Belanda.',
        funFact: 'Novel Max Havelaar (1860) disebut oleh para sejarawan sebagai "buku yang membunuh kolonialisme di Hindia Belanda".',
        visualDetail: {
          baseColor: '#7f1d1d',
          accentColor: '#fecaca',
          shape: 'scroll'
        },
        collected: false
      },
      {
        id: 'art_keris_siluman',
        name: 'Pusaka Keris Kyai Nogo Siluman',
        year: '1825 M',
        location: 'Dalam Tenda Komando Diponegoro',
        era: 'ch3_masa_penjajahan',
        type: 'weapon',
        buildingId: 't3_tent',
        requiredStepId: 's3_4',
        x: 1250,
        y: 404,
        icon: 'sword',
        shortDesc: 'Keris berluk berkeluk dengan motif naga emas milik Pangeran Diponegoro.',
        fullDesc: 'Keris pusaka berhiaskan motif naga emas yang melambangkan kepemimpinan, keberanian, dan tekad pantang menyerah dalam membela kebenaran.',
        historicalSignificance: 'Salah satu pusaka bersejarah paling bernilai tinggi yang kini tersimpan di Museum Nasional Republik Indonesia.',
        visualDetail: {
          baseColor: '#991b1b',
          accentColor: '#fef08a',
          shape: 'dagger'
        },
        collected: false
      }
    ],
    tiles: [
      { id: 't3_cave', x: 740, y: 260, width: 220, height: 160, type: 'monument', spriteType: 'selarong_cave', color: '#475569' },
      { id: 't3_tent', x: 1120, y: 230, width: 260, height: 160, type: 'building', spriteType: 'military_tent', color: '#14532d' },
      { id: 't3_farm', x: 250, y: 660, width: 240, height: 170, type: 'decoration', spriteType: 'sugarcane_field', color: '#4d7c0f' },
      { id: 't3_shack', x: 485, y: 345, width: 140, height: 100, type: 'building', spriteType: 'wooden_shack', name: 'Pos Mandor Desa', color: '#78350f' },
      { id: 't3_bamboo_grove', x: 160, y: 270, width: 140, height: 140, type: 'tree', spriteType: 'palm_tree', color: '#15803d' },
      { id: 't3_watchtower', x: 1455, y: 280, width: 95, height: 130, type: 'building', spriteType: 'wooden_shack', name: 'Pos Pengintai Bukit', color: '#78350f' },
      { id: 't3_house_1', x: 75, y: 685, width: 145, height: 115, type: 'building', spriteType: 'traditional_house', name: 'Rumah Joglo Tegalrejo', color: '#78350f' },
      { id: 't3_house_2', x: 855, y: 685, width: 145, height: 115, type: 'building', spriteType: 'traditional_house', name: 'Pondok Pasukan Selarong', color: '#78350f' },
      { id: 't3_sawit_1', x: 460, y: 185, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't3_sawit_2', x: 990, y: 195, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#16a34a' },
      { id: 't3_sawit_3', x: 1200, y: 730, width: 95, height: 125, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't3_sawit_4', x: 685, y: 760, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#166534' }
    ],
    lights: [
      { x: 380, y: 670, radius: 150, color: '#f59e0b', intensity: 0.7, flicker: true },
      { x: 820, y: 390, radius: 170, color: '#f97316', intensity: 0.8, flicker: true },
      { x: 1250, y: 430, radius: 190, color: '#ef4444', intensity: 0.85, flicker: true },
      { x: 1360, y: 560, radius: 220, color: '#f87171', intensity: 0.9, flicker: false }
    ]
  },
  // ======================================================================
  // CHAPTER 4: KEBANGKITAN NASIONAL (BATAVIA 1908–1928, STOVIA & SUMPAH PEMUDA)
  // ======================================================================
  {
    id: 'ch4_kebangkitan_nasional',
    number: 4,
    title: 'Kebangkitan Nasional',
    eraPeriod: 'Lahirnya Kesadaran Berbangsa & Sumpah Pemuda',
    yearRange: '1908 – 1928 M',
    locationName: 'Gedung STOVIA & Gedung Kramat 106, Batavia',
    description: 'Ikuti transformasi perjuangan bersenjata menjadi pergerakan intelektual melalui Budi Utomo, pers nasional, dan ikrar sakral Sumpah Pemuda 1928.',
    themeColor: '#7c3aed', // violet-600
    ambientType: 'city_street',
    weather: 'clear',
    mapWidth: 1600,
    mapHeight: 1200,
    playerSpawn: { x: 250, y: 545 },
    timePortal: { x: 1370, y: 590 },
    initialCutscene: [
      {
        title: 'Fajar Akal Budi & Persatuan Modern',
        subtitle: 'Batavia – 20 Mei 1908 M',
        narrative: 'Di ruang kuliah kedokteran STOVIA, para pemuda terpelajar menyadari bahwa perjuangan kedaerahan harus digantikan oleh pergerakan terorganisir berskala kebangsaan.',
        visualTheme: 'stovia_awakening',
        historicalFact: 'Kelahiran Budi Utomo pada 20 Mei 1908 diperingati sebagai Hari Kebangkitan Nasional Republik Indonesia.'
      }
    ],
    completionCutscene: [
      {
        title: 'Satu Nusa, Satu Bangsa, Satu Bahasa',
        subtitle: 'Gedung Kramat 106 – 28 Oktober 1928',
        narrative: 'Alunan gesekan biola W.R. Supratman mengiringi pembacaan ikrar Sumpah Pemuda. Batas-batas kesukuan runtuh, melebur menjadi satu identitas: INDONESIA.',
        visualTheme: 'sumpah_pemuda_victory',
        historicalFact: 'Kongres Pemuda II berhasil menyatukan Jong Java, Jong Sumatranen Bond, Jong Bataks Bond, Jong Celebes, Jong Ambon, dan Pemuda Kaum Betawi.'
      }
    ],
    quest: {
      id: 'q4_national_awakening',
      chapterId: 'ch4_kebangkitan_nasional',
      title: 'Ikrar Satu Tanah Air',
      description: 'Kunjungi Dr. Soetomo di STOVIA, kaji surat kabar Medan Prijaji, dengarkan alunan biola W.R. Supratman, dan saksikan ikrar Sumpah Pemuda.',
      isCompleted: false,
      currentStepIndex: 0,
      rewardArtifactId: 'art_naskah_sumpah_pemuda',
      unlocksNextChapter: true,
      steps: [
        {
          id: 's4_1',
          instruction: 'Bicara dengan Dr. Soetomo di pelataran STOVIA',
          targetType: 'npc',
          targetId: 'npc_soetomo',
          targetName: 'Dr. Soetomo (Pendiri Budi Utomo)',
          isCompleted: false,
          hint: 'Dr. Soetomo berdiri di dekat pintu masuk gedung STOVIA.'
        },
        {
          id: 's4_2',
          instruction: 'Masuk ke Gedung STOVIA & ambil Koran "Medan Prijaji"',
          targetType: 'artifact',
          targetId: 'art_medan_prijaji',
          targetName: 'Surat Kabar Medan Prijaji',
          isCompleted: false,
          hint: 'Masuki Gedung STOVIA lalu ambil surat kabar di ruang arsip pers terpisah.'
        },
        {
          id: 's4_3',
          instruction: 'Temui Wage Rudolf Supratman di depan Gedung Kramat 106',
          targetType: 'npc',
          targetId: 'npc_wr_supratman',
          targetName: 'W.R. Supratman (Komponis)',
          isCompleted: false,
          hint: 'W.R. Supratman sedang memainkan biola di depan Gedung Kramat 106.'
        },
        {
          id: 's4_4',
          instruction: 'Masuk ke Gedung Kramat 106 & ambil Naskah Sumpah Pemuda',
          targetType: 'artifact',
          targetId: 'art_naskah_sumpah_pemuda',
          targetName: 'Naskah Ikrar Sumpah Pemuda',
          isCompleted: false,
          hint: 'Masuki Gedung Kramat 106 lalu ambil naskah ikrar di ruang arsip kongres terpisah.'
        },
        {
          id: 's4_5',
          instruction: 'Naiki Kereta Api Uap Menuju Detik-Detik Proklamasi 1945',
          targetType: 'location',
          targetId: 'portal_ch4',
          targetName: 'Kereta Api Uap Klasik NIS',
          isCompleted: false,
          hint: 'Lokomotif uap NIS bersejarah telah bersiap di peron trem sisi timur Grand Boulevard Batavia.'
        }
      ]
    },
    npcs: [
      {
        id: 'npc_soetomo',
        name: 'Dr. Soetomo',
        title: 'Tokoh Perintis Budi Utomo',
        role: 'Mahasiswa STOVIA pelopor organisasi pergerakan nasional modern.',
        x: 340,
        y: 468,
        direction: 'right',
        spriteStyle: 'diplomat',
        portrait: 'book',
        colorTheme: '#7c3aed',
        questIndicator: '!',
        historicalBio: 'Bersama dr. Wahidin Soedirohoesodo dan rekan-rekan STOVIA mendirikan Boedi Oetomo pada 20 Mei 1908 untuk memajukan pendidikan dan kebudayaan bumiputra.',
        dialogueRootId: 'dlg_soetomo_root',
        dialogues: {
          dlg_soetomo_root: {
            id: 'dlg_soetomo_root',
            speaker: 'Dr. Soetomo',
            speakerRole: 'Pendiri Budi Utomo',
            portrait: 'book',
            text: 'Pendidikan dan organisasi adalah kunci membuka belenggu kemiskinan dan ketertinggalan. Melalui organisasi modern, kita menyatukan potensi seluruh putra-putri bangsa!',
            historicalNote: 'STOVIA (School tot Opleiding van Inlandsche Artsen) adalah sekolah dokter bumiputra di Batavia yang menjadi kawah candradimuka kaum terpelajar.',
            options: [
              {
                text: 'Bagaimana peran pers dan surat kabar dalam pergerakan ini?',
                nextNodeId: 'dlg_soetomo_press'
              }
            ]
          },
          dlg_soetomo_press: {
            id: 'dlg_soetomo_press',
            speaker: 'Dr. Soetomo',
            speakerRole: 'Pendiri Budi Utomo',
            portrait: 'book',
            text: 'Surat kabar seperti "Medan Prijaji" karya Tirto Adhi Soerjo menjadi lidah penyambung pikiran rakyat. Masuklah ke Gedung STOVIA di sebelahku — edisi aslinya tersimpan di ruang arsip pers terpisah!',
            options: [
              {
                text: 'Saya akan masuk ke Gedung STOVIA untuk membaca koran tersebut.',
                action: 'complete_step',
                payload: 's4_1'
              }
            ]
          }
        }
      },
      {
        id: 'npc_wr_supratman',
        name: 'W.R. Supratman',
        title: 'Komponis Lagu Kebangsaan',
        role: 'Wartawan koran Sin Po dan penggubah lagu Indonesia Raya.',
        x: 870,
        y: 455,
        direction: 'down',
        spriteStyle: 'merchant',
        portrait: 'music',
        colorTheme: '#0284c7',
        questIndicator: '!',
        historicalBio: 'Memperdengarkan melodi lagu Indonesia Raya secara instrumental menggunakan biolanya di Kongres Pemuda II pada 28 Oktober 1928.',
        dialogueRootId: 'dlg_supratman_root',
        dialogues: {
          dlg_supratman_root: {
            id: 'dlg_supratman_root',
            speaker: 'W.R. Supratman',
            speakerRole: 'Komponis & Wartawan',
            portrait: 'music',
            text: 'Dengarlah dawai biola ini... Musik ini kupersembahkan untuk membangkitkan rasa cinta tanah air. Masuklah ke dalam Gedung Kramat 106 di sebelahku, Naskah Sumpah Pemuda tersimpan di ruang arsip kongres terpisah!',
            historicalNote: 'Untuk menghindari sensor polisi rahasia Belanda (PID), lagu Indonesia Raya pertama kali dimainkan tanpa lirik nyanyian, hanya gesekan biola tunggal.',
            options: [
              {
                text: 'Saya akan masuk ke Gedung Kramat 106 untuk melihat naskah ikrarnya.',
                action: 'complete_step',
                payload: 's4_3'
              }
            ]
          }
        }
      }
    ],
    artifacts: [
      {
        id: 'art_medan_prijaji',
        name: 'Surat Kabar "Medan Prijaji"',
        year: '1907 M',
        location: 'Dalam Ruang Baca Gedung STOVIA',
        era: 'ch4_kebangkitan_nasional',
        type: 'document',
        buildingId: 't4_stovia',
        requiredStepId: 's4_1',
        x: 480,
        y: 449,
        icon: 'file-text',
        shortDesc: 'Surat kabar nasional pertama yang dikelola, ditulis, dan dibiayai oleh kaum pribumi.',
        fullDesc: 'Didirikan oleh R.M. Tirto Adhi Soerjo (Bapak Pers Nasional), surat kabar ini menjadi pelopor jurnalisme advokasi yang berani membela hak-hak rakyat kecil dari kesewenang-wenangan birokrasi kolonial.',
        historicalSignificance: 'Tonggak awal jurnalisme kebangsaan Indonesia dalam bahasa Melayu sebagai lingua franca.',
        visualDetail: {
          baseColor: '#581c87',
          accentColor: '#e9d5ff',
          shape: 'scroll'
        },
        collected: false
      },
      {
        id: 'art_naskah_sumpah_pemuda',
        name: 'Naskah Ikrar Sumpah Pemuda 1928',
        year: '28 Oktober 1928',
        location: 'Dalam Aula Gedung Kramat 106',
        era: 'ch4_kebangkitan_nasional',
        type: 'document',
        buildingId: 't4_kramat106',
        requiredStepId: 's4_3',
        x: 1020,
        y: 439,
        icon: 'award',
        shortDesc: 'Tiga butir ikrar persatuan: Satu Tanah Air, Satu Bangsa, dan Menjunjung Bahasa Persatuan Bahasa Indonesia.',
        fullDesc: 'Keputusan historis Kongres Pemuda II yang dirumuskan oleh Mohammad Yamin dan disetujui secara aklamasi oleh delegasi pemuda dari Sabang sampai Merauke.',
        historicalSignificance: 'Fondasi identitas kebangsaan Indonesia modern yang meleburkan sekat kedaerahan.',
        visualDetail: {
          baseColor: '#6b21a8',
          accentColor: '#fde047',
          shape: 'scroll'
        },
        collected: false
      }
    ],
    tiles: [
      { id: 't4_stovia', x: 320, y: 265, width: 320, height: 170, type: 'building', spriteType: 'colonial_school', color: '#f1f5f9' },
      { id: 't4_kramat106', x: 840, y: 245, width: 360, height: 180, type: 'building', spriteType: 'historic_house', color: '#ffffff' },
      { id: 't4_bench', x: 700, y: 435, width: 80, height: 38, type: 'decoration', spriteType: 'park_bench', color: '#475569' },
      { id: 't4_house_1', x: 150, y: 715, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Rumah Warga Kwitang', color: '#78350f' },
      { id: 't4_house_2', x: 960, y: 715, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Rumah Pondokan Pelajar', color: '#78350f' },
      { id: 't4_sawit_1', x: 160, y: 225, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't4_sawit_2', x: 695, y: 195, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#16a34a' },
      { id: 't4_sawit_3', x: 1250, y: 735, width: 95, height: 125, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't4_sawit_4', x: 430, y: 735, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#166534' }
    ],
    lights: [
      { x: 440, y: 480, radius: 180, color: '#c084fc', intensity: 0.8, flicker: false },
      { x: 940, y: 410, radius: 200, color: '#f59e0b', intensity: 0.85, flicker: false },
      { x: 1230, y: 350, radius: 170, color: '#e879f9', intensity: 0.9, flicker: false },
      { x: 1370, y: 582, radius: 230, color: '#38bdf8', intensity: 0.95, flicker: false }
    ]
  },
  // ================================================================================
  // CHAPTER 5: MENJELANG PROKLAMASI 1945 (RENGASDENGKLOK & PEGANGSAAN TIMUR 56)
  // ================================================================================
  {
    id: 'ch5_proklamasi_1945',
    number: 5,
    title: 'Detik-Detik Proklamasi 1945',
    eraPeriod: 'Fajar Kemerdekaan Indonesia',
    yearRange: '16 – 17 Agustus 1945',
    locationName: 'Rengasdengklok & Jl. Pegangsaan Timur 56 Jakarta',
    description: 'Saksikan peristiwa Rengasdengklok, perumusan teks proklamasi di kediaman Maeda, pengetikan oleh Sayuti Melik, hingga pengibaran Sang Saka Merah Putih.',
    themeColor: '#dc2626', // red-600
    ambientType: 'tense_night',
    weather: 'dramatic_night',
    mapWidth: 1600,
    mapHeight: 1200,
    playerSpawn: { x: 240, y: 565 },
    timePortal: { x: 1410, y: 565 },
    initialCutscene: [
      {
        title: 'Malam Bersejarah Penentu Takdir',
        subtitle: 'Jakarta – Tengah Malam, 16 Agustus 1945',
        narrative: 'Setelah Jepang menyerah tanpa syarat pada Sekutu dalam Perang Pasifik, terjadi kevakuman kekuasaan. Golongan pemuda mendesak Soekarno dan Hatta untuk segera memproklamasikannya atas kekuatan bangsa sendiri.',
        visualTheme: 'proklamasi_night',
        historicalFact: 'Peristiwa Rengasdengklok terjadi pada 16 Agustus 1945 dini hari ketika para pemuda membawa Soekarno-Hatta untuk menjauhkan mereka dari pengaruh otoritas Jepang.'
      }
    ],
    completionCutscene: [
      {
        title: 'Indonesia Merdeka!',
        subtitle: 'Jl. Pegangsaan Timur 56 – 17 Agustus 1945, Pukul 10.00 Pagi',
        narrative: '"Kami bangsa Indonesia dengan ini menjatakan Kemerdekaan Indonesia..." Suara Bung Karno menggema, disambut haru dan pengibaran bendera Merah Putih jahitan Ibu Fatmawati di tiang bambu.',
        visualTheme: 'proklamasi_ceremony',
        historicalFact: 'Teks Proklamasi dibacakan secara khidmat dan sederhana di halaman rumah Bung Karno tanpa protokol formal militer.'
      }
    ],
    quest: {
      id: 'q5_proklamasi_dawn',
      chapterId: 'ch5_proklamasi_1945',
      title: 'Detik-Detik Kelahiran Republik',
      description: 'Pahami aspirasi pemuda di Rengasdengklok, bantu Sayuti Melik menyiapkan mesin ketik, amati naskah konsep asli Soekarno, dan hadiri upacara proklamasi.',
      isCompleted: false,
      currentStepIndex: 0,
      rewardArtifactId: 'art_naskah_otentik_proklamasi',
      unlocksNextChapter: true,
      steps: [
        {
          id: 's5_1',
          instruction: 'Bicara dengan Sukarni di pos pemuda Rengasdengklok',
          targetType: 'npc',
          targetId: 'npc_sukarni',
          targetName: 'Sukarni (Tokoh Pemuda)',
          isCompleted: false,
          hint: 'Sukarni berjaga di depan rumah persembunyian Djiaw Kie Siong.'
        },
        {
          id: 's5_2',
          instruction: 'Bantu Sayuti Melik menyiapkan Mesin Ketik di ruang pengetikan',
          targetType: 'npc',
          targetId: 'npc_sayuti_melik',
          targetName: 'Sayuti Melik (Juru Ketik Proklamasi)',
          isCompleted: false,
          hint: 'Sayuti Melik berada di dekat meja mesin ketik di kediaman perumusan.'
        },
        {
          id: 's5_3',
          instruction: 'Masuk ke Kediaman Laksamana Maeda & ambil Naskah Klad Proklamasi',
          targetType: 'artifact',
          targetId: 'art_naskah_klad_proklamasi',
          targetName: 'Naskah Klad (Tulisan Tangan) Proklamasi',
          isCompleted: false,
          hint: 'Masuki Kediaman Laksamana Maeda lalu ambil naskah tulisan tangan di ruang perumusan terpisah.'
        },
        {
          id: 's5_4',
          instruction: 'Hadap Ir. Soekarno & Drs. Mohammad Hatta di serambi depan',
          targetType: 'npc',
          targetId: 'npc_soekarno',
          targetName: 'Ir. Soekarno (Bung Karno)',
          isCompleted: false,
          hint: 'Bung Karno dan Bung Hatta berdiri di serambi depan Pegangsaan Timur 56.'
        },
        {
          id: 's5_4b',
          instruction: 'Masuk ke Pegangsaan Timur 56 & ambil Naskah Otentik Proklamasi',
          targetType: 'artifact',
          targetId: 'art_naskah_otentik_proklamasi',
          targetName: 'Mesin Ketik & Naskah Otentik Proklamasi',
          isCompleted: false,
          hint: 'Masuki Gedung Pegangsaan Timur 56 lalu ambil naskah otentik di ruang proklamasi terpisah.'
        },
        {
          id: 's5_5',
          instruction: 'Kendarai Mobil Klasik Perjuangan Menuju Palagan Kemerdekaan',
          targetType: 'location',
          targetId: 'portal_ch5',
          targetName: 'Mobil Klasik Perjuangan 1945',
          isCompleted: false,
          hint: 'Mobil klasik perjuangan telah bersiap di jalur paviliun timur halaman Pegangsaan Timur 56.'
        }
      ]
    },
    npcs: [
      {
        id: 'npc_sukarni',
        name: 'Sukarni Kartodiwirjo',
        title: 'Pemimpin Barisan Pemuda Menteng 31',
        role: 'Tokoh pemuda penggerak kemerdekaan mandiri tanpa kompromi.',
        x: 350,
        y: 445,
        direction: 'right',
        spriteStyle: 'pejuang',
        portrait: 'flag',
        colorTheme: '#dc2626',
        questIndicator: '!',
        historicalBio: 'Sukarni mengusulkan agar naskah proklamasi ditandatangani oleh Soekarno dan Hatta atas nama bangsa Indonesia.',
        dialogueRootId: 'dlg_sukarni_root',
        dialogues: {
          dlg_sukarni_root: {
            id: 'dlg_sukarni_root',
            speaker: 'Sukarni',
            speakerRole: 'Tokoh Pemuda',
            portrait: 'flag',
            text: 'Kemerdekaan ini adalah hak mutlak bangsa kita, bukan hadiah dari Tokyo! Kami mendesak Bung Karno dan Bung Hatta untuk memproklamasikannya sekarang juga sebelum Sekutu mendarat!',
            historicalNote: 'Para pemuda menolak kemerdekaan melalui sidang PPKI karena tidak ingin dicap sebagai "buatan Jepang" oleh dunia internasional.',
            options: [
              {
                text: 'Mari kita pastikan naskah otentik selesai diketik malam ini.',
                action: 'complete_step',
                payload: 's5_1'
              }
            ]
          }
        }
      },
      {
        id: 'npc_sayuti_melik',
        name: 'Sayuti Melik',
        title: 'Pengetik Naskah Proklamasi',
        role: 'Wartawan pejuang yang mengetik teks proklamasi otentik.',
        x: 735,
        y: 445,
        direction: 'down',
        spriteStyle: 'merchant',
        portrait: 'file-text',
        colorTheme: '#2563eb',
        questIndicator: '!',
        historicalBio: 'Didampingi B.M. Diah, Sayuti Melik mengetik naskah proklamasi dengan mengubah kata "tempoh" menjadi "tempo", "wakil-wakil bangsa Indonesia" menjadi "atas nama bangsa Indonesia".',
        dialogueRootId: 'dlg_sayuti_root',
        dialogues: {
          dlg_sayuti_root: {
            id: 'dlg_sayuti_root',
            speaker: 'Sayuti Melik',
            speakerRole: 'Juru Ketik Proklamasi',
            portrait: 'file-text',
            text: 'Dengan mesin ketik ini, aku menyalin tulisan tangan Bung Karno. Masuklah ke dalam Kediaman Laksamana Maeda di sebelahku — naskah klad konsep aslinya tersimpan di ruang perumusan terpisah!',
            historicalNote: 'Mesin ketik yang digunakan Sayuti Melik dipinjam dari kantor Konsulat Angkatan Laut Jerman di Batavia.',
            options: [
              {
                text: 'Saya akan masuk ke Kediaman Maeda untuk memeriksa naskah konsep itu.',
                action: 'complete_step',
                payload: 's5_2'
              }
            ]
          }
        }
      },
      {
        id: 'npc_soekarno',
        name: 'Ir. Soekarno & Bung Hatta',
        title: 'Dwitunggal Proklamator',
        role: 'Pemimpin utama perumusan dan pembacaan teks Proklamasi Kemerdekaan.',
        x: 1370,
        y: 446,
        direction: 'down',
        spriteStyle: 'king',
        portrait: 'star',
        colorTheme: '#ef4444',
        questIndicator: '!',
        historicalBio: 'Soekarno dan Mohammad Hatta adalah dwi-tunggal arsitek kemerdekaan Republik Indonesia yang memproklamasikan kedaulatan bangsa pada 17 Agustus 1945.',
        dialogueRootId: 'dlg_soekarno_root',
        dialogues: {
          dlg_soekarno_root: {
            id: 'dlg_soekarno_root',
            speaker: 'Ir. Soekarno',
            speakerRole: 'Proklamator Kemerdekaan',
            portrait: 'star',
            text: '"Sekarang tibalah saatnya kita benar-benar mengambil nasib bangsa di tangan kita sendiri!" Masuklah ke Gedung Pegangsaan Timur 56 ini — Naskah Otentik & Mesin Ketik Proklamasi tersimpan di ruang proklamasi terpisah!',
            historicalNote: 'Pidato proklamasi diakhiri dengan pekik "Merdeka!" dan pengibaran bendera Merah Putih oleh Latief Hendraningrat dan Suhud.',
            options: [
              {
                text: 'Merdeka! Saya akan masuk mengambil Naskah Otentik Proklamasi.',
                action: 'complete_step',
                payload: 's5_4'
              }
            ]
          }
        }
      }
    ],
    artifacts: [
      {
        id: 'art_naskah_klad_proklamasi',
        name: 'Naskah Klad (Konsep Asli) Proklamasi',
        year: '17 Agustus 1945 (Dini Hari)',
        location: 'Dalam Ruang Perumusan Kediaman Maeda',
        era: 'ch5_proklamasi_1945',
        type: 'document',
        buildingId: 't5_house_maeda',
        requiredStepId: 's5_2',
        x: 880,
        y: 439,
        icon: 'file-text',
        shortDesc: 'Lembar kertas bergaris bertuliskan konsep teks proklamasi dalam tulisan tangan Bung Karno.',
        fullDesc: 'Naskah bersejarah yang ditulis tangan oleh Soekarno dan didiktekan oleh Mohammad Hatta serta disempurnakan oleh Achmad Soebardjo di ruang makan rumah Laksamana Maeda.',
        historicalSignificance: 'Naskah asli sempat dibuang ke keranjang sampah namun diselamatkan oleh wartawan B.M. Diah dan diserahkan kepada Presiden Soeharto pada tahun 1992.',
        visualDetail: {
          baseColor: '#991b1b',
          accentColor: '#fef3c7',
          shape: 'scroll'
        },
        collected: false
      },
      {
        id: 'art_naskah_otentik_proklamasi',
        name: 'Mesin Ketik & Naskah Otentik Proklamasi',
        year: '17 Agustus 1945',
        location: 'Dalam Gedung Pegangsaan Timur 56',
        era: 'ch5_proklamasi_1945',
        type: 'document',
        buildingId: 't5_pegangsaan',
        requiredStepId: 's5_4',
        x: 1270,
        y: 429,
        icon: 'award',
        shortDesc: 'Naskah ketikan Sayuti Melik yang dibubuhi tanda tangan Soekarno dan Mohammad Hatta.',
        fullDesc: 'Dokumen kenegaraan paling fundamental dalam sejarah berdirinya Negara Kesatuan Republik Indonesia, mengumumkan kepada segenap bangsa dan dunia bahwa Indonesia telah merdeka.',
        historicalSignificance: 'Teks hukum deklarasi kemerdekaan yang melahirkan kedaulatan Indonesia.',
        visualDetail: {
          baseColor: '#b91c1c',
          accentColor: '#ffffff',
          shape: 'typewriter'
        },
        collected: false
      }
    ],
    tiles: [
      { id: 't5_house_maeda', x: 710, y: 245, width: 340, height: 180, type: 'building', spriteType: 'colonial_mansion', color: '#f8fafc' },
      { id: 't5_pegangsaan', x: 1100, y: 215, width: 340, height: 200, type: 'building', spriteType: 'historic_veranda', color: '#ffffff' },
      { id: 't5_flagpole', x: 1195, y: 420, width: 30, height: 120, type: 'monument', spriteType: 'bamboo_flagpole', color: '#e2e8f0' },
      { id: 't5_house_1', x: 165, y: 315, width: 150, height: 115, type: 'building', spriteType: 'traditional_house', name: 'Rumah Djiaw Kie Siong (Rengasdengklok)', color: '#78350f' },
      { id: 't5_house_2', x: 490, y: 700, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Rumah Pemuda Menteng 31', color: '#78350f' },
      { id: 't5_sawit_1', x: 185, y: 150, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't5_sawit_2', x: 525, y: 215, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#16a34a' },
      { id: 't5_sawit_3', x: 900, y: 705, width: 95, height: 125, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't5_sawit_4', x: 1140, y: 720, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#166534' }
    ],
    lights: [
      { x: 380, y: 540, radius: 150, color: '#f59e0b', intensity: 0.75, flicker: true },
      { x: 840, y: 420, radius: 180, color: '#fde047', intensity: 0.85, flicker: false },
      { x: 1220, y: 340, radius: 220, color: '#ef4444', intensity: 0.95, flicker: false },
      { x: 1410, y: 565, radius: 220, color: '#dc2626', intensity: 0.95, flicker: false }
    ]
  },
  // ===============================================================================
  // CHAPTER 6: MEMPERTAHANKAN KEMERDEKAAN (SURABAYA 10 NOVEMBER 1945 & RESOLUSI JIHAD)
  // ===============================================================================
  {
    id: 'ch6_mempertahankan_kemerdekaan',
    number: 6,
    title: 'Mempertahankan Kemerdekaan',
    eraPeriod: 'Palagan Surabaya & Revolusi Fisik',
    yearRange: '1945 – 1949 M',
    locationName: 'Hotel Yamato & Menara Radio Surabaya',
    description: 'Ikuti perjuangan rakyat mempertahankan kemerdekaan: perobekan bendera di Hotel Yamato, siaran radio Bung Tomo, hingga pertempuran 10 November 1945.',
    themeColor: '#ea580c', // orange-600
    ambientType: 'battle_epic',
    weather: 'rainy_smoke',
    mapWidth: 1600,
    mapHeight: 1200,
    playerSpawn: { x: 240, y: 545 },
    timePortal: { x: 1340, y: 890 },
    initialCutscene: [
      {
        title: 'Merdeka atau Mati!',
        subtitle: 'Surabaya – Oktober – November 1945',
        narrative: 'Pasukan Sekutu mendarat bersama tentara NICA berniat mengembalikan kekuasaan kolonial. Pemuda Surabaya merobek warna biru pada bendera Belanda di Hotel Yamato.',
        visualTheme: 'surabaya_battle',
        historicalFact: 'Insiden Bendera di Hotel Yamato terjadi pada 19 September 1945 ketika pemuda Surabaya merobek bagian biru bendera Belanda menjadi Merah Putih.'
      }
    ],
    completionCutscene: [
      {
        title: 'Penjelajah Waktu Sejati Nusantara',
        subtitle: 'Museum Nasional Indonesia – Garis Waktu Dipulihkan',
        narrative: 'Dengan pulihnya seluruh rangkaian 6 era sejarah, artefak Kronos Nusantara bersinar terang benderang. Kamu telah membuktikan bahwa sejarah Indonesia bukan deretan angka mati, melainkan perjuangan hidup manusia-manusia pemberani!',
        visualTheme: 'final_victory',
        historicalFact: 'Pertempuran 10 November 1945 di Surabaya diabadikan sebagai Hari Pahlawan Nasional untuk mengenang patriotisme seluruh rakyat Indonesia.'
      }
    ],
    quest: {
      id: 'q6_defend_independence',
      chapterId: 'ch6_mempertahankan_kemerdekaan',
      title: 'Benteng Terakhir Kedaulatan',
      description: 'Temui Arek Suroboyo di barikade, amankan sobekan kain biru bendera Hotel Yamato, periksa Dokumen Resolusi Jihad, dan dampingi Bung Tomo di stasiun radio.',
      isCompleted: false,
      currentStepIndex: 0,
      rewardArtifactId: 'art_radio_bung_tomo',
      unlocksNextChapter: false,
      steps: [
        {
          id: 's6_1',
          instruction: 'Bicara dengan Cak Durasim di barikade pertahanan kota',
          targetType: 'npc',
          targetId: 'npc_cak_durasim',
          targetName: 'Cak Durasim (Arek Suroboyo)',
          isCompleted: false,
          hint: 'Pejuang pemuda berdiri di balik barikade karung pasir dekat jembatan.'
        },
        {
          id: 's6_2',
          instruction: 'Masuk ke Hotel Yamato & ambil Sobekan Kain Biru Bendera',
          targetType: 'artifact',
          targetId: 'art_sobekan_bendera',
          targetName: 'Sobekan Kain Biru Bendera Yamato',
          isCompleted: false,
          hint: 'Masuki Hotel Yamato lalu ambil sobekan kain bendera di ruang kehormatan terpisah.'
        },
        {
          id: 's6_3',
          instruction: 'Masuk ke Rumah Posko Laskar Rakyat & ambil Dokumen Resolusi Jihad',
          targetType: 'artifact',
          targetId: 'art_resolusi_jihad',
          targetName: 'Dokumen Resolusi Jihad NU',
          isCompleted: false,
          hint: 'Masuki Rumah Posko Laskar Rakyat di sisi barat barikade lalu ambil dokumen di ruang arsip terpisah.'
        },
        {
          id: 's6_4',
          instruction: 'Hadap Bung Tomo di depan Studio Radio Pemberontakan',
          targetType: 'npc',
          targetId: 'npc_bung_tomo',
          targetName: 'Bung Tomo (Sutomo)',
          isCompleted: false,
          hint: 'Bung Tomo berdiri di depan Studio Radio Pemberontakan Jl. Mawar.'
        },
        {
          id: 's6_4b',
          instruction: 'Masuk ke Studio Radio Bung Tomo & ambil Pemancar Radio Perjuangan',
          targetType: 'artifact',
          targetId: 'art_radio_bung_tomo',
          targetName: 'Pemancar Radio Pemberontakan Bung Tomo',
          isCompleted: false,
          hint: 'Masuki Studio Radio Jl. Mawar dan ambil pemancar radio di ruang siaran terpisah.'
        },
        {
          id: 's6_5',
          instruction: 'Terbangkan Pesawat Sayap Merdeka Menuju Epilog Sejarah Bangsa',
          targetType: 'location',
          targetId: 'portal_ch6',
          targetName: 'Pesawat Sayap Merdeka (RI-001)',
          isCompleted: false,
          hint: 'Pesawat baling-baling Republik telah siaga di landasan pacu darurat sisi timur Jalan Tunjungan.'
        }
      ]
    },
    npcs: [
      {
        id: 'npc_cak_durasim',
        name: 'Cak Durasim',
        title: 'Komandan Barisan Arek Suroboyo',
        role: 'Pejuang garis depan bersenjatakan bambu runcing dan tekad baja.',
        x: 430,
        y: 695,
        direction: 'right',
        spriteStyle: 'pejuang',
        portrait: 'shield',
        colorTheme: '#ea580c',
        questIndicator: '!',
        historicalBio: 'Mewakili ribuan pemuda Surabaya (TKR, PRI, Hizbullah) yang berikrar mempertahankan kota hingga titik darah penghabisan.',
        dialogueRootId: 'dlg_durasim_root',
        dialogues: {
          dlg_durasim_root: {
            id: 'dlg_durasim_root',
            speaker: 'Cak Durasim',
            speakerRole: 'Pejuang Surabaya',
            portrait: 'shield',
            text: 'Sekali merdeka tetap merdeka! Pasukan Mayor Jenderal Mansergh mengultimatum kita menyerah pukul 6 pagi, tapi kami arek-arek Suroboyo tidak akan pernah sudi berlutut!',
            historicalNote: 'Ultimatum Sekutu tanggal 9 November 1945 ditolak mentah-mentah oleh Gubernur Suryo dan seluruh rakyat Surabaya.',
            options: [
              {
                text: 'Apa yang terjadi pada insiden bendera di Hotel Yamato?',
                nextNodeId: 'dlg_durasim_flag'
              }
            ]
          },
          dlg_durasim_flag: {
            id: 'dlg_durasim_flag',
            speaker: 'Cak Durasim',
            speakerRole: 'Pejuang Surabaya',
            portrait: 'shield',
            text: 'Pemuda Kusno Wibowo memanjat tiang, merobek bagian biru bendera Belanda, lalu mengibarkan Merah Putih dengan gagah! Masuklah ke Hotel Yamato di utara — sobekan kain itu disimpan di ruang kehormatan terpisah di dalamnya!',
            options: [
              {
                text: 'Saya akan masuk ke Hotel Yamato mengamankan bukti heroisme itu.',
                action: 'complete_step',
                payload: 's6_1'
              }
            ]
          }
        }
      },
      {
        id: 'npc_bung_tomo',
        name: 'Bung Tomo (Sutomo)',
        title: 'Pemimpin Radio Pemberontakan',
        role: 'Orator legendaris yang membakar semangat juang rakyat lewat siaran gelombang radio.',
        x: 1115,
        y: 465,
        direction: 'down',
        spriteStyle: 'pejuang',
        portrait: 'radio',
        colorTheme: '#ea580c',
        questIndicator: '!',
        historicalBio: 'Bung Tomo mendirikan Radio Pemberontakan di Jl. Mawar No. 4 Surabaya, menyiarkan pidato pembakar semangat yang terdengar hingga ke mancanegara.',
        dialogueRootId: 'dlg_bungtomo_root',
        dialogues: {
          dlg_bungtomo_root: {
            id: 'dlg_bungtomo_root',
            speaker: 'Bung Tomo',
            speakerRole: 'Pemimpin Barisan Pemberontakan',
            portrait: 'radio',
            text: '"Selama banteng-banteng Indonesia masih mempunyai darah merah yang dapat membikin secarik kain putih merah, takkan kita menyerah! ALLAHU AKBAR! MERDEKA!" Masuklah ke Studio Radio di sebelahku — pemancar radio perjuangan berada di ruang siaran terpisah!',
            historicalNote: 'Pidato radio Bung Tomo menjadi simbol perlawanan heroik rakyat dalam mempertahankan kemerdekaan Indonesia.',
            options: [
              {
                text: 'Merdeka! Saya akan masuk ke ruang siaran Studio Radio.',
                action: 'complete_step',
                payload: 's6_4'
              }
            ]
          }
        }
      }
    ],
    artifacts: [
      {
        id: 'art_sobekan_bendera',
        name: 'Sobekan Kain Biru Bendera Hotel Yamato',
        year: '19 September 1945',
        location: 'Dalam Lobi Hotel Yamato Surabaya',
        era: 'ch6_mempertahankan_kemerdekaan',
        type: 'artifact',
        buildingId: 't6_yamato',
        requiredStepId: 's6_1',
        x: 600,
        y: 439,
        icon: 'flag',
        shortDesc: 'Bagian warna biru bendera Belanda yang dirobek oleh pemuda Surabaya sehingga menjadi Sang Merah Putih.',
        fullDesc: 'Bukti fisik aksi heroisme pemuda Surabaya di Hotel Yamato (kini Hotel Majapahit) yang menolak segala bentuk provokasi penjajahan kembali.',
        historicalSignificance: 'Simbol ketegasan sikap bangsa Indonesia bahwa kedaulatan Republik tidak dapat ditawar.',
        visualDetail: {
          baseColor: '#1e3a8a',
          accentColor: '#ef4444',
          shape: 'flag'
        },
        collected: false
      },
      {
        id: 'art_resolusi_jihad',
        name: 'Naskah Dokumen Resolusi Jihad NU',
        year: '22 Oktober 1945',
        location: 'Dalam Rumah Posko Laskar Rakyat',
        era: 'ch6_mempertahankan_kemerdekaan',
        type: 'document',
        buildingId: 't6_house_1',
        requiredStepId: 's6_2',
        x: 207,
        y: 839,
        icon: 'file-text',
        shortDesc: 'Fatwa kewajiban fardhu ain membela tanah air yang dicetuskan KH Hasyim Asy\'ari.',
        fullDesc: 'Seruan perjuangan suci mempertahankan kemerdekaan Indonesia dari kembalinya kolonialisme Sekutu dan NICA yang menggerakkan puluhan ribu santri dan rakyat Jawa Timur.',
        historicalSignificance: 'Diperingati secara nasional sebagai Hari Santri Nasional setiap tanggal 22 Oktober.',
        visualDetail: {
          baseColor: '#065f46',
          accentColor: '#fef08a',
          shape: 'scroll'
        },
        collected: false
      },
      {
        id: 'art_radio_bung_tomo',
        name: 'Pemancar Radio Pemberontakan Bung Tomo',
        year: '10 November 1945',
        location: 'Dalam Studio Radio Jl. Mawar Surabaya',
        era: 'ch6_mempertahankan_kemerdekaan',
        type: 'tool',
        buildingId: 't6_radio_station',
        requiredStepId: 's6_4',
        x: 1250,
        y: 439,
        icon: 'radio',
        shortDesc: 'Mikrofon dan pemancar radio gelombang pendek yang menyiarkan pidato heroisme Surabaya.',
        fullDesc: 'Perangkat teknologi informasi revolusi yang menyatukan komando tempur rakyat dari kampung ke kampung serta menarik simpati diplomatik internasional terhadap perjuangan Indonesia.',
        historicalSignificance: 'Simbol perlawanan media penyiaran dalam mempertahankan kemerdekaan bangsa.',
        visualDetail: {
          baseColor: '#c2410c',
          accentColor: '#fed7aa',
          shape: 'radio'
        },
        collected: false
      }
    ],
    tiles: [
      { id: 't6_yamato', x: 420, y: 245, width: 360, height: 180, type: 'building', spriteType: 'yamato_hotel', color: '#f8fafc' },
      { id: 't6_radio_station', x: 1080, y: 225, width: 340, height: 200, type: 'building', spriteType: 'brick_building', color: '#7c2d12' },
      { id: 't6_barricade', x: 330, y: 715, width: 210, height: 55, type: 'wall', spriteType: 'sandbag_wall', color: '#78716c' },
      { id: 't6_tugu', x: 1475, y: 265, width: 64, height: 160, type: 'monument', spriteType: 'heroes_monument', color: '#e2e8f0' },
      { id: 't6_house_1', x: 135, y: 715, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Rumah Posko Laskar Rakyat', color: '#78350f' },
      { id: 't6_house_2', x: 810, y: 715, width: 145, height: 110, type: 'building', spriteType: 'traditional_house', name: 'Dapur Umum Pejuang Surabaya', color: '#78350f' },
      { id: 't6_sawit_1', x: 180, y: 210, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't6_sawit_2', x: 885, y: 195, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#16a34a' },
      { id: 't6_sawit_3', x: 1015, y: 710, width: 95, height: 125, type: 'tree', spriteType: 'oil_palm', color: '#15803d' },
      { id: 't6_sawit_4', x: 600, y: 765, width: 90, height: 120, type: 'tree', spriteType: 'oil_palm', color: '#166534' }
    ],
    lights: [
      { x: 400, y: 600, radius: 160, color: '#f97316', intensity: 0.8, flicker: true },
      { x: 600, y: 400, radius: 180, color: '#ef4444', intensity: 0.85, flicker: false },
      { x: 1220, y: 340, radius: 210, color: '#ea580c', intensity: 0.95, flicker: true },
      { x: 1340, y: 880, radius: 240, color: '#fbbf24', intensity: 1.0, flicker: false }
    ]
  }
];

export const INITIAL_ACHIEVEMENTS = [
  {
    id: 'ach_penjelajah_nusantara',
    title: '🏆 Penjelajah Nusantara',
    description: 'Menemukan dan mengoleksi minimal 6 artefak bersejarah.',
    category: 'artifacts' as const,
    icon: 'compass',
    maxProgress: 6,
    currentProgress: 0,
    isUnlocked: false
  },
  {
    id: 'ach_pemburu_sejarah',
    title: '📜 Pemburu Sejarah',
    description: 'Membuka dan membaca seluruh dokumen dalam minimal 3 era sejarah.',
    category: 'exploration' as const,
    icon: 'scroll',
    maxProgress: 3,
    currentProgress: 0,
    isUnlocked: false
  },
  {
    id: 'ach_diplomat_waktu',
    title: '🤝 Dialog Tokoh Bangsa',
    description: 'Berbicara dengan 8 tokoh sejarah yang berbeda.',
    category: 'story' as const,
    icon: 'users',
    maxProgress: 8,
    currentProgress: 0,
    isUnlocked: false
  },
  {
    id: 'ach_penjelajah_waktu',
    title: '👑 Penjelajah Waktu Sejati',
    description: 'Menyelesaikan seluruh 6 chapter sejarah Indonesia.',
    category: 'mastery' as const,
    icon: 'hourglass',
    maxProgress: 6,
    currentProgress: 1,
    isUnlocked: false
  }
];
