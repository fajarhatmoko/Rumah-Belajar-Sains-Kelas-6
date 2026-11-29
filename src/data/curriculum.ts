import type { BadgeDefinition, Chapter, ChapterDetail, QuizQuestion, TopicInfo } from '../types';

export const masterChapters: Chapter[] = [
  { id: 1, title: 'Rantai Makanan', page: '3 - 5', est: '15 Menit' },
  { id: 2, title: 'Simbiosis', page: '5 - 9', est: '20 Menit' },
  { id: 3, title: 'Adaptasi Makhluk Hidup', page: '9 - 21', est: '25 Menit' },
  { id: 4, title: 'Pelestarian Lingkungan', page: '21 - 26', est: '20 Menit' },
  { id: 5, title: 'Fungsi Tubuh Hewan', page: '27 - 30', est: '15 Menit' },
  { id: 6, title: 'Daur Hidup Hewan', page: '31 - 35', est: '20 Menit' },
  { id: 7, title: 'Alat Gerak & Fungsinya', page: '35 - 37', est: '15 Menit' },
  { id: 8, title: 'Sistem Sendi', page: '37 - 38', est: '10 Menit' },
  { id: 9, title: 'Sistem Otot', page: '39 - 41', est: '15 Menit' },
  { id: 10, title: 'Sistem Pernapasan', page: '42 - 44', est: '20 Menit' },
  { id: 11, title: 'Sistem Pencernaan', page: '45 - 48', est: '20 Menit' },
  { id: 12, title: 'Kesehatan Organ', page: '49 - 53', est: '20 Menit' },
  { id: 13, title: 'Peredaran Darah', page: '53 - 58', est: '25 Menit' },
  { id: 14, title: 'Panca Indera', page: '58 - 61', est: '20 Menit' },
  { id: 15, title: 'Perkembangbiakan', page: '61 - 67', est: '25 Menit' },
  { id: 16, title: 'Pertumbuhan Manusia', page: '67 - 72', est: '20 Menit' },
  { id: 17, title: 'Sifat Bahan Dasar', page: '73 - 74', est: '15 Menit' },
  { id: 18, title: 'Wujud Benda', page: '75', est: '10 Menit' },
  { id: 19, title: 'Perubahan Wujud', page: '76 - 79', est: '20 Menit' },
  { id: 20, title: 'Perpindahan Kalor', page: '80 - 81', est: '15 Menit' },
  { id: 21, title: 'Konduktor & Isolator', page: '81 - 83', est: '15 Menit' },
  { id: 22, title: 'Pemuaian & Penyusutan', page: '83 - 87', est: '20 Menit' },
  { id: 23, title: 'Gaya & Gerak Benda', page: '87 - 89', est: '15 Menit' },
  { id: 24, title: 'Energi Alternatif', page: '90 - 94', est: '20 Menit' },
  { id: 25, title: 'Perubahan Energi', page: '94 - 96', est: '15 Menit' },
  { id: 26, title: 'Sifat Magnet', page: '96 - 98', est: '15 Menit' },
  { id: 27, title: 'Rangkaian Listrik', page: '98 - 101', est: '20 Menit' },
  { id: 28, title: 'Sifat Cahaya', page: '101 - 103', est: '15 Menit' },
  { id: 29, title: 'Gelombang Bunyi', page: '103 - 105', est: '15 Menit' },
  { id: 30, title: 'Siklus Air', page: '106 - 109', est: '20 Menit' },
  { id: 31, title: 'Tata Surya', page: '109 - 116', est: '25 Menit' },
  { id: 32, title: 'Gerhana Matahari & Bulan', page: '117 - 119', est: '15 Menit' },
  { id: 33, title: 'Gerak Bumi & Bulan', page: '120 - 123', est: '20 Menit' },
  { id: 34, title: 'Sumber Daya Alam', page: '123 - 127', est: '20 Menit' },
];

export const topicsInfo: Record<number, TopicInfo> = {
  1: {
    ytId: 'Ibv6duDhWeU',
    desc: 'Siapa makan siapa di ekosistem alam?',
    tips: 'Ingat urutannya: Tumbuhan (Produsen) -> Hewan (Konsumen) -> Bakteri/Jamur (Pengurai).',
  },
  2: {
    ytId: '-oL3m-BkMC4',
    desc: 'Hubungan saling memengaruhi antar makhluk hidup.',
    tips: 'Mutualisme (sama untung), Parasitisme (satu untung, satu rugi), Komensalisme (satu untung, satu netral).',
  },
  3: {
    ytId: 'Ibv6duDhWeU',
    desc: 'Cara tumbuhan dan hewan menyesuaikan diri.',
    tips: 'Perhatikan bentuk paruh burung, kaki unggas, dan daun kaktus atau teratai.',
  },
  6: {
    ytId: 'Ibv6duDhWeU',
    desc: 'Perbedaan metamorfosis sempurna dan tidak sempurna.',
    tips: 'Metamorfosis sempurna selalu melewati fase kepompong (pupa), seperti kupu-kupu dan nyamuk.',
  },
  14: {
    ytId: 'PrH5Uwy6IDc',
    desc: 'Cara kerja mata, telinga, hidung, lidah, dan kulit.',
    tips: 'Koklea berbentuk seperti rumah siput, fungsinya mengubah getaran suara menjadi sinyal ke otak.',
  },
  27: {
    ytId: 'Ibv6duDhWeU',
    desc: 'Perbedaan rangkaian listrik seri dan paralel.',
    tips: 'Pada rangkaian paralel, jika satu lampu padam maka lampu di cabang lain tetap menyala.',
  },
  31: {
    ytId: 'Ibv6duDhWeU',
    desc: 'Mengenal planet-planet di tata surya kita.',
    tips: 'Urutkan planet dari Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',
  },
};

