import type { ExamPackageMeta, ExamTarget, QuizQuestion } from '../types';

export const EXAM_PACKAGES: ExamPackageMeta[] = [
  {
    id: 'eval_p1',
    shortLabel: 'Paket 1 (P1)',
    title: 'TKAD Sleman Paket 1 (P1)',
    subtitle: 'Latihan Tes Kemampuan Akademik Daerah Kabupaten Sleman TA 2025/2026',
    sourceLabel: 'Literasi Sains SD/MI · P1',
    questionCount: 30,
    durationMinutes: 60,
  },
  {
    id: 'eval_p2',
    shortLabel: 'Paket 2 (P2)',
    title: 'TKAD Sleman Paket 2 (P2)',
    subtitle: 'Latihan Tes Kemampuan Akademik Daerah Kabupaten Sleman TA 2025/2026',
    sourceLabel: 'Literasi Sains SD/MI · P2',
    questionCount: 30,
    durationMinutes: 60,
  },
  {
    id: 'eval_p3',
    shortLabel: 'Paket 3 (P3)',
    title: 'TKAD Sleman Paket 3 (P3)',
    subtitle: 'Latihan Tes Kemampuan Akademik Daerah Kabupaten Sleman TA 2025/2026',
    sourceLabel: 'Literasi Sains SD/MI · P3',
    questionCount: 30,
    durationMinutes: 60,
  },
  {
    id: 'eval',
    shortLabel: 'Paket 4 (P4)',
    title: 'TKAD Sleman Paket 4 (P4)',
    subtitle: 'Latihan Tes Kemampuan Akademik Daerah Utama Kabupaten Sleman TA 2025/2026',
    sourceLabel: 'Literasi Sains SD/MI · P4 Utama',
    questionCount: 30,
    durationMinutes: 60,
  },
  {
    id: 'eval_prov',
    shortLabel: 'Provinsi (P3)',
    title: 'TKAD IPAS Provinsi (Paket 3)',
    subtitle: 'Naskah Soal Tes Kemampuan Akademik Daerah IPAS SD/MI Provinsi 2026',
    sourceLabel: 'TKAD IPAS 2026 · Provinsi',
    questionCount: 30,
    durationMinutes: 60,
  },
];

export const EXAM_PACKAGE_MAP: Record<ExamTarget, ExamPackageMeta> = Object.fromEntries(
  EXAM_PACKAGES.map((pkg) => [pkg.id, pkg])
) as Record<ExamTarget, ExamPackageMeta>;

export function getExamPackageMeta(target: ExamTarget): ExamPackageMeta {
  return EXAM_PACKAGE_MAP[target];
}

