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
    desc: 'Rantai makanan adalah peristiwa makan dan dimakan antarmakhluk hidup dengan urutan tertentu. Di dalamnya terdapat Produsen (tumbuhan hijau/fitoplankton), Konsumen Tingkat I–III, serta Dekomposer (pengurai seperti bakteri dan jamur).',
    tips: 'Perhatikan arah tanda panah! Pangkal panah adalah yang dimakan, ujung panah adalah pemangsanya. Pastikan makhluk hidup pertama selalu produsen (tumbuhan atau fitoplankton, BUKAN zooplankton).',
  },
  2: {
    ytId: '-oL3m-BkMC4',
    desc: 'Simbiosis adalah hubungan erat yang khas antara dua jenis makhluk hidup yang hidup berdampingan: Mutualisme (+/+), Komensalisme (+/0), Parasitisme (+/-), dan Amensalisme (-/0).',
    tips: 'Hati-hati pada kasus burung & benalu: antara benalu dengan pohon inang adalah PARASITISME, tetapi antara burung dengan biji benalu adalah MUTUALISME karena burung membantu penyebaran biji benalu!',
  },
  3: {
    ytId: 'nB7HNBsJNFc',
    desc: 'Adaptasi adalah penyesuaian diri makhluk hidup terhadap lingkungannya agar tetap bertahan hidup, memperoleh makanan, dan melindungi diri dari pemangsa (morfologi, fisiologi, dan tingkah laku).',
    tips: 'Bedakan tujuan adaptasi! Duri pada kaktus bertujuan MENGURANGI PENGUAPAN, sedangkan duri pada mawar/salak/durian bertujuan MELINDUNGI DIRI dari pemangsa.',
  },
  4: {
    ytId: 'HoiWcywfRHg',
    desc: 'Pelestarian lingkungan bertujuan menjaga keseimbangan ekosistem dan mencegah bencana alam seperti banjir, tanah longsor, dan abrasi pantai akibat aktivitas manusia.',
    tips: 'Sesuaikan solusi dengan lokasi bencana! Kalau di pantai jawabannya BAKAU, kalau di lereng gunung jawabannya TERASERING/REBOISASI, kalau di kota banjir jawabannya BIOPORI/SUMUR RESAPAN.',
  },
  5: {
    ytId: 'SMS416WHYPc',
    desc: 'Setiap bagian tubuh tumbuhan (akar, batang, daun, bunga, buah) dan hewan (alat gerak, penutup tubuh, indra khusus) memiliki fungsi khusus untuk menunjang kelangsungan hidupnya.',
    tips: 'Ingat perbedaan pembuluh angkut tumbuhan: XILEM mengangkut air & mineral dari akar ke daun, FLOEM mengedarkan hasil fotosintesis dari daun ke seluruh bagian tumbuhan.',
  },
  6: {
    ytId: 'P7Q9qst71Fc',
    desc: 'Daur hidup hewan adalah tahapan pertumbuhan sejak menetas/lahir hingga dewasa. Metamorfosis dibagi menjadi sempurna (mengalami pupa) dan tidak sempurna (tanpa pupa, lewat fase nimfa).',
    tips: 'Kunci membedakan metamorfosis sempurna dan tidak sempurna adalah keberadaan fase PUPA (kepompong). Ingat: Lalat, Nyamuk, Kupu-kupu, Lebah, Semut, Kumbang mengalami PUPA!',
  },
  7: {
    ytId: 'bcLnAeYPynw',
    desc: 'Sistem gerak manusia tersusun atas alat gerak pasif (tulang/rangka) dan alat gerak aktif (otot). Rangka menegakkan tubuh, melindungi organ vital, dan menjadi tempat melekatnya otot.',
    tips: 'Hafalkan kelainan tulang dengan singkatan: KIFOSIS = Kakek-kakek (bungkuk ke belakang), SKOLIOSIS = huruf S (ke samping), LORDOSIS = terlalu maju ke depan.',
  },
  8: {
    ytId: 'UZzqoJF8K-k',
    desc: 'Sendi adalah tempat bertemunya dua tulang atau lebih yang memungkinkan tulang-tulang tersebut dapat digerakkan sesuai arah geraknya (peluru, engsel, putar, pelana, geser).',
    tips: 'Bandingkan bagian tubuhmu langsung saat ujian! Bahu dan panggul bisa diputar ke segala arah (PELURU), siku & lutut menekuk satu arah seperti pintu (ENGSEL), pangkal jempol dua arah (PELANA).',
  },
  9: {
    ytId: 'GfuDWkt88bc',
    desc: 'Otot adalah alat gerak aktif yang menggerakkan tulang melalui mekanisme kontraksi dan relaksasi. Terdapat 3 jenis otot pada manusia: otot lurik, otot polos, dan otot jantung.',
    tips: "Lihat kata kunci ciri sel: 'Gelendong + tidak sadar' = Otot Polos (usus/lambung); 'Bercabang + tidak sadar' = Otot Jantung; 'Silindris + sadar' = Otot Lurik (rangka).",
  },
  10: {
    ytId: 'AKW3Zen8DD4',
    desc: 'Sistem pernapasan manusia mengambil oksigen (O2) dan mengeluarkan karbon dioksida (CO2) serta uap air melalui urutan saluran: Hidung -> Faring -> Laring -> Trakea -> Bronkus -> Bronkiolus -> Alveolus.',
    tips: 'Pada pernapasan perut: saat diafragma BERKONTRAKSI (mendatar), rongga dada membesar, tekanan udara mengecil, sehingga udara MASUK (inspirasi).',
  },
  11: {
    ytId: '8gvvB9POcVQ',
    desc: 'Sistem pencernaan memecah makanan secara mekanik dan kimiawi melalui urutan organ: Mulut -> Kerongkongan -> Lambung -> Usus Halus -> Usus Besar -> Anus.',
    tips: "Hafalkan enzim pankreas di Usus Halus dengan kata 'ATL': Amilase (karbohidrat -> gula), Tripsin (protein -> asam amino), Lipase (lemak -> asam lemak & gliserol).",
  },
  12: {
    ytId: '3HRDOa8jomA',
    desc: 'Menjaga kesehatan organ pernapasan, pencernaan, dan peredaran darah sangat penting untuk mencegah penyakit kronis melalui pola makan bergizi, olahraga teratur, istirahat cukup, dan kebersihan lingkungan.',
    tips: 'Teliti membaca angka pada soal literasi! Kebutuhan air putih harian adalah sekitar 8 gelas (±2 liter), BUKAN 8 liter atau 18 gelas.',
  },
  13: {
    ytId: '_vMIvibgEcg',
    desc: 'Peredaran darah manusia bersifat tertutup dan ganda (peredaran darah kecil dan besar) melalui 4 ruang jantung: Serambi Kanan, Bilik Kanan, Serambi Kiri, dan Bilik Kiri.',
    tips: "Ingat rumus 'Ki-Bersih, Ka-Kotor': Jantung bagian KIRI selalu membawa darah bersih (kaya O2), sedangkan bagian KANAN selalu membawa darah kotor (kaya CO2).",
  },
  14: {
    ytId: 'PrH5Uwy6IDc',
    desc: 'Manusia memiliki lima alat indra (panca indra) yang peka terhadap rangsangan luar: Mata (cahaya), Telinga (bunyi & keseimbangan), Hidung (bau), Lidah (rasa), dan Kulit (sentuhan, suhu, tekanan).',
    tips: 'Jika melihat HP lama lalu melihat jauh terasa buram sesaat, penyebabnya adalah OTOT SILIARIS yang kelelahan beradaptasi dari fokus dekat ke fokus jauh.',
  },
  15: {
    ytId: 'SMN-d94RWtQ',
    desc: 'Makhluk hidup berkembang biak secara generatif (kawin/peleburan sel kelamin) dan vegetatif (tak kawin) untuk melestarikan jenisnya.',
    tips: 'Jangan tertukar! Kentang adalah UMBI BATANG (punya mata tunas), Singkong adalah UMBI AKAR (tidak punya mata tunas), Bawang merah adalah UMBI LAPIS.',
  },
  16: {
    ytId: 'QkO5IR8swNg',
    desc: 'Pertumbuhan adalah bertambahnya ukuran fisik (kuantitatif dan tidak kembali ke semula), sedangkan perkembangan adalah pematangan fungsi organ dan emosional termasuk masa pubertas remaja.',
    tips: 'Bedakan ciri PRIMER (perubahan organ reproduksi di dalam tubuh: mimpi basah/menstruasi) dengan ciri SEKUNDER (perubahan fisik luar tubuh).',
  },
  17: {
    ytId: '2WLDLdR69Vc',
    desc: 'Pemilihan bahan untuk membuat benda disesuaikan dengan sifat bahan dasarnya seperti kelenturan, kekuatan, ketahanan air, penghantar panas, dan titik leleh.',
    tips: 'Selalu hubungkan sifat bahan dengan fungsi alat! Gagang panci memakai plastik/kayu karena bersifat ISOLATOR panas, sedangkan badan panci memakai aluminium karena KONDUKTOR panas.',
  },
  18: {
    ytId: 'LNKMtlCuOvU',
    desc: 'Benda di sekitar kita dikelompokkan ke dalam tiga wujud utama: Padat, Cair, dan Gas. Masing-masing memiliki sifat bentuk, volume, dan susunan partikel yang berbeda.',
    tips: 'Kunci pembeda utama: Padat (Bentuk Tetap, Volume Tetap), Cair (Bentuk Berubah, Volume Tetap), Gas (Bentuk Berubah, Volume Berubah).',
  },
  19: {
    ytId: 'b2zRk9xGapo',
    desc: 'Perubahan wujud benda terjadi karena benda menyerap kalor (dipanaskan) atau melepaskan kalor (didinginkan). Perubahan ini bersifat sementara (fisika).',
    tips: "Gunakan jembatan keledai: 'Ca-U-Sub' (Mencair, Menguap, Menyublim) = MEMERLUKAN KALOR. Sebaliknya, 'Be-Em-Kris' (Membeku, Mengembun, Mengkristal) = MELEPASKAN KALOR.",
  },
  20: {
    ytId: 'DW3_nPSv1fs',
    desc: 'Kalor adalah energi panas yang berpindah dari benda bersuhu tinggi ke benda bersuhu rendah melalui tiga cara: Konduksi (hantaran), Konveksi (aliran), dan Radiasi (pancaran).',
    tips: 'Cek mediumnya! Kalau terjadi pada logam/benda padat = KONDUKSI; pada air/udara mengalir = KONVEKSI; tanpa sentuhan/ruang hampa = RADIASI.',
  },
  21: {
    ytId: 'AyTk5L6Usqw',
    desc: 'Berdasarkan kemampuannya menghantarkan kalor, benda dibedakan menjadi Konduktor panas (penghantar panas yang baik) dan Isolator panas (penghambat panas).',
    tips: 'Mengapa selimut terasa hangat? Bukan karena selimut menghasilkan panas, melainkan karena kain bersifat ISOLATOR yang menahan panas tubuh agar tidak keluar ke udara dingin.',
  },
  22: {
    ytId: 'aGCoygjCSGY',
    desc: 'Pemuaian adalah bertambahnya ukuran (panjang, luas, volume) benda akibat kenaikan suhu, sedangkan penyusutan adalah berkurangnya ukuran benda akibat penurunan suhu.',
    tips: 'Ingat pasangan sebab-akibatnya: SIANG HARI = Panas = MEMUAI (bertambah panjang/besar); MALAM HARI = Dingin = MENYUSUT (memendek/mengecil).',
  },
  23: {
    ytId: '-whzxEfRcmQ',
    desc: 'Gaya adalah tarikan atau dorongan yang bekerja pada suatu benda dan dapat memengaruhi keadaan diam, gerak, arah, kecepatan, maupun bentuk benda.',
    tips: "Perhatikan kata kerja pada soal! 'Menangkap/mengerem' = bergerak menjadi diam; 'Memukul balik/memantul' = mengubah arah gerak; 'Menendang/melempar' = diam menjadi bergerak.",
  },
  24: {
    ytId: 'icW71M07P30',
    desc: 'Energi alternatif adalah sumber energi terbarukan yang ramah lingkungan (air/mikrohidro, surya, angin, biogas, biodiesel) sebagai pengganti bahan bakar fosil.',
    tips: 'Analisis kondisi geografis desa pada soal! Jika desa berada di lembah dengan sungai deras dan sinar matahari terhalang bukit, jawaban paling tepat adalah MIKROHIDRO (air), BUKAN sel surya!',
  },
  25: {
    ytId: 'nuH1lNBXLRw',
    desc: 'Energi tidak dapat diciptakan atau dimusnahkan, melainkan hanya dapat diubah dari satu bentuk energi ke bentuk energi lainnya.',
    tips: 'Pada soal beberapa alat sekaligus (misal: Laptop, Proyektor, Speaker): Proyektor mengubah listrik -> cahaya; Speaker mengubah listrik -> bunyi; Laptop mengubah listrik -> cahaya dan bunyi.',
  },
  26: {
    ytId: 'mgKTvx7jmQ4',
    desc: 'Magnet adalah benda yang mampu menarik benda-benda logam feromagnetik (besi, baja, nikel, kobalt) dan memiliki dua kutub (Utara dan Selatan).',
    tips: 'Sifat magnet dapat HILANG jika magnet dibakar/dipanaskan suhu tinggi, dipukul-pukul dengan benda keras, atau dialiri arus listrik bolak-balik (AC).',
  },
  27: {
    ytId: 'pNZRNH9lyOk',
    desc: 'Rangkaian listrik tersusun atas sumber tegangan, penghantar, sakelar, dan beban (lampu), dibagi menjadi rangkaian Seri, Paralel, dan Campuran.',
    tips: 'Untuk menebak lampu mana yang tetap menyala jika satu sakelar dibuka, telusuri jalur kabel dari kutub positif (+) baterai menuju lampu lalu kembali ke kutub negatif (-) tanpa melewati sakelar yang terbuka!',
  },
  28: {
    ytId: 'sIEIxvbqxHM',
    desc: 'Cahaya memiliki 5 sifat utama dalam kehidupan sehari-hari: merambat lurus, menembus benda bening, dapat dipantulkan, dapat dibiaskan, dan dapat diuraikan.',
    tips: 'Munculnya warna-warni (pelangi, gelembung sabun, CD, prisma) selalu menunjukkan sifat PENGURAIAN CAHAYA (dispersi). Sedangkan sedotan/pensil bengkok di air adalah PEMBIASAN.',
  },
  29: {
    ytId: 'zTehAP1I_uQ',
    desc: 'Bunyi dihasilkan oleh benda yang bergetar dan merambat memerlukan medium (padat, cair, gas). Bunyi tidak dapat merambat di ruang hampa udara.',
    tips: 'Ingat hukum ukuran benda bergetar: Ukuran BESAR/PANJANG = getaran lambat = nada RENDAH. Ukuran KECIL/PENDEK = getaran cepat = nada TINGGI!',
  },
  30: {
    ytId: 'vZaxn6w0cQk',
    desc: 'Siklus air (daur hidrologi) adalah perputaran air secara terus-menerus dari bumi ke atmosfer dan kembali ke bumi melalui evaporasi, transpirasi, kondensasi, presipitasi, dan infiltrasi.',
    tips: 'Betonisasi dan penebangan hutan menghambat tahap INFILTRASI (peresapan air), sehingga air melimpah di permukaan (run-off) dan menyebabkan banjir di musim hujan serta kekeringan di musim kemarau.',
  },
  31: {
    ytId: 'wAr5DARC6rc',
    desc: 'Tata surya berpusat pada Matahari dan dikelilingi 8 planet: Merkurius, Venus, Bumi, Mars (Planet Dalam) serta Jupiter, Saturnus, Uranus, Neptunus (Planet Luar) yang dipisahkan Sabuk Asteroid.',
    tips: 'Ingat letak Sabuk Asteroid berada di antara MARS dan JUPITER! Planet di dalam sabuk asteroid tersusun dari batuan (terestrial), sedangkan di luar sabuk asteroid tersusun dari gas raksasa (jovian).',
  },
  32: {
    ytId: '9awMyKdSnko',
    desc: 'Gerhana terjadi ketika Matahari, Bumi, dan Bulan berada pada satu garis lurus sehingga cahaya matahari terhalang oleh Bulan (Gerhana Matahari) atau Bumi (Gerhana Bulan).',
    tips: 'Lihat objek yang berada di TENGAH! Jika BULAN di tengah (Ma-Bu-Bum) = Gerhana MATAHARI. Jika BUMI di tengah (Ma-Bum-Bu) = Gerhana BULAN.',
  },
  33: {
    ytId: '4VeDjYu87SQ',
    desc: 'Bumi melakukan rotasi pada porosnya (23 jam 56 menit) dan revolusi mengelilingi matahari (365¼ hari), sementara Bulan berevolusi mengelilingi Bumi dan bersama Bumi mengelilingi Matahari.',
    tips: "Hati-hati membedakan! 'Pergantian siang dan malam' = ROTASI BUMI. 'Perbedaan LAMANYA siang dan malam' = REVOLUSI BUMI!",
  },
  34: {
    ytId: 'lYznomaVWNc',
    desc: 'Sumber Daya Alam (SDA) adalah kekayaan alam yang dimanfaatkan manusia, dibagi menjadi SDA dapat diperbarui (hayati & nonhayati) serta SDA tidak dapat diperbarui (barang tambang).',
    tips: 'Perhatikan pengelompokan manfaat SDA! Rosela, kunyit, dan temulawak adalah bahan MINUMAN/OBAT herbal, bukan bahan sandang. Bahan sandang adalah kapas, wol, sutra, dan kulit.',
  },
};