export const chapterDetailedContent: Record<number, ChapterDetail> = {
  1: {
    concept: 'Rantai Makanan',
    points: [
      'Produsen = Tumbuhan hijau yang membuat makanan sendiri melalui fotosintesis.',
      'Konsumen = Hewan yang memakan tumbuhan atau hewan lain secara bertingkat.',
      'Pengurai (Dekomposer) = Jamur dan bakteri yang menguraikan sisa makhluk hidup menjadi zat hara.',
    ],
    caseStudy: 'Jika populasi katak di sawah menurun drastis, populasi belalang meningkat dan merusak tanaman padi.',
    misconception: 'Awas keliru: Pengurai menguraikan makhluk hidup yang sudah mati, bukan memangsa hewan hidup.',
  },
  2: {
    concept: 'Simbiosis',
    points: [
      'Parasitisme: Satu untung dan satu dirugikan, contohnya kutu di rambut atau benalu di pohon mangga.',
      'Komensalisme: Satu untung dan yang lain tidak dirugikan, contohnya anggrek menempel di pohon.',
      'Mutualisme: Keduanya untung, contohnya burung jalak memakan kutu di punggung kerbau.',
    ],
    caseStudy: 'Tali putri tidak memiliki klorofil sehingga menyerap sari makanan dari tanaman inangnya.',
    misconception: 'Tidak semua tumbuhan yang menempel pada pohon lain bersifat parasit; anggrek hanya menumpang tempat.',
  },
  6: {
    concept: 'Daur Hidup Hewan',
    points: [
      'Metamorfosis sempurna memiliki 4 tahap: Telur -> Larva (ulat) -> Pupa (kepompong) -> Dewasa.',
      'Metamorfosis tidak sempurna memiliki 3 tahap: Telur -> Nimfa (hewan muda) -> Imago (dewasa).',
      'Hewan tanpa metamorfosis bentuk tubuh anaknya sudah mirip induknya sejak lahir atau menetas.',
    ],
    caseStudy: 'Kecoa dan belalang mengalami metamorfosis tidak sempurna karena tidak memiliki tahap kepompong.',
    misconception: 'Jangan tertukar: jentik nyamuk adalah tahap larva pada metamorfosis sempurna.',
  },
  14: {
    concept: 'Panca Indera',
    points: [
      'Mata menangkap rangsang cahaya melalui kornea, pupil, lensa, hingga jatuh tepat di retina.',
      'Telinga menangkap gelombang bunyi dan meneruskannya ke rumah siput (koklea) sebagai reseptor.',
      'Hidung peka terhadap rangsang bau/aroma, kulit peka terhadap sentuhan, tekanan, dan suhu.',
    ],
    caseStudy: 'Saat menatap layar ponsel terlalu dekat dan lama, otot siliaris mata menegang sehingga pandangan jauh tampak buram sesaat.',
    misconception: 'Saluran setengah lingkaran di telinga berfungsi untuk keseimbangan tubuh, bukan mengubah suara.',
  },
  27: {
    concept: 'Rangkaian Listrik',
    points: [
      'Rangkaian seri disusun berurutan dalam satu jalur; jika satu lampu putus, semua lampu padam.',
      'Rangkaian paralel disusun bercabang; nyala lampu lebih terang dan satu cabang padam tidak memadamkan cabang lain.',
      'Saklar berfungsi memutus dan menyambungkan aliran arus listrik dalam rangkaian tertutup.',
    ],
    caseStudy: 'Lampu di rumah dipasang secara paralel agar kita dapat menyalakan lampu kamar tanpa menyalakan lampu dapur.',
    misconception: 'Rangkaian terbuka tidak dapat mengalirkan arus listrik; lampu hanya menyala saat rangkaian tertutup.',
  },
};