// =====================================================================
// PAKET 1 (P1) — LATIHAN TKAD SLEMAN LITERASI SAINS TA 2025/2026 (30 SOAL)
// =====================================================================
export const tkadP1Questions: QuizQuestion[] = [
  {
    id: 'tkad_p1_1',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Bagian Mata dan Fungsinya',
    cognitive: 'C2 (Memahami)',
    question:
      'Ketika pembelajaran IPAS berlangsung, pak guru menampilkan gambar sebagai berikut.\nSetelah mencermati gambar tersebut, Edo diminta menjelaskan fungsi bagian yang ditunjuk huruf P. Jawaban Edo yang tepat adalah ....',
    imageUrl: '/assets/exams/p1/soal_01_mata.png',
    options: [
      'memberikan warna pada mata dan mengontrol pupil',
      'menangkap cahaya dan mengubahnya menjadi sinyal listrik',
      'memfokuskan dan membiaskan cahaya agar jatuh tepat di retina',
      'sebagai lubang masuknya cahaya dan mengatur banyak sedikitnya cahaya',
    ],
    key: 2,
    explanation:
      'Huruf P menunjuk pada lensa mata yang berfungsi memfokuskan dan membiaskan cahaya agar bayangan benda jatuh tepat di retina.',
  },
  {
    id: 'tkad_p1_2',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Struktur dan Fungsi Telinga',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut! Berdasarkan gambar tersebut, berikan tanda centang (✓) di kolom benar atau salah pada pernyataan berikut!',
    imageUrl: '/assets/exams/p1/soal_02_telinga.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Bagian yang ditunjuk huruf K berfungsi untuk menangkap getaran', answer: 0 },
      {
        text: 'Bagian yang berfungsi untuk menyeimbangkan tekanan udara adalah bagian yang ditunjuk huruf M',
        answer: 1,
      },
      {
        text: 'Getaran diubah menjadi sinyal listrik oleh bagian yang ditunjukkan oleh huruf L',
        answer: 0,
      },
    ],
    explanation:
      'Huruf K menunjuk gendang telinga yang menangkap getaran bunyi (Benar). Huruf M adalah saraf pendengaran, bukan saluran Eustachius penyeimbang tekanan udara (Salah). Huruf L menunjuk koklea yang mengubah getaran menjadi sinyal listrik (Benar).',
  },
  {
    id: 'tkad_p1_3',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Pasangan Panca Indera dan Fungsinya',
    cognitive: 'C2 (Memahami)',
    question:
      'Lani menemani adiknya mengerjakan PR dan menemukan gambar seperti berikut. Adik merasa kesulitan dan meminta bantuan Lani. Jawaban Lani yang tepat adalah ....',
    imageUrl: '/assets/exams/p1/soal_03_indera_tabel.png',
    options: ['A1, B2, C3, D4', 'A2, B4, C1, D3', 'A2, B4, C3, D1', 'A3, B2, C1, D4'],
    key: 2,
    explanation:
      'A (lidah) mengecap rasa (2), B (telinga) mendengarkan bunyi (4), C (kulit/tangan) merasakan permukaan halus dan kasar (3), dan D (mata) menangkap cahaya (1). Pasangan yang tepat adalah A2, B4, C3, D1.',
  },
  {
    id: 'tkad_p1_4',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Gangguan Penglihatan dan Lensa Kacamata',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut! Berdasarkan ilustrasi tersebut, kacamata yang sesuai untuk Lani adalah kacamata berlensa ....',
    imageUrl: '/assets/exams/p1/soal_04_rabun.png',
    options: ['cekung', 'cembung', 'silindris', 'ganda'],
    key: 0,
    explanation:
      'Dokter menjelaskan bahwa bayangan benda di mata Lani jatuh di depan retina (rabun jauh/miopi), sehingga harus dibantu dengan kacamata berlensa cekung (negatif).',
  },
  {
    id: 'tkad_p1_5',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Kesamaan Daur Hidup Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar kartu hewan berikut! Hewan apa saja yang memiliki kesamaan daur hidup? Jawablah dengan memberi tanda centang pada kolom benar atau salah sesuai kelompok hewan berikut!',
    imageUrl: '/assets/exams/p1/soal_05_hewan.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Hewan P, Q, dan R', answer: 1 },
      { text: 'Hewan S, T, dan P', answer: 0 },
      { text: 'Hewan P, R, dan T', answer: 0 },
    ],
    explanation:
      'P (lalat), R (kupu-kupu), S (kumbang), dan T (semut) mengalami metamorfosis sempurna, sedangkan Q (jangkrik) dan U (capung) mengalami metamorfosis tidak sempurna.',
  },
  {
    id: 'tkad_p1_6',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Pengelompokan Metamorfosis Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Agha bermain di kebun belakang rumah. Ia menjumpai beberapa hewan, diantaranya capung, siput, belalang, burung kecil, semut, jangkrik, cacing tanah, dan ular. Hewan-hewan tersebut dikelompokkan berdasar mengalami atau tidak mengalami metamorfosis.\nBerilah tanda centang pada penjelasan yang benar berdasar ilustrasi tersebut! Jawaban benar lebih dari satu.',
    options: [
      'capung, siput, dan semut mengalami metamorfosis',
      'semut, jangkrik, capung, dan belalang mengalami metamorfosis',
      'burung kecil, cacing tanah, dan ular tidak mengalami metamorfosis',
    ],
    keys: [1, 2],
    explanation:
      'Semut, jangkrik, capung, dan belalang termasuk serangga yang mengalami metamorfosis. Burung kecil, cacing tanah, siput, dan ular tidak mengalami metamorfosis.',
  },
  {
    id: 'tkad_p1_7',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Pelestarian Daerah Rawan Longsor',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan daftar upaya pelestarian lingkungan berikut!\nI. merevitalisasi lahan tandus\nII. reboisasi lahan miring\nIII. merelokasi perumahan\nIV. membuat terasiring di lereng gunung\nV. reklamasi daerah bekas pertambangan\n\nUpaya yang dapat diterapkan untuk daerah rawan longsor ditunjukkan nomor ....',
    options: ['I, II, dan III', 'II, III, dan IV', 'II, IV, dan V', 'III, IV, dan V'],
    key: 1,
    explanation:
      'Untuk mencegah bahaya dan dampak tanah longsor dapat dilakukan reboisasi lahan miring (II), merelokasi perumahan dari lereng rawan (III), dan membuat terasiring di lereng gunung (IV).',
  },
  {
    id: 'tkad_p1_8',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Pemanfaatan Sumber Daya Alam Sandang',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Sumber daya alam memiliki banyak manfaat bagi kehidupan manusia. Manfaat tersebut antara lain sebagai bahan sandang.\nPilihlah sumber daya alam yang dapat dimanfaatkan sesuai ilustrasi tersebut! Jawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'kapas, bulu domba, dan kepompong ulat sutra',
      'rosela, kulit semua hewan, dan wol',
      'kulit kambing, wol, dan bunga kapas',
    ],
    keys: [0, 2],
    explanation:
      'Kapas, bulu domba/wol, kepompong ulat sutra, dan kulit kambing merupakan bahan baku sandang. Rosela umumnya untuk bahan pangan/minuman dan tidak semua kulit hewan dimanfaatkan untuk sandang.',
  },
  {
    id: 'tkad_p1_9',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Pencegahan Kekeringan Lingkungan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Musim kemarau tahun ini terasa lebih panjang dari tahun sebelumnya. Tanah mulai terlihat retak-retak, sumur-sumur warga mulai menurun debitnya. Beberapa daerah, warga kesulitan mendapatkan air bersih untuk memenuhi kebutuhan sehari-hari.\nBerilah tanda centang pada kotak yang tersedia tentang upaya yang tepat untuk mencegah masalah tersebut! Jawaban benar lebih dari satu.',
    options: [
      'memperbanyak daerah resapan air seperti membuat biopori',
      'halaman rumah warga dipasang konblok agar air tidak menggenang',
      'memperbanyak ruang terbuka dan menanam pohon berkayu',
    ],
    keys: [0, 2],
    explanation:
      'Membuat biopori serta memperbanyak ruang terbuka dan menanam pohon berkayu membantu meresapkan air hujan ke dalam tanah sebagai cadangan air tanah saat kemarau.',
  },
  {
    id: 'tkad_p1_10',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Organ Pertukaran Gas Pernapasan',
    cognitive: 'C2 (Memahami)',
    question:
      'Akbar sedang berlari di lapangan. Setelah beberapa menit, ia mulai bernapas lebih cepat dan dalam. Udara masuk melalui hidung, melewati beberapa organ, hingga akhirnya terjadi pertukaran gas di dalam tubuh. Setelah itu, udara yang mengandung karbon dioksida dikeluarkan kembali melalui hidung.\nOrgan pernapasan yang berperan sebagai tempat pertukaran gas selama aktivitas tersebut adalah ....',
    options: ['hidung', 'trakea', 'bronkus', 'alveolus'],
    key: 3,
    explanation:
      'Alveolus adalah kantung udara berdinding tipis di paru-paru tempat berlangsungnya pertukaran gas oksigen dan karbon dioksida.',
  },
  {
    id: 'tkad_p1_11',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Proses Pencernaan pada Lambung',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Setiap organ pencernaan manusia memiliki peran dalam proses mencerna makanan. Salah satu organ tersebut seperti terlihat pada gambar berikut.\nJelaskan proses pencernaan pada organ yang ditunjuk panah tersebut!\nJawablah dengan memberi tanda centang pada kolom benar atau salah sesuai pernyataan!',
    imageUrl: '/assets/exams/p1/soal_11_pencernaan.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Otot lambung berkontraksi untuk mengaduk makanan.', answer: 0 },
      { text: 'Enzim ptialin memecah protein menjadi asam amino.', answer: 1 },
      { text: 'Asam klorida berperan untuk mengasamkan makanan', answer: 0 },
    ],
    explanation:
      'Panah menunjuk lambung. Di lambung otot mengaduk makanan secara mekanik (Benar) dan HCl mengasamkan makanan serta membunuh kuman (Benar). Enzim ptialin ada di mulut untuk mengubah amilum, bukan di lambung untuk protein (Salah).',
  },
  {
    id: 'tkad_p1_12',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Fungsi Ruang Jantung',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Organ jantung dalam sistem peredaran darah manusia terlihat seperti gambar berikut.\nPilihlah jawaban yang benar tentang fungsi kerja jantung berdasarkan bagian yang ditunjuk! Jawablah dengan memberi tanda silang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p1/soal_12_jantung.png',
    options: [
      '1 menerima darah kotor dari seluruh tubuh dan meneruskannya ke bilik kanan',
      '2 menerima darah kotor dari serambi kanan dan meneruskannya ke paru-paru',
      '3 menerima darah bersih dari paru-paru dan meneruskannya ke bilik kanan',
    ],
    keys: [0, 1],
    explanation:
      '1 adalah serambi kanan (menerima darah kotor lalu ke bilik kanan) dan 2 adalah bilik kanan (memompa darah kotor ke paru-paru). Pilihan ketiga keliru karena 3 (serambi kiri) meneruskan darah bersih ke bilik kiri, bukan bilik kanan.',
  },
  {
    id: 'tkad_p1_13',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Pencegahan Penyakit Pernapasan Menular',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Setiap hari ada beberapa murid yang tidak masuk di kelas Dandi. Teman-teman Dandi mengalami gejala hampir sama. Gejala tersebut antara lain demam tinggi, batuk berat, pilek, dan pusing.\nTentukan upaya yang tepat untuk mencegah gejala yang dialami teman-teman Dandi tersebut!\nJawablah dengan memberi tanda centang pada kolom benar atau salah sesuai pernyataan!',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Istirahat yang cukup', answer: 0 },
      { text: 'Mengonsumsi makanan bergizi', answer: 0 },
      { text: 'Menghindari makanan yang tinggi kadar kalsium', answer: 1 },
    ],
    explanation:
      'Menjaga daya tahan tubuh agar tidak tertular penyakit infeksi pernapasan dilakukan dengan istirahat cukup dan makanan bergizi seimbang (Benar). Kalsium tetap dibutuhkan tubuh dan tidak perlu dihindari (Salah).',
  },
  {
    id: 'tkad_p1_14',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Jenis dan Letak Otot Manusia',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nBagian tubuh manusia yang memiliki otot seperti pada gambar adalah ....',
    imageUrl: '/assets/exams/p1/soal_14_otot.png',
    options: [
      'hati dan jantung',
      'betis dan lengan',
      'paha dan lambung',
      'usus besar dan usus halus',
    ],
    key: 1,
    explanation:
      'Gambar menunjukkan otot lurik (silindris panjang dengan garis gelap-terang dan banyak inti di tepi) yang menempel pada rangka tubuh seperti pada betis dan lengan.',
  },
  {
    id: 'tkad_p1_15',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Identifikasi Jenis Sendi',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nApa saja jenis sendi yang ditunjuk pada gambar?\nPilihlah jawaban yang benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p1/soal_15_sendi.png',
    options: [
      'K merupakan sendi pelana',
      'L merupakan sendi engsel',
      'M merupakan sendi putar',
    ],
    keys: [0, 1, 2],
    explanation:
      'K menunjuk pangkal ibu jari (sendi pelana), L menunjuk persendian lutut (sendi engsel), dan M menunjuk persendian tulang leher/atlas dengan tengkorak (sendi putar). Ketiga pernyataan benar.',
  },
  {
    id: 'tkad_p1_16',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Rantai Makanan Ekosistem Kebun',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Di kebun terdapat beberapa makhluk hidup seperti rumput, belalang, jagung, musang, katak, ular kobra, ayam, dan burung prenjak. Makhluk hidup tersebut saling berinteraksi membentuk suatu rantai makanan.\nRantai makanan yang dapat terbentuk di kebun tersebut adalah ....',
    options: [
      'jagung → ayam → musang → ular kobra',
      'rumput → belalang → katak → ular kobra',
      'jagung → burung prenjak → ular kobra → musang',
      'rumput → belalang → ayam → burung prenjak',
    ],
    key: 1,
    explanation:
      'Rumput (produsen) dimakan belalang (konsumen I), belalang dimakan katak (konsumen II), dan katak dimakan ular kobra (konsumen III).',
  },
  {
    id: 'tkad_p1_17',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Identifikasi Bentuk Simbiosis',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Makhluk hidup di hutan saling berinteraksi satu sama lain. Contohnya bunga rafflesia menempel di akar pohon besar, rusa makan rumput dan lebah hinggap di bunga anggrek.\nInteraksi makhluk hidup tersebut yang membentuk simbiosis tertentu adalah ....\nJawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'Bunga rafflesia yang menempel di akar pohon besar.',
      'Rusa yang memakan rumput.',
      'Lebah yang hinggap di bunga anggrek.',
    ],
    keys: [0, 2],
    explanation:
      'Bunga rafflesia dengan akar pohon inang merupakan simbiosis parasitisme, sedangkan lebah dengan bunga anggrek merupakan simbiosis mutualisme. Rusa memakan rumput termasuk predasi/herbivori, bukan simbiosis.',
  },
  {
    id: 'tkad_p1_18',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Kesamaan Cara Adaptasi Tumbuhan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Setiap jenis tumbuhan memiliki cara beradaptasi yang berbeda, seperti beberapa tumbuhan berikut.\nTumbuhan yang memiliki kesamaan adaptasi dengan tumbuhan nomor (iv) ditunjukkan nomor ....',
    imageUrl: '/assets/exams/p1/soal_18_tumbuhan.png',
    options: ['i', 'ii', 'iii', 'v'],
    key: 1,
    explanation:
      'Tumbuhan nomor (iv) adalah bunga Rafflesia arnoldii dan nomor (ii) adalah bunga bangkai. Keduanya beradaptasi mengeluarkan bau busuk yang menyengat untuk menarik serangga membantu penyerbukan.',
  },
  {
    id: 'tkad_p1_19',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Cara Adaptasi Khusus Tumbuhan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Haykal mengamati beberapa tumbuhan beserta cara adaptasinya seperti gambar berikut.\nJika tumbuhan bernomor (iv) pada gambar beradaptasi dengan cara menggulungkan daun, maka tumbuhan bernomor (i), (ii), dan (iii) secara berurutan beradaptasi dengan cara ....',
    imageUrl: '/assets/exams/p1/soal_19_adaptasi_pohon.png',
    options: [
      'mengeluarkan getah, memiliki duri pada buahnya, dan menggulungkan daun saat musim kemarau',
      'mengeluarkan getah, memiliki duri pada buahnya, dan menggugurkan daun saat musim kemarau',
      'menggugurkan daun saat musim kemarau, mengeluarkan getah, dan memiliki duri pada batang',
      'menggulungkan daun, mengeluarkan getah, menggugurkan daun saat musim kemarau',
    ],
    key: 1,
    explanation:
      '(i) Pohon nangka melindungi diri dengan mengeluarkan getah, (ii) pohon durian memiliki duri tajam pada buahnya, dan (iii) pohon jati/kapuk meranggas dengan menggugurkan daunnya saat musim kemarau.',
  },
  {
    id: 'tkad_p1_20',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Peristiwa Mengembun dalam Kehidupan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Dalam kehidupan sehari-hari, banyak peristiwa perubahan wujud benda yang dapat diamati. Salah satunya seperti pada gambar berikut.\nPeristiwa lain yang memiliki kesamaan perubahan wujud dengan peristiwa seperti pada kaca mobil tersebut adalah ....',
    imageUrl: '/assets/exams/p1/soal_20_kaca_mobil.png',
    options: [
      'mengecilnya es batu yang dimasukan di dalam minuman teh',
      'basahnya dinding luar gelas yang berisi es buah',
      'berubahnya bentuk kapur barus di lemari',
      'bensin tumpah lalu menghilang',
    ],
    key: 1,
    explanation:
      'Pengembunan pada kaca mobil (gas menjadi cair) sama seperti terbentuknya titik-titik air di dinding luar gelas yang berisi es buah.',
  },
  {
    id: 'tkad_p1_21',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Analisis Bagan Perubahan Wujud dan Kalor',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar perubahan wujud berikut.\nBerilah tanda centang pada kolom benar atau salah tentang pernyataan berikut berdasar gambar tersebut!',
    imageUrl: '/assets/exams/p1/soal_21_wujud_zat.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'gambar nomor 1 menunjukkan perubahan wujud yang disertai dengan pelepasan kalor',
        answer: 0,
      },
      {
        text: 'gambar nomor 4 adalah perubahan wujud cair ke gas yang disertai pelepasan panas',
        answer: 1,
      },
      {
        text: 'gambar nomor 5 merupakan proses membeku yang diikuti dengan pelepasan kalor',
        answer: 0,
      },
    ],
    explanation:
      'Panah 1 (gas ke padat = mengkristal) melepas kalor (Benar). Panah 4 (cair ke gas = menguap) membutuhkan/menyerap kalor, bukan melepas panas (Salah). Panah 5 (cair ke padat = membeku) melepaskan kalor (Benar).',
  },
  {
    id: 'tkad_p1_22',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Pemanfaatan Energi Alternatif Panel Surya',
    cognitive: 'C2 (Memahami)',
    question:
      'Perhatikan gambar berikut!\nEnergi alternatif yang dimanfaatkan pada teknologi seperti gambar tersebut adalah ....',
    imageUrl: '/assets/exams/p1/soal_22_surya.png',
    options: ['cahaya matahari', 'panas matahari', 'panas bumi', 'air hujan'],
    key: 0,
    explanation:
      'Panel surya (sel fotovoltaik) pada atap rumah memanfaatkan energi cahaya matahari untuk diubah secara langsung menjadi energi listrik.',
  },
  {
    id: 'tkad_p1_23',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Perubahan Energi Peralatan Elektronik',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan peralatan pada gambar berikut!\nBerilah tanda centang pada kolom benar atau salah tentang pernyataan berikut berdasar gambar!',
    imageUrl: '/assets/exams/p1/soal_23_alat_listrik.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Peralatan seperti gambar X terjadi perubahan energi listrik menjadi energi cahaya, gerak, dan panas',
        answer: 0,
      },
      {
        text: 'Alat elektronik pada gambar Y mengubah energi listrik menjadi energi cahaya, bunyi, dan gerak',
        answer: 1,
      },
      {
        text: 'Alat pada gambar X dan Y memiliki perbedaan perubahan energi',
        answer: 0,
      },
    ],
    explanation:
      'Mesin fotokopi (X) mengubah energi listrik menjadi cahaya lampu pemindai, gerak mekanik kertas, dan panas pemanas tinta (Benar). Televisi (Y) mengubah energi listrik menjadi cahaya, bunyi, dan sedikit panas, bukan gerak (Salah). Keduanya berbeda (Benar).',
  },
  {
    id: 'tkad_p1_24',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Identifikasi Gaya dalam Aktivitas',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Setiap hari Minggu Bu Fatimah melakukan pekerjaan rumah, salah satunya seperti pada gambar berikut.\nJenis gaya yang bekerja pada kegiatan Bu Fatimah tersebut adalah ....',
    imageUrl: '/assets/exams/p1/soal_24_setrika.png',
    options: [
      'listrik dan pegas',
      'otot dan magnet',
      'listrik dan magnet',
      'gesek dan otot',
    ],
    key: 3,
    explanation:
      'Saat menggerakkan setrika di atas kain baju, tangan menggunakan gaya otot dan permukaan setrika bersentuhan langsung dengan kain sehingga timbul gaya gesek.',
  },
  {
    id: 'tkad_p1_25',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Pengaruh Gaya Mengubah Arah Gerak',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Regina mahir bermain karambol sehingga sering mengikuti pertandingan di kotanya. Pada permainan tersebut terdapat aktivitas yang menunjukkan gaya dapat mengubah arah gerak benda.\nAktivitas dalam permainan yang menunjukkan pengaruh gaya pada ilustrasi tersebut adalah ....\nJawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'koin karambol disentil dengan jari',
      'koin karambol masuk ke dalam lubang',
      'koin karambol mengenai batas papan dan memantul',
    ],
    keys: [0, 2],
    explanation:
      'Saat koin disentil (terutama menyentil koin lain atau membelokkan arah) dan saat koin mengenai tepi papan lalu memantul, terjadi gaya yang mengubah arah gerak benda.',
  },
  {
    id: 'tkad_p1_26',
    chapterId: 'eval_p1',
    type: 'kategori',
    indicator: 'Hubungan Ukuran Alat Musik dan Tinggi Nada',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nAlat musik tersebut dibuat dengan berbagai ukuran. Apabila dipukul masing-masing ukuran akan menghasilkan bunyi dengan tinggi rendah yang berbeda.\nBerilah tanda centang pada kolom benar atau salah di setiap pernyataan berikut sesuai gambar!',
    imageUrl: '/assets/exams/p1/soal_26_gong.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Gong 1 menghasilkan bunyi lebih rendah dari Gong 2.', answer: 0 },
      { text: 'Gong 2 menghasilkan bunyi lebih tinggi dari Gong 1.', answer: 0 },
      {
        text: 'Semakin besar diameter gong maka bunyi yang dihasilkan semakin tinggi.',
        answer: 1,
      },
    ],
    explanation:
      'Semakin besar diameter gong, frekuensinya semakin rendah sehingga nada lebih rendah. Gong 1 (terbesar) berbunyi lebih rendah dari Gong 2, dan Gong 2 lebih tinggi dari Gong 1.',
  },
  {
    id: 'tkad_p1_27',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Sifat Cahaya Menembus Benda Bening',
    cognitive: 'C2 (Memahami)',
    question:
      'Ria sangat menyukai makanan manis seperti kue kering. Karena itu, ibu selalu memasukan kue kering kesukaan Ria dalam toples seperti gambar berikut.\nSifat cahaya yang menyebabkan kue dalam toples tersebut dapat terlihat dengan jelas adalah ....',
    imageUrl: '/assets/exams/p1/soal_27_toples.png',
    options: [
      'menembus benda bening',
      'merambat lurus',
      'dapat diuraikan',
      'dapat dibiaskan',
    ],
    key: 0,
    explanation:
      'Toples kaca/plastik transparan merupakan benda bening yang dapat ditembus oleh cahaya sehingga kue di dalamnya tampak jelas.',
  },
  {
    id: 'tkad_p1_28',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Urutan dan Ciri Planet Tata Surya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Setiap planet beredar melalui orbitnya dan mengelilingi pusat tata surya seperti pada gambar berikut.\nPlanet yang jarak revolusinya paling panjang dan planet kaya oksigen ditunjukkan oleh nomor ....',
    imageUrl: '/assets/exams/p1/soal_28_tata_surya.png',
    options: ['1 dan 6', '2 dan 7', '3 dan 5', '4 dan 8'],
    key: 0,
    explanation:
      'Dari sisi terluar (kiri) menuju matahari (kanan): nomor 1 adalah Neptunus (lintasan revolusi paling panjang) dan nomor 6 adalah Bumi (planet yang kaya oksigen dan mendukung kehidupan).',
  },
  {
    id: 'tkad_p1_29',
    chapterId: 'eval_p1',
    type: 'mcma',
    indicator: 'Akibat Rotasi dan Revolusi Bumi',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Bu Sari menunjukkan 2 kartu bergambar gerakan bumi seperti pada gambar berikut.\nPilihlah jawaban yang benar tentang penjelasan gambar tersebut dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p1/soal_29_rotasi_revolusi.png',
    options: [
      'Kartu 1: Rotasi bumi mengakibatkan terjadinya gerak semu harian matahari. | Kartu 2: Revolusi bumi mengakibatkan terjadinya pergantian musim.',
      'Kartu 1: Rotasi bumi mengakibatkan perbedaan lamanya siang dan malam di daerah kutub. | Kartu 2: Revolusi bumi mengakibatkan perbedaan waktu di belahan bumi.',
      'Kartu 1: Rotasi bumi mengakibatkan perbedaan waktu. | Kartu 2: Revolusi bumi mengakibatkan terlihatnya rasi bintang yang berbeda.',
    ],
    keys: [0, 2],
    explanation:
      'Kartu 1 (rotasi bumi) mengakibatkan gerak semu harian matahari dan perbedaan waktu. Kartu 2 (revolusi bumi) mengakibatkan pergantian musim dan terlihatnya rasi bintang yang berbeda.',
  },
  {
    id: 'tkad_p1_30',
    chapterId: 'eval_p1',
    type: 'pg',
    indicator: 'Analisis Posisi Gerhana Bulan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nPernyataan yang benar sesuai gambar tersebut adalah ....',
    imageUrl: '/assets/exams/p1/soal_30_gerhana.png',
    options: [
      'Gerhana bulan total terjadi saat bulan berada pada posisi 3',
      'Gerhana bulan sebagian terjadi saat bulan berada pada posisi 1',
      'Gerhana matahari total terjadi saat bulan berada pada posisi 3',
      'Gerhana matahari sebagian terjadi saat bulan berada pada posisi 4',
    ],
    key: 0,
    explanation:
      'Pada gambar, bumi berada di antara matahari dan bulan. Posisi 3 tepat berada di dalam kerucut umbra bumi sehingga terjadi gerhana bulan total.',
  },
];