export const chapterDetailedContent: Record<number, ChapterDetail> = {
  1: {
    concept: 'Rantai Makanan',
    points: [
      'Tanda panah (->) pada rantai makanan berarti "dimakan oleh" dan menunjukkan arah aliran energi.',
      'Ekosistem sawah: Padi -> Tikus -> Ular -> Elang -> Pengurai.',
      'Ekosistem sungai: Fitoplankton -> Zooplankton -> Ikan Wader -> Ikan Gabus -> Burung Bangau.',
      'Jika salah satu populasi punah atau diburu, populasi di bawahnya akan meledak dan di atasnya kelaparan.',
    ],
    caseStudy: 'Jika populasi katak di sawah menurun drastis, populasi belalang meningkat dan merusak tanaman padi.',
    misconception: 'Awas keliru: Pengurai menguraikan makhluk hidup yang sudah mati, dan produsen di perairan adalah fitoplankton (bukan zooplankton).',
  },
  2: {
    concept: 'Simbiosis',
    points: [
      'Mutualisme: Kupu-kupu & bunga, burung jalak & kerbau, burung pemakan biji benalu & tanaman benalu.',
      'Komensalisme: Anggrek/tanduk rusa & pohon mangga, ikan remora & hiu, sirih & pohon inang.',
      'Parasitisme: Tali putri & tanaman pagar, benalu & pohon pinus, bunga Rafflesia & akar pohon inang, kutu & manusia.',
    ],
    caseStudy: 'Tali putri tidak memiliki klorofil sehingga menyerap sari makanan dari tanaman inangnya.',
    misconception: 'Tidak semua tumbuhan yang menempel pada pohon lain bersifat parasit; anggrek hanya menumpang tempat tanpa mengambil nutrisi inang.',
  },
  3: {
    concept: 'Adaptasi Hewan dan Tumbuhan',
    points: [
      'Kamuflase/Mimikri: Belalang daun mirip daun, bunglon mengubah warna kulit, gurita mengubah warna & menyemprotkan tinta.',
      'Tumbuhan Xerofit (kering): Kaktus berdaun duri untuk mengurangi penguapan, batang tebal penyimpan air, akar panjang.',
      'Tumbuhan Hidrofit (air): Teratai berdaun lebar & tipis untuk mempercepat penguapan, batang berongga untuk mengapung.',
      'Bunga Bangkai & Rafflesia mengeluarkan bau busuk penarik lalat; Kantong Semar menangkap serangga untuk memenuhi nitrogen.',
    ],
    caseStudy: 'Teratai tetap tumbuh subur di permukaan kolam karena rongga udara pada batangnya membantu mengapung dan bernapas.',
    misconception: 'Duri kaktus adalah modifikasi daun untuk menekan penguapan, bukan alat pertahanan utama seperti duri pada mawar atau salak.',
  },
  4: {
    concept: 'Pelestarian Lingkungan',
    points: [
      'Daerah Pantai: Menanam tanaman bakau (mangrove) untuk mencegah abrasi pantai.',
      'Lahan Miring/Pegunungan: Reboisasi (penghijauan kembali) dan membuat terasering (sengkedan) untuk mencegah longsor.',
      'Bekas Tambang: Melakukan reklamasi lahan bekas penambangan dan mengalihfungsikannya menjadi ekowisata.',
      'Pencegahan Banjir Perkotaan: Membuat sumur resapan/lubang biopori dan rutin membersihkan saluran air.',
    ],
    caseStudy: 'Pembuatan terasering di lereng pegunungan memperlambat aliran air hujan agar tanah subur tidak terkikis erosi.',
    misconception: 'Penanaman mangrove efektif di pesisir pantai, sedangkan erosi di lereng pegunungan diatasi dengan terasering dan reboisasi.',
  },
  5: {
    concept: 'Fungsi Bagian Tubuh Hewan & Tumbuhan',
    points: [
      'Akar: Menyerap air dan unsur hara, memperkokoh tumbuhan, serta menyimpan cadangan makanan (singkong, wortel).',
      'Batang: Mengangkut air dari akar ke daun (xilem) dan hasil fotosintesis ke seluruh tubuh (floem).',
      'Daun: Tempat fotosintesis berklorofil dan pertukaran gas melalui stomata.',
      'Ekor burung mengemudikan arah terbang; sirip ikan menjaga keseimbangan dan arah gerak di air.',
    ],
    caseStudy: 'Tanaman bakau memiliki akar tunjang dan akar napas untuk menopang tubuh di lumpur pasang surut sekaligus menyerap oksigen.',
    misconception: 'Jangan tertukar: Xilem mengalirkan air dari akar ke daun, sedangkan floem menyebarkan hasil fotosintesis dari daun ke seluruh bagian tumbuhan.',
  },
  6: {
    concept: 'Daur Hidup Hewan',
    points: [
      'Metamorfosis Sempurna (Telur -> Larva -> Pupa -> Imago): Kupu-kupu, ngengat, nyamuk, lalat, lebah, semut, kumbang, katak.',
      'Metamorfosis Tidak Sempurna (Telur -> Nimfa -> Imago): Belalang, kecoa, jangkrik, capung, wereng, kutu daun.',
      'Tanpa Metamorfosis (Ametamorfosis): Ayam, burung, kucing, ikan, ular, kadal, keong/siput.',
    ],
    caseStudy: 'Kecoa dan belalang mengalami metamorfosis tidak sempurna karena tidak melewati fase kepompong (pupa).',
    misconception: 'Jentik nyamuk dan ulat termasuk fase larva pada metamorfosis sempurna, bukan hewan dewasa.',
  },
  7: {
    concept: 'Alat Gerak dan Fungsinya',
    points: [
      'Rangka Kepala (Tengkorak): Melindungi otak, mata, dan organ indra di kepala.',
      'Rangka Badan (Tulang rusuk & dada): Melindungi jantung dan paru-paru.',
      'Rangka Anggota Gerak: Lengan atas, hasta, pengumpil (tangan); paha, kering, betis (kaki).',
      'Kelainan tulang belakang: Lordosis (melengkung ke depan), Kifosis (membungkuk ke belakang), Skoliosis (melengkung ke samping huruf S).',
    ],
    caseStudy: 'Membawa tas ransel terlalu berat pada satu bahu terus-menerus dapat memicu kelainan tulang belakang skoliosis.',
    misconception: 'Tulang disebut alat gerak pasif karena tidak dapat bergerak sendiri tanpa tarikan otot sebagai alat gerak aktif.',
  },
  8: {
    concept: 'Sendi',
    points: [
      'Sendi Peluru (segala arah): Lengan atas dengan gelang bahu, serta paha dengan gelang panggul.',
      'Sendi Engsel (satu arah): Siku, lutut, dan ruas jari tangan/kaki.',
      'Sendi Putar (memutar): Tulang atlas (leher) dengan tengkorak, serta hasta dengan pengumpil.',
      'Sendi Pelana (dua arah): Pangkal ibu jari tangan dengan telapak tangan.',
      'Sendi Geser (menggeser): Pergelangan tangan, pergelangan kaki, dan ruas tulang belakang.',
    ],
    caseStudy: 'Saat menendang bola ke depan, sendi engsel pada lutut menekuk dan meluruskan kaki dalam satu arah.',
    misconception: 'Sendi engsel pada siku hanya bergerak satu arah, sedangkan bahu bergerak bebas ke segala arah karena bersendi peluru.',
  },
  9: {
    concept: 'Otot',
    points: [
      'Otot Lurik (Rangka): Silindris panjang berlurik, banyak inti di tepi, bekerja SADAR, cepat lelah (lengan, betis).',
      'Otot Polos: Bentuk gelendong runcing di kedua ujung, 1 inti di tengah, bekerja TIDAK SADAR, tidak cepat lelah (lambung, usus).',
      'Otot Jantung: Silindris bercabang, inti di tengah, bekerja TIDAK SADAR dan terus-menerus di dinding jantung.',
    ],
    caseStudy: 'Usus terus melakukan gerak mendorong makanan tanpa kita perintah karena tersusun atas otot polos yang bekerja tak sadar.',
    misconception: 'Meskipun sama-sama berlurik, otot jantung berbentuk bercabang dan bekerja di luar kesadaran, berbeda dengan otot lurik rangka.',
  },
  10: {
    concept: 'Sistem Pernapasan Manusia',
    points: [
      'Rongga Hidung: Menyaring udara dengan rambut hidung serta menghangatkan & melembapkan udara dengan selaput lendir.',
      'Trakea: Memiliki silia (rambut getar) untuk menyaring debu yang lolos dari hidung.',
      'Bronkus: Cabang tenggorokan yang menyalurkan udara ke paru-paru kanan dan kiri.',
      'Alveolus: Gelembung halus paru-paru tempat pertukaran gas O2 dan CO2 secara difusi.',
    ],
    caseStudy: 'Saat menghirup napas dalam, diafragma berkontraksi menjadi mendatar sehingga volume rongga dada membesar dan udara masuk.',
    misconception: 'Pertukaran oksigen dan karbon dioksida terjadi di alveolus, bukan di trakea atau bronkus.',
  },
  11: {
    concept: 'Sistem Pencernaan Pada Manusia',
    points: [
      'Mulut: Pencernaan mekanik (gigi & lidah) dan kimiawi (enzim ptialin mengubah amilum menjadi gula).',
      'Kerongkongan: Mendorong makanan ke lambung dengan gerak peristaltik.',
      'Lambung: HCl membunuh kuman; enzim pepsin mengubah protein menjadi pepton; renin mengendapkan kasein susu.',
      'Usus Halus: Enzim Amilase, Tripsin, Lipase mencerna sari makanan lalu diserap jonjot usus (vili).',
      'Usus Besar: Menyerap air dan garam mineral serta pembusukan sisa makanan oleh bakteri E. coli.',
    ],
    caseStudy: 'Nasi yang dikunyah cukup lama terasa agak manis karena enzim ptialin di air liur mengubah zat tepung menjadi gula sederhana.',
    misconception: 'Di kerongkongan hanya terjadi gerak peristaltik (pencernaan mekanik), tidak ada pencernaan kimiawi oleh enzim.',
  },
  12: {
    concept: 'Kesehatan Organ',
    points: [
      'Sembelit (Konstipasi): Susah BAB karena kurang serat & air; dicegah dengan makan sayur/buah dan minum cukup air (±8 gelas/hari).',
      'Maag / GERD: Nyeri ulu hati akibat asam lambung naik; dicegah dengan makan teratur dan hindari makanan pedas, asam, serta kafein.',
      'Jantung Koroner / Hipertensi: Dicegah dengan olahraga teratur, diet rendah garam dan lemak jenuh, serta istirahat cukup.',
    ],
    caseStudy: 'Penderita diabetes dianjurkan membatasi makanan tinggi glukosa dan rutin berolahraga ringan agar kadar gula darah stabil.',
    misconception: 'Kebutuhan air minum harian anak/dewasa rata-rata sekitar 8 gelas atau 2 liter per hari, bukan 8 liter.',
  },
  13: {
    concept: 'Peredaran Darah pada Manusia',
    points: [
      'Bagian Kanan Jantung (Serambi & Bilik Kanan): Mengandung darah kotor kaya CO2.',
      'Bagian Kiri Jantung (Serambi & Bilik Kiri): Mengandung darah bersih kaya O2.',
      'Peredaran Darah Kecil: Bilik Kanan -> Arteri Pulmonalis -> Paru-paru -> Vena Pulmonalis -> Serambi Kiri.',
      'Peredaran Darah Besar: Bilik Kiri -> Aorta -> Seluruh Tubuh -> Vena Cava -> Serambi Kanan.',
    ],
    caseStudy: 'Bilik kiri memiliki dinding otot paling tebal karena harus memompa darah bersih beroksigen ke seluruh tubuh melalui aorta.',
    misconception: 'Arteri pulmonalis adalah satu-satunya arteri yang membawa darah kaya CO2 (menuju paru-paru), bukan darah bersih.',
  },
  14: {
    concept: 'Panca Indera',
    points: [
      'Mata: Kornea (meneruskan cahaya), Iris (memberi warna & atur pupil), Pupil (lubang masuk cahaya), Lensa (memfokuskan cahaya), Retina (menangkap bayangan).',
      'Gangguan Mata: Miopi/rabun jauh (lensa cekung/negatif), Hipermetropi/rabun dekat (lensa cembung/positif), Presbiopi (lensa rangkap).',
      'Telinga: Daun telinga (menangkap bunyi), Gendang telinga (bergetar), Tulang pendengaran (meneruskan getaran), Koklea (mengubah getaran menjadi sinyal listrik).',
    ],
    caseStudy: 'Saat menatap layar ponsel terlalu dekat dan lama, otot siliaris mata menegang sehingga pandangan jauh tampak buram sesaat.',
    misconception: 'Saluran setengah lingkaran di telinga berfungsi menjaga keseimbangan tubuh, bukan sebagai saraf penangkap getaran bunyi.',
  },
  15: {
    concept: 'Perkembangbiakan Hewan dan Tumbuhan',
    points: [
      'Hewan: Ovipar (bertelur: ayam, penyu), Vivipar (melahirkan: sapi, paus, kelelawar), Ovovivipar (bertelur-melahirkan: kadal, ular boa, kuda laut).',
      'Vegetatif Alami: Tunas (pisang), Tunas adventif (cocor bebek), Umbi batang (kentang), Umbi lapis (bawang merah), Rizoma (jahe, kunyit), Geragih (stroberi).',
      'Vegetatif Buatan: Mencangkok (mangga, jambu), Setek batang (singkong, mawar), Merunduk (alamanda, melati).',
    ],
    caseStudy: 'Pohon mangga yang dicangkok menghasilkan buah lebih cepat dengan sifat sama persis seperti induknya, tetapi akarnya kurang kuat.',
    misconception: 'Kentang berkembang biak dengan umbi batang (memiliki mata tunas), sedangkan singkong berkembang biak dengan umbi akar atau setek batang.',
  },
  16: {
    concept: 'Perkembangan dan Pertumbuhan Manusia',
    points: [
      'Pertumbuhan bersifat kuantitatif (bertambah tinggi/berat) dan tidak dapat kembali ke ukuran semula.',
      'Ciri Primer Pubertas: Laki-laki mengalami mimpi basah (produksi sel sperma); Perempuan mengalami menstruasi (matangnya ovum).',
      'Ciri Sekunder Laki-laki: Tumbuh jakun, suara membesar, dada membidang.',
      'Ciri Sekunder Perempuan: Pinggul melebar, payudara membesar, suara lebih nyaring/lembut.',
    ],
    caseStudy: 'Perubahan suara menjadi lebih berat dan tumbuhnya jakun menandai ciri sekunder masa pubertas pada anak laki-laki.',
    misconception: 'Menstruasi dan mimpi basah adalah ciri primer (kematangan fungsi reproduksi), sedangkan perubahan bentuk tubuh adalah ciri sekunder.',
  },
  17: {
    concept: 'Sifat-Sifat Bahan Dasar',
    points: [
      'Logam (besi, aluminium, baja): Kuat, keras, serta penghantar panas dan listrik yang baik (panci, wajan).',
      'Karet: Lentur, elastis, kedap air, dan isolator listrik (ban kendaraan, sol sepatu).',
      'Plastik: Ringan, kedap air, mudah dibentuk, tidak berkarat, isolator panas (jas hujan, gagang panci).',
      'Tanah Liat: Plastis saat basah sehingga mudah dibentuk, lalu keras dan tahan panas setelah dibakar (gerabah, genteng).',
    ],
    caseStudy: 'Perajin gerabah Kasongan memanfaatkan tanah liat karena bersifat lentur/plastis saat basah dan mengeras kuat setelah dibakar.',
    misconception: 'Pada peralatan masak, bagian wadah dibuat dari logam (konduktor) agar cepat panas, sedangkan pegangan memakai kayu/plastik (isolator).',
  },
  18: {
    concept: 'Benda dan Sifatnya',
    points: [
      'Benda Padat: Bentuk dan volume TETAP, susunan partikel rapat dan teratur (batu, kayu, besi).',
      'Benda Cair: Bentuk berubah mengikuti wadahnya, volume TETAP, mengalir dari tempat tinggi ke rendah (air, minyak).',
      'Benda Gas: Bentuk dan volume BERUBAH memenuhi seluruh ruangan, partikel bergerak bebas (udara, oksigen, uap air).',
    ],
    caseStudy: 'Air sirup yang dipindahkan dari botol ke gelas berubah bentuk mengikuti gelas, tetapi volumenya tetap sama.',
    misconception: 'Pasir atau gula pasir tetap termasuk benda padat karena setiap butirnya memiliki bentuk dan volume tetap.',
  },
  19: {
    concept: 'Perubahan Wujud Benda',
    points: [
      'Menyerap Kalor (Panas): Mencair (Padat -> Cair), Menguap (Cair -> Gas), Menyublim (Padat -> Gas: es kering, kapur barus).',
      'Melepas Kalor (Dingin): Membeku (Cair -> Padat: pembuatan gula aren/es), Mengembun (Gas -> Cair), Mengkristal (Gas -> Padat: salju).',
    ],
    caseStudy: 'Kapur barus di lemari lama-kelamaan mengecil karena menyublim dari wujud padat langsung menjadi gas beraroma wangi.',
    misconception: 'Titik-titik air di luar gelas berisi es bukan air yang merembes menembus kaca, melainkan uap air di udara yang mengembun.',
  },
  20: {
    concept: 'Panas/Kalor dan Perpindahannya',
    points: [
      'Konduksi: Perpindahan panas lewat zat padat tanpa perpindahan partikel zat perantaranya (sendok logam panas saat mengaduk teh).',
      'Konveksi: Perpindahan panas lewat zat cair/gas disertai aliran partikel zatnya (air mendidih, angin darat & laut).',
      'Radiasi: Perpindahan panas tanpa zat perantara/medium (sinar matahari ke bumi, hangat di dekat api unggun).',
    ],
    caseStudy: 'Terjadinya angin darat pada malam hari dan angin laut pada siang hari merupakan contoh perpindahan kalor secara konveksi di udara.',
    misconception: 'Panas matahari sampai ke bumi melalui radiasi karena melewati ruang hampa udara di luar angkasa.',
  },
  21: {
    concept: 'Kemampuan Benda Menghantarkan Panas',
    points: [
      'Konduktor Panas: Besi, tembaga, aluminium, baja (dipakai untuk alas setrika, wajan, panci).',
      'Isolator Panas: Kayu, plastik, ebonit, kain, kaca, gabus, udara (dipakai untuk gagang panci, termos, selimut).',
      'Termos memakai kaca berlapis perak (cegah radiasi) dan ruang hampa udara (cegah konduksi & konveksi).',
    ],
    caseStudy: 'Saat memegang sendok kayu dan sendok logam yang dicelup ke air panas, hanya sendok logam yang terasa panas karena bersifat konduktor.',
    misconception: 'Selimut wol tidak menghasilkan panas sendiri; kain wol bersifat isolator sehingga menahan panas tubuh agar tidak lepas ke udara.',
  },
  22: {
    concept: 'Pemuaian dan Penyusutan',
    points: [
      'Rel kereta api dipasang bercelah agar tidak melengkung saat memuai terkena panas matahari siang hari.',
      'Kabel listrik dipasang agak kendur agar tidak putus saat menyusut pada malam hari yang dingin.',
      'Bingkai kaca jendela dibuat agak longgar agar kaca tidak pecah ketika memuai.',
      'Gelas kaca tebal bisa retak saat dituangi air mendidih karena bagian dalam memuai lebih cepat daripada bagian luar.',
    ],
    caseStudy: 'Tutup botol logam yang sulit dibuka dapat disiram air panas sebentar agar logam tutup botol memuai dan menjadi lebih longgar.',
    misconception: 'Kabel listrik dipasang kendur bukan untuk mengantisipasi pemuaian agar kencang, melainkan agar tidak putus saat menyusut di suhu dingin.',
  },
  23: {
    concept: 'Pengaruh Gaya terhadap Benda',
    points: [
      'Mengubah benda diam menjadi bergerak: Menendang bola diam, menarik koper.',
      'Mengubah benda bergerak menjadi diam: Mengerem sepeda, kiper menangkap bola.',
      'Mengubah arah & kecepatan: Memukul bola kasti, mengayuh sepeda lebih kuat.',
      'Mengubah bentuk benda: Meremas kaleng, menabrak hingga rangka sepeda penyok, membentuk tanah liat.',
    ],
    caseStudy: 'Saat sepeda melaju menabrak pohon, terjadi gaya yang menghentikan benda bergerak sekaligus mengubah bentuk bagian depan sepeda.',
    misconception: 'Gaya gesek tidak selalu merugikan; gaya gesek pada ban dan kampas rem sangat dibutuhkan agar kendaraan dapat berhenti aman.',
  },
  24: {
    concept: 'Penggunaan Energi Alternatif',
    points: [
      'PLTA / Mikrohidro: Memanfaatkan aliran air sungai deras untuk memutar turbin generator.',
      'PLTS (Sel Surya): Mengubah energi cahaya matahari langsung menjadi energi listrik.',
      'PLTB (Bayu/Angin): Memanfaatkan hembusan angin di pesisir pantai/bukit untuk memutar turbin angin.',
      'Biogas & Biodiesel: Biogas dari kotoran ternak (metana); biodiesel dari minyak jarak atau kelapa sawit.',
    ],
    caseStudy: 'Wilayah pesisir pantai yang berangin kencang sangat cocok mengembangkan Pembangkit Listrik Tenaga Bayu (PLTB).',
    misconception: 'Energi nuklir dan batu bara tidak termasuk energi alternatif ramah lingkungan terbarukan seperti angin, air, dan matahari.',
  },
  25: {
    concept: 'Perubahan Energi',
    points: [
      'Listrik -> Panas: Setrika, microwave, rice cooker, solder listrik, pemanggang roti.',
      'Listrik -> Gerak: Mesin cuci, blender, kipas angin, bor listrik.',
      'Listrik -> Cahaya & Bunyi: Televisi, komputer/laptop, ponsel.',
      'Kimia -> Listrik -> Cahaya: Senter bertenaga baterai.',
    ],
    caseStudy: 'Mesin cuci dan blender memiliki kesamaan perubahan energi karena keduanya mengubah energi listrik menjadi gerak putar.',
    misconception: 'Televisi dan laptop mengubah energi listrik menjadi cahaya dan bunyi sekaligus, bukan hanya menjadi energi panas.',
  },
  26: {
    concept: 'Sifat Magnet',
    points: [
      'Magnet memiliki kutub Utara (U) dan Selatan (S) dengan gaya tarik terkuat di ujung kutubnya.',
      'Kutub senama (U-U / S-S) tolak-menolak; kutub tidak senama (U-S) tarik-menarik.',
      'Gaya magnet dapat menembus benda tipis nonmagnetik seperti kertas, plastik, atau kaca.',
      'Cara membuat magnet: Menggosok searah, induksi, dan elektromagnet (arus listrik DC).',
    ],
    caseStudy: 'Paku besi yang dililit kawat tembaga dan dihubungkan ke baterai akan berubah menjadi elektromagnet sementara.',
    misconception: 'Aluminium dan tembaga adalah logam nonmagnetik sehingga tidak dapat ditarik oleh magnet.',
  },
  27: {
    concept: 'Rangkaian Listrik',
    points: [
      'Rangkaian seri disusun berurutan satu jalur; jika satu lampu putus, semua lampu padam.',
      'Rangkaian paralel disusun bercabang; nyala lampu sama terang dan satu cabang padam tidak memadamkan cabang lain.',
      'Sakelar berfungsi memutus dan menyambungkan aliran arus listrik dalam rangkaian tertutup.',
    ],
    caseStudy: 'Lampu di rumah dipasang secara paralel agar kita dapat menyalakan lampu kamar tanpa menyalakan lampu dapur.',
    misconception: 'Rangkaian terbuka tidak dapat mengalirkan arus listrik; lampu hanya menyala saat rangkaian tertutup.',
  },
  28: {
    concept: 'Sifat Cahaya',
    points: [
      'Merambat lurus: Berkas cahaya senter di malam hari atau sinar matahari lewat celah atap.',
      'Menembus benda bening: Cahaya melewati kaca penutup senter, kaca jendela, dan air jernih.',
      'Dipantulkan (Refleksi): Reflektor senter, cermin datar, dan spion cembung.',
      'Dibiaskan (Refraksi): Pensil tampak patah dalam gelas air; dasar kolam terlihat dangkal.',
      'Diuraikan (Dispersi): Terbentuknya pelangi dan cahaya putih menembus prisma.',
    ],
    caseStudy: 'Saat senter dinyalakan, cahaya lampu dipantulkan oleh reflektor bagian dalam lalu menembus kaca bening ke arah depan.',
    misconception: 'Spion kendaraan menggunakan cermin cembung agar bayangan tampak lebih luas, bukan cermin cekung.',
  },
  29: {
    concept: 'Percobaan Bunyi',
    points: [
      'Bunyi dihasilkan benda bergetar dan merambat paling cepat pada zat PADAT, lalu CAIR, lalu GAS (tidak merambat di hampa udara).',
      'Semakin kecil/pendek ukuran tabung angklung, bilah xilofon, atau dawai gitar, getaran makin cepat sehingga nada makin TINGGI.',
      'Botol kaca berisi air: jika DIPUKUL nada tertinggi pada air paling sedikit; jika DITIUP nada tertinggi pada air paling banyak.',
    ],
    caseStudy: 'Satu set angklung memiliki ukuran tabung bambu berbeda-beda agar dapat memainkan tangga nada dari rendah ke tinggi.',
    misconception: 'Tabung bambu angklung yang besar dan panjang menghasilkan nada rendah, sedangkan tabung kecil menghasilkan nada tinggi.',
  },
  30: {
    concept: 'Siklus Air',
    points: [
      'Evaporasi: Penguapan air laut, sungai, dan danau oleh panas matahari.',
      'Transpirasi: Penguapan air dari permukaan daun tumbuhan.',
      'Kondensasi: Pengembunan uap air menjadi awan di atmosfer.',
      'Presipitasi: Jatuhnya titik air hujan atau salju ke permukaan bumi.',
      'Infiltrasi: Peresapan air hujan ke dalam tanah menjadi cadangan air tanah.',
    ],
    caseStudy: 'Pembuatan lubang biopori dan menjaga hutan kota meningkatkan tahap infiltrasi sehingga mengurangi genangan banjir.',
    misconception: 'Penguapan dari tumbuhan disebut transpirasi, sedangkan dari badan air terbuka disebut evaporasi.',
  },
  31: {
    concept: 'Planet dalam Tata Surya',
    points: [
      'Merkurius: Terkecil & terdekat matahari (revolusi tercepat 88 hari). Venus: Terpanas, rotasi timur ke barat.',
      'Bumi: Berpenghuni, punya air cair. Mars: Planet merah dengan satelit Phobos & Deimos.',
      'Jupiter: Planet terbesar dengan kala rotasi tercepat (±10 jam). Saturnus: Cincin es megah, satelit Titan.',
      'Uranus: Terdingin, sumbu miring 98°. Neptunus: Terjauh dari matahari dengan kala revolusi terlama (165 tahun).',
    ],
    caseStudy: 'Meskipun Merkurius paling dekat dengan Matahari, Venus lebih panas karena atmosfer CO2-nya memerangkap panas (efek rumah kaca).',
    misconception: 'Kala revolusi terlama dimiliki oleh Neptunus (planet terjauh), sedangkan rotasi tercepat dimiliki Jupiter.',
  },
  32: {
    concept: 'Gerhana Matahari dan Bulan',
    points: [
      'Gerhana Matahari (Matahari - Bulan - Bumi): Siang hari saat bulan baru. Umbra -> total; penumbra -> sebagian; apogee -> cincin.',
      'Gerhana Bulan (Matahari - Bumi - Bulan): Malam hari saat bulan purnama. Masuk umbra penuh -> total; sebagian di umbra -> sebagian.',
    ],
    caseStudy: 'Saat seluruh piringan bulan masuk tepat ke dalam bayangan inti (umbra) bumi, penduduk melihat gerhana bulan total berwarna kemerahan.',
    misconception: 'Pada gerhana bulan, bumi berada di antara matahari dan bulan, bukan bulan yang berada di antara matahari dan bumi.',
  },
  33: {
    concept: 'Gerakan Bumi dan Bulan',
    points: [
      'Akibat Rotasi Bumi: Siang dan malam, gerak semu harian matahari (terbit timur tenggelam barat), perbedaan waktu WIB/WITA/WIT.',
      'Akibat Revolusi Bumi: Pergantian musim, perbedaan lamanya siang & malam, gerak semu tahunan matahari, kalender Masehi.',
      'Akibat Gerak Bulan: Fase bulan, pasang surut air laut, dasar kalender Hijriah/Komariah.',
    ],
    caseStudy: 'Perbedaan waktu pukul 10.00 WIB di Yogyakarta dan 12.00 WIT di Papua terjadi karena rotasi bumi dari barat ke timur.',
    misconception: 'Kalender Hijriah dihitung berdasarkan revolusi bulan mengelilingi bumi, sedangkan kalender Masehi berdasarkan revolusi bumi.',
  },
  34: {
    concept: 'Sumber Daya Alam',
    points: [
      'Bahan Pangan & Minuman: Padi, jagung, kedelai, daging, telur, susu, kunyit, jahe, temulawak, rosela.',
      'Bahan Sandang (Pakaian): Kapas (termasuk serat randu/kapuk), kepompong ulat sutra, bulu domba (wol), kulit hewan.',
      'Bahan Bangunan & Kerajinan: Kayu jati, bambu, rotan, tanah liat, batu kapur.',
      'Bahan Tambang & Energi: Minyak bumi, batu bara, gas alam, emas, nikel, timah.',
    ],
    caseStudy: 'Pengelolaan hasil pertanian padi, jagung, daging, telur, dan ikan secara optimal mendukung ketahanan dan swasembada pangan nasional.',
    misconception: 'Serat kapas atau randu dimanfaatkan untuk bahan sandang/kapuk, bukan sebagai sumber daya alam pangan.',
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