export const allBadges: BadgeDefinition[] = [
  { id: 'b1', name: 'Langkah Pertama', desc: 'Lulus bab 1', iconName: 'footprints', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b2', name: 'Pecinta Alam', desc: 'Kuasai Bab 1-3', iconName: 'leaf', accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800' },
  { id: 'b3', name: 'Dokter Cilik', desc: 'Kuasai Organ Tubuh', iconName: 'stethoscope', accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800' },
  { id: 'b4', name: 'Master Energi', desc: 'Bab Listrik & Kalor', iconName: 'zap', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b5', name: 'Astronot Cilik', desc: 'Paham Tata Surya', iconName: 'rocket', accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800' },
  { id: 'b6', name: 'Sempurna!', desc: 'Dapat Nilai 100', iconName: 'star', accent: 'text-amber-500 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b7', name: 'Rajin Belajar', desc: 'Selesaikan 5 Kuis', iconName: 'book', accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800' },
  { id: 'b8', name: 'Bintang Kecil', desc: 'Kumpulkan 100 XP', iconName: 'medal', accent: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50 border-orange-200 dark:border-orange-800' },
  { id: 'b9', name: 'Bintang Kejora', desc: 'Kumpulkan 500 XP', iconName: 'trophy', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b10', name: 'Sang Penjelajah', desc: 'Tuntaskan 34 Bab', iconName: 'map', accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800' },
  { id: 'b11', name: 'Pahlawan Bumi', desc: 'Bab Pelestarian', iconName: 'globe', accent: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800' },
  { id: 'b12', name: 'Mata Elang', desc: 'Bab Sifat Cahaya', iconName: 'eye', accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800' },
  { id: 'b13', name: 'Pengendali Magnet', desc: 'Lulus Kuis Magnet', iconName: 'magnet', accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800' },
  { id: 'b14', name: 'Sahabat Air', desc: 'Lulus Siklus Air', iconName: 'droplets', accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800' },
  { id: 'b15', name: 'Telinga Kelelawar', desc: 'Lulus Kuis Bunyi', iconName: 'volume', accent: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50 border-violet-200 dark:border-violet-800' },
  { id: 'b16', name: 'Penyelamat Energi', desc: 'Bab Energi Alternatif', iconName: 'sun', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b17', name: 'Lulus Ujian!', desc: 'Ikut Simulasi Akhir', iconName: 'graduation', accent: 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700' },
  { id: 'b18', name: 'Kolektor Lencana', desc: 'Buka 10 lencana', iconName: 'gem', accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/50 border-cyan-200 dark:border-cyan-800' },
  { id: 'b19', name: 'Level Up!', desc: 'Mencapai 300 XP', iconName: 'arrowUp', accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800' },
  { id: 'b20', name: 'Siswa Teladan', desc: 'Rata-rata di atas 90', iconName: 'crown', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
];

export const officialSlemanEvaluasiQuestions: QuizQuestion[] = [
  {
    id: 'tkad_1',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Fungsi Bagian Mata (Pupil)',
    cognitive: 'C2 (Memahami)',
    question:
      'Saat pelajaran IPAS berlangsung, pak guru menampilkan gambar penampang mata seperti pada gambar berikut. Setelah mencermati gambar tersebut, Edo diminta menyebutkan fungsi bagian yang ditunjuk huruf X. Jawaban Edo yang tepat adalah ....',
    imageUrl: '/assets/tkad-p4/soal_01_mata.png',
    options: [
      'memberikan warna pada mata dan mengontrol pupil',
      'menangkap cahaya dan mengubah cahaya menjadi sinyal listrik',
      'sebagai lubang masuknya cahaya dan mengatur banyak sedikitnya cahaya',
      'memfokuskan cahaya dan membiaskan cahaya agar jatuh tepat di retina',
    ],
    key: 2,
    explanation:
      'Bagian yang ditunjuk huruf X adalah pupil. Pupil berfungsi sebagai lubang masuknya cahaya dan mengatur banyak sedikitnya cahaya yang masuk ke mata.',
  },
  {
    id: 'tkad_2',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Bagian Telinga & Fungsinya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar penampang telinga berikut! Berdasarkan gambar tersebut, berikan tanda centang (✓) di kolom Benar atau Salah pada pernyataan berikut!',
    imageUrl: '/assets/tkad-p4/soal_02_telinga.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Bagian yang ditunjuk huruf Q merupakan koklea yang berfungsi untuk mengubah getaran menjadi sinyal listrik.',
        answer: 0,
      },
      {
        text: 'Mengumpulkan dan mengarahkan bunyi agar masuk ke lubang telinga merupakan fungsi dari bagian yang ditunjuk huruf P.',
        answer: 0,
      },
      {
        text: 'Bagian yang ditunjuk huruf R merupakan saraf yang berfungsi untuk menangkap getaran.',
        answer: 1,
      },
    ],
    explanation:
      'Huruf P adalah daun telinga (mengumpulkan dan mengarahkan bunyi), Q adalah koklea (mengubah getaran menjadi sinyal listrik), sedangkan R adalah saluran setengah lingkaran yang berfungsi menjaga keseimbangan tubuh (bukan saraf penangkap getaran).',
  },
  {
    id: 'tkad_3',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Fungsi Pancaindra',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Ibu menyimpan gula, garam, dan kopi pada wadah seperti pada gambar berikut. Suatu hari, Ibu meminta Lani mengambil sesendok gula dari wadah tersebut. Agar dapat membedakan isi wadah tersebut, Lani memanfaatkan fungsi pancaindra miliknya. Fungsi pancaindra yang dimaksud adalah ....',
    imageUrl: '/assets/tkad-p4/soal_03_wadah.png',
    options: [
      'pendengaran dan penglihatan',
      'peraba dan pendengaran',
      'penglihatan dan pengecap',
      'pengecap dan peraba',
    ],
    key: 2,
    explanation:
      'Wadah tidak memiliki label sehingga Lani perlu melihat (penglihatan) bentuk isi wadah serta mencicipi (pengecap) untuk membedakan gula yang rasanya manis dengan garam.',
  },
  {
    id: 'tkad_4',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Gangguan Penglihatan & Lensa Bantu',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut! Kedua gambar tersebut menunjukkan gangguan penglihatan yang dapat diatasi dengan bantuan lensa tambahan. Lensa yang tepat untuk mengatasi gangguan penglihatan gambar 1 dan 2 berturut-turut adalah ....',
    imageUrl: '/assets/tkad-p4/soal_04_rabun.png',
    options: [
      'cembung dan cekung',
      'cekung dan cembung',
      'ganda dan cekung',
      'silindris dan cembung',
    ],
    key: 0,
    explanation:
      'Gambar 1 menunjukkan gangguan rabun dekat (bayangan jatuh di belakang retina) yang dibantu lensa cembung, sedangkan gambar 2 menunjukkan rabun jauh (bayangan jatuh di depan retina) yang dibantu lensa cekung.',
  },
  {
    id: 'tkad_5',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Daur Hidup Hewan (Laron)',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Setiap hewan memiliki daur hidup yang berbeda, ada yang sempurna maupun tidak sempurna. Demikian juga laron, ia juga mengalami daur hidup. Tentukan Benar atau Salah pada pernyataan berikut berdasarkan daur hidup laron!',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'nyamuk, ngengat, katak, lalat, dan kupu-kupu memiliki daur hidup yang berbeda dengan laron',
        answer: 0,
      },
      {
        text: 'capung, kecoak, jangkrik, belalang, dan tungau memiliki kesamaan daur hidup dengan laron',
        answer: 0,
      },
      {
        text: 'rayap, kumbang, semut, dan lebah memiliki kesamaan daur hidup dengan laron',
        answer: 1,
      },
    ],
    explanation:
      'Laron memiliki daur hidup tidak sempurna (tanpa kepompong). Nyamuk, ngengat, katak, lalat, kupu-kupu, kumbang, semut, dan lebah mengalami metamorfosis sempurna, sedangkan capung, kecoak, jangkrik, belalang, dan tungau sama-sama mengalami metamorfosis tidak sempurna.',
  },
  {
    id: 'tkad_6',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Klasifikasi Metamorfosis Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan daftar nama hewan berikut:\nI. ikan\nII. burung\nIII. ngengat\nIV. kumbang\nV. cicak\nVI. semut\n\nPilihlah pernyataan yang sesuai dengan daur hidup hewan pada daftar tersebut! (Jawaban benar lebih dari satu)',
    options: [
      'hewan nomor II, IV, dan V mengalami metamorfosis',
      'hewan nomor I, II, dan V tanpa mengalami metamorfosis',
      'hewan nomor III, IV, dan VI mengalami metamorfosis sempurna',
    ],
    keys: [1, 2],
    explanation:
      'Ikan (I), burung (II), dan cicak (V) mengalami daur hidup tanpa metamorfosis, sedangkan ngengat (III), kumbang (IV), dan semut (VI) mengalami metamorfosis sempurna.',
  },
  {
    id: 'tkad_7',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Pelestarian Lingkungan & Cegah Erosi',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Manusia melakukan kegiatan-kegiatan untuk melestarikan lingkungan. Beberapa contohnya sebagai berikut:\nI. menanam pohon di lahan gundul\nII. menggunakan transportasi umum untuk bepergian\nIII. menanam tumbuhan mangrove di pesisir pantai\nIV. membuang sampah pada tempatnya\nV. membuat sengkedan di lereng pegunungan\nVI. menggunakan pupuk anorganik dengan takaran yang tepat\n\nUpaya manusia yang tepat untuk mencegah pengikisan tanah ditunjukkan nomor ....',
    options: ['I, III, dan V', 'I, II, dan IV', 'II, IV, dan VI', 'III, V, dan VI'],
    key: 0,
    explanation:
      'Menanam pohon di lahan gundul (I), menanam mangrove di pesisir (III), dan membuat sengkedan (V) mencegah pengikisan tanah/erosi dan abrasi. Kegiatan II mengatasi polusi udara, IV mengatasi sampah, dan VI menjaga kesuburan tanah.',
  },
  {
    id: 'tkad_8',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Sumber Daya Alam Pangan',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan poster berikut! Sumber daya alam yang mendukung tercapainya program tersebut harus dikelola secara lebih baik dan optimal. Pilihlah sumber daya alam yang dapat mendukung program sesuai poster tersebut! (Jawaban benar lebih dari satu)',
    imageUrl: '/assets/tkad-p4/soal_08_swasembada.png',
    options: [
      'padi, randu, gandum, jagung, dan kentang',
      'daging, telur, ikan, keju, dan susu',
      'biji cokelat, kacang tanah, alpukat, dan kelapa',
    ],
    keys: [1, 2],
    explanation:
      'Poster membahas program Swasembada Pangan. Pilihan pertama keliru karena memuat randu (kapuk, bukan bahan pangan). Daging, telur, ikan, keju, susu serta biji cokelat, kacang tanah, alpukat, dan kelapa merupakan bahan pangan.',
  },
  {
    id: 'tkad_9',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Pengelolaan Permasalahan Sampah',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Permasalahan sampah masih belum teratasi dengan baik. Masih banyak orang yang membuang sampah sembarangan sehingga banyak dijumpai tumpukan sampah berserakan. Hal ini akan berdampak munculnya bau busuk dan banyak lalat. Upaya apa saja yang dapat dilakukan untuk mencegah masalah tersebut? (Jawaban benar lebih dari satu)',
    options: [
      'Mengolah sampah organik untuk dijadikan kompos.',
      'Melakukan daur ulang sampah-sampah anorganik.',
      'Menambah jumlah bak penampungan sampah.',
    ],
    keys: [0, 1],
    explanation:
      'Mengolah sampah organik menjadi kompos dan mendaur ulang sampah anorganik mengurangi timbunan sampah dari sumbernya sehingga tidak menumpuk dan menimbulkan bau busuk serta lalat.',
  },
  {
    id: 'tkad_10',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Mekanisme Pernapasan Manusia',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Manusia bernapas untuk memenuhi kebutuhan oksigen. Pada saat menarik napas, volume rongga dada meningkat dan menyebabkan penurunan tekanan udara di paru-paru sehingga udara masuk. Peristiwa ini terjadi karena ....',
    options: [
      'otot perut berelaksasi',
      'otot sekitar rusuk berkontraksi',
      'diafragma berkontraksi dan melengkung ke bawah',
      'diafragma berelaksasi dan melengkung ke atas',
    ],
    key: 1,
    explanation:
      'Saat menarik napas (inspirasi), otot antar tulang rusuk berkontraksi dan diafragma berkontraksi hingga mendatar (bukan melengkung). Hal ini membuat volume rongga dada membesar dan tekanan udara di paru-paru menurun sehingga udara masuk.',
  },
  {
    id: 'tkad_11',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Organ & Enzim Pencernaan Manusia',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Proses pencernaan makanan manusia terdiri atas pencernaan mekanik dan kimia. Proses tersebut melibatkan organ seperti ditunjukkan pada gambar berikut. Tentukan Benar atau Salah pernyataan berikut tentang proses pencernaan yang terjadi pada organ yang ditunjuk!',
    imageUrl: '/assets/tkad-p4/soal_11_pencernaan.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: '(K) Proses pencernaan secara mekanik dengan bantuan dinding kerongkongan, (L) Enzim tripsin memecah protein menjadi asam amino',
        answer: 0,
      },
      {
        text: '(K) Gerak peristaltik mendorong makanan dari mulut ke lambung, (L) Enzim lipase mengubah lemak menjadi asam lemak',
        answer: 0,
      },
      {
        text: '(K) Proses pencernaan secara mekanik dan kimia, (L) membunuh kuman bibit penyakit.',
        answer: 1,
      },
    ],
    explanation:
      'Huruf K adalah kerongkongan (pencernaan mekanik lewat gerak peristaltik dinding kerongkongan, tanpa pencernaan kimia) dan huruf L adalah usus halus (tempat enzim tripsin memecah protein dan lipase mengubah lemak). Proses membunuh kuman terjadi di lambung oleh HCl.',
  },
  {
    id: 'tkad_12',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Skema Sistem Peredaran Darah',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan skema sistem peredaran darah manusia pada gambar berikut! Pilihlah penjelasan yang benar dan sesuai dengan skema aliran darah tersebut! (Jawaban benar lebih dari satu)',
    imageUrl: '/assets/tkad-p4/soal_12_peredaran_darah.png',
    options: [
      '1 -> 2 -> 7 darah mengandung oksigen mengalir dari serambi kiri ke bilik kiri kemudian melalui aorta menuju ke seluruh tubuh',
      '8 -> 3 -> 4 darah kaya karbondioksida mengalir dari seluruh tubuh melalui vena cava menuju ke serambi kanan kemudian ke bilik kanan',
      '4 -> 5 -> 6 darah kotor mengalir dari serambi kanan melalui vena pulmonalis menuju ke serambi kiri kemudian ke bilik kiri',
    ],
    keys: [0, 1],
    explanation:
      'Aliran darah bersih: serambi kiri (1) -> bilik kiri (2) -> aorta ke seluruh tubuh (7). Aliran darah kotor: seluruh tubuh (8) -> vena cava ke serambi kanan (3) -> bilik kanan (4). Dari bilik kanan (4), darah kotor keluar melalui arteri pulmonalis menuju paru-paru (5).',
  },
  {
    id: 'tkad_13',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Gangguan Kesehatan & Pencegahannya',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Dita memasangkan gejala gangguan kesehatan dan upaya menjaganya sebagai berikut:\nGejala:\n(1) Sesak napas, dada terasa berat, dan batuk berat.\n(2) Naiknya asam lambung ke kerongkongan dan menyebabkan nyeri ulu hati.\n(3) Sering merasa pusing, mudah lelah, dan wajah tampak pucat.\n(4) Meningkatnya frekuensi buang air kecil, sering merasa haus, dan apabila terluka lama sembuh.\n\nUpaya menjaga kesehatan:\n(K) Membatasi makanan berlemak, pedas, asam, cokelat, dan kafein.\n(L) Mengonsumsi makanan bergizi seimbang dan kaya zat besi.\n(M) Menghindari pemicu seperti asap rokok, polusi, dan debu.\n(N) Mengurangi makanan yang mengandung glukosa.\n\nManakah pasangan gejala dan upaya menjaga kesehatan yang tepat? Tentukan Benar atau Salah untuk setiap pasangan berikut!',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: '1 – N dan 2 – M', answer: 1 },
      { text: '1 – M dan 3 – L', answer: 0 },
      { text: '2 – K dan 4 – N', answer: 0 },
    ],
    explanation:
      'Gejala (1) adalah asma (dicegah dengan M), gejala (2) adalah GERD/asam lambung (dicegah dengan K), gejala (3) adalah anemia (dicegah dengan L kaya zat besi), dan gejala (4) adalah diabetes (dicegah dengan N mengurangi glukosa).',
  },
  {
    id: 'tkad_14',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Jenis Otot & Letaknya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar jaringan otot berikut! Bagian tubuh yang memiliki otot seperti gambar P dan Q secara berurutan adalah ....',
    imageUrl: '/assets/tkad-p4/soal_14_otot.png',
    options: [
      'usus dan rahang',
      'betis dan jantung',
      'jantung dan paru-paru',
      'lambung dan jantung',
    ],
    key: 1,
    explanation:
      'Gambar P adalah otot lurik yang berbentuk silindris lurik gelap-terang dan melekat pada rangka seperti betis. Gambar Q adalah otot jantung yang serabutnya bercabang dan terdapat di jantung.',
  },
  {
    id: 'tkad_15',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Macam-Macam Sendi & Arah Geraknya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Perhatikan gambar berikut! Bagaimanakah gerakan masing-masing sendi yang ditunjuk? Pilihlah jawaban yang benar! (Jawaban benar lebih dari satu)',
    imageUrl: '/assets/tkad-p4/soal_15_sendi.png',
    options: [
      'Sendi X memiliki gerakan dua arah',
      'Sendi Y memiliki gerakan satu arah',
      'Sendi Z memiliki gerakan berbagai arah',
    ],
    keys: [1, 2],
    explanation:
      'Sendi X dan Y merupakan sendi engsel yang hanya bergerak satu arah. Sendi Z merupakan sendi peluru yang memiliki gerakan bebas ke berbagai arah.',
  },
  {
    id: 'tkad_16',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Kompetisi & Keseimbangan Rantai Makanan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Padi, burung elang, tikus, dan ular sawah merupakan makhluk hidup yang ada di sawah. Makhluk hidup tersebut membentuk rantai makanan. Suatu hari, kawanan burung pipit datang ke ekosistem tersebut dalam jumlah yang banyak sehingga terjadi kompetisi antara burung pipit dan salah satu hewan. Hal yang akan terjadi pada ekosistem tersebut adalah ....',
    options: [
      'populasi padi meningkat',
      'populasi tikus meningkat',
      'populasi ular sawah menurun',
      'populasi burung elang meningkat',
    ],
    key: 3,
    explanation:
      'Rantai makanan: padi -> tikus -> ular sawah -> burung elang. Kedatangan burung pipit menimbulkan kompetisi dengan tikus dalam memakan padi sehingga populasi padi dan tikus menurun, sedangkan populasi ular sawah dan burung elang meningkat karena melimpahnya sumber mangsa.',
  },
  {
    id: 'tkad_17',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Identifikasi Simbiosis Komensalisme',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Hutan merupakan tempat hidup dan interaksi berbagai makhluk hidup. Misalnya, ada tumbuhan anggrek yang menempel di pohon inangnya. Interaksi manakah yang memiliki kesamaan dengan interaksi makhluk hidup pada ilustrasi tersebut? (Jawaban benar lebih dari satu)',
    options: [
      'Bunga raflesia yang menempel pada tanaman inangnya.',
      'Tumbuhan sirih yang melekat di tanaman lain.',
      'Tumbuhan vanili yang menempel pada pohon kelor.',
    ],
    keys: [1, 2],
    explanation:
      'Anggrek menempel pada pohon inang membentuk simbiosis komensalisme. Hal yang sama ditunjukkan tumbuhan sirih dan vanili yang hanya menumpang merambat tanpa mengambil nutrisi pohon inang, sedangkan bunga raflesia bersifat parasit.',
  },
  {
    id: 'tkad_18',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Kesamaan Adaptasi Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Setiap makhluk hidup memiliki kemampuan adaptasi seperti beberapa hewan pada tabel gambar berikut. Kelompok hewan yang memiliki kesamaan adaptasi ditunjukkan nomor ....',
    imageUrl: '/assets/tkad-p4/soal_18_adaptasi_kelompok.png',
    options: ['I dan II', 'I dan III', 'II dan III', 'III dan IV'],
    key: 1,
    explanation:
      'Kelompok I (cumi-cumi, bunglon, gurita) beradaptasi menggunakan mimikri atau cairan pengelabuan (tinta) dan Kelompok III (sigung, tikus celurut, walang sangit) menggunakan zat/bau menyengat untuk mengusir musuh. Keduanya memiliki pola kesamaan adaptasi tingkah laku/fisiologi untuk pengelabuan atau pengusiran musuh.',
  },
  {
    id: 'tkad_19',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Cara Adaptasi Tumbuhan & Hewan',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Edo mengerjakan tugas memasangkan makhluk hidup dengan cara adaptasinya seperti gambar berikut. Hasil tugas Edo yang tepat ditunjukkan nomor ....',
    imageUrl: '/assets/tkad-p4/soal_19_adaptasi_pasangan.png',
    options: ['(i) dan (ii)', '(i) dan (iii)', '(ii) dan (iv)', '(iii) dan (iv)'],
    key: 0,
    explanation:
      'Pasangan (i) Salak memiliki duri tajam dan (ii) Landak semut memiliki lidah lengket sudah tepat. Pasangan (iii) Venus flytrap seharusnya berbau/bernektar pemikat serangga (bukan feromon) dan (iv) Gajah menggunakan belalai (bukan mengeluarkan bau khas).',
  },
  {
    id: 'tkad_20',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Perubahan Wujud Menyublim',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Murid kelas VI SD Sembada melaksanakan pentas seni. Panggung pentas seni semakin menarik dengan adanya pemanfaatan benda seperti gambar berikut. Peristiwa perubahan wujud yang memiliki kesamaan dengan pemanfaatan benda pada gambar adalah ....',
    imageUrl: '/assets/tkad-p4/soal_20_pentas_seni.png',
    options: [
      'pembentukan salju di awan',
      'membuat agar-agar pada berbagai cetakan',
      'menorehkan lilin pada kain',
      'kapur barus diletakkan di lemari lama-lama mengecil',
    ],
    key: 3,
    explanation:
      'Kabut panggung dibuat menggunakan es kering (dry ice) yang mengalami proses menyublim (padat menjadi gas). Peristiwa yang sama adalah kapur barus yang diletakkan di lemari lama-kelamaan mengecil karena menyublim.',
  },
  {
    id: 'tkad_21',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Bagan Perubahan Wujud & Kalor',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Barka melakukan percobaan dan mengamati perubahan wujud untuk mengerjakan soal sesuai pada bagan berikut. Tentukan Benar atau Salah penjelasan tentang percobaan tersebut!',
    imageUrl: '/assets/tkad-p4/soal_21_perubahan_wujud.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Perubahan wujud pada nomor 3 merupakan proses menyublim.', answer: 0 },
      { text: 'Proses perubahan wujud pada nomor 5 memerlukan kalor.', answer: 0 },
      { text: 'Contoh proses pada nomor 1, yaitu proses pembuatan gula aren.', answer: 1 },
    ],
    explanation:
      'Nomor 3 (Padat -> Gas) adalah menyublim (Benar). Nomor 5 (Padat -> Cair) adalah mencair yang memerlukan kalor (Benar). Nomor 1 (Gas -> Cair) adalah mengembun, sedangkan pembuatan gula aren merupakan pembekuan (Cair -> Padat, nomor 2) sehingga pernyataan ketiga Salah.',
  },
  {
    id: 'tkad_22',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Pemanfaatan Energi Alternatif',
    cognitive: 'C2 (Memahami)',
    question:
      'Edo sedang asyik menonton liputan di televisi seperti terlihat pada gambar. Energi alternatif yang dimanfaatkan adalah ....',
    imageUrl: '/assets/tkad-p4/soal_22_energi_angin.png',
    options: ['air', 'angin', 'nuklir', 'matahari'],
    key: 1,
    explanation:
      'Pada layar televisi terlihat turbin angin di daerah pesisir pantai yang memanfaatkan energi kinetik angin menjadi energi listrik (Pembangkit Listrik Tenaga Bayu/Angin).',
  },
  {
    id: 'tkad_23',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Kesamaan Perubahan Energi Listrik',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Pak Burhan pergi ke toko elektronik. Ia melihat beberapa alat elektronik seperti pada gambar berikut. Peralatan manakah yang memiliki kesamaan perubahan bentuk energi ketika alat digunakan? Berilah tanda centang Benar atau Salah untuk setiap pernyataan berdasar gambar tersebut!',
    imageUrl: '/assets/tkad-p4/soal_23_alat_elektronik.png',
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'P memiliki kesamaan perubahan energi dengan T', answer: 0 },
      { text: 'Q memiliki kesamaan perubahan energi dengan S', answer: 0 },
      { text: 'R memiliki kesamaan perubahan energi dengan Q', answer: 1 },
    ],
    explanation:
      'P (mesin cuci) dan T (blender) sama-sama mengubah listrik menjadi gerak. Q (microwave) dan S (setrika) mengubah listrik menjadi panas. Sementara R (televisi) mengubah listrik menjadi cahaya dan bunyi sehingga berbeda dengan Q.',
  },
  {
    id: 'tkad_24',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Jenis Gaya pada Aktivitas Sehari-hari',
    cognitive: 'C2 (Memahami)',
    question:
      'Sebelum berangkat kerja, ayah mencukur jenggot menggunakan alat seperti pada gambar berikut. Jenis gaya yang bekerja pada kegiatan tersebut adalah ....',
    imageUrl: '/assets/tkad-p4/soal_24_cukur_jenggot.png',
    options: [
      'otot dan gesek',
      'gesek dan listrik',
      'listrik dan magnet',
      'magnet dan otot',
    ],
    key: 0,
    explanation:
      'Menggerakkan alat cukur manual membutuhkan gaya otot tangan dan menimbulkan gaya gesek antara mata pisau cukur dengan jenggot.',
  },
  {
    id: 'tkad_25',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Pengaruh Gaya terhadap Benda',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Farhan dan Angga bermain sepeda di sekitar komplek rumah. Awalnya Angga berada di belakang Farhan, tetapi Angga mengayuh lebih kuat seperti tampak pada gambar. Pilihlah pasangan yang tepat antara peristiwa dan pengaruh gaya terhadap benda berdasarkan gambar! (Jawaban benar lebih dari satu)',
    imageUrl: '/assets/tkad-p4/soal_25_sepeda.png',
    options: [
      'Angga mengayuh lebih kuat dan berhasil mendahului Farhan — mengubah kecepatan benda',
      'Sepeda Angga menabrak pohon — mengubah benda diam menjadi bergerak',
      'Rusaknya bagian sepeda Angga — mengubah bentuk benda',
    ],
    keys: [0, 2],
    explanation:
      'Mengayuh lebih kuat meningkatkan laju sepeda (mengubah kecepatan benda). Menabrak pohon membuat sepeda yang bergerak menjadi berhenti (bukan benda diam menjadi bergerak) serta membuat bagian depan sepeda penyok/rusak (mengubah bentuk benda).',
  },
  {
    id: 'tkad_26',
    chapterId: 'eval',
    type: 'kategori',
    indicator: 'Tinggi Rendah Nada pada Angklung',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan gambar berikut! Angklung merupakan alat musik tradisional yang berasal dari Jawa Barat. Alat musik tersebut dimainkan dengan cara digoyangkan. Setiap angklung menghasilkan bunyi dengan nada yang berbeda-beda. Berilah tanda centang pada kolom Benar atau Salah tentang pernyataan berikut sesuai gambar!',
    imageUrl: '/assets/tkad-p4/soal_26_angklung.png',
    categories: ['Benar', 'Salah'],
    statements: [
      {
        text: 'Angklung 2 menghasilkan bunyi lebih tinggi daripada angklung 1 dan lebih rendah dari angklung 3',
        answer: 0,
      },
      {
        text: 'Angklung 3 menghasilkan bunyi paling tinggi dibandingkan angklung 2 dan 1',
        answer: 0,
      },
      {
        text: 'Angklung 1 menghasilkan bunyi lebih tinggi daripada angklung 2 dan lebih rendah daripada angklung 3',
        answer: 1,
      },
    ],
    explanation:
      'Ukuran tabung bambu memengaruhi tinggi rendah nada. Semakin besar ukuran tabung (angklung 1), getaran udara lebih lambat sehingga nadanya paling rendah. Semakin kecil tabung (angklung 3), getaran lebih cepat sehingga nadanya paling tinggi.',
  },
  {
    id: 'tkad_27',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Penerapan Sifat-Sifat Cahaya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Saat mati listrik di malam hari, diperlukan sumber pencahayaan darurat seperti gambar berikut. Sifat cahaya yang bekerja saat alat tersebut dinyalakan adalah ....',
    imageUrl: '/assets/tkad-p4/soal_27_senter.png',
    options: [
      'penguraian dan pemantulan oleh kaca',
      'merambat lurus dan penguraian cahaya oleh reflektor',
      'menembus benda bening dan pemantulan oleh udara',
      'pemantulan oleh reflektor dan menembus benda bening',
    ],
    key: 3,
    explanation:
      'Pada senter, cahaya lampu dipantulkan oleh reflektor di dalamnya lalu keluar menembus kaca penutup yang bening dan merambat lurus.',
  },
  {
    id: 'tkad_28',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Ciri-Ciri Planet Tata Surya',
    cognitive: 'C3 (Menerapkan)',
    question:
      'Bu Rini meminta muridnya menuliskan ciri-ciri salah satu planet. Hasil pekerjaan tersebut terlihat seperti gambar berikut. Nama murid yang menuliskan ciri-ciri planet dengan benar adalah ....',
    imageUrl: '/assets/tkad-p4/soal_28_planet.png',
    options: [
      'Rista dan Dimas',
      'Dimas dan Ibnu',
      'Rista dan Sofi',
      'Ibnu dan Sofi',
    ],
    key: 3,
    explanation:
      'Rista keliru karena kala revolusi paling lama dimiliki Neptunus (bukan Saturnus). Dimas keliru karena planet terpanas adalah Venus (bukan Mars). Ibnu benar tentang Venus dan Sofi benar tentang Jupiter.',
  },
  {
    id: 'tkad_29',
    chapterId: 'eval',
    type: 'mcma',
    indicator: 'Akibat Rotasi dan Revolusi Bumi',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Perhatikan daftar akibat gerakan bumi berikut:\n1. Rotasi: Menjadi dasar perhitungan kalender Hijriah | Revolusi: Permukaan bumi secara bergantian menghadap dan membelakangi matahari.\n2. Rotasi: Matahari terbit di sebelah timur dan tenggelam di sebelah barat | Revolusi: Menjadi dasar perhitungan kalender Masehi.\n3. Rotasi: Di Yogyakarta pukul 10.00 WIB, sedangkan di Papua pukul 12.00 WIT | Revolusi: Adanya perbedaan musim di daerah subtropis dan daerah tropis.\n\nManakah penjelasan yang benar tentang akibat dari rotasi dan revolusi bumi? (Jawaban benar lebih dari satu)',
    options: ['nomor 1', 'nomor 2', 'nomor 3'],
    keys: [1, 2],
    explanation:
      'Nomor 1 keliru karena kalender Hijriah didasarkan pada revolusi bulan terhadap bumi, sedangkan pergantian siang dan malam akibat rotasi bumi. Nomor 2 dan nomor 3 benar.',
  },
  {
    id: 'tkad_30',
    chapterId: 'eval',
    type: 'pg',
    indicator: 'Posisi Bulan saat Gerhana',
    cognitive: 'C4 (Menganalisis)',
    question:
      'Gerhana terjadi karena adanya pergerakan bumi, bulan, dan matahari yang saling berhubungan seperti tampak pada gambar berikut. Pernyataan yang benar sesuai gambar tersebut adalah ....',
    imageUrl: '/assets/tkad-p4/soal_30_gerhana.png',
    options: [
      'Gerhana bulan total terjadi saat bulan berada di posisi nomor 1.',
      'Gerhana matahari total terjadi saat bulan berada di posisi nomor 2.',
      'Gerhana bulan sebagian terjadi saat bulan berada di posisi nomor 3.',
      'Gerhana matahari sebagian terjadi saat bulan berada di posisi nomor 4.',
    ],
    key: 2,
    explanation:
      'Pada gambar, bumi berada di antara matahari dan bulan sehingga terjadi gerhana bulan. Pada posisi 3, sebagian bulan masuk ke umbra bumi dan sebagian di penumbra sehingga terjadi gerhana bulan sebagian (gerhana bulan total terjadi di posisi 4).',
  },
];