// =====================================================================
// PAKET 2 (P2) — LATIHAN TKAD SLEMAN LITERASI SAINS TA 2025/2026 (30 SOAL)
// =====================================================================
export const tkadP2Questions: QuizQuestion[] = [
  {
    id: 'tkad_p2_1',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Bagian Mata dan Fungsinya',
    cognitive: 'C2 (Memahami)',
    question:
      'Saat pelajaran IPAS berlangsung, pak guru menampilkan gambar sebagai berikut.\nSetelah mencermati gambar tersebut, Edo diminta menyebutkan fungsi bagian yang ditunjuk huruf Q.\nJawaban Edo yang tepat adalah ....',
    imageUrl: '/assets/exams/p2/soal_01_mata.png',
    options: [
      'memberikan warna pada mata dan mengontrol pupil',
      'menangkap cahaya dan mengubahnya menjadi sinyal listrik',
      'sebagai lubang masuknya cahaya dan mengatur banyak sedikitnya cahaya',
      'memfokuskan cahaya dan membiaskan cahaya agar jatuh tepat di retina',
    ],
    key: 0,
    explanation:
      'Huruf Q menunjuk pada iris mata yang berfungsi memberi warna pada mata dan mengatur besar kecilnya pupil.',
  },
  {
    id: 'tkad_p2_2',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Bagian dan Fungsi Telinga',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nBerikan tanda centang (✓) pada kolom benar atau salah pada pernyataan berikut tentang bagian telinga dan fungsinya.',
    imageUrl: '/assets/exams/p2/soal_02_telinga.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Bagian ditunjuk oleh huruf K berfungsi untuk menangkap gelombang bunyi',
        answer: 0,
      },
      {
        text: 'Bagian yang berfungsi untuk menyeimbangkan tekanan udara adalah bagian yang ditunjuk oleh huruf M',
        answer: 0,
      },
      {
        text: 'Bagian yang ditunjuk oleh huruf L merupakan tulang pendengaran yang berfungsi untuk mengubah getaran menjadi sinyal listrik',
        answer: 1,
      },
    ],
    explanation:
      'K adalah daun telinga penangkap gelombang bunyi (Benar). M adalah saluran Eustachius penyeimbang tekanan udara (Benar). L adalah gendang telinga yang bergetar saat terkena bunyi, bukan pengubah menjadi sinyal listrik seperti koklea (Salah).',
  },
  {
    id: 'tkad_p2_3',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Pasangan Panca Indera',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Edo mengerjakan tugas yang dibagikan oleh gurunya sebagai berikut.\nJawaban Edo yang tepat ditunjukkan oleh nomor ....',
    imageUrl: '/assets/exams/p2/soal_03_indera_tabel.png',
    options: ['(1) dan (2)', '(1) dan (3)', '(2) dan (3)', '(2) dan (4)'],
    key: 1,
    explanation:
      'Pada gambar garis hubung: (1) hidung terhubung benar ke "Menangkap bau", dan (3) telinga terhubung benar ke "Mendengarkan bunyi". Garis pada (2) tangan dan (4) lidah tertukar.',
  },
  {
    id: 'tkad_p2_4',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Kacamata untuk Rabun Dekat',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Ayah mengisi waktu luang dengan membaca. Namun, akhir-akhir ini ayah mengalami kesulitan saat membaca seperti terlihat pada gambar berikut.\nDokter menyarankan ayah untuk memakai kacamata. Kacamata yang seharusnya dipakai ayah berlensa ....',
    imageUrl: '/assets/exams/p2/soal_04_rabun.png',
    options: ['cekung', 'cembung', 'ganda', 'silindris'],
    key: 1,
    explanation:
      'Ayah kesulitan membaca tulisan dalam jarak dekat (rabun dekat/hipermetropi), sehingga ditolong menggunakan kacamata berlensa cembung (positif).',
  },
  {
    id: 'tkad_p2_5',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Perbandingan Daur Hidup Serangga',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Sebagian besar hewan serangga akan mengalami daur hidup. Baik secara sempurna maupun tidak sempurna. Berikut beberapa gambar serangga yang mengalami daur hidup.\nBerikan tanda centang (✓) pada kolom benar atau salah pada pernyataan berikut!',
    imageUrl: '/assets/exams/p2/soal_05_serangga.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Hewan (1) dan (2) memiliki kesamaan daur hidup dengan hewan (3)', answer: 1 },
      { text: 'Hewan (1) memiliki daur hidup yang sama dengan hewan (4)', answer: 0 },
      { text: 'Hewan (2) dan (3) memiliki kesamaan daur hidup.', answer: 0 },
    ],
    explanation:
      '(1) belalang dan (4) kecoak bermetamorfosis tidak sempurna, sedangkan (2) lebah dan (3) ngengat/kupu-kupu bermetamorfosis sempurna.',
  },
  {
    id: 'tkad_p2_6',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Klasifikasi Metamorfosis Kelompok Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Amelia mengamati dan mencatat hewan yang ada di sawah. Hewan tersebut antara lain katak, ayam, wereng, burung pipit, belalang, jangkrik, keong mas, kadal dan ular. Amelia mengelompokkan menjadi tiga kelompok seperti berikut:\n(1) wereng, belalang dan jangkrik\n(2) ayam, burung pipit dan ular\n(3) keong mas, kadal dan katak\n\nPilihlah penjelasan yang benar tentang kelompok hewan tersebut!\nJawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'Kelompok (1) termasuk hewan yang mengalami metamorfosis',
      'Kelompok (2) merupakan hewan yang tidak mengalami metamorfosis',
      'Kelompok (3) tergolong hewan yang mengalami metamorfosis',
    ],
    keys: [0, 1],
    explanation:
      'Kelompok (1) berisi serangga yang semuanya mengalami metamorfosis. Kelompok (2) unggas dan reptil tidak mengalami metamorfosis. Pada kelompok (3), keong mas dan kadal tidak bermetamorfosis.',
  },
  {
    id: 'tkad_p2_7',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Pelestarian Lingkungan Pantai',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Ada beragam upaya yang dilakukan oleh manusia, antara lain:\nI. membuat tambak udang semakin banyak\nII. mendirikan bangunan pemukiman di sepanjang pantai\nIII. menanam tanaman bakau di sepanjang pantai\nIV. edukasi warga tentang pemilahan sampah di sekitar pantai\nV. menimbun tanah di pantai dengan sampah\n\nUpaya yang tepat dilakukan manusia untuk melestarikan lingkungan pantai agar tetap nyaman ditunjukkan oleh ....',
    options: ['I dan II', 'II dan III', 'III dan IV', 'IV dan V'],
    key: 2,
    explanation:
      'Menanam bakau (mangrove) mencegah abrasi pantai dan mengedukasi warga tentang pemilahan sampah menjaga kebersihan ekosistem pantai.',
  },
  {
    id: 'tkad_p2_8',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Sumber Daya Alam Tanaman Obat dan Jamu',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Banyak sumber daya alam yang dapat diolah menjadi bahan pangan ataupun minuman. Sumber daya alam apa saja yang dapat dimanfaatkan seperti pada gambar?\nPilihlah kelompok sumber daya alam yang benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p2/soal_08_jamu.png',
    options: [
      'kunyit, kencur, temu lawak, dan bratawali',
      'kulit rosela, rebung, madu, dan akar ginseng',
      'kayu manis, biji pala, buah mengkudu, dan mahkota dewa',
    ],
    keys: [0, 2],
    explanation:
      'Kunyit, kencur, temulawak, bratawali, kayu manis, biji pala, mengkudu, dan mahkota dewa merupakan bahan herbal/rempah jamu tradisional seperti minuman kunyit pada gambar.',
  },
  {
    id: 'tkad_p2_9',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Pencegahan Genangan dan Kerusakan Jalan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Musim hujan sering menyebabkan genangan air di beberapa wilayah. Hujan yang tidak segera reda dapat menyebabkan banjir. Salah satu dampak yang dirasakan adalah kerusakan jalan, karena air yang menggenang lama di jalan membuat permukaan jalan menjadi rapuh dan berlubang.\nUpaya apa saja yang dapat dilakukan untuk mencegah masalah tersebut?\nPilihlah jawaban yang tepat dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'menebang pohon supaya air cepat mengalir',
      'membuat sumur resapan di trotoar',
      'membersihkan saluran air atau gorong-gorong',
    ],
    keys: [1, 2],
    explanation:
      'Membuat sumur resapan di trotoar dan rutin membersihkan gorong-gorong memperlancar aliran serta penyerapan air sehingga jalan tidak tergenang.',
  },
  {
    id: 'tkad_p2_10',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Fungsi Organ Pernapasan Manusia',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar organ pernapasan manusia berikut!\nBagian organ yang berfungsi untuk melembapkan udara dan menyaring benda asing yang masih lolos dari hidung secara berurutan ditunjukkan nomor ....',
    imageUrl: '/assets/exams/p2/soal_10_pernapasan.png',
    options: ['1 dan 2', '1 dan 3', '3 dan 4', '5 dan 6'],
    key: 1,
    explanation:
      'Nomor 1 adalah rongga hidung yang menghangatkan dan melembapkan udara pernapasan, sedangkan nomor 3 adalah trakea yang memiliki silia untuk menyaring debu/benda asing yang lolos dari hidung.',
  },
  {
    id: 'tkad_p2_11',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Proses Pencernaan Mulut dan Usus Besar',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Sistem pencernaan manusia tersusun atas beberapa organ. Organ-organ dalam sistem pencernaan memiliki fungsi yang berbeda-beda. Begitu juga dengan organ yang ditunjuk pada gambar berikut.\nTentukan benar atau salah untuk setiap pernyataan dari proses pencernaan yang terjadi pada organ tersebut!',
    imageUrl: '/assets/exams/p2/soal_11_pencernaan.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: '(M) pencernaan makanan dengan bantuan enzim ptialin, (N) terjadi proses penyerapan air dan garam mineral',
        answer: 0,
      },
      {
        text: '(M) pencernaan mekanik dengan bantuan gigi, (N) terjadi proses pembusukan makanan dengan bantuan bakteri e-coli',
        answer: 0,
      },
      {
        text: '(M) mengubah karbohidrat menjadi gula sederhana, (N) mengubah lemak menjadi asam lemak',
        answer: 1,
      },
    ],
    explanation:
      'M adalah rongga mulut (pencernaan mekanik oleh gigi serta enzim ptialin/amilase pengubah karbohidrat). N adalah usus besar (penyerapan air/garam mineral dan pembusukan oleh bakteri E. coli). Mengubah lemak menjadi asam lemak terjadi di usus halus oleh enzim lipase, bukan di N (Salah).',
  },
  {
    id: 'tkad_p2_12',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Urutan Peredaran Darah Besar dan Kecil',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Sistem peredaran darah manusia berfungsi mengalirkan darah dan nutrisi ke seluruh tubuh. Sistem tersebut tampak pada gambar berikut.\nManakah urutan peredaran darah yang tepat berdasar skema tersebut?\nBerilah tanda centang pada jawaban yang benar! Jawaban lebih dari satu.',
    imageUrl: '/assets/exams/p2/soal_12_peredaran_darah.png',
    options: [
      'peredaran darah kaya oksigen: 5 – 7 – 1 – 2 – 8',
      'peredaran darah besar: 4 – 10 – 5 – 7 – 1',
      'peredaran darah kecil: 2 – 8 – 6 – 9 – 3',
    ],
    keys: [1, 2],
    explanation:
      'Jalur 4 (bilik kiri) -> 10 (aorta) -> 5 (seluruh tubuh) -> 7 (vena cava) -> 1 (serambi kanan) adalah peredaran darah besar. Jalur 2 (bilik kanan) -> 8 (arteri pulmonalis) -> 6 (paru-paru) -> 9 (vena pulmonalis) -> 3 (serambi kiri) adalah peredaran darah kecil. Jalur biru 5-7-1-2-8 membawa darah kaya CO2.',
  },
  {
    id: 'tkad_p2_13',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Penyakit Pencernaan dan Pencegahannya',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Tirta mengerjakan soal latihan pendalaman materi di sekolahnya. Pada salah satu soal dia diminta memasangkan gejala atau gangguan pada organ pencernaan dengan upaya menjaga kesehatannya. Tabel yang diperoleh Tirta sebagai berikut.\nManakah pasangan yang benar antara gejala dan upaya menjaga kesehatannya?\nJawablah dengan memberi tanda centang pada kolom benar atau salah untuk setiap pernyataan berikut!',
    imageUrl: '/assets/exams/p2/soal_13_tabel_penyakit.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: '1 – S dan 2 – P', answer: 0 },
      { text: '1 – R dan 3 - Q', answer: 1 },
      { text: '2 – P dan 4 - Q', answer: 0 },
    ],
    explanation:
      '1 (sulit buang air besar/sembelit) dicegah dengan S (makanan berserat). 2 (nyeri ulu hati/maag) dicegah dengan P (makan teratur dan hindari makanan asam). 3 (diare) dengan R, dan 4 (wasir) dengan Q.',
  },
  {
    id: 'tkad_p2_14',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Identifikasi Otot Lurik',
    cognitive: 'C2 (Memahami)',
    question:
      'Perhatikan gambar berikut!\nBagian tubuh manusia yang terdapat otot seperti pada gambar adalah ....',
    imageUrl: '/assets/exams/p2/soal_14_otot.png',
    options: ['punggung', 'pankreas', 'jantung', 'usus'],
    key: 0,
    explanation:
      'Gambar menunjukkan berkas otot lurik (otot rangka) yang menggerakkan tulang, contohnya otot pada punggung.',
  },
  {
    id: 'tkad_p2_15',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Jenis Sendi pada Rangka',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nPilihlah jawaban yang benar tentang jenis sendi sesuai gambar tersebut!\nJawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p2/soal_15_sendi.png',
    options: ['P : sendi peluru', 'Q : sendi geser', 'R : sendi engsel'],
    keys: [0, 2],
    explanation:
      'P adalah sendi peluru (pangkal bahu), Q adalah sendi peluru (panggul, bukan sendi geser), dan R adalah sendi engsel (siku).',
  },
  {
    id: 'tkad_p2_16',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Rantai Makanan Ekosistem Sungai',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Sungai merupakan salah satu ekosistem perairan. Komponen biotik di sungai antara lain zooplankton, fitoplankton, ikan gabus, ular kadut, ikan wader, dan udang. Komponen biotik tersebut saling membutuhkan dan membentuk rantai makanan.\nSalah satu rantai makanan yang terjadi pada ekosistem tersebut adalah ....',
    options: [
      'zooplankton – fitoplankton – ikan wader – ikan gabus',
      'zooplankton – ikan gabus – udang – ular kadut',
      'fitoplankton – zooplankton – udang – ikan gabus',
      'fitoplankton – udang – ikan gabus – ikan wader',
    ],
    key: 2,
    explanation:
      'Rantai makanan perairan diawali fitoplankton (produsen) -> zooplankton (konsumen I) -> udang (konsumen II) -> ikan gabus (konsumen III).',
  },
  {
    id: 'tkad_p2_17',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Analisis Simbiosis Parasitisme',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Dava dan kelompoknya mempelajari interaksi antara dua makhluk hidup. Mereka diberi kartu oleh bu guru. Dina memegang kartu yang bergambar tanaman tanduk rusa dan pohon mangga. Rani memegang kartu yang bergambar tanaman pagar dan tali putri. Dava memegang kartu interaksi antara pohon pinus dan benalu. Mereka diminta menempelkan kartu yang interaksi makhluk hidupnya hanya merugikan salah satu pihak.\nSiapa saja yang harus menempelkan kartunya?\nPilihlah jawaban yang benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: ['Dina', 'Dava', 'Rani'],
    keys: [1, 2],
    explanation:
      'Simbiosis yang merugikan salah satu pihak (parasitisme) ditunjukkan kartu Rani (tali putri pada tanaman pagar) dan kartu Dava (benalu pada pohon pinus). Kartu Dina (tanduk rusa dan pohon mangga) adalah komensalisme.',
  },
  {
    id: 'tkad_p2_18',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Adaptasi Bentuk Paruh dan Kaki Burung',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nHewan yang memiliki kemiripan cara beradaptasi dalam memperoleh makanan ditunjukkan nomor ....',
    imageUrl: '/assets/exams/p2/soal_18_burung.png',
    options: ['I dan VI', 'II dan III', 'II dan IV', 'IV dan V'],
    key: 2,
    explanation:
      'Hewan II (elang) dan IV (burung hantu) sama-sama merupakan burung pemakan daging (karnivor) yang memiliki paruh tajam melengkung dan cakar kuat untuk mencengkeram mangsa.',
  },
  {
    id: 'tkad_p2_19',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Pasangan Hewan dan Adaptasinya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Hewan-hewan di sekitar kita memiliki cara adaptasi yang berbeda. Beberapa hewan tersebut terdapat pada kartu gambar berikut.\nPasangan kartu gambar hewan dengan cara adaptasinya yang tepat ditunjukkan nomor ....',
    imageUrl: '/assets/exams/p2/soal_19_adaptasi.png',
    options: [
      'I-m, II-n, III-o, dan IV-p',
      'I-n, II-o, III-p, dan IV-m',
      'I-o, II-p, III-m, dan IV-n',
      'I-p, II-o, III-n, IV-m',
    ],
    key: 3,
    explanation:
      'I (bebek) memiliki kaki berselaput (p), II (walang sangit) memiliki bau feromon/menyengat (o), III (kalajengking) memiliki sengat (n), dan IV (belut) memiliki tubuh berlendir (m). Pasangannya adalah I-p, II-o, III-n, IV-m.',
  },
  {
    id: 'tkad_p2_20',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Peristiwa Mencair',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Budi baru saja membatik kain, tidak sengaja bajunya terkena tetesan malam. Baju tersebut dibersihkan dengan cara merendam baju di air panas seperti berikut.\nSetelah direndam, malam di baju terlepas sampai bersih.\nPeristiwa lain yang memiliki kesamaan perubahan wujud seperti peristiwa tersebut adalah ....',
    imageUrl: '/assets/exams/p2/soal_20_membatik.png',
    options: [
      'terbentuknya bunga es di dinding freezer',
      'mencetak adonan gula jawa ke dalam batok kelapa',
      'mentega meleleh saat dipanaskan di penggorengan',
      'lelehan lilin kembali mengeras setelah api dipadamkan',
    ],
    key: 2,
    explanation:
      'Malam padat yang terlepas karena meleleh di air panas merupakan peristiwa mencair, sama seperti mentega yang meleleh saat dipanaskan di penggorengan.',
  },
  {
    id: 'tkad_p2_21',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Pengaruh Kalor pada Perubahan Wujud',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar perubahan wujud berikut!\nTentukan benar atau salah untuk setiap penjelasan tentang gambar tersebut!\nJawablah dengan memberi tanda centang pada kolom benar atau salah!',
    imageUrl: '/assets/exams/p2/soal_21_wujud_zat.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Perubahan wujud nomor 2 dan 4 memerlukan kalor.', answer: 0 },
      { text: 'Perubahan wujud nomor 3 terjadi proses melepas kalor.', answer: 0 },
      { text: 'Perubahan wujud nomor 1 dan 5 memerlukan kalor.', answer: 1 },
    ],
    explanation:
      'Nomor 2 (padat ke gas = menyublim) dan 4 (cair ke gas = menguap) membutuhkan kalor (Benar). Nomor 3 (gas ke cair = mengembun) melepaskan kalor (Benar). Nomor 1 (mengkristal) dan 5 (membeku) keduanya melepas kalor (Salah).',
  },
  {
    id: 'tkad_p2_22',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Pemilihan Energi Alternatif Sesuai Wilayah',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Di sebuah kampung yang jauh dari perkotaan dan belum terjangkau listrik. Kampung tersebut dikelilingi oleh perbukitan dan di tepinya mengalir sungai yang aliran airnya deras sepanjang waktu. Udara sejuk, intensitas cahaya matahari tidak terlalu panas di setiap hari.\nEnergi alternatif yang tepat untuk dimanfaatkan sebagai pembangkit listrik di kampung tersebut adalah ....',
    options: ['panas bumi', 'mikrohidro', 'bayu', 'surya'],
    key: 1,
    explanation:
      'Aliran air sungai yang deras sepanjang waktu sangat ideal dimanfaatkan untuk pembangkit listrik tenaga air skala kecil (mikrohidro).',
  },
  {
    id: 'tkad_p2_23',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Perubahan Energi Alat Elektronik Kelas',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Di kelas terdapat beberapa alat elektronik dengan fungsi yang berbeda. Alat-alat elektronik tersebut tampak seperti gambar berikut.\nBerdasarkan peralatan seperti pada gambar, tentukan benar atau salah untuk setiap penjelasan berikut!\nBerikan tanda centang pada kolom benar atau salah!',
    imageUrl: '/assets/exams/p2/soal_23_kelas_energi.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Alat nomor (1) dan (2) memiliki kesamaan perubahan energi', answer: 1 },
      {
        text: 'Alat nomor (1) mengubah energi listrik menjadi energi cahaya dan bunyi',
        answer: 0,
      },
      { text: 'Alat nomor (3) mengubah energi listrik menjadi energi bunyi', answer: 0 },
    ],
    explanation:
      'Alat (1) laptop mengubah listrik menjadi cahaya dan bunyi, alat (2) proyektor mengubah listrik menjadi cahaya, sedangkan alat (3) speaker mengubah listrik menjadi bunyi. Karena itu (1) dan (2) tidak sama persis.',
  },
  {
    id: 'tkad_p2_24',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Gaya pada Aktivitas Membuka/Menutup Botol',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Kayla menutup botol minumnya seperti gambar berikut!\nJenis gaya yang bekerja saat Kayla menutup botol tersebut adalah ....',
    imageUrl: '/assets/exams/p2/soal_24_botol.png',
    options: [
      'otot dan pegas',
      'gesek dan otot',
      'pegas dan magnet',
      'magnet dan gesek',
    ],
    key: 1,
    explanation:
      'Tangan Kayla memutar tutup menggunakan gaya otot, dan ulir tutup botol bersentuhan dengan leher botol sehingga bekerja gaya gesek.',
  },
  {
    id: 'tkad_p2_25',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Pengaruh Gaya dalam Permainan Basket',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Deni, Danu dan Dede sedang bermain basket di halaman sekolah. Deni mendribel bola, Danu menangkap bola yang melambung, sedangkan Dede memasukkan bola ke dalam ring. Aktivitas anak-anak tersebut menunjukkan adanya pengaruh gaya terhadap benda.\nBerilah tanda centang pada kotak tentang pasangan yang benar antara anak-anak tersebut dengan pengaruh gaya yang ditunjukkan! Jawaban benar lebih dari satu.',
    options: [
      'Deni: mengubah arah gerak benda',
      'Danu: membuat benda bergerak menjadi diam',
      'Dede: menghentikan gerak benda',
    ],
    keys: [0, 1],
    explanation:
      'Deni mendribel bola membuat bola memantul sehingga berubah arah geraknya (Benar). Danu menangkap bola menghentikan laju bola menjadi diam (Benar). Dede menembakkan/memasukkan bola menggerakkan dan mengarahkan bola ke ring, bukan menghentikannya.',
  },
  {
    id: 'tkad_p2_26',
    chapterId: 'eval_p2',
    type: 'kategori',
    indicator: 'Tinggi Rendah Nada Bilah Xilofon',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nXilofon merupakan alat musik perkusi yang terdiri dari beberapa bilah seperti pada gambar. Ketika dipukul setiap bilah akan menghasilkan bunyi yang berbeda.\nBerilah tanda centang pada kolom benar atau salah tentang pernyataan berikut sesuai gambar!',
    imageUrl: '/assets/exams/p2/soal_26_xilofon.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Bilah nomor 1 menghasilkan bunyi lebih rendah dibandingkan bilah nomor 2.',
        answer: 0,
      },
      {
        text: 'Bilah nomor 4 menghasilkan bunyi lebih tinggi dibandingkan bilah nomor 1, 2 dan 3.',
        answer: 0,
      },
      {
        text: 'Bilah nomor 3 menghasilkan nada lebih rendah dibandingkan bilah nomor 1 dan 2',
        answer: 1,
      },
    ],
    explanation:
      'Semakin panjang bilah (nomor 1 paling panjang) nadanya semakin rendah, dan semakin pendek bilah (nomor 4 paling pendek) nadanya semakin tinggi.',
  },
  {
    id: 'tkad_p2_27',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Penguraian Cahaya pada Gelembung Sabun',
    cognitive: 'C2 (Memahami)',
    question:
      'Sela bermain gelembung sabun di halaman rumah pada siang hari. Ketika gelembung-gelembung itu melayang di udara dan terkena sinar matahari, tampak warna-warna indah pada permukaannya.\nSifat cahaya yang menyebabkan munculnya warna pada gelembung tersebut adalah ....',
    options: [
      'menembus benda bening',
      'pemantulan cahaya',
      'penguraian cahaya',
      'merambat lurus',
    ],
    key: 2,
    explanation:
      'Munculnya spektrum warna pelangi pada permukaan gelembung sabun saat terkena sinar matahari disebabkan oleh sifat penguraian cahaya (dispersi).',
  },
  {
    id: 'tkad_p2_28',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Karakteristik Planet Tata Surya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Bu Dina membagikan kertas bertuliskan ciri-ciri planet seperti pada gambar berikut.\nNama planet nomor (1), (2), dan (3) berdasar ciri-ciri tersebut secara berurutan adalah ....',
    imageUrl: '/assets/exams/p2/soal_28_kartu_planet.png',
    options: [
      'Bumi, Mars, dan Neptunus',
      'Mars, Saturnus, dan Uranus',
      'Venus, Jupiter, dan Saturnus',
      'Merkurius, Uranus, dan Jupiter',
    ],
    key: 3,
    explanation:
      'Kartu (1) planet terkecil dengan kala revolusi tercepat adalah Merkurius; kartu (2) mengarah pada Uranus; kartu (3) planet terbesar dengan kala rotasi paling cepat adalah Jupiter.',
  },
  {
    id: 'tkad_p2_29',
    chapterId: 'eval_p2',
    type: 'mcma',
    indicator: 'Poster Akibat Rotasi dan Revolusi Bumi',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan poster hasil kerja kelompok murid-murid kelas 6 berikut!\nKelompok manakah yang membuat poster dengan benar?\nPilihlah jawaban benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p2/soal_29_poster_bumi.png',
    options: ['Kelompok 1', 'Kelompok 2', 'Kelompok 3'],
    keys: [1, 2],
    explanation:
      'Poster Kelompok 1 menukar akibat rotasi (perbedaan waktu) ke revolusi dan akibat revolusi (perbedaan lamanya siang malam) ke rotasi, serta mencantumkan perubahan arah angin akibat revolusi. Kelompok 2 dan Kelompok 3 menyajikan akibat rotasi dan revolusi dengan tepat sesuai kunci jawaban.',
  },
  {
    id: 'tkad_p2_30',
    chapterId: 'eval_p2',
    type: 'pg',
    indicator: 'Identifikasi Gerhana Matahari Total',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nPeristiwa yang dialami oleh wilayah bertanda huruf S adalah ....',
    imageUrl: '/assets/exams/p2/soal_30_gerhana.png',
    options: [
      'gerhana bulan total',
      'gerhana matahari total',
      'gerhana bulan sebagian',
      'gerhana matahari cincin',
    ],
    key: 1,
    explanation:
      'Bulan berada di antara matahari dan bumi serta ujung kerucut bayangan inti (umbra) bulan jatuh tepat menyentuh permukaan bumi di wilayah S sehingga terjadi gerhana matahari total.',
  },
];