const pgChapterFallbackSamples: QuizQuestion[] = officialSlemanEvaluasiQuestions.filter(
  (q) => q.type === 'pg' && !q.imageUrl
);

const chapterSpecificQuestions: Record<number, QuizQuestion[]> = {
  1: [
    {
      id: 'q_1_1',
      chapterId: 1,
      type: 'pg',
      indicator: 'Peran Produsen',
      cognitive: 'C2 (Memahami)',
      question:
        'Dalam sebuah rantai makanan di ekosistem sawah: Padi -> Tikus -> Ular -> Elang. Makhluk hidup yang berperan sebagai produsen adalah ....',
      options: ['Tikus', 'Padi', 'Ular', 'Elang'],
      key: 1,
      explanation:
        'Padi adalah tumbuhan hijau yang mampu menghasilkan makanan sendiri melalui proses fotosintesis sehingga berperan sebagai produsen.',
    },
    {
      id: 'q_1_2',
      chapterId: 1,
      type: 'pg',
      indicator: 'Keseimbangan Ekosistem',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Jika populasi ular di sawah berkurang drastis akibat perburuan liar, dampak langsung yang akan terjadi adalah ....',
      options: [
        'Populasi tikus meningkat pesat dan merusak padi',
        'Populasi elang bertambah sangat banyak',
        'Populasi padi tumbuh semakin subur',
        'Tikus berubah menjadi pengurai',
      ],
      key: 0,
      explanation:
        'Ular adalah pemangsa tikus. Jika ular berkurang, populasi tikus meningkat tajam dan merugikan tanaman padi.',
    },
    {
      id: 'q_1_3',
      chapterId: 1,
      type: 'mcma',
      indicator: 'Pengelompokan Konsumen & Pengurai',
      cognitive: 'C3 (Menerapkan)',
      question:
        'Pilihlah DUA pernyataan yang benar mengenai organisme pengurai (dekomposer) dalam rantai makanan!',
      options: [
        'Contoh pengurai adalah jamur dan bakteri tanah',
        'Pengurai membuat makanan sendiri dengan bantuan cahaya matahari',
        'Pengurai menguraikan sisa makhluk hidup yang mati menjadi zat hara',
        'Pengurai selalu memangsa konsumen tingkat pertama yang masih hidup',
      ],
      keys: [0, 2],
      explanation:
        'Jamur dan bakteri berperan sebagai pengurai yang mengubah sisa makhluk hidup mati menjadi nutrisi tanah.',
    },
    {
      id: 'q_1_4',
      chapterId: 1,
      type: 'kategori',
      indicator: 'Analisis Peran Ekosistem Sawah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Berdasarkan rantai makanan Rumput -> Belalang -> Katak -> Ular, tentukan apakah pernyataan berikut Benar atau Salah:',
      categories: ['Benar', 'Salah'],
      statements: [
        { text: 'Belalang berperan sebagai konsumen tingkat I', answer: 0 },
        { text: 'Katak berperan sebagai produsen di sawah', answer: 1 },
        { text: 'Ular menempati tingkat konsumen lebih tinggi daripada katak', answer: 0 },
      ],
      explanation:
        'Rumput adalah produsen, belalang konsumen I, katak konsumen II, dan ular konsumen III.',
    },
    {
      id: 'q_1_5',
      chapterId: 1,
      type: 'pg',
      indicator: 'Rantai Makanan Laut',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di ekosistem laut, peran produsen yang menjadi sumber makanan bagi udang kecil dan ikan herbivora dijalankan oleh ....',
      options: ['Fitoplankton', 'Hiu', 'Paus pembunuh', 'Cumi-cumi'],
      key: 0,
      explanation:
        'Fitoplankton adalah organisme mikroskopis berklorofil di perairan yang melakukan fotosintesis sebagai produsen utama di laut.',
    },
  ],
  2: [
    {
      id: 'q_2_1',
      chapterId: 2,
      type: 'pg',
      indicator: 'Simbiosis Mutualisme',
      cognitive: 'C2 (Memahami)',
      question: 'Hubungan antara burung jalak yang memakan kutu di punggung kerbau termasuk simbiosis ....',
      options: ['Parasitisme', 'Komensalisme', 'Mutualisme', 'Kompetisi'],
      key: 2,
      explanation:
        'Keduanya saling menguntungkan: burung jalak mendapat makanan dan kerbau terbebas dari rasa gatal akibat kutu.',
    },
    {
      id: 'q_2_2',
      chapterId: 2,
      type: 'pg',
      indicator: 'Simbiosis Komensalisme',
      cognitive: 'C3 (Menerapkan)',
      question:
        'Tanaman anggrek menempel pada batang pohon mangga yang tinggi untuk mendapatkan cahaya matahari tanpa merugikan pohon mangga. Hubungan ini disebut ....',
      options: ['Mutualisme', 'Komensalisme', 'Parasitisme', 'Predasi'],
      key: 1,
      explanation:
        'Simbiosis komensalisme terjadi ketika satu pihak untung (anggrek mendapat tempat dan cahaya) sementara pihak lain tidak dirugikan.',
    },
    {
      id: 'q_2_3',
      chapterId: 2,
      type: 'pg',
      indicator: 'Simbiosis Parasitisme',
      cognitive: 'C4 (Menganalisis)',
      question: 'Tali putri yang melilit tanaman pagar lama-kelamaan membuat tanaman pagar menguning dan mati karena ....',
      options: [
        'Tali putri menyerap air dan sari makanan dari inangnya',
        'Tali putri memberi pupuk terlalu banyak',
        'Akar tanaman pagar tumbuh semakin kuat',
        'Tali putri menghasilkan buah yang lebat',
      ],
      key: 0,
      explanation: 'Tali putri bersifat parasit yang mengambil nutrisi langsung dari tanaman inang sehingga inangnya merugi.',
    },
    {
      id: 'q_2_4',
      chapterId: 2,
      type: 'mcma',
      indicator: 'Contoh Simbiosis Mutualisme',
      cognitive: 'C3 (Menerapkan)',
      question: 'Pilihlah DUA pasangan makhluk hidup yang menunjukkan simbiosis mutualisme!',
      options: [
        'Lebah dan bunga sepatu',
        'Benalu dan pohon mangga',
        'Ikan badut dan anemon laut',
        'Kutu rambut dan kulit kepala manusia',
      ],
      keys: [0, 2],
      explanation:
        'Lebah dan bunga serta ikan badut dan anemon laut sama-sama saling menguntungkan, sedangkan benalu dan kutu bersifat parasit.',
    },
    {
      id: 'q_2_5',
      chapterId: 2,
      type: 'kategori',
      indicator: 'Klasifikasi Hubungan Simbiosis',
      cognitive: 'C4 (Menganalisis)',
      question: 'Tentukan apakah pernyataan mengenai jenis simbiosis berikut Sesuai atau Tidak Sesuai:',
      categories: ['Sesuai', 'Tidak Sesuai'],
      statements: [
        { text: 'Ikan remora dan hiu termasuk simbiosis komensalisme', answer: 0 },
        { text: 'Benalu memberikan nutrisi tambahan bagi pohon mangga', answer: 1 },
        { text: 'Kupu-kupu membantu penyerbukan bunga saat mengisap nektar', answer: 0 },
      ],
      explanation:
        'Ikan remora untung tanpa merugikan hiu (komensalisme), kupu-kupu dan bunga saling untung, sedangkan benalu merugikan inangnya.',
    },
  ],
};