// =====================================================================
// PAKET 3 (P3) — LATIHAN TKAD SLEMAN LITERASI SAINS TA 2025/2026 (30 SOAL)
// =====================================================================
export const tkadP3Questions: QuizQuestion[] = [
  {
    id: 'tkad_p3_1',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Bagian Mata dan Fungsinya',
    cognitive: 'C2 (Memahami)',
    question:
      'Saat pelajaran IPAS berlangsung, pak guru menampilkan gambar sebagai berikut.\nSetelah mencermati gambar tersebut, Edo diminta menjelaskan fungsi bagian yang ditunjuk huruf R.\nJawaban Edo yang tepat adalah ....',
    imageUrl: '/assets/exams/p3/soal_01_mata.png',
    options: [
      'memberikan warna pada mata dan mengontrol lebar pupil',
      'menangkap cahaya yang masuk dan mengubah cahaya menjadi sinyal listrik',
      'sebagai lubang masuknya cahaya dan mengatur banyak sedikitnya cahaya',
      'memfokuskan cahaya dan membiaskan cahaya agar jatuh tepat di retina',
    ],
    key: 1,
    explanation:
      'Huruf R menunjuk pada retina yang berfungsi menangkap cahaya dan mengubahnya menjadi sinyal listrik untuk dikirim ke otak melalui saraf optik.',
  },
  {
    id: 'tkad_p3_2',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Struktur dan Fungsi Telinga',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nBerdasarkan gambar tersebut, berilah tanda centang (✓) pada kolom benar atau salah sesuai pernyataan berikut!',
    imageUrl: '/assets/exams/p3/soal_02_telinga.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Bagian yang ditunjuk oleh huruf M merupakan syaraf yang berfungsi untuk mengumpulkan gelombang bunyi',
        answer: 1,
      },
      {
        text: 'Bagian yang ditunjuk huruf K merupakan lubang telinga yang berfungsi untuk menyalurkan gelombang bunyi menuju gendang telinga',
        answer: 0,
      },
      {
        text: 'Menangkap getaran merupakan fungsi dari bagian yang ditunjuk oleh huruf L',
        answer: 0,
      },
    ],
    explanation:
      'M adalah saraf pendengaran yang meneruskan impuls listrik ke otak, bukan mengumpulkan gelombang bunyi (Salah). K adalah saluran/lubang telinga menuju gendang telinga (Benar) dan L adalah gendang telinga penangkap getaran bunyi (Benar).',
  },
  {
    id: 'tkad_p3_3',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Fungsi Alat Panca Indera',
    cognitive: 'C2 (Memahami)',
    question:
      'Siti mengerjakan tugas dari gurunya sebagai berikut.\nJawaban Siti yang tepat secara berurutan adalah ....',
    imageUrl: '/assets/exams/p3/soal_03_indera.png',
    options: [
      'mendengar bunyi, mengecap rasa, dan mendeteksi cahaya',
      'menangkap bau, mendengar bunyi, dan mendeteksi cahaya',
      'menangkap bau, meraba benda, dan menangkap bunyi',
      'mendeteksi cahaya, mengecap rasa, menangkap bau',
    ],
    key: 1,
    explanation:
      'Urutan gambar: (1) hidung untuk menangkap bau, (2) telinga untuk mendengar bunyi, dan (3) mata untuk mendeteksi cahaya.',
  },
  {
    id: 'tkad_p3_4',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Koreksi Lensa pada Miopi',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut.\nBerdasarkan gambar tersebut, dokter sedang menjelaskan salah satu gangguan penglihatan. Gangguan penglihatan tersebut dapat diatasi dengan memakai kacamata lensa tertentu.\nLensa yang dimaksud adalah lensa ....',
    imageUrl: '/assets/exams/p3/soal_04_rabun.png',
    options: ['cekung', 'cembung', 'ganda', 'silindris'],
    key: 0,
    explanation:
      'Poster dokter menunjukkan "Cahaya jatuh DI DEPAN retina" yang dibantu dengan lensa cekung (negatif) agar cahaya jatuh tepat di retina.',
  },
  {
    id: 'tkad_p3_5',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Kesamaan Daur Hidup Metamorfosis Sempurna',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Pak Adi menunjukkan kartu bergambar sebagai berikut!\nPak Adi memberi tugas kepada siswa untuk menentukan hewan lain yang memiliki kesamaan daur hidup dengan hewan pada gambar.\nBerilah tanda centang pada kolom benar atau salah sesuai petunjuk Pak Adi tersebut!',
    imageUrl: '/assets/exams/p3/soal_05_kupukupu.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'lebah, lalat, ngengat dan nyamuk', answer: 0 },
      { text: 'semut, capung, belalang daun, dan kecoak', answer: 1 },
      { text: 'kumbang, lalat, nyamuk, dan tawon', answer: 0 },
    ],
    explanation:
      'Kupu-kupu mengalami metamorfosis sempurna (melalui fase pupa). Lebah, lalat, ngengat, nyamuk, kumbang, dan tawon juga mengalami metamorfosis sempurna, sedangkan capung, belalang daun, dan kecoak bermetamorfosis tidak sempurna.',
  },
  {
    id: 'tkad_p3_6',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Fase Daur Hidup Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan daftar hewan berikut!\n1) capung\n2) lipas\n3) kecoak\n4) kumbang\n5) lebah\n6) katak\n\nPilihlah pernyataan yang benar tentang daur hidup hewan-hewan tersebut!\nJawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'fase daur hidup nomor (1), (2), dan (3) setelah telur adalah nimfa',
      'hewan nomor (2), (3), dan (4) mengalami metamorfosis',
      'hewan nomor (4), (5), dan (6) mengalami fase pupa',
    ],
    keys: [0, 1],
    explanation:
      'Capung (1), lipas (2), dan kecoak (3) mengalami metamorfosis tidak sempurna sehingga setelah menetas menjadi nimfa (Benar). Lipas, kecoak, dan kumbang mengalami metamorfosis (Benar). Katak (6) tidak mengalami fase pupa (Salah).',
  },
  {
    id: 'tkad_p3_7',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Upaya Pelestarian Lingkungan dari Sampah',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan beberapa kegiatan berikut!\nI. memilah sampah organik dan anorganik di wadah yang berbeda\nII. membuat kompos dari sampah-sampah anorganik\nIII. mengubur semua sampah di halaman rumah\nIV. melaksanakan program daur ulang sampah\nV. memanfaatkan bekas galon air mineral menjadi pot tanaman\n\nKegiatan yang menunjukkan upaya tepat untuk melestarikan lingkungan dari sampah adalah ....',
    options: ['I, II, dan IV', 'I, IV, dan V', 'II, III, dan IV', 'III, IV, dan V'],
    key: 1,
    explanation:
      'Memilah sampah (I), mendaur ulang sampah (IV), dan memanfaatkan kembali galon bekas sebagai pot tanaman (V) merupakan upaya pelestarian lingkungan (3R) yang tepat.',
  },
  {
    id: 'tkad_p3_8',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Pelestarian Sumber Daya Tanah Pertanian',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Tanah merupakan sumber daya alam yang sangat penting bagi manusia. Tanah dapat dijadikan sebagai lahan pertanian, antara lain: sawah, ladang, dan kebun.\nPilihlah pernyataan yang benar tentang cara pelestarian sumber daya alam sesuai ilustrasi tersebut!\nJawablah dengan memberi tanda centang pada kotak yang tersedia sesuai pernyataan! Jawaban benar lebih dari satu.',
    options: [
      'menjaga kesuburan tanah dengan pupuk organik',
      'melakukan penggemburan tanah setelah panen',
      'selalu menggunakan pupuk kimia secara berlimpah',
    ],
    keys: [0, 1],
    explanation:
      'Menggunakan pupuk organik dan menggemburkan tanah menjaga kesuburan serta struktur tanah. Penggunaan pupuk kimia berlimpah justru merusak kesuburan tanah dan mencemari air.',
  },
  {
    id: 'tkad_p3_9',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Mengatasi Pencemaran Udara Perkotaan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Dalam beberapa tahun terakhir, kualitas udara di beberapa kota besar di Indonesia mulai menurun. Langit tampak berwarna kelabu meskipun saat cuaca cerah. Hal ini disebabkan karena banyaknya kendaraan bermotor, pembakaran sampah, dan aktivitas industri yang menghasilkan asap tebal. Akibatnya, banyak warga yang mengalami gangguan pernapasan dan udara terasa semakin panas.\nPilihlah upaya yang tepat dilakukan untuk mengatasi masalah sesuai ilustrasi tersebut!\nPilihan jawaban yang benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'menggunakan kendaraan listrik ketika bepergian',
      'menggalakkan pembuatan biopori di sekitar pemukiman warga',
      'membuat ruang terbuka hijau di tengah lahan perkotaan',
    ],
    keys: [0, 2],
    explanation:
      'Penggunaan kendaraan listrik mengurangi emisi gas buang dan ruang terbuka hijau menyerap karbon dioksida serta menurunkan suhu kota. Pembuatan biopori ditujukan untuk mencegah banjir/kekeringan air tanah.',
  },
  {
    id: 'tkad_p3_10',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Identifikasi Saluran Pernapasan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Dinda mendapat tugas memaparkan hasil pekerjaan kelompoknya. Kelompok Dinda bertugas mencari informasi proses pernapasan pada organ yang ditunjuk nomor 1-4. Organ tersebut tampak pada gambar berikut.\nHasil pekerjaaan kelompok Dinda yang tepat ditunjukkan nomor ....',
    imageUrl: '/assets/exams/p3/soal_10_pernapasan.png',
    options: ['1, 2, dan 3', '2, 3, dan 4', '1 dan 4', '2 dan 4'],
    key: 0,
    explanation:
      'Kartu 1 (laring: mengatur aliran udara ke trakea), kartu 2 (trakea: saluran dari laring ke paru-paru), dan kartu 3 (bronkus: meneruskan udara ke paru-paru) adalah benar. Kartu 4 keliru karena tempat pertukaran O2 dan CO2 adalah alveolus, bukan bronkeolus.',
  },
  {
    id: 'tkad_p3_11',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Analisis Kartu Organ Pencernaan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Murid kelas 5 sedang belajar materi pencernaan dengan permainan kartu. Setiap anak wajib mengambil 4 kartu untuk dianalisis. Tian mendapatkan kartu seperti berikut:\nTentukan benar atau salah untuk setiap pernyataan dari kartu yang diambil Tian tersebut!\nJawablah dengan memberi tanda centang pada kolom benar atau salah sesuai masing-masing pernyataan!',
    imageUrl: '/assets/exams/p3/soal_11_pencernaan_kartu.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Kartu P sesuai dan kartu Q tidak sesuai', answer: 1 },
      { text: 'Kartu P tidak sesuai dan kartu R sesuai', answer: 0 },
      { text: 'Kartu Q dan kartu S sesuai', answer: 0 },
    ],
    explanation:
      'Kartu P keliru karena enzim ptialin mengubah amilum menjadi glukosa, bukan glukosa menjadi amilum. Kartu Q (kerongkongan: gerak peristaltik), R (lambung: pepsin memecah protein menjadi pepton/asam amino), dan S (usus besar: menyerap air/garam mineral dan pembusukan) sesuai.',
  },
  {
    id: 'tkad_p3_12',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Pembuluh Darah Arteri Sistemik',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Sistem peredaran darah manusia merupakan peredaran darah ganda tertutup karena melalui pembuluh darah. Pembuluh darah pada sistem peredaran darah terdiri atas pembuluh arteri, vena, dan kapiler seperti terlihat pada gambar berikut.\nPilihlah jawaban yang benar tentang proses peredaran darah yang terjadi di bagian yang ditunjuk!\nJawablah dengan memberi tanda silang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p3/soal_12_peredaran_darah.png',
    options: [
      'mengalirkan darah kaya oksigen ke jaringan tubuh',
      'mengalirkan darah bersih dari seluruh tubuh ke jantung',
      'mengalirkan darah bersih dan sari makanan ke sel-sel tubuh',
    ],
    keys: [0, 2],
    explanation:
      'Huruf M menunjuk pembuluh nadi besar (aorta/arteri sistemik) berwarna merah yang mengalirkan darah kaya oksigen dan sari makanan dari bilik kiri ke seluruh sel/jaringan tubuh.',
  },
  {
    id: 'tkad_p3_13',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Pencegahan Gangguan Peredaran Darah',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Raihan sedang mengerjakan tugas IPAS membuat poster kesehatan. Dia kesulitan melengkapi upaya pencegahan gangguan pada peredaran darah seperti pada gambar berikut.\nUpaya apa saja yang tepat untuk mengisi tanda tanya pada poster Raihan tersebut?\nJawablah dengan memberi tanda centang pada kolom benar atau salah dari masing-masing upaya berikut!',
    imageUrl: '/assets/exams/p3/soal_13_poster_kesehatan.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'mengelola stres dan istirahat', answer: 0 },
      { text: 'mengonsumsi makanan tinggi kolesterol', answer: 1 },
      { text: 'mengurangi makanan berkadar garam tinggi', answer: 0 },
    ],
    explanation:
      'Pencegahan gangguan peredaran darah seperti hipertensi meliputi mengelola stres serta istirahat cukup dan membatasi garam berlebih, bukan mengonsumsi makanan tinggi kolesterol.',
  },
  {
    id: 'tkad_p3_14',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Identifikasi Otot Jantung dan Otot Polos',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nBagian tubuh manusia yang memiliki otot seperti gambar X dan Y secara berurutan adalah ....',
    imageUrl: '/assets/exams/p3/soal_14_otot.png',
    options: [
      'jantung dan dada',
      'usus dan jantung',
      'jantung dan lambung',
      'lambung dan kerongkongan',
    ],
    key: 2,
    explanation:
      'Gambar X memperlihatkan serabut otot lurik yang bercabang-cabang yaitu otot jantung (pada jantung). Gambar Y berbentuk gelendong berinti satu di tengah yaitu otot polos (pada lambung).',
  },
  {
    id: 'tkad_p3_15',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Perbandingan Jenis Sendi pada Rangka',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nJelaskan beberapa sendi yang ditunjuk pada gambar tersebut!\nPilihlah jawaban yang benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p3/soal_15_sendi.png',
    options: [
      'Sendi A dan sendi C tidak sejenis',
      'Sendi C sejenis dengan sendi B',
      'Sendi D bergerak lebih bebas dari sendi A',
    ],
    keys: [0, 1],
    explanation:
      'A (pangkal ibu jari = sendi pelana), B (bahu = sendi peluru), C (panggul = sendi peluru), dan D (ruas tulang belakang = sendi geser/kaku). Jadi A dan C tidak sejenis, serta C sejenis dengan B.',
  },
  {
    id: 'tkad_p3_16',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Peran Pengganti dalam Rantai Makanan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Di sawah terdapat beberapa flora dan fauna. Flora yang ada antara lain padi dan rumput, sedangkan faunanya walang sangit, tikus, burung pipit, dan ular sawah. Flora dan fauna tersebut berinteraksi membentuk beberapa rantai makanan. Keberadaan ular sawah mengalami penurunan karena banyak diburu oleh manusia.\nFauna yang bisa menggantikan peran ular sawah pada rantai makanan di ekosistem tersebut adalah ....',
    options: ['kuntul', 'kolibri', 'prenjak', 'burung hantu'],
    key: 3,
    explanation:
      'Ular sawah berperan memangsa tikus di sawah. Burung hantu juga merupakan predator tikus yang dapat menggantikan peran pengendali populasi tikus di sawah.',
  },
  {
    id: 'tkad_p3_17',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Analisis Contoh Simbiosis',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Simbiosis merupakan hubungan yang khas antara dua makhluk hidup. Contoh simbiosis di antaranya:\nI. hubungan antara bakteri rhizobium dan kacang tanah\nII. paku tanduk rusa yang melekat pada pohon inangnya\nIII. bakteri e-coli yang hidup di usus manusia\nIV. hubungan antara semut dan kutu daun\n\nPenjelasan yang tepat sesuai ilustrasi tersebut adalah ....\nPilihlah jawaban yang benar dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    options: [
      'Nomor III simbiosis parasitisme karena bakteri e-coli merugikan manusia.',
      'Tidak ada makhluk hidup yang dirugikan dari keempat contoh simbiosis tersebut.',
      'Bakteri rhizobium dan kacang tanah sama-sama mendapatkan keuntungan.',
    ],
    keys: [1, 2],
    explanation:
      'Rhizobium-kacang tanah (I), E. coli di usus besar-manusia (III), dan semut-kutu daun (IV) bersifat mutualisme; paku tanduk rusa-pohon inang (II) bersifat komensalisme. Tidak ada yang dirugikan pada keempat contoh tersebut.',
  },
  {
    id: 'tkad_p3_18',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Adaptasi Tumbuhan Lingkungan Kering',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Haidar memiliki beberapa kartu kelompok tumbuhan berdasarkan adaptasi dengan lingkungannya. Kartu tersebut dikelompokan seperti gambar berikut.\nKelompok tumbuhan yang memiliki kesamaan adaptasi terhadap lingkungan kering ditunjukkan nomor ....',
    imageUrl: '/assets/exams/p3/soal_18_adaptasi_tumbuhan.png',
    options: ['I', 'II', 'III', 'IV'],
    key: 2,
    explanation:
      'Kelompok III berisi kaktus, lidah buaya, dan lidah mertua (tumbuhan xerofit) yang memiliki daun/batang berdaging tebal untuk menyimpan air dan mengurangi penguapan di lingkungan kering.',
  },
  {
    id: 'tkad_p3_19',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Pasangan Adaptasi Makhluk Hidup',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Salah satu ciri makhluk hidup adalah mampu menyesuaikan diri dengan lingkungannya. Setiap jenis makhluk hidup memiliki cara-cara adaptasi yang berbeda terhadap lingkungannya. Berikut gambar beberapa jenis makhluk hidup dengan adaptasinya.\nPasangan yang tepat antara makhluk hidup dengan cara adaptasinya berdasar gambar tersebut adalah ....',
    imageUrl: '/assets/exams/p3/soal_19_adaptasi_kartu.png',
    options: [
      'I-T, II-U, III-R, IV-S',
      'I-S, II-U, III-R, IV-T',
      'I-S, II-R, III-U, IV-T',
      'I-T, II-R, III-U, IV-S',
    ],
    key: 1,
    explanation:
      'I (bunga mawar) memiliki duri tajam (S), II (lebah/tawon) memiliki sengat (U), III (kerbau) memiliki tanduk (R), dan IV (bambu) memiliki gelugut/bulu gatal (T).',
  },
  {
    id: 'tkad_p3_20',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Peristiwa Membeku dan Melepas Kalor',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Hari Minggu, Balan mempersiapkan jajanan untuk acara market day di sekolah esok harinya. Persiapannya dapat dilihat pada gambar berikut.\nPerubahan wujud pada kegiatan Balan disertai dengan adanya pelepasan panas.\nPeristiwa perubahan wujud yang memiliki kesamaan seperti kegiatan Balan adalah ....',
    imageUrl: '/assets/exams/p3/soal_20_es_balan.png',
    options: [
      'keringnya pakaian saat dijemur',
      'terjadinya embun saat di pagi hari',
      'es kering berubah menjadi gas',
      'cokelat batangan yang meleleh di tangan',
    ],
    key: 1,
    explanation:
      'Membekukan jus menjadi es lilin melepas panas ke lingkungan, sama seperti terjadinya pengembunan pada pagi hari (uap air melepas panas menjadi titik air). Pilihan A, C, dan D ketiganya menyerap panas.',
  },
  {
    id: 'tkad_p3_21',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Bagan Perubahan Wujud Gas-Padat-Cair',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perubahan wujud dapat digambarkan dengan bagan hubungan zat padat, cair, dan gas sebagai berikut.\nBerilah tanda centang di kolom benar atau salah sesuai pernyataan dan gambar tersebut!',
    imageUrl: '/assets/exams/p3/soal_21_wujud_zat.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Nomor 2 menunjukkan proses pengembunan.', answer: 0 },
      { text: 'Perubahan wujud pada nomor 6 adalah mengkristal.', answer: 0 },
      { text: 'Proses nomor 1 dan 3 terjadi pelepasan kalor.', answer: 1 },
    ],
    explanation:
      'Panah 2 (gas -> cair) adalah mengembun (Benar). Panah 6 (gas -> padat) adalah mengkristal/deposisi (Benar). Panah 1 (cair -> gas = menguap) membutuhkan kalor, sedangkan panah 3 (cair -> padat = membeku) melepas kalor, sehingga pernyataan ketiga Salah.',
  },
  {
    id: 'tkad_p3_22',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Pemanfaatan Energi Alternatif Biogas',
    cognitive: 'C2 (Memahami)',
    question:
      'Pak Ahmad sedang menjelaskan materi pembelajaran kelas VI seperti gambar berikut.\nEnergi alternatif yang dimanfaatkan sesuai penjelasan tersebut adalah ....',
    imageUrl: '/assets/exams/p3/soal_22_biogas.png',
    options: ['bioethanol', 'biodiesel', 'biosolar', 'biogas'],
    key: 3,
    explanation:
      'Kotoran ternak sapi (bahan organik) difermentasi dalam tangki digester untuk menghasilkan gas metana sebagai bahan bakar kompor gas yang disebut biogas.',
  },
  {
    id: 'tkad_p3_23',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Perubahan Energi Alat Rumah Tangga',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan beberapa gambar alat elektronik berikut!\nTentukan benar atau salah untuk setiap pernyataan terkait dengan peralatan pada gambar tersebut! Jawablah dengan memberi tanda centang di kolom benar atau salah!',
    imageUrl: '/assets/exams/p3/soal_23_alat_elektronik.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'A dan E mengubah energi listrik menjadi energi panas', answer: 1 },
      { text: 'B, D, dan F menghasilkan energi cahaya', answer: 0 },
      { text: 'C dan E menghasilkan energi gerak', answer: 0 },
    ],
    explanation:
      'A (lem tembak -> panas), B (thermogun -> layar cahaya), C (jam tangan -> gerak jarum), D (lampu -> cahaya), E (bor listrik -> gerak), dan F (timbangan digital -> layar LED cahaya). Maka pernyataan 1 Salah dan pernyataan 2 serta 3 Benar.',
  },
  {
    id: 'tkad_p3_24',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Gaya Magnetik dan Listrik pada Alat Berat',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Alat berat sering ditemukan di tempat pengelolaan sampah. Salah satunya ditunjukan pada gambar berikut.\nJenis gaya yang paling berperan pada alat berat seperti pada gambar ketika mengangkat logam adalah ....',
    imageUrl: '/assets/exams/p3/soal_24_magnet_derek.png',
    options: [
      'gravitasi dan listrik',
      'listrik dan pegas',
      'magnet dan listrik',
      'gesek dan gravitasi',
    ],
    key: 2,
    explanation:
      'Derek pengangkat besi rongsokan menggunakan elektromagnet (magnet yang dialiri arus listrik) untuk menarik dan melepas logam.',
  },
  {
    id: 'tkad_p3_25',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Pengaruh Gaya Terhadap Benda',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Edo membuat mainan perahu dari kertas. Kemudian, ia meletakannya pada genangan air seperti gambar berikut.\nPilihlah jawaban yang benar tentang aktivitas Edo tersebut terhadap pengaruh gaya!\nJawablah dengan memberi tanda centang pada kotak yang tersedia! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p3/soal_25_perahu_edo.png',
    options: [
      'Melipat kertas menjadi perahu kertas — mengubah bentuk benda',
      'Meletakkan perahu kertas di genangan air hujan — mengubah arah gerak benda',
      'Perahu kertas terhalang ranting pohon sehingga tidak bisa melaju — menghentikan gerak benda',
    ],
    keys: [0, 2],
    explanation:
      'Melipat kertas mengubah bentuk kertas menjadi perahu (Benar) dan tertahannya perahu oleh ranting menghentikan gerak benda (Benar). Meletakkan perahu di air bukan menunjukkan pengubahan arah gerak.',
  },
  {
    id: 'tkad_p3_26',
    chapterId: 'eval_p3',
    type: 'kategori',
    indicator: 'Ukuran Membran dan Tinggi Rendah Bunyi',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nKetipung merupakan salah satu alat musik tradisional. Alat musik ini dimainkan dengan cara dipukul. Setiap ketipung menghasilkan bunyi yang berbeda-beda.\nBerilah tanda centang pada kolom benar atau salah tentang pernyataan berikut sesuai gambar!',
    imageUrl: '/assets/exams/p3/soal_26_ketipung.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Ketipung besar menghasilkan bunyi yang lebih tinggi dari ketipung kecil.',
        answer: 1,
      },
      {
        text: 'Ketipung besar menghasilkan bunyi yang lebih rendah karena membran yang lebih besar.',
        answer: 0,
      },
      {
        text: 'Ketipung kecil menghasilkan bunyi yang lebih tinggi karena ukuran membran kecil.',
        answer: 0,
      },
    ],
    explanation:
      'Semakin lebar/besar membran ketipung, getaran frekuensinya makin rendah sehingga bunyi lebih rendah. Membran kecil bergetar lebih cepat sehingga bunyi lebih tinggi.',
  },
  {
    id: 'tkad_p3_27',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Sifat Cahaya Pembiasan dan Tembus Benda Bening',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Mita meletakan plastik berisi air di kertas yang ada tulisan. Hasilnya, tulisan terlihat lebih besar seperti gambar berikut!\nSifat cahaya yang menjadikan tulisan tampak lebih besar dan terlihat oleh mata pada percobaan tersebut adalah ....',
    imageUrl: '/assets/exams/p3/soal_27_plastik_air.png',
    options: [
      'pembiasan dan cahaya dapat diuraikan',
      'penguraian dan cahaya merambat lurus',
      'pembiasan dan menembus benda bening',
      'penguraian dan menembus benda bening',
    ],
    key: 2,
    explanation:
      'Plastik bening dan air jernih memungkinkan cahaya menembus benda bening, dan permukaan cembung air membiaskan cahaya sehingga tulisan terlihat diperbesar.',
  },
  {
    id: 'tkad_p3_28',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Urutan Orbit Planet Tata Surya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Setiap planet beredar melalui orbitnya masing-masing seperti pada gambar berikut.\nPlanet yang berada pada garis orbit P dan Q secara berurutan adalah ....',
    imageUrl: '/assets/exams/p3/soal_28_tata_surya.png',
    options: [
      'Bumi dan Neptunus',
      'Mars dan Saturnus',
      'Venus dan Jupiter',
      'Mars dan Jupiter',
    ],
    key: 3,
    explanation:
      'Menghitung lintasan orbit dari Matahari di pusat: lintasan P berada di urutan ke-4 tepat di dalam sabuk asteroid (Mars), dan Q berada di urutan ke-5 tepat di luar sabuk asteroid (Jupiter).',
  },
  {
    id: 'tkad_p3_29',
    chapterId: 'eval_p3',
    type: 'mcma',
    indicator: 'Verifikasi Poster Rotasi dan Revolusi Bumi',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Sita mendapat tugas membuat poster dan hasilnya terlihat seperti pada gambar berikut.\nManakah penjelasan poster Sita yang benar?\nPilih semua jawaban yang benar! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/p3/soal_29_poster_bumi.png',
    options: [
      'Akibat rotasi bumi pada nomor 1',
      'Akibat rotasi bumi pada nomor 2',
      'Akibat revolusi bumi pada nomor 3',
    ],
    keys: [1, 2],
    explanation:
      'Terjadinya siang dan malam (Akibat Rotasi nomor 2) dan terlihatnya rasi bintang yang berbeda (Akibat Revolusi nomor 3) adalah benar. Perbedaan musim adalah akibat revolusi, bukan rotasi.',
  },
  {
    id: 'tkad_p3_30',
    chapterId: 'eval_p3',
    type: 'pg',
    indicator: 'Posisi Gerhana Matahari Cincin/Total',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Gerhana terjadi ketika posisi matahari, bumi, dan bulan berada dalam satu garis lurus seperti gambar berikut!\nPeristiwa yang ditunjukkan gambar tersebut adalah ....',
    imageUrl: '/assets/exams/p3/soal_30_gerhana.png',
    options: [
      'gerhana bulan total',
      'gerhana matahari total',
      'gerhana bulan sebagian',
      'gerhana matahari cincin',
    ],
    key: 1,
    explanation:
      'Bulan berada di antara matahari dan bumi dan ujung bayangan inti (umbra) bulan mencapai permukaan bumi sehingga di wilayah tersebut terjadi gerhana matahari total.',
  },
];