export function generateQuestionsForChapter(
  chapterId: number | 'eval',
  title: string,
  allQuestions: QuizQuestion[] = []
): QuizQuestion[] {
  const fromBank = allQuestions.filter((q) => q.chapterId === chapterId);
  if (fromBank.length > 0) {
    return fromBank;
  }

  if (chapterId === 'eval') {
    return [...officialSlemanEvaluasiQuestions];
  }

  const dedicated = chapterSpecificQuestions[chapterId];
  if (dedicated && dedicated.length > 0) {
    return [...dedicated];
  }

  const fallbackPool =
    pgChapterFallbackSamples.length > 0
      ? pgChapterFallbackSamples
      : chapterSpecificQuestions[1].filter((q) => q.type === 'pg');

  const baseQuestions: QuizQuestion[] = [];
  for (let i = 1; i <= 5; i++) {
    const sample = fallbackPool[(chapterId * 3 + i) % fallbackPool.length];
    baseQuestions.push({
      id: `q_${chapterId}_${i}`,
      chapterId,
      type: 'pg',
      indicator: `${title} · ${sample.indicator}`,
      cognitive: sample.cognitive,
      question: `[${title}] ${sample.question}`,
      options: [...(sample.options ?? [])],
      key: sample.key ?? 0,
      explanation: sample.explanation,
    });
  }

  return baseQuestions;
}