// =====================================================================
// TKAD IPAS PROVINSI (PAKET 3) — NASKAH SOAL TKAD IPAS 2026 (30 SOAL)
// =====================================================================
export const tkadProvQuestions: QuizQuestion[] = [
  {
    id: 'tkad_prov_1',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Fungsi Indera Pembau',
    cognitive: 'C2 (Memahami)',
    question:
      'Andi belajar membuat rangkaian listrik paralel. Seperti tampak pada gambar berikut!\nSaat merangkai percobaan, Andi harus berhati-hati dalam membedakan warna kabel. Apabila terjadi kesalahan saat merangkai, akan terjadi arus pendek dan menimbulkan aroma menyengat. Indra yang peka terhadap rangsang aroma tersebut adalah ....',
    imageUrl: '/assets/exams/prov/soal_01_rangkaian.png',
    options: ['telinga', 'hidung', 'mata', 'kulit'],
    key: 1,
    explanation:
      'Indra yang berfungsi menerima rangsangan bau atau aroma (seperti bau kabel terbakar akibat arus pendek) adalah hidung.',
  },
  {
    id: 'tkad_prov_2',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Fungsi Koklea pada Telinga',
    cognitive: 'C2 (Memahami)',
    question:
      'Telinga merupakan satu dari kelima pancaindra yang dimiliki manusia. Telinga terdiri dari telinga luar, tengah, dan dalam yang memiliki fungsi masing-masing. Struktur telinga tampak seperti pada gambar berikut!\nFungsi bagian telinga yang ditunjuk huruf X adalah ....',
    imageUrl: '/assets/exams/prov/soal_02_telinga.png',
    options: [
      'mengubah gelombang suara menjadi sinyal listrik',
      'menjaga tubuh tetap seimbang saat bergerak',
      'meneruskan getaran ke tulang pendengaran',
      'melindungi telinga dari debu dan kotoran',
    ],
    key: 0,
    explanation:
      'Huruf X menunjuk pada koklea (rumah siput) di telinga dalam yang berfungsi mengubah getaran/gelombang suara menjadi sinyal listrik untuk dikirim ke otak.',
  },
  {
    id: 'tkad_prov_3',
    chapterId: 'eval_prov',
    type: 'mcma',
    indicator: 'Fungsi Lensa Mata dan Otot Siliaris',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan kartu berikut!\nManakah pernyataan-pernyataan berikut yang benar?\nPilih semua jawaban yang benar! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/prov/soal_03_mata_kartu.png',
    options: [
      'Penjelasan pada kartu nomor 2 salah karena merupakan fungsi sklera.',
      'Penjelasan pada kartu nomor 2 sudah tepat karena sudah sesuai dengan fungsi otot siliaris.',
      'Penjelasan pada kartu nomor 1 sudah tepat karena sudah sesuai dengan fungsi lensa mata.',
    ],
    keys: [1, 2],
    explanation:
      'Kartu 1 menunjuk lensa mata yang memfokuskan bayangan tepat di retina (Benar). Kartu 2 menunjuk otot siliaris yang mengatur kecembungan lensa saat beradaptasi fokus dekat ke jauh (Benar).',
  },
  {
    id: 'tkad_prov_4',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Menjaga Kesehatan Penglihatan (Tes Snellen)',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan kartu berikut!\nBagaimana upaya yang dapat dilakukan agar kita tetap dapat lolos tes tersebut (kondisi mata kategori normal)?',
    imageUrl: '/assets/exams/prov/soal_04_snellen.png',
    options: [
      'Membaca buku dengan posisi telentang.',
      'Menggunakan kacamata dengan lensa positif.',
      'Mencukupi kebutuhan vitamin A melalui makanan.',
      'Menggunakan lampu berwarna biru saat membaca.',
    ],
    key: 2,
    explanation:
      'Menjaga kesehatan mata agar penglihatan tetap normal dilakukan dengan mencukupi asupan vitamin A dan menghindari kebiasaan membaca dengan posisi tidur atau pencahayaan redup.',
  },
  {
    id: 'tkad_prov_5',
    chapterId: 'eval_prov',
    type: 'kategori',
    indicator: 'Daur Hidup Metamorfosis Serangga',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nBerdasarkan daur hidup dari beberapa hewan tersebut, tentukan benar atau salah untuk setiap pernyataan berikut!',
    imageUrl: '/assets/exams/prov/soal_05_serangga.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Hewan yang ditunjuk huruf Q dan S mengalami tahapan metamorfosis tidak sempurna.',
        answer: 1,
      },
      {
        text: 'Hewan yang mengalami metamorfosis sempurna ditunjukkan huruf P dan Q.',
        answer: 0,
      },
      {
        text: 'Hewan yang mengalami metamorfosis tidak sempurna adalah huruf R dan S.',
        answer: 0,
      },
    ],
    explanation:
      'P (nyamuk) dan Q (lebah) mengalami metamorfosis sempurna (telur-larva-pupa-imago). R (laron/rayap) dan S (jangkrik) mengalami metamorfosis tidak sempurna (telur-nimfa-imago).',
  },
  {
    id: 'tkad_prov_6',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Tahap Pupa pada Metamorfosis Hewan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut!\nPernyataan yang benar tentang tahap metamorfosis beberapa hewan seperti pada gambar adalah ....',
    imageUrl: '/assets/exams/prov/soal_06_metamorfosis.png',
    options: [
      'Hewan P tidak mengalami tahap pupa, hewan Q dan R mengalami tahap pupa',
      'Hewan P dan Q tidak mengalami tahap pupa, hewan R mengalami tahap pupa',
      'Hewan P dan Q mengalami tahap pupa, hewan R tidak mengalami tahap pupa',
      'Hewan P mengalami tahap pupa, hewan Q dan R tidak mengalami tahap pupa',
    ],
    key: 1,
    explanation:
      'P (kecoak) dan Q (kutu daun/wereng) bermetamorfosis tidak sempurna (tidak melewati tahap pupa), sedangkan R (ngengat) bermetamorfosis sempurna (melewati tahap pupa).',
  },
  {
    id: 'tkad_prov_7',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Bahan Baku Sumber Daya Alam Gerabah',
    cognitive: 'C1 (Mengingat)',
    question:
      'Perhatikan gambar berikut!\nKasongan merupakan sentra kerajinan gerabah yang paling terkenal di Bangunjiwo, dan juga menjadi aset berharga di Yogyakarta. Sumber daya alam yang digunakan sebagai bahan baku untuk membuat peralatan seperti tampak pada gambar tersebut adalah ....',
    imageUrl: '/assets/exams/prov/soal_07_gerabah.png',
    options: ['pasir', 'batu kali', 'tanah liat', 'batu kapur'],
    key: 2,
    explanation:
      'Kerajinan gerabah seperti kuali dan kendil dibuat dari bahan baku sumber daya alam berupa tanah liat (lempung).',
  },
  {
    id: 'tkad_prov_8',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Kesesuaian Sumber Daya Alam dan Manfaatnya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan tabel berikut!\nPasangan yang tepat antara sumber daya alam dan manfaatnya ditunjukkan oleh nomor ....',
    imageUrl: '/assets/exams/prov/soal_08_tabel_sda.png',
    options: ['1', '2', '3', '4'],
    key: 2,
    explanation:
      'Nomor 3 (kambing/domba) tepat dimanfaatkan sebagai sumber bahan pangan (daging/susu), bahan baku industri (kulit), dan bahan sandang (bulu/wol). Nomor 1 (kelapa), 2 (jahe/kunyit), dan 4 (kalkun) menyertakan pasangan manfaat yang tidak tepat.',
  },
  {
    id: 'tkad_prov_9',
    chapterId: 'eval_prov',
    type: 'kategori',
    indicator: 'Pemulihan Kerusakan Lahan Pertambangan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan kegiatan seperti gambar berikut!\nPemerintah maupun masyarakat dapat melakukan upaya untuk mengatasi kerusakan akibat kegiatan tersebut.\nTentukan benar atau salah untuk setiap pernyataan berikut berdasar kondisi seperti pada gambar tersebut!',
    imageUrl: '/assets/exams/prov/soal_09_tambang.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'menggali dasar sungai lebih dalam lagi', answer: 1 },
      { text: 'melakukan program reklamasi lahan penambangan', answer: 0 },
      { text: 'menerapkan ekowisata daripada penambangan ilegal', answer: 0 },
    ],
    explanation:
      'Kerusakan akibat penambangan batu/pasir terbuka diatasi dengan reklamasi lahan bekas tambang dan beralih ke ekowisata (Benar), bukan menggali dasar sungai lebih dalam yang memperparah longsor (Salah).',
  },
  {
    id: 'tkad_prov_10',
    chapterId: 'eval_prov',
    type: 'mcma',
    indicator: 'Fungsi Organ Pernapasan pada Kartu',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Siswa kelas VI SD Tunas Sejahtera sedang mempelajari organ pernapasan pada manusia. Guru menjelaskan materi tersebut dengan menggunakan kartu seperti terlihat pada gambar.\nPilihlah proses pernapasan yang terjadi dari setiap organ pernapasan yang ditunjukkan pada kartu bergambar tersebut. Pilihlah semua jawaban yang benar! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/prov/soal_10_kartu_napas.png',
    options: [
      'pengikatan oksigen oleh hemoglobin darah terjadi pada kartu 1',
      'penyaringan partikel padat dari udara pernapasan terjadi pada kartu 2',
      'penyaluran udara menuju ke paru-paru kanan dan kiri terjadi pada kartu 3',
    ],
    keys: [0, 1],
    explanation:
      'Kartu 1 adalah alveolus (pengikatan O2 oleh hemoglobin darah), kartu 2 adalah rongga hidung (penyaringan debu/partikel padat oleh rambut hidung), sedangkan kartu 3 adalah paru-paru/alveolus secara keseluruhan (penyaluran ke paru kanan-kiri merupakan peran bronkus).',
  },
  {
    id: 'tkad_prov_11',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Analisis Kesalahan Kartu Pencegahan Gangguan Pencernaan',
    cognitive: 'C5 (Mengevaluasi)',
    question:
      'Pak Nawan membuat beberapa kartu upaya menjaga kesehatan organ tubuh. Selanjutnya, kartu tersebut dibagikan kepada murid di kelas. Kartu tampak seperti gambar berikut.\nTerdapat beberapa kesalahan dari kartu (a), (b), dan (c) tersebut. Murid diminta untuk memberi tanggapan seperti pada tabel.\nMurid yang memberi keterangan dengan tepat berdasarkan tabel tersebut adalah ....',
    imageUrl: '/assets/exams/prov/soal_11_kartu_cerna.png',
    options: [
      'Abi dan Hara',
      'Abi dan Adzka',
      'Hara dan Arka',
      'Adzka dan Arka',
    ],
    key: 3,
    explanation:
      'Abi keliru menyebut "18 gelas" (seharusnya 8 gelas, bukan 8 liter); Hara keliru menyarankan "mengandung antibiotik" (seharusnya probiotik). Adzka tepat memperbaiki "pedas dan asam" pada kartu (b) nomor (1), dan Arka tepat memperbaiki "soda dan kafein" pada kartu (c) nomor (3).',
  },
  {
    id: 'tkad_prov_12',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Bagian Jantung dan Pembuluh Darah Kaya Oksigen',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar sistem peredaran darah berikut!\nDarah yang mengandung oksigen (O2) sangat penting untuk metabolisme sel, menghasilkan energi, mendukung sistem kekebalan tubuh, dan memperbaiki sel-sel yang rusak. Tanpa oksigen (O2), organ tubuh tidak dapat berfungsi dengan normal.\nBagian yang memiliki sifat darah seperti uraian tersebut ditunjukkan nomor ....',
    imageUrl: '/assets/exams/prov/soal_12_peredaran_darah.png',
    options: ['(I) dan (II)', '(I) dan (III)', '(II) dan (IV)', '(III) dan (IV)'],
    key: 0,
    explanation:
      'Nomor (I) adalah bilik kiri jantung dan (II) adalah aorta yang mengalirkan darah kaya O2 menuju seluruh tubuh, sedangkan (III) dan (IV) membawa darah miskin O2 (kaya CO2).',
  },
  {
    id: 'tkad_prov_13',
    chapterId: 'eval_prov',
    type: 'kategori',
    indicator: 'Pencegahan Penyakit Jantung Koroner',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Pak Budi (50 tahun) sering mengeluhkan rasa nyeri dada sebelah kiri yang menjalar ke lengan kiri dan leher, mual, pusing dan sesak napas saat beraktivitas ringan, serta sering mengalami keringat dingin meskipun berada di ruangan sejuk.\nTentukan benar atau salah pernyataan tentang upaya pencegahan dan penanganan gaya hidup yang benar berdasar kondisi pak Budi tersebut!',
    imageUrl: '/assets/exams/prov/soal_13_nyeri_dada.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'mengurangi waktu tidur untuk meningkatkan produktivitas harian', answer: 1 },
      {
        text: 'melakukan olahraga seperti jalan cepat atau bersepeda secara teratur',
        answer: 0,
      },
      {
        text: 'mengonsumsi makanan bergizi seimbang, tinggi serat, dan rendah garam',
        answer: 0,
      },
    ],
    explanation:
      'Gejala Pak Budi mengarah pada gangguan jantung koroner. Penanganannya meliputi olahraga aerobik ringan teratur dan pola makan bergizi rendah garam/lemak jenuh (Benar), bukan mengurangi jam tidur (Salah).',
  },
  {
    id: 'tkad_prov_14',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Ciri dan Letak Otot Polos',
    cognitive: 'C2 (Memahami)',
    question:
      'Bagian organ tubuh manusia ada yang tersusun dari otot dengan ciri-ciri selnya bercabang, inti sel di bagian tepinya, kerjanya tidak sadar.\nBagian tubuh yang memiliki otot dengan ciri-ciri tersebut adalah ....',
    options: ['lambung', 'difragma', 'jantung', 'paru-paru'],
    key: 2,
    explanation:
      'Satu-satunya otot dengan sel bercabang dan bekerja di luar kesadaran (involunter) adalah otot jantung yang terletak di jantung.',
  },
  {
    id: 'tkad_prov_15',
    chapterId: 'eval_prov',
    type: 'mcma',
    indicator: 'Jenis dan Arah Gerak Sendi pada Rangka',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut!\nTentukan jenis dan arah gerak sendi yang ditunjukkan oleh gambar tersebut! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/prov/soal_15_sendi.png',
    options: [
      'Bagian K dan L sendi putar, bergerak memutar',
      'Bagian L dan M sendi peluru, bergerak ke segala arah',
      'Bagian N dan O sendi engsel, bergerak satu arah',
    ],
    keys: [1, 2],
    explanation:
      'L (bahu) dan M (panggul) merupakan sendi peluru yang bergerak ke segala arah. N (ruas jari) dan O (lutut) merupakan sendi engsel yang bergerak satu arah. K (leher) adalah sendi putar, namun L bukan sendi putar.',
  },
  {
    id: 'tkad_prov_16',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Rantai Makanan Ekosistem Sungai',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Dito mengamati beberapa makhluk hidup yang terdapat di sungai seperti pada gambar berikut:\nMakhluk hidup tersebut berinteraksi membentuk rantai makanan. Setiap makhluk hidup memiliki peran masing-masing dalam rantai makanan tersebut.\nRantai makanan yang terbentuk dalam ekosistem tersebut adalah ....',
    imageUrl: '/assets/exams/prov/soal_16_ekosistem_sungai.png',
    options: [
      '(1) → (2) → (3) → (4)',
      '(1) → (2) → (5) → (6)',
      '(1) → (3) → (4) → (5)',
      '(1) → (5) → (4) → (6)',
    ],
    key: 1,
    explanation:
      '(1) tumbuhan air (produsen) -> (2) ikan kecil/wader (konsumen I) -> (5) ikan gabus (konsumen II) -> (6) burung bangau pemakan ikan (konsumen III).',
  },
  {
    id: 'tkad_prov_17',
    chapterId: 'eval_prov',
    type: 'kategori',
    indicator: 'Identifikasi Bentuk Interaksi Simbiosis',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan beberapa gambar interaksi makhluk hidup berikut!\nBerdasarkan gambar ketiga contoh simbiosis tersebut, tentukan benar atau salah untuk setiap pernyataan berikut!',
    imageUrl: '/assets/exams/prov/soal_17_simbiosis.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'K mutualisme, burung memakan biji benalu dan benalu dibantu penyebarannya.',
        answer: 0,
      },
      {
        text: 'L komensalisme, anggrek mendapat tempat hidup dan mudah mendapat cahaya matahari dan pohon inang tidak mendapat keuntungan maupun kerugian.',
        answer: 0,
      },
      {
        text: 'M komensalisme, Raflesia mendapat tempat hidup dan pohon inang tidak mendapat keuntungan maupun kerugian',
        answer: 1,
      },
    ],
    explanation:
      'K (burung dan benalu) = mutualisme (Benar). L (anggrek dan pohon) = komensalisme (Benar). M (Rafflesia pada inang) merupakan parasitisme karena mengambil nutrisi dari inang, bukan komensalisme (Salah).',
  },
  {
    id: 'tkad_prov_18',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Adaptasi Kamuflase pada Hewan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar beberapa hewan berikut!\nHewan yang memiliki kesamaan cara adaptasi dalam melindungi diri dari pemangsa dengan hewan bertanda P ditunjukkan nomor ....',
    imageUrl: '/assets/exams/prov/soal_18_adaptasi_hewan.png',
    options: ['I dan II', 'I dan III', 'II dan III', 'II dan IV'],
    key: 3,
    explanation:
      'Hewan P (belalang daun) berkamuflase/menyamarkan warna dan bentuknya menyerupai lingkungan. Kesamaan cara adaptasi ini dimiliki II (gurita meniru dasar laut) dan IV (bunglon melakukan mimikri warna).',
  },
  {
    id: 'tkad_prov_19',
    chapterId: 'eval_prov',
    type: 'mcma',
    indicator: 'Cara Adaptasi Khusus Hewan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Hewan melakukan adaptasi untuk bertahan hidup, mencari makan dan melindungi diri. Beberapa contoh hewan tersebut seperti gambar berikut.\nTentukan pernyataan yang benar tentang adaptasi hewan pada gambar tersebut! Jawaban benar lebih dari satu.',
    imageUrl: '/assets/exams/prov/soal_19_kartu_hewan.png',
    options: [
      'hewan seperti gambar 1 memiliki kemampuan autotomi untuk mengelabui musuh.',
      'hewan seperti gambar 2 memiliki bulu yang lebat untuk menjaga suhu tubuh.',
      'hewan seperti gambar 3 memiliki kaki berselaput dan kuat untuk berenang.',
    ],
    keys: [1, 2],
    explanation:
      'Gambar 1 (bunglon) melindungi diri dengan mengubah warna (mimikri), bukan autotomi. Gambar 2 (penguin) berbulu rapat dan tebal menahan dingin (Benar), dan gambar 3 (katak) berkaki belakang panjang berselaput untuk berenang dan melompat (Benar).',
  },
  {
    id: 'tkad_prov_20',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Analisis Tabel Perubahan Wujud Benda',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar dan tabel berikut!\nPenjelasan yang tepat berdasarkan gambar dan tabel pengamatan tersebut adalah ....',
    imageUrl: '/assets/exams/prov/soal_20_tabel_wujud.png',
    options: [
      'gambar (1) dan (4) menunjukkan peristiwa penguapan, yaitu perubahan wujud dari cair menjadi gas.',
      'gambar (1) dan (3) menunjukkan peristiwa mencair, yaitu perubahan wujud dari padat menjadi cair.',
      'gambar (2) dan (3) menunjukkan peristiwa mencair, yaitu perubahan wujud dari padat menjadi cair.',
      'gambar (2) dan (4) menunjukkan peristiwa penyubliman, yaitu perubahan wujud dari padat menjadi gas.',
    ],
    key: 2,
    explanation:
      'Pada tabel, gambar (2) cokelat/malam padat dipanaskan menjadi cair dan (3) es padat dibiarkan di udara terbuka menjadi cair; keduanya menunjukkan peristiwa mencair (padat -> cair).',
  },
  {
    id: 'tkad_prov_21',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Melengkapi Bagan Perubahan Wujud',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Siti mengerjakan soal sebagai berikut.\nJawaban Siti yang tepat adalah ....',
    imageUrl: '/assets/exams/prov/soal_21_bagan_wujud.png',
    options: [
      '(iii), (iv) dan (v)',
      '(iii), (ii), dan (i)',
      '(ii), (iii), dan (i)',
      '(i), (iv), dan (vi)',
    ],
    key: 1,
    explanation:
      'Panah K (Cair -> Padat) = (iii) membeku; panah L (Padat -> Cair) = (ii) mencair; panah M (Cair -> Gas) = (i) menguap. Urutan K, L, M yang tepat adalah (iii), (ii), dan (i).',
  },
  {
    id: 'tkad_prov_22',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Perancangan Pembangkit Listrik Energi Air',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut.\nPak Edo bekerja sebagai insinyur sipil. Ia bertugas untuk merancang pemanfaatan sumber energi alternatif sesuai dengan kondisi desa pada gambar.\nPemanfaatan energi alternatif yang sesuai dengan kondisi desa adalah ....',
    imageUrl: '/assets/exams/prov/soal_22_sungai_plta.png',
    options: [
      'memanfaatkan panas bumi untuk menggerakkan generator yang menghasilkan listrik',
      'memasang genset berbahan bakar bensin di setiap rumah untuk menghasilkan listrik',
      'memasang sel surya di atap rumah warga untuk mengubah panas matahari menjadi listrik',
      'memanfaatkan aliran air untuk memutar turbin yang terhubung dengan generator listrik.',
    ],
    key: 3,
    explanation:
      'Keterangan gambar menunjukkan sungai di lembah beraliran deras dan stabil sepanjang tahun sedangkan sinar matahari terhalang pegunungan, sehingga sumber energi yang paling tepat adalah aliran air untuk memutar turbin (PLTA/mikrohidro).',
  },
  {
    id: 'tkad_prov_23',
    chapterId: 'eval_prov',
    type: 'kategori',
    indicator: 'Perubahan Energi Alat Elektronik Sehari-hari',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan beberapa alat elektronik yang sering digunakan manusia seperti pada gambar berikut:\nBerdasarkan perubahan bentuk energi yang terjadi saat alat tersebut digunakan, tentukan benar atau salah untuk setiap pernyataan berikut!',
    imageUrl: '/assets/exams/prov/soal_23_alat_elektronik.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'gambar (I) mengalami perubahan energi listrik menjadi panas',
        answer: 0,
      },
      {
        text: 'perubahan energi pada alat no (II) dan (III) dari energi listrik menjadi gerak',
        answer: 1,
      },
      {
        text: 'perubahan energi (I) dan (III) mengubah energi listrik menjadi panas',
        answer: 0,
      },
    ],
    explanation:
      'Alat (I) solder listrik mengubah listrik menjadi panas (Benar), alat (II) kipas angin genggam mengubah listrik menjadi gerak, sedangkan alat (III) dispenser air mengubah listrik menjadi panas (pemanas air). Jadi pernyataan 1 dan 3 Benar, pernyataan 2 Salah.',
  },
  {
    id: 'tkad_prov_24',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Tarikan dan Dorongan dalam Kehidupan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Beberapa siswa sedang berdiskusi materi gaya. Gaya merupakan tarikan dan dorongan. Berikut adalah hasil diskusi siswa yang mengelompokkan tarikan dan dorongan dalam gaya.\nPasangan yang tepat antara kegiatan dan jenis gaya ditunjukkan oleh nomor ....',
    imageUrl: '/assets/exams/prov/soal_24_gaya_tabel.png',
    options: ['1 dan 2', '1 dan 3', '2 dan 3', '3 dan 4'],
    key: 2,
    explanation:
      'Kegiatan 2 (memalu paku -> dorongan) dan kegiatan 3 (memancing ikan -> tarikan) berpasangan dengan benar. Kegiatan 1 tidak menampilkan gambar kegiatan dan kegiatan 4 (menarik koper) keliru disebut dorongan.',
  },
  {
    id: 'tkad_prov_25',
    chapterId: 'eval_prov',
    type: 'mcma',
    indicator: 'Pengaruh Gaya dalam Permainan Kasti',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Siswa kelas VI sedang bermain kasti. Bintang melempar bola ke Toni, kemudian Toni memukul bola tersebut. Bola melambung dan ditangkap oleh Ilham. Kemudian Ilham melempar bola dan tepat mengenai badan Bintang.\nTentukan pengaruh gaya terhadap benda dari peristiwa tersebut! Pilih semua jawaban yang benar! Jawaban benar lebih dari satu.',
    options: [
      'Bintang mengubah bentuk benda secara permanen',
      'Toni mengubah arah gerak benda',
      'Ilham membuat benda bergerak menjadi diam dan sebaliknya',
    ],
    keys: [1, 2],
    explanation:
      'Toni memukul bola yang dilempar sehingga bola berbalik arah (mengubah arah gerak benda), dan Ilham menangkap bola yang melaju lalu melemparnya kembali (benda bergerak menjadi diam dan sebaliknya).',
  },
  {
    id: 'tkad_prov_26',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Perbandingan Tinggi Nada Bilah Alat Musik',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar alat musik berikut!\nAndra memainkan alat musik seperti gambar. Ia membunyikan setiap bilah secara bergantian dengan alat dan cara memukul yang sama.\nPernyataan yang benar tentang bunyi yang dihasilkan adalah ....',
    imageUrl: '/assets/exams/prov/soal_26_kolintang.png',
    options: [
      'bunyi yang dihasilkan bilah B lebih tinggi daripada bilah A dan E',
      'bunyi yang dihasilkan bilah E lebih tinggi daripada bilah A dan C',
      'bunyi yang dihasilkan bilah A lebih rendah daripada bilah B dan D',
      'bunyi yang dihasilkan bilah C lebih rendah daripada bilah A dan B',
    ],
    key: 3,
    explanation:
      'Ukuran bilah dari A ke E semakin panjang. Semakin panjang bilah, nada yang dihasilkan semakin rendah; maka bilah C lebih rendah daripada bilah A dan B yang lebih pendek.',
  },
  {
    id: 'tkad_prov_27',
    chapterId: 'eval_prov',
    type: 'kategori',
    indicator: 'Sifat Cahaya pada Percobaan Prisma',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Archio melakukan percobaan dispersi cahaya seperti tampak pada gambar.\nBerdasarkan sifat cahaya, tentukan benar atau salah untuk setiap pernyataan berikut!',
    imageUrl: '/assets/exams/prov/soal_27_prisma.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Cahaya masuk merambat lurus dan menembus benda bening', answer: 0 },
      { text: 'Cahaya menembus benda bening dan diuraikan', answer: 0 },
      { text: 'Pantulan terjadi ketika cahaya menembus kristal kaca', answer: 1 },
    ],
    explanation:
      'Sinar putih merambat lurus masuk menembus prisma kaca bening lalu dibiaskan dan diuraikan menjadi spektrum warna pelangi (pernyataan 1 dan 2 Benar). Yang terjadi saat menembus prisma adalah pembiasan dan penguraian, bukan pemantulan (Salah).',
  },
  {
    id: 'tkad_prov_28',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Orbit Planet dan Sabuk Asteroid',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar lintasan planet tata surya berikut ini!\nNama planet yang ditunjuk huruf Q dan S adalah ....',
    imageUrl: '/assets/exams/prov/soal_28_orbit_planet.png',
    options: [
      'Neptunus dan Saturnus',
      'Mars dan Venus',
      'Bumi dan Saturnus',
      'Venus dan Mars',
    ],
    key: 2,
    explanation:
      'Sabuk asteroid memisahkan Mars (lintasan ke-4) dan Jupiter (lintasan ke-5). Huruf Q adalah satu lintasan di dalam Mars yaitu Bumi (ke-3), sedangkan S berada dua lintasan di luar sabuk asteroid yaitu Saturnus (ke-6).',
  },
  {
    id: 'tkad_prov_29',
    chapterId: 'eval_prov',
    type: 'mcma',
    indicator: 'Akibat Gerakan Rotasi Bumi',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Bumi melakukan dua gerakan secara bersamaan yaitu bumi berputar pada porosnya sambil mengelilingi matahari. Gerakan-gerakan bumi tersebut akan membawa dampak dalam kehidupan manusia.\nSalah satu gerakan bumi tampak pada gambar berikut!\nPilihlah penjelasan yang benar tentang akibat dari gerakan bumi seperti pada gambar tersebut! pilihan jawaban bisa lebih dari satu.',
    imageUrl: '/assets/exams/prov/soal_29_rotasi_bumi.png',
    options: [
      'Adanya perbedaan rasi bintang yang tampak pada malam hari',
      'Permukaan bumi yang menghadap matahari mengalami terang, sedangkan yang membelakangi mengalami gelap',
      'Matahari seolah-olah terbit dari timur dan tenggelam di barat.',
    ],
    keys: [1, 2],
    explanation:
      'Gambar menunjukkan bumi berputar pada porosnya (rotasi bumi) yang mengakibatkan pergantian siang-malam dan gerak semu harian matahari dari timur ke barat. Perbedaan rasi bintang disebabkan oleh revolusi bumi.',
  },
  {
    id: 'tkad_prov_30',
    chapterId: 'eval_prov',
    type: 'pg',
    indicator: 'Identifikasi Gambar Gerhana Matahari Total',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar posisi matahari, bumi dan bulan berikut!\nPeristiwa gerhana matahari total ditunjukkan oleh gambar nomor ....',
    imageUrl: '/assets/exams/prov/soal_30_gerhana.png',
    options: ['(1)', '(2)', '(3)', '(4)'],
    key: 1,
    explanation:
      'Pada gambar (2), posisi Matahari - Bulan - Bumi sejajar lurus dan kerucut umbra bulan tepat menyentuh permukaan bumi, sehingga daerah tersebut mengalami gerhana matahari total.',
  },
];