export function buildInitialQuestionBank(): QuizQuestion[] {
  const list: QuizQuestion[] = [...officialSlemanEvaluasiQuestions.map((q) => ({ ...q }))];
  for (const ch of masterChapters) {
    const chapterQuestions = generateQuestionsForChapter(ch.id, ch.title);
    list.push(...chapterQuestions);
  }
  return list;
}

export function getTopicInfo(chapterId: number): TopicInfo {
  return (
    topicsInfo[chapterId] || {
      ytId: 'Ibv6duDhWeU',
      desc: 'Pelajari konsep penting literasi sains kelas 6 dengan video dan rangkuman terstruktur.',
      tips: 'Baca pertanyaan secara teliti, pahami kata kunci soal, lalu hubungkan dengan kejadian sehari-hari.',
    }
  );
}

export function getChapterDetail(chapterId: number, fallbackTitle: string): ChapterDetail {
  return (
    chapterDetailedContent[chapterId] || {
      concept: fallbackTitle,
      points: [
        `Pahami konsep utama pada materi ${fallbackTitle} beserta contoh penerapannya.`,
        'Catat istilah ilmiah penting dan hubungkan dengan pengamatan di lingkungan sekitar.',
        'Uji pemahamanmu melalui kuis bab setelah membaca rangkuman ini.',
      ],
      caseStudy: `Amati peristiwa sehari-hari di rumah atau sekolah yang berkaitan dengan ${fallbackTitle}.`,
      misconception: 'Pastikan kamu tidak tertukar antar istilah penting saat mengerjakan soal analisis.',
    }
  );
}
