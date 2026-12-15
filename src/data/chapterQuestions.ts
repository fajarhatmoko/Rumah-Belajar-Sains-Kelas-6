import type { QuizQuestion } from '../types';

export const chapterQuestionsBank: Record<number, QuizQuestion[]> = {
  // =====================================================================
  // BAB 1: Bentuk dan Fungsi Pancaindera (PDF Hal 4 - 11)
  // =====================================================================
  1: [
    {
      id: 'q_1_1',
      chapterId: 1,
      type: 'pg',
      indicator: 'Fungsi bagian telinga tengah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar penampang telinga berikut! Salah satu bagian telinga berfungsi menerima gelombang suara dan bergetar untuk menggerakkan tulang-tulang pendengaran di telinga tengah. Bagian yang dimaksud ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab01_soal_telinga.png',
      options: ['(1)', '(2)', '(3)', '(4)'],
      key: 0,
      explanation:
        'Nomor (1) adalah gendang telinga (membran timpani) yang bergetar saat menerima gelombang suara, lalu menggerakkan tulang martil, landasan, dan sanggurdi.',
    },
    {
      id: 'q_1_2',
      chapterId: 1,
      type: 'mcma',
      indicator: 'Bagian mata dan fungsinya pada kartu',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Fahila membuat kartu bagian mata beserta fungsinya untuk bagian T, U, dan V seperti pada gambar. Tentukan tanggapan perbaikan yang benar tentang kartu Fahila! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab01_soal_mata.png',
      options: [
        'Fungsi T seharusnya menangkap bayangan benda yang dilihat',
        'Fungsi U seharusnya meneruskan rangsang cahaya ke otak',
        'Fungsi V seharusnya mengatur banyak sedikitnya cahaya yang masuk ke mata',
      ],
      keys: [0, 1],
      explanation:
        'Bagian T adalah retina (menangkap bayangan benda) dan U adalah saraf optik (meneruskan rangsang ke otak). Bagian V adalah lensa mata yang memang memfokuskan cahaya ke retina, sedangkan pengatur banyak sedikitnya cahaya adalah iris/pupil.',
    },
    {
      id: 'q_1_3',
      chapterId: 1,
      type: 'pg',
      indicator: 'Peran retina, bintik kuning, dan sel kerucut',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang anak dapat melihat bentuk benda saat cahaya redup di malam hari, tetapi kesulitan membedakan warna merah dan hijau dengan jelas pada siang hari. Bagian mata yang paling mungkin mengalami gangguan pada kasus tersebut adalah ....',
      imageUrl: '/assets/materi/bab01_mata.png',
      options: [
        'kornea yang berfungsi membiaskan cahaya pertama kali',
        'sel kerucut pada retina yang peka terhadap warna',
        'vitreous humor yang menjaga bentuk bola mata',
        'sklera yang melindungi bagian luar bola mata',
      ],
      key: 1,
      explanation:
        'Retina memiliki sel batang (peka terhadap cahaya redup/hitam-putih) dan sel kerucut (peka terhadap warna). Gangguan pada sel kerucut menyebabkan kelainan membedakan warna atau buta warna.',
    },
    {
      id: 'q_1_4',
      chapterId: 1,
      type: 'kategori',
      indicator: 'Evaluasi fungsi bagian-bagian mata',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati pernyataan tentang anatomi mata berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Iris mengatur besar kecilnya pupil sehingga mengendalikan banyak sedikitnya cahaya yang masuk.',
          answer: 0,
        },
        {
          text: 'Bintik buta merupakan bagian retina yang menghasilkan penglihatan paling tajam dan detail.',
          answer: 1,
        },
        {
          text: 'Koroid kaya pembuluh darah untuk menyuplai nutrisi dan menyerap cahaya berlebih.',
          answer: 0,
        },
      ],
      explanation:
        'Iris mengatur besar kecilnya pupil (Benar) dan koroid menyuplai nutrisi serta menyerap cahaya berlebih (Benar). Penglihatan paling tajam terjadi di bintik kuning (makula), bukan bintik buta (Salah).',
    },
    {
      id: 'q_1_5',
      chapterId: 1,
      type: 'pg',
      indicator: 'Gangguan refraksi mata dan lensa kacamata',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Reno tidak dapat membaca tulisan di papan tulis dari bangku belakang sehingga bayangan benda jatuh di depan retina. Agar bayangan kembali jatuh tepat di retina, kacamata yang sesuai digunakan Reno berlensa ....',
      options: [
        'cembung karena Reno mengalami hipermetropi',
        'cekung atau negatif karena Reno mengalami miopi',
        'rangkap karena Reno mengalami presbiopi',
        'silindris karena kelengkungan kornea tidak rata',
      ],
      key: 1,
      explanation:
        'Kesulitan melihat benda jauh disebut rabun jauh (miopi), terjadi karena bayangan jatuh di depan retina dan ditolong dengan kacamata berlensa cekung (negatif).',
    },
    {
      id: 'q_1_6',
      chapterId: 1,
      type: 'pg',
      indicator: 'Fungsi saluran setengah lingkaran dan Eustachius',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat pesawat lepas landas atau menuju dataran tinggi, telinga terasa berdengung atau pengap lalu kembali normal setelah menelan ludah. Bagian telinga yang berperan menyamakan tekanan udara di telinga tengah dan luar tersebut adalah ....',
      imageUrl: '/assets/materi/bab01_telinga.png',
      options: [
        'koklea atau rumah siput',
        'saluran setengah lingkaran',
        'saluran Eustachius',
        'tulang sanggurdi',
      ],
      key: 2,
      explanation:
        'Saluran Eustachius menghubungkan telinga tengah dengan rongga mulut/faring untuk menyeimbangkan tekanan udara antara bagian dalam dan luar gendang telinga.',
    },
    {
      id: 'q_1_7',
      chapterId: 1,
      type: 'mcma',
      indicator: 'Gangguan pada bagian telinga luar, tengah, dan dalam',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang siswa mengeluhkan rasa pusing berputar (vertigo), telinga terasa penuh, dan terdengar suara berdenging. Pilih pernyataan yang tepat terkait kondisi telinga dalam! (Jawaban benar lebih dari satu)',
      options: [
        'Gejala tersebut berkaitan dengan Penyakit Meniere di telinga dalam',
        'Suara berdenging tanpa sumber bunyi dari luar disebut tinnitus',
        'Gangguan keseimbangan tubuh terjadi karena saluran telinga luar menghasilkan serumen',
        'Saluran setengah lingkaran di telinga dalam berfungsi mendeteksi gerakan kepala dan keseimbangan',
      ],
      keys: [0, 1, 3],
      explanation:
        'Penyakit Meniere dan tinnitus terjadi di telinga dalam, sedangkan saluran setengah lingkaran mengatur keseimbangan tubuh. Serumen di telinga luar berfungsi menangkap debu dan kuman, bukan menyebabkan gangguan keseimbangan.',
    },
    {
      id: 'q_1_8',
      chapterId: 1,
      type: 'pg',
      indicator: 'Mekanisme indera penciuman (hidung)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika terserang pilek berat, seseorang sering mengalami gangguan hilangnya kemampuan mencium aroma masakan. Urutan kerja hidung yang terhambat pada peristiwa tersebut adalah molekul bau gagal mencapai ....',
      imageUrl: '/assets/materi/bab01_hidung.png',
      options: [
        'papila pengecap lalu menuju saraf optik',
        'reseptor olfaktori untuk diteruskan ke otak lewat saraf olfaktori',
        'kelenjar serumen untuk disaring oleh rambut halus',
        'lapisan dermis untuk diteruskan oleh reseptor tekanan',
      ],
      key: 1,
      explanation:
        'Molekul bau di udara dideteksi oleh reseptor olfaktori di rongga hidung bagian atas lalu sinyal dikirim ke otak oleh saraf olfaktori; gangguan kehilangan penciuman disebut anosmia.',
    },
    {
      id: 'q_1_9',
      chapterId: 1,
      type: 'kategori',
      indicator: 'Indera pengecap (lidah) dan indera peraba (kulit)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar lidah dan kulit sebagai indera pengecap serta peraba, lalu tentukan Benar atau Salah setiap pernyataan berikut!',
      imageUrl: '/assets/materi/bab01_lidah.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Lidah mampu mengecap lima rasa dasar yaitu manis, asam, asin, pahit, dan umami (gurih) melalui papila.',
          answer: 0,
        },
        {
          text: 'Kondisi hilangnya kemampuan lidah mengecap rasa disebut disgeusia, sedangkan perubahan rasa disebut ageusia.',
          answer: 1,
        },
        {
          text: 'Kulit memiliki reseptor sentuhan pada lapisan epidermis dan dermis untuk merasakan suhu, tekanan, dan rasa sakit.',
          answer: 0,
        },
      ],
      explanation:
        'Lidah mengecap 5 rasa termasuk umami (Benar) dan kulit memiliki reseptor sentuhan (Benar). Pernyataan kedua terbalik: hilangnya kemampuan mengecap rasa adalah ageusia, sedangkan perubahan rasa adalah disgeusia.',
    },
    {
      id: 'q_1_10',
      chapterId: 1,
      type: 'pg',
      indicator: 'Perbandingan fungsi panca indera dan perawatannya',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Nadia sering membersihkan telinga menggunakan korek kuping hingga terlalu dalam dan membaca buku sambil tiduran di ruang redup. Dampak jangka panjang yang paling tepat dari kebiasaan Nadia adalah ....',
      imageUrl: '/assets/materi/bab01_kulit.png',
      options: [
        'risiko perforasi gendang telinga serta gangguan akomodasi lensa mata menuju miopi',
        'meningkatnya produksi serumen sehingga telinga menjadi lebih peka terhadap suara',
        'kerusakan papila lidah dan berkurangnya reseptor olfaktori hidung',
        'terganggunya lapisan epidermis kulit karena tekanan bola mata meningkat',
      ],
      key: 0,
      explanation:
        'Mengorek telinga terlalu dalam dapat melukai/membuat gendang telinga pecah (perforasi) atau mendorong serumen ke dalam, sedangkan membaca sambil tiduran di cahaya redup membuat mata lelah dan memicu miopi.',
    },
  ],

  // =====================================================================
  // BAB 2: Daur Hidup Hewan (PDF Hal 12 - 15)
  // =====================================================================
  2: [
    {
      id: 'q_2_1',
      chapterId: 2,
      type: 'pg',
      indicator: 'Teka-teki silang metamorfosis sempurna',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan TTS tentang hewan yang memiliki kesamaan tahapan daur hidup dengan kupu-kupu berikut! Petunjuk: (1 menurun) imago membawa penyakit; (2 mendatar) tahap daur hidupnya merusak pohon kelapa; (3 mendatar) salah satu tahapnya berada di air. Isian yang tepat adalah ....',
      imageUrl: '/assets/materi/bab02_soal_tts.png',
      options: [
        '1 lebah, 2 ngengat, 3 capung',
        '1 rayap, 2 klabang, 3 biawak',
        '1 rayap, 2 kumbang, 3 nyamuk',
        '1 lalat, 2 kumbang, 3 nyamuk',
      ],
      key: 3,
      explanation:
        'Hewan bermetamorfosis sempurna seperti kupu-kupu meliputi lalat (imago pembawa penyakit), kumbang (kumbang kelapa merusak tanaman), dan nyamuk (jentik/larva hidup di air).',
    },
    {
      id: 'q_2_2',
      chapterId: 2,
      type: 'kategori',
      indicator: 'Klasifikasi empat hewan bermetamorfosis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan keempat hewan: (1) ngengat, (2) lalat, (3) lebah, dan (4) laron. Tentukan Benar atau Salah setiap pernyataan berikut!',
      imageUrl: '/assets/materi/bab02_soal_hewan4.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Hewan nomor (1) dan (2) mengalami metamorfosis sempurna.',
          answer: 0,
        },
        {
          text: 'Tahap pupa dialami oleh hewan nomor (1) dan (3).',
          answer: 0,
        },
        {
          text: 'Metamorfosis tidak sempurna dialami oleh hewan nomor (3) dan (4).',
          answer: 1,
        },
      ],
      explanation:
        'Ngengat (1), lalat (2), dan lebah (3) mengalami metamorfosis sempurna karena melewati fase pupa, sedangkan hanya laron/rayap (4) yang mengalami metamorfosis tidak sempurna.',
    },
    {
      id: 'q_2_3',
      chapterId: 2,
      type: 'pg',
      indicator: 'Perbedaan metamorfosis sempurna dan tidak sempurna',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perbedaan paling mendasar antara daur hidup kupu-kupu dan daur hidup belalang sebagaimana ditunjukkan gambar siklus hidupnya adalah ....',
      imageUrl: '/assets/materi/bab02_met_kupu.png',
      options: [
        'belalang mengalami fase larva sedangkan kupu-kupu langsung menjadi imago',
        'kupu-kupu melewati fase kepompong (pupa) dengan perubahan bentuk mencolok, sedangkan belalang melewati fase nimfa tanpa pupa',
        'belalang tidak mengalami fase telur dalam siklus hidupnya',
        'kupu-kupu muda mirip bentuk induknya sejak menetas dari telur',
      ],
      key: 1,
      explanation:
        'Kupu-kupu mengalami metamorfosis sempurna (Telur → Larva/Ulat → Pupa/Kepompong → Imago), sedangkan belalang mengalami metamorfosis tidak sempurna (Telur → Nimfa → Dewasa) tanpa fase pupa.',
    },
    {
      id: 'q_2_4',
      chapterId: 2,
      type: 'mcma',
      indicator: 'Pengelompokan hewan metamorfosis sempurna',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Dari daftar hewan berikut, pilihlah semua hewan yang mengalami metamorfosis sempurna! (Jawaban benar lebih dari satu)',
      options: [
        'Katak (Telur → Berudu → Berudu berkaki → Katak muda → Katak dewasa)',
        'Capung (Telur → Nimfa → Capung dewasa)',
        'Nyamuk (Telur → Jentik → Pupa → Nyamuk dewasa)',
        'Lebah dan semut (Telur → Larva → Pupa → Dewasa)',
      ],
      keys: [0, 2, 3],
      explanation:
        'Menurut klasifikasi materi, katak, nyamuk, lebah, semut, kumbang, lalat, kupu-kupu, dan ngengat mengalami metamorfosis sempurna, sedangkan capung mengalami metamorfosis tidak sempurna.',
    },
    {
      id: 'q_2_5',
      chapterId: 2,
      type: 'pg',
      indicator: 'Metamorfosis tidak sempurna pada belalang dan serangga lain',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang siswa menemukan serangga muda yang bentuk tubuhnya sudah menyerupai induknya, hanya saja berukuran lebih kecil dan belum memiliki sayap. Tahapan dan kelompok hewan yang sesuai dengan temuan tersebut adalah ....',
      imageUrl: '/assets/materi/bab02_met_belalang.png',
      options: [
        'larva pada kupu-kupu, kumbang, dan lalat',
        'nimfa pada belalang, jangkrik, kecoak, dan capung',
        'pupa pada nyamuk, lebah, dan semut',
        'berudu pada katak dan kerbau',
      ],
      key: 1,
      explanation:
        'Hewan muda pada metamorfosis tidak sempurna disebut nimfa yang bentuknya mirip hewan dewasa namun belum bersayap sempurna, terjadi pada belalang, jangkrik, kecoak/lipas, capung, dan laron.',
    },
    {
      id: 'q_2_6',
      chapterId: 2,
      type: 'pg',
      indicator: 'Daur hidup hewan tanpa metamorfosis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seekor anak ayam menetas dari telur dengan struktur tubuh berupa paruh, sayap, dan dua kaki seperti induknya, lalu hanya bertambah besar hingga dewasa. Kelompok hewan lain yang memiliki pola daur hidup serupa adalah ....',
      options: [
        'katak, nyamuk, dan lebah',
        'kucing, kerbau, dan burung',
        'capung, belalang, dan jangkrik',
        'kumbang, kecoak, dan kupu-kupu',
      ],
      key: 1,
      explanation:
        'Ayam, burung, kucing, sapi, dan kerbau merupakan hewan tanpa metamorfosis karena sejak lahir atau menetas bentuk tubuhnya sudah menyerupai induknya dan tidak mengalami perubahan bentuk mencolok.',
    },
    {
      id: 'q_2_7',
      chapterId: 2,
      type: 'pg',
      indicator: 'Urutan tahapan metamorfosis amfibi (katak)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di kolam sekolah, siswa mengamati telur berlendir yang menetas menjadi hewan berekor dan bernapas dengan insang, kemudian tumbuh dua kaki belakang lalu empat kaki hingga ekornya memendek. Urutan tahap yang benar adalah ....',
      options: [
        'Telur → Nimfa → Katak muda → Katak dewasa',
        'Telur → Berudu → Berudu 2 kaki → Berudu 4 kaki → Katak muda → Katak dewasa',
        'Telur → Larva → Pupa → Katak dewasa',
        'Berudu → Telur → Katak muda → Katak dewasa',
      ],
      key: 1,
      explanation:
        'Urutan daur hidup katak dimulai dari telur → berudu → berudu 2 kaki → berudu 4 kaki → katak muda → katak dewasa.',
    },
    {
      id: 'q_2_8',
      chapterId: 2,
      type: 'kategori',
      indicator: 'Keterkaitan daur hidup serangga dengan kehidupan manusia',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Tentukan Benar atau Salah pernyataan mengenai peran tahapan daur hidup serangga bagi manusia dan pertanian berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Tahap larva kupu-kupu (ulat) membantu penyerbukan bunga, sedangkan kupu-kupu dewasa memakan daun tanaman.',
          answer: 1,
        },
        {
          text: 'Menutup penampungan air dan menguras bak mandi bertujuan memutus fase larva (jentik) nyamuk sebelum menjadi imago.',
          answer: 0,
        },
        {
          text: 'Kecoak mengalami metamorfosis tidak sempurna karena dari telur langsung menjadi nimfa tanpa fase kepompong.',
          answer: 0,
        },
      ],
      explanation:
        'Ulat (larva) justru memakan daun tanaman sedangkan kupu-kupu dewasa (imago) mengisap nektar dan membantu penyerbukan (pernyataan 1 Salah). Pemberantasan jentik dan daur hidup kecoak pada pernyataan 2 dan 3 Benar.',
    },
    {
      id: 'q_2_9',
      chapterId: 2,
      type: 'mcma',
      indicator: 'Identifikasi tahap daur hidup pada serangga tidak sempurna',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pasangan hewan yang sama-sama tidak melewati fase pupa dalam siklus hidupnya! (Jawaban benar lebih dari satu)',
      options: [
        'Belalang dan jangkrik',
        'Kupu-kupu dan lalat',
        'Capung dan kecoak (lipas)',
        'Kucing dan burung',
      ],
      keys: [0, 2, 3],
      explanation:
        'Belalang, jangkrik, capung, dan kecoak mengalami metamorfosis tidak sempurna (tanpa pupa), sedangkan kucing dan burung tidak bermetamorfosis. Hanya kupu-kupu dan lalat yang melewati fase pupa.',
    },
    {
      id: 'q_2_10',
      chapterId: 2,
      type: 'pg',
      indicator: 'Analisis kekeliruan pengelompokan capung',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Santi mengelompokkan capung bersama nyamuk ke dalam kelompok metamorfosis sempurna dengan alasan larva keduanya hidup di air. Alasan yang paling tepat untuk meluruskan pendapat Santi adalah ....',
      options: [
        'capung tidak mengalami fase kepompong (pupa) melainkan fase nimfa setelah menetas',
        'capung adalah hewan tanpa metamorfosis seperti burung dan ayam',
        'nyamuk tidak pernah bertelur di air seperti capung',
        'capung mengalami fase ulat darat sebelum menjadi dewasa',
      ],
      key: 0,
      explanation:
        'Walaupun sama-sama memiliki tahap muda di air, capung hanya melewati Telur → Nimfa → Dewasa tanpa fase kepompong (pupa), sehingga capung termasuk metamorfosis tidak sempurna.',
    },
  ],

  // =====================================================================
  // BAB 3: Bagian Tubuh Hewan & Manfaat SDA (PDF Hal 16 - 17)
  // =====================================================================
  3: [
    {
      id: 'q_3_1',
      chapterId: 3,
      type: 'pg',
      indicator: 'Menentukan pasangan SDA dan manfaatnya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan empat kartu SDA dan manfaatnya pada gambar berikut: (I) Bambu, (II) Lidah buaya, (III) Sapi, dan (IV) Singkong. Pasangan SDA dan manfaatnya yang tepat ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab03_soal_sda.png',
      options: ['I dan II', 'I dan III', 'II dan III', 'II dan IV'],
      key: 1,
      explanation:
        'Bambu (I) tepat untuk bahan bangunan, mebel, dan kerajinan; Sapi (III) tepat untuk pangan, pupuk organik, dan kerajinan. Lidah buaya (II) bukan bahan nilon, dan singkong (IV) diolah menjadi bioetanol bukan biodiesel.',
    },
    {
      id: 'q_3_2',
      chapterId: 3,
      type: 'pg',
      indicator: 'Tabel pasangan SDA dan manfaatnya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan pasangan SDA dan manfaatnya berikut:\n1. Kelapa → minyak kelapa, sampo, dan bahan sandang\n2. Jahe → obat-obatan, bumbu masak, dan bahan kerajinan\n3. Kambing → bahan pangan, bahan baku industri, dan bahan sandang\n4. Ayam → bahan pangan, bahan baku kerajinan, dan bahan sandang\nPasangan yang tepat ditunjukkan oleh nomor ....',
      options: ['1', '2', '3', '4'],
      key: 2,
      explanation:
        'Kambing menghasilkan daging/susu (pangan), kulit/bahan baku industri, dan bahan sandang (wol/kulit). Kelapa bukan bahan sandang, jahe bukan bahan kerajinan, dan ayam bukan bahan sandang.',
    },
    {
      id: 'q_3_3',
      chapterId: 3,
      type: 'kategori',
      indicator: 'Fungsi bagian tubuh hewan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati pernyataan tentang fungsi bagian tubuh hewan berikut, lalu tentukan Benar atau Salah!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Sirip pada ikan berfungsi untuk berenang dan mengatur keseimbangan tubuh di dalam air.',
          answer: 0,
        },
        {
          text: 'Ekor pada hewan darat maupun air berfungsi sebagai alat keseimbangan tubuh saat bergerak.',
          answer: 0,
        },
        {
          text: 'Bulu pada burung hanya berfungsi sebagai alat terbang, bukan pelindung atau penutup tubuh.',
          answer: 1,
        },
      ],
      explanation:
        'Sirip membantu berenang dan keseimbangan di air (Benar) dan ekor menjaga keseimbangan saat bergerak (Benar). Bulu berfungsi utama sebagai penutup dan pelindung tubuh (Salah jika dikatakan bukan pelindung).',
    },
    {
      id: 'q_3_4',
      chapterId: 3,
      type: 'mcma',
      indicator: 'Identifikasi manfaat singkong, kelapa, lidah buaya, dan sapi',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilihlah pasangan sumber daya alam dan pemanfaatannya yang BENAR sesuai materi! (Jawaban benar lebih dari satu)',
      options: [
        'Singkong dimanfaatkan sebagai bahan pangan dan bahan baku bioetanol',
        'Lidah buaya dimanfaatkan sebagai bahan obat-obatan dan kosmetik',
        'Sapi dimanfaatkan sebagai bahan pangan, pupuk kandang, dan kerajinan kulit',
        'Jahe dimanfaatkan sebagai bahan baku kain sandang dan nilon',
      ],
      keys: [0, 1, 2],
      explanation:
        'Singkong untuk pangan dan bioetanol, lidah buaya untuk obat dan kosmetik, serta sapi untuk pangan, pupuk, dan kerajinan. Jahe digunakan untuk obat-obatan dan bumbu masak, bukan kain/nilon.',
    },
    {
      id: 'q_3_5',
      chapterId: 3,
      type: 'pg',
      indicator: 'Analisis kekeliruan bahan baku energi alternatif dari SDA',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Sebuah poster menyebutkan bahwa singkong dapat langsung diolah menjadi biodiesel, sedangkan minyak kelapa sawit menjadi bioetanol. Perbaikan informasi yang tepat adalah ....',
      options: [
        'singkong seharusnya diolah menjadi bioetanol, sedangkan minyak nabati kelapa sawit atau jarak menjadi biodiesel',
        'singkong dan kelapa sawit sama-sama menghasilkan biogas dari kotoran hewan',
        'keduanya hanya dapat digunakan sebagai bahan bangunan dan mebel',
        'singkong diolah menjadi bahan baku plastik nilon',
      ],
      key: 0,
      explanation:
        'Bahan berpati seperti singkong dan kentang diolah menjadi bioetanol, sedangkan bahan berlemak/minyak nabati seperti kelapa, sawit, dan biji jarak menjadi biodiesel.',
    },
    {
      id: 'q_3_6',
      chapterId: 3,
      type: 'pg',
      indicator: 'Manfaat bagian tubuh ayam dan kambing secara tepat',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pak Roni beternak ayam dan kambing sekaligus. Jika hasil ternaknya dikelompokkan berdasarkan kategori manfaat yang tepat, maka ....',
      options: [
        'ayam hanya bermanfaat sebagai bahan sandang dan bangunan',
        'bulu ayam dimanfaatkan untuk kerajinan seperti kemoceng/kok, sedangkan kulit/rambut kambing untuk kerajinan dan sandang',
        'kambing hanya menghasilkan pupuk tanpa nilai pangan maupun industri',
        'daging ayam dan kambing dimanfaatkan sebagai bahan pembuat nilon',
      ],
      key: 1,
      explanation:
        'Ayam menjadi sumber pangan (daging/telur) dan bahan kerajinan dari bulunya (bukan sandang), sedangkan kambing menjadi sumber pangan, bahan baku industri, dan bahan sandang.',
    },
    {
      id: 'q_3_7',
      chapterId: 3,
      type: 'mcma',
      indicator: 'Fungsi organ gerak luar hewan (kaki, sayap, mata)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang pengamat meneliti bagian tubuh burung elang dan ikan koi di taman kota. Pilih pernyataan fungsi organ luar hewan yang tepat! (Jawaban benar lebih dari satu)',
      options: [
        'Mata digunakan hewan untuk melihat keadaan sekitar dan mencari makanan',
        'Sayap pada burung berfungsi untuk terbang berpindah tempat',
        'Kaki berfungsi untuk bergerak, berjalan, berlari, atau melompat',
        'Sirip ikan berfungsi khusus untuk menggantikan fungsi mata saat malam hari',
      ],
      keys: [0, 1, 2],
      explanation:
        'Mata untuk melihat dan mencari makanan, sayap untuk terbang, kaki untuk berjalan/berlari/melompat, dan sirip untuk berenang serta menjaga keseimbangan di air.',
    },
    {
      id: 'q_3_8',
      chapterId: 3,
      type: 'pg',
      indicator: 'Pemanfaatan tumbuhan bambu dan jahe',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pengrajin desa mengolah batang bambu menjadi anyaman topi, kursi, dan kerangka rumah, sementara kelompok tani mengolah rimpang jahe. Pemanfaatan yang tepat untuk kedua SDA tersebut secara berturut-turut adalah ....',
      options: [
        'bambu untuk obat-obatan; jahe untuk bahan bangunan',
        'bambu untuk bangunan, mebel, dan kerajinan; jahe untuk obat-obatan dan bumbu masak',
        'bambu untuk bahan sandang; jahe untuk bahan kerajinan mebel',
        'bambu dan jahe sama-sama dijadikan minyak rambut dan sampo',
      ],
      key: 1,
      explanation:
        'Bambu dimanfaatkan sebagai bahan bangunan, mebel, dan kerajinan, sedangkan jahe dimanfaatkan sebagai obat-obatan dan bumbu masak.',
    },
    {
      id: 'q_3_9',
      chapterId: 3,
      type: 'kategori',
      indicator: 'Verifikasi manfaat SDA dalam kehidupan sehari-hari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah untuk setiap pasangan produk dan asal sumber daya alam berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Minyak kelapa dan sampo dapat memanfaatkan sumber daya alam kelapa.',
          answer: 0,
        },
        {
          text: 'Lidah buaya dimanfaatkan untuk pembuatan benang nilon dan bahan bangunan.',
          answer: 1,
        },
        {
          text: 'Bambu cocok digunakan sebagai bahan bangunan, mebel, dan barang kerajinan.',
          answer: 0,
        },
      ],
      explanation:
        'Kelapa untuk minyak kelapa dan sampo (Benar) dan bambu untuk bangunan, mebel, serta kerajinan (Benar). Lidah buaya bermanfaat untuk obat dan kosmetik, bukan bahan nilon maupun bangunan (Salah).',
    },
    {
      id: 'q_3_10',
      chapterId: 3,
      type: 'pg',
      indicator: 'Evaluasi pemanfaatan hewan ternak secara berkelanjutan',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Di sebuah desa, kotoran sapi yang dulunya dibuang ke parit kini diolah menjadi pupuk organik sementara daging dan susunya dijual serta kulitnya disamak untuk kerajinan. Keuntungan utama pengelolaan terpadu tersebut adalah ....',
      options: [
        'semua bagian dan limbah ternak menghasilkan manfaat ekonomi sekaligus mencegah pencemaran air',
        'sapi tidak lagi memerlukan pakan hijau setiap hari',
        'pupuk kandang dapat menggantikan kulit sapi untuk membuat jaket',
        'kulit sapi bisa diolah menjadi bumbu masak tradisional',
      ],
      key: 0,
      explanation:
        'Sapi memberi manfaat pangan (daging/susu), bahan kerajinan (kulit), dan pupuk organik dari kotorannya sehingga mengurangi limbah pencemar lingkungan.',
    },
  ],

  // =====================================================================
  // BAB 4: Pelestarian Sumber Daya Alam (PDF Hal 18 - 25)
  // =====================================================================
  4: [
    {
      id: 'q_4_1',
      chapterId: 4,
      type: 'pg',
      indicator: 'Penanganan sampah kawasan wisata pantai',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan upaya menangani sampah plastik dan kaleng di wisata pantai:\nI. Menimbun sampah kaleng ke dalam tanah\nII. Menyediakan bak sampah berdasarkan jenisnya\nIII. Membakar sampah plastik yang menumpuk\nIV. Memanfaatkan sampah plastik dan kaleng menjadi kerajinan\nV. Mengumpulkan dan membawa sampah ke unit pengelola sampah\nUpaya yang tepat ditunjukkan nomor ....',
      options: ['I dan II', 'I dan III', 'II, III, dan V', 'II, IV, dan V'],
      key: 3,
      explanation:
        'Menimbun kaleng mencemari tanah dan membakar plastik menimbulkan polusi asap berbahaya. Langkah yang tepat adalah menyediakan tempat sampah terpilah (II), mendaur ulang menjadi kerajinan (IV), dan menyalurkan ke pengelola sampah (V).',
    },
    {
      id: 'q_4_2',
      chapterId: 4,
      type: 'mcma',
      indicator: 'Mencegah luapan sungai dari lingkungan keluarga',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Warga mengeluhkan sungai di dekat rumah meluap setiap tahun karena aliran air tersumbat seperti terlihat pada gambar. Pilih upaya pencegahan tepat yang bisa dimulai dari lingkungan keluarga! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab04_soal_banjir.png',
      options: [
        'Membuang sampah pada tempatnya agar tidak menyumbat aliran sungai',
        'Membuat sumur resapan air di halaman rumah',
        'Membersihkan aliran sungai dari tumpukan sampah secara berkala',
      ],
      keys: [0, 2],
      explanation:
        'Masalah utama pada ilustrasi adalah sungai yang meluap akibat sumbatan sampah. Maka solusinya tidak membuang sampah ke sungai dan rutin membersihkan sampah sungai; sumur resapan bermanfaat menyerap air hujan ke tanah, bukan mengatasi sumbatan sampah di badan sungai.',
    },
    {
      id: 'q_4_3',
      chapterId: 4,
      type: 'pg',
      indicator: 'Dampak alih fungsi hutan menjadi permukiman',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan pernyataan mengenai alih fungsi hutan menjadi permukiman elit berikut:\n(1) rusaknya habitat hewan dan tumbuhan\n(2) terjadinya hujan asam\n(3) berkurangnya keanekaragaman hayati\n(4) meningkatnya emisi gas karbon\n(5) hilangnya mata pencaharian warga sekitar\nDampak negatif alih fungsi hutan terhadap lingkungan ditunjukkan nomor ....',
      options: ['(1), (2), dan (3)', '(1), (3), dan (4)', '(3) dan (5)', '(4) dan (5)'],
      key: 1,
      explanation:
        'Pembukaan hutan menjadi permukiman merusak habitat alami (1), mengurangi keanekaragaman hayati (3), dan meningkatkan emisi gas karbon akibat berkurangnya pohon penyerap CO2 (4).',
    },
    {
      id: 'q_4_4',
      chapterId: 4,
      type: 'pg',
      indicator: 'Perilaku manusia yang menurunkan produksi oksigen',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan empat perilaku manusia pada gambar berikut! Perilaku yang secara langsung menyebabkan berkurangnya produksi oksigen di udara ditunjukkan oleh gambar ....',
      imageUrl: '/assets/materi/bab04_soal_oksigen.png',
      options: ['(I)', '(II)', '(III)', '(IV)'],
      key: 0,
      explanation:
        'Gambar (I) adalah penebangan hutan liar tanpa menanam kembali. Berkurangnya pohon hijau menyebabkan proses fotosintesis menurun sehingga produksi oksigen di udara ikut berkurang.',
    },
    {
      id: 'q_4_5',
      chapterId: 4,
      type: 'kategori',
      indicator: 'Pelestarian in situ dan ex situ',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah pernyataan mengenai pelestarian keanekaragaman hayati secara in situ dan ex situ berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Cagar alam, suaka margasatwa, dan taman nasional merupakan contoh pelestarian in situ di habitat asli.',
          answer: 0,
        },
        {
          text: 'Kebun binatang dan kebun raya merupakan contoh pelestarian in situ karena hewan tetap bebas di hutan.',
          answer: 1,
        },
        {
          text: 'Penangkaran hewan langka di luar habitat aslinya termasuk pelestarian ex situ.',
          answer: 0,
        },
      ],
      explanation:
        'Pelestarian in situ dilakukan di habitat asli (cagar alam, suaka margasatwa, taman nasional), sedangkan ex situ dilakukan di luar habitat asli (kebun binatang, kebun raya, penangkaran hewan).',
    },
    {
      id: 'q_4_6',
      chapterId: 4,
      type: 'pg',
      indicator: 'Konservasi tanah miring dan pencegahan abrasi pantai',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Desa A berada di lereng pegunungan dengan tanah mudah longsor, sedangkan Desa B berada di pesisir dengan garis pantai yang terus tergerus ombak. Upaya pelestarian yang tepat untuk kedua desa tersebut adalah ....',
      options: [
        'Desa A membuat terasering (sengkedan), Desa B menanam pohon mangrove/bakau',
        'Desa A menambang pasir pantai, Desa B membuat sumur artesis',
        'Desa A menebang habis pohon besar, Desa B membakar sampah pesisir',
        'Desa A melakukan rotasi tanaman air laut, Desa B membuat sengkedan laut',
      ],
      key: 0,
      explanation:
        'Terasering/sengkedan di lahan miring menahan laju air hujan agar tanah tidak tererosi dan longsor, sedangkan penanaman mangrove/bakau di pantai melindungi pesisir dari abrasi gelombang.',
    },
    {
      id: 'q_4_7',
      chapterId: 4,
      type: 'mcma',
      indicator: 'Upaya pelestarian tanah, air, dan hutan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua langkah nyata pelestarian sumber daya alam yang benar dalam kehidupan sehari-hari! (Jawaban benar lebih dari satu)',
      options: [
        'Menerapkan sistem tebang pilih dan tebang tanam serta mencegah illegal logging',
        'Memakai tas belanja dan botol minum yang dapat digunakan ulang (mengurangi limbah)',
        'Melakukan rotasi tanaman dan membuat sumur resapan untuk menjaga kesuburan tanah dan air',
        'Menggunakan bom, racun, atau setrum ikan agar hasil tangkapan laut lebih cepat banyak',
      ],
      keys: [0, 1, 2],
      explanation:
        'Tebang pilih-tebang tanam, membawa tas/botol pakai ulang, dan rotasi tanaman-sumur resapan menjaga keberlanjutan SDA. Penangkapan ikan dengan bom, racun, dan setrum merusak ekosistem perairan.',
    },
    {
      id: 'q_4_8',
      chapterId: 4,
      type: 'pg',
      indicator: 'Tujuan utama pelestarian sumber daya alam',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Sebuah hutan lindung tidak boleh dialihfungsikan menjadi kawasan pertambangan terbuka agar mata air warga desa tetap mengalir sepanjang tahun dan satwa tetap lestari. Hal ini mencerminkan tujuan pelestarian SDA yaitu ....',
      options: [
        'menghabiskan cadangan sumber daya sebelum dimanfaatkan negara lain',
        'menjaga keseimbangan ekosistem, ketersediaan sumber air bersih, dan mempertahankan SDA untuk generasi mendatang',
        'mengubah seluruh wilayah pegunungan menjadi kawasan industri',
        'mengurangi keanekaragaman hayati agar lebih seragam',
      ],
      key: 1,
      explanation:
        'Pelestarian SDA bertujuan menjaga keseimbangan ekosistem dan keanekaragaman hayati, menjaga kualitas air/udara/tanah, mengurangi risiko bencana, serta mempertahankan ketersediaan SDA bagi generasi mendatang.',
    },
    {
      id: 'q_4_9',
      chapterId: 4,
      type: 'pg',
      indicator: 'Dampak pencemaran air akibat limbah pabrik dan pupuk kimia',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Petani di daerah hilir menggunakan pupuk dan pestisida kimia secara berlebihan serta membiarkan limbah cair pabrik masuk ke irigasi. Dampak paling tepat terhadap ekosistem perairan dan tanah adalah ....',
      options: [
        'organisme bukan sasaran mati, kesuburan alami tanah menurun, dan muncul hama yang kebal',
        'ikan berkembang biak lebih sehat karena air menjadi lebih keruh',
        'mikroorganisme pengurai tanah bertambah subur oleh bahan kimia sintetis',
        'air sungai langsung dapat diminum tanpa pengolahan',
      ],
      key: 0,
      explanation:
        'Pupuk dan pestisida kimia berlebih membunuh organisme non-target, merusak mikroorganisme penyubur tanah, memicu hama kebal, serta mencemari sumber air bersih.',
    },
    {
      id: 'q_4_10',
      chapterId: 4,
      type: 'kategori',
      indicator: 'Pengelolaan sampah organik dan anorganik di sekolah',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Sekolah berencana menerapkan gerakan bebas sampah. Tentukan Benar atau Salah untuk setiap program yang diusulkan siswa berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Memilah sampah organik untuk diolah menjadi pupuk kompos dan sampah anorganik untuk didaur ulang.',
          answer: 0,
        },
        {
          text: 'Mengganti plastik sekali pakai di kantin dengan wadah makanan dan botol minum pakai ulang.',
          answer: 0,
        },
        {
          text: 'Membakar seluruh tumpukan botol plastik bekas setiap sore agar halaman sekolah terlihat bersih.',
          answer: 1,
        },
      ],
      explanation:
        'Memilah sampah organik menjadi kompos dan mendaur ulang anorganik serta memakai wadah pakai ulang merupakan praktik pelestarian yang benar; membakar plastik mencemari udara dengan asap beracun.',
    },
  ],

  // =====================================================================
  // BAB 5: Proses Perubahan Wujud Zat (PDF Hal 26 - 29)
  // =====================================================================
  5: [
    {
      id: 'q_5_1',
      chapterId: 5,
      type: 'pg',
      indicator: 'Analogi pembekuan pada gula merah dan lilin batik',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Produsen gula merah di Rembang menuang cairan gula kental ke dalam cetakan batok kelapa dan membiarkannya dingin hingga memadat. Peristiwa yang memiliki kesamaan perubahan wujud dengan kegiatan tersebut adalah ....',
      options: [
        'air direbus hingga mendidih dan volumenya berkurang',
        'munculnya titik-titik air di bagian luar gelas berisi es',
        'mengecilnya ukuran kapur barus di dalam lemari pakaian',
        'tetesan lilin batik panas pada kain yang kembali mengeras saat dingin',
      ],
      key: 3,
      explanation:
        'Pencetakan cairan gula merah hingga memadat dan mengerasnya tetesan malam/lilin panas pada kain batik sama-sama mengalami perubahan wujud cair menjadi padat (membeku) karena melepaskan kalor.',
    },
    {
      id: 'q_5_2',
      chapterId: 5,
      type: 'pg',
      indicator: 'Identifikasi empat peristiwa perubahan wujud',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan empat gambar peristiwa sehari-hari berikut: (1) mentega dipanaskan, (2) baju basah dijemur, (3) titik air di luar gelas es, dan (4) titik air di tutup panci panas. Penjelasan perubahan wujud yang tepat adalah ....',
      imageUrl: '/assets/materi/bab05_soal_peristiwa4.png',
      options: [
        'menyublim terjadi pada gambar (1) yaitu padat menjadi gas',
        'menguap terjadi pada gambar (2) yaitu gas menjadi cair',
        'mengembun terjadi pada gambar (3) yaitu padat menjadi cair',
        'mengembun terjadi pada gambar (4) yaitu benda gas menjadi cair',
      ],
      key: 3,
      explanation:
        'Gambar (1) mencair (padat→cair), gambar (2) menguap (cair→gas), gambar (3) dan (4) mengembun (gas→cair). Oleh karena itu penjelasan tepat adalah mengembun pada gambar (4) dari gas menjadi cair.',
    },
    {
      id: 'q_5_3',
      chapterId: 5,
      type: 'mcma',
      indicator: 'Analisis bagan perubahan wujud bernomor 1, 2, dan 3',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati bagan perubahan wujud zat nomor 1 (Padat → Gas), nomor 2 (Cair → Gas), dan nomor 3 (Cair → Padat) pada gambar. Pilihlah semua pernyataan yang tepat! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab05_soal_bagan.png',
      options: [
        'Mengecilnya kamper di kamar mandi termasuk contoh peristiwa nomor 1',
        'Mengeringnya keringat di kulit setelah berolahraga termasuk contoh peristiwa nomor 2',
        'Melelehnya mentega di atas wajan panas termasuk contoh peristiwa nomor 3',
      ],
      keys: [0, 1],
      explanation:
        'Nomor 1 adalah menyublim (contoh: kamper mengecil) dan nomor 2 adalah menguap (contoh: keringat mengering). Nomor 3 pada bagan adalah membeku (cair→padat), sedangkan mentega meleleh adalah mencair (padat→cair).',
    },
    {
      id: 'q_5_4',
      chapterId: 5,
      type: 'kategori',
      indicator: 'Klasifikasi proses memerlukan dan melepaskan kalor',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan diagram enam perubahan wujud benda berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan tentang kalor!',
      imageUrl: '/assets/materi/bab05_diagram_wujud.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Mencair, menguap, dan menyublim merupakan perubahan wujud yang memerlukan kalor.',
          answer: 0,
        },
        {
          text: 'Membeku, mengembun, dan mengkristal (menghablur) merupakan perubahan wujud yang melepaskan kalor.',
          answer: 0,
        },
        {
          text: 'Terbentuknya bunga es (frost) di dinding freezer memerlukan penyerapan kalor dari udara luar.',
          answer: 1,
        },
      ],
      explanation:
        'Pembentukan bunga es di freezer adalah peristiwa mengkristal (gas uap air langsung menjadi padat es) yang melepaskan kalor ke suhu freezer yang sangat dingin, sehingga pernyataan ketiga Salah.',
    },
    {
      id: 'q_5_5',
      chapterId: 5,
      type: 'pg',
      indicator: 'Peristiwa menyublim dan mengkristal (menghablur)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di sekitar kawah gunung berapi terbentuk endapan belerang padat dari gas belerang yang mendingin, sedangkan di dinding lampu minyak terbentuk jelaga hitam dari asap. Kedua fenomena alam tersebut sama-sama menunjukkan peristiwa ....',
      options: [
        'menyublim karena zat padat berubah menjadi gas',
        'mengkristal atau menghablur karena zat gas berubah menjadi padat',
        'mengembun karena zat gas berubah menjadi cair',
        'mencair karena menerima kalor tinggi',
      ],
      key: 1,
      explanation:
        'Belerang dari gas gunung berapi dan jelaga dari asap lampu minyak merupakan contoh mengkristal/menghablur, yaitu perubahan wujud dari gas menjadi padat karena melepaskan kalor.',
    },
    {
      id: 'q_5_6',
      chapterId: 5,
      type: 'pg',
      indicator: 'Asal titik air di permukaan luar gelas berisi es',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Bima menuang air es ke dalam gelas kaca kering. Beberapa menit kemudian muncul titik-titik air di bagian luar dinding gelas sehingga ia mengira gelas itu retak halus. Penjelasan ilmiah yang paling tepat untuk meluruskan dugaan Bima adalah ....',
      options: [
        'air es di dalam gelas memang merembes menembus pori-pori kaca',
        'uap air (gas) di udara sekitar gelas melepaskan kalor saat menyentuh dinding gelas dingin lalu mengembun menjadi air',
        'es batu di dalam gelas langsung menyublim ke permukaan luar',
        'udara di sekitar gelas mencair karena suhu ruangan meningkat',
      ],
      key: 1,
      explanation:
        'Titik-titik air di luar gelas es berasal dari uap air di udara yang mengalami pengembunan (gas menjadi cair) karena melepaskan kalor saat mengenai dinding gelas dingin.',
    },
    {
      id: 'q_5_7',
      chapterId: 5,
      type: 'mcma',
      indicator: 'Contoh peristiwa menguap dalam kehidupan sehari-hari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Manakah di antara peristiwa berikut yang merupakan proses menguap dan memerlukan kalor? (Jawaban benar lebih dari satu)',
      options: [
        'Parfum yang disemprotkan ke baju terasa dingin lalu cepat menghilang baunya karena cair menjadi gas',
        'Menjemur pakaian basah di bawah sinar matahari hingga kering',
        'Air laut di tambak garam berkurang karena panas matahari',
        'Kaca jendela mobil berembun saat hujan dingin di luar',
      ],
      keys: [0, 1, 2],
      explanation:
        'Parfum menguap, pakaian basah dijemur, dan air laut di tambak menguap adalah perubahan cair menjadi gas yang memerlukan kalor. Kaca mobil berembun merupakan peristiwa mengembun (gas menjadi cair).',
    },
    {
      id: 'q_5_8',
      chapterId: 5,
      type: 'pg',
      indicator: 'Dua tahap perubahan wujud dalam pembuatan batik tulis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang pembatik memanaskan malam padat di atas wajan hingga meleleh, lalu menorehkan malam panas itu ke kain putih dengan canting sehingga malam segera memadat mengikuti pola. Perubahan wujud yang terjadi secara berurutan adalah ....',
      options: [
        'menguap lalu mengembun',
        'mencair (memerlukan kalor) lalu membeku (melepaskan kalor)',
        'menyublim lalu mengkristal',
        'membeku lalu mencair',
      ],
      key: 1,
      explanation:
        'Malam padat dipanaskan menjadi cair (mencair, memerlukan kalor), lalu setelah ditorehkan pada kain dan dingin malam kembali mengeras menjadi padat (membeku, melepaskan kalor).',
    },
    {
      id: 'q_5_9',
      chapterId: 5,
      type: 'pg',
      indicator: 'Penerapan prinsip penguapan untuk mendinginkan tubuh',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Setelah berlari mengelilingi lapangan, kulit tubuh terasa lebih sejuk ketika terkena semilir angin meskipun awalnya penuh keringat. Hal ini terjadi karena ....',
      options: [
        'keringat membeku di permukaan kulit',
        'keringat menyerap kalor dari tubuh lalu menguap menjadi uap air di udara',
        'uap air di udara mengembun masuk ke pori-pori kulit',
        'angin mengubah lemak tubuh langsung menjadi gas',
      ],
      key: 1,
      explanation:
        'Proses penguapan memerlukan kalor. Ketika keringat menguap, keringat menyerap kalor panas dari permukaan tubuh sehingga tubuh terasa lebih sejuk.',
    },
    {
      id: 'q_5_10',
      chapterId: 5,
      type: 'kategori',
      indicator: 'Analisis sifat kalor pada enam contoh kasus',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Tentukan Benar atau Salah untuk setiap penjelasan perubahan wujud benda pada kasus berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Es kering (dry ice) yang menghasilkan asap kabut panggung mengalami peristiwa menyublim dan memerlukan kalor.',
          answer: 0,
        },
        {
          text: 'Pembentukan embun pagi pada dedaunan terjadi karena uap air melepaskan kalor di udara dingin malam hari.',
          answer: 0,
        },
        {
          text: 'Memasukkan cokelat cair ke dalam cetakan kulkas hingga keras termasuk peristiwa mengkristal.',
          answer: 1,
        },
      ],
      explanation:
        'Dry ice yang berubah dari padat menjadi gas adalah menyublim (Benar) dan embun pagi adalah mengembun dengan melepaskan kalor (Benar). Cokelat cair yang memadat di kulkas adalah membeku (cair→padat), bukan mengkristal (gas→padat).',
    },
  ],

  // =====================================================================
  // BAB 6: Energi dan Perubahannya (PDF Hal 30 - 36)
  // =====================================================================
  6: [
    {
      id: 'q_6_1',
      chapterId: 6,
      type: 'pg',
      indicator: 'Kesamaan perubahan energi listrik ke gerak (kartu Bu Ani 1)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Bu Ani menunjukkan gambar blender dan meminta empat siswa mencocokkan kartu alat elektronik yang memiliki perubahan energi sama. Kartu dimiliki Andi (kipas angin), Budi (rice cooker), Candra (mesin cuci), dan Deni (setrika). Kartu yang benar adalah milik ....',
      imageUrl: '/assets/materi/bab06_soal_bu_ani1.png',
      options: [
        'Andi dan Budi',
        'Andi dan Candra',
        'Budi dan Deni',
        'Candra dan Deni',
      ],
      key: 1,
      explanation:
        'Blender mengubah energi listrik menjadi energi gerak. Kipas angin (Andi) dan mesin cuci (Candra) sama-sama memiliki motor listrik yang mengubah energi listrik menjadi energi gerak.',
    },
    {
      id: 'q_6_2',
      chapterId: 6,
      type: 'pg',
      indicator: 'Kesamaan perubahan energi listrik ke panas (kartu Bu Ani 2)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Bu Ani selanjutnya menunjukkan gambar setrika listrik. Alena memegang kartu solder, Beti memegang mixer, Caca memegang teko pemanas listrik, dan Dinda memegang blender. Alat yang sama perubahan energinya dengan setrika adalah kartu milik ....',
      imageUrl: '/assets/materi/bab06_soal_bu_ani2.png',
      options: [
        'Alena dan Beti',
        'Alena dan Caca',
        'Beti dan Dinda',
        'Caca dan Dinda',
      ],
      key: 1,
      explanation:
        'Setrika listrik mengubah energi listrik menjadi energi panas (kalor). Solder (Alena) dan teko pemanas listrik (Caca) sama-sama mengubah listrik menjadi panas.',
    },
    {
      id: 'q_6_3',
      chapterId: 6,
      type: 'mcma',
      indicator: 'Pengelompokan alat listrik ke gerak dan listrik ke panas',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan poster alat rumah tangga listrik menjadi gerak dan listrik menjadi panas berikut! Pilih semua pernyataan pengelompokan yang BENAR! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab06_listrik_gerak.png',
      options: [
        'Kipas angin, bor listrik, mixer, mesin jahit, dan pompa air mengubah listrik menjadi gerak',
        'Oven listrik, lem tembak, hair dryer, catokan rambut, dan rice cooker mengubah listrik menjadi panas',
        'Bel listrik, klakson, dan speaker mengubah listrik menjadi energi kimia',
        'Termometer digital dan jam digital mengubah energi listrik menjadi cahaya tampilan layar',
      ],
      keys: [0, 1, 3],
      explanation:
        'Alat bermotor mengubah listrik menjadi gerak, alat pemanas mengubah listrik menjadi panas, dan layar digital mengubah listrik menjadi cahaya. Bel listrik, klakson, dan speaker mengubah listrik menjadi bunyi, bukan kimia.',
    },
    {
      id: 'q_6_4',
      chapterId: 6,
      type: 'pg',
      indicator: 'Perubahan energi saat mengisi daya dan memakai ponsel',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat Raka mengisi daya (men-charge) ponselnya yang habis baterai hingga penuh, lalu memakainya untuk memutar video belajar bersuara, rangkaian perubahan energi utama yang terjadi berturut-turut adalah ....',
      options: [
        'listrik → kimia saat mengisi daya, lalu kimia → listrik → cahaya & bunyi saat dipakai',
        'panas → gerak saat mengisi daya, lalu gerak → kimia saat dipakai',
        'cahaya → listrik saat mengisi daya, lalu listrik → gerak saat dipakai',
        'kimia → panas saat mengisi daya, lalu panas → cahaya saat dipakai',
      ],
      key: 0,
      explanation:
        'Ketika baterai atau aki diisi ulang (charge), energi listrik disimpan menjadi energi kimia. Ketika ponsel digunakan, energi kimia baterai berubah menjadi energi listrik lalu cahaya layar dan bunyi.',
    },
    {
      id: 'q_6_5',
      chapterId: 6,
      type: 'kategori',
      indicator: 'Hukum Kekekalan Energi dan macam sumber energi',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah untuk setiap pernyataan mengenai sifat energi dan sumber energi berikut!',
      imageUrl: '/assets/materi/bab06_listrik_panas.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Menurut Hukum Kekekalan Energi, energi tidak dapat diciptakan dan tidak dapat dimusnahkan, hanya dapat berubah bentuk.',
          answer: 0,
        },
        {
          text: 'Batu baterai, akumulator (aki), bahan bakar, dan makanan merupakan contoh sumber energi kimia.',
          answer: 0,
        },
        {
          text: 'Pita suara, gitar, dan speaker merupakan sumber energi panas utama di rumah.',
          answer: 1,
        },
      ],
      explanation:
        'Hukum Kekekalan Energi dan sumber energi kimia pada pernyataan 1 dan 2 Benar. Pita suara, gitar, dan speaker merupakan sumber energi bunyi/suara, bukan energi panas (Salah).',
    },
    {
      id: 'q_6_6',
      chapterId: 6,
      type: 'pg',
      indicator: 'Perubahan energi kimia pada mobil mainan dan senter',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Sebuah mobil mainan menggunakan baterai sehingga dapat berjalan maju dan menyalakan lampu depan serta suara sirine. Perubahan energi yang terjadi ketika saklar mobil mainan dinyalakan adalah ....',
      options: [
        'listrik → gerak → kimia',
        'kimia → listrik → gerak, cahaya, dan bunyi',
        'panas → kimia → listrik',
        'gerak → kimia → cahaya',
      ],
      key: 1,
      explanation:
        'Baterai menyimpan energi kimia. Saat dinyalakan, energi kimia diubah menjadi energi listrik yang menggerakkan roda (gerak), menyalakan lampu (cahaya), dan membunyikan sirine (bunyi).',
    },
    {
      id: 'q_6_7',
      chapterId: 6,
      type: 'pg',
      indicator: 'Perubahan energi gerak menjadi bunyi dan panas',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di pagi hari yang dingin, Siti menggosok-gosokkan kedua telapak tangannya berulang kali hingga terasa hangat, lalu memetik senar gitarnya. Perubahan energi pada dua kegiatan Siti tersebut berturut-turut adalah ....',
      options: [
        'gerak → panas dan gerak → bunyi',
        'kimia → bunyi dan listrik → panas',
        'cahaya → panas dan bunyi → gerak',
        'panas → gerak dan kimia → bunyi',
      ],
      key: 0,
      explanation:
        'Gesekan telapak tangan mengubah energi gerak menjadi energi panas (kalor), sedangkan memetik senar gitar mengubah energi gerak jari menjadi getaran energi bunyi.',
    },
    {
      id: 'q_6_8',
      chapterId: 6,
      type: 'mcma',
      indicator: 'Identifikasi peralatan dengan perubahan energi ganda',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua peralatan listrik rumah tangga berikut yang tujuan utama penggunaannya memanfaatkan perubahan energi listrik menjadi bunyi atau cahaya! (Jawaban benar lebih dari satu)',
      options: [
        'Radio, headphone, dan alarm rumah',
        'Lampu pijar dan layar jam digital',
        'Mixer dan mesin jahit listrik',
        'Televisi yang menampilkan gambar dan suara',
      ],
      keys: [0, 1, 3],
      explanation:
        'Radio, headphone, dan alarm mengubah listrik menjadi bunyi; lampu dan jam digital mengubah listrik menjadi cahaya; televisi mengubah listrik menjadi cahaya dan bunyi. Mixer dan mesin jahit mengubah listrik menjadi gerak.',
    },
    {
      id: 'q_6_9',
      chapterId: 6,
      type: 'pg',
      indicator: 'Menganalisis kesalahan tabel perubahan energi siswa',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Seorang siswa menulis pasangan alat dan perubahan energi: (1) Generator dinamo: gerak → listrik, (2) Solder: listrik → panas, (3) Lampu senter baterai: listrik → kimia, (4) Kompor gas: kimia → panas dan cahaya. Pasangan yang keliru adalah nomor ....',
      options: ['(1)', '(2)', '(3)', '(4)'],
      key: 2,
      explanation:
        'Lampu senter bertenaga baterai mengubah energi kimia menjadi energi listrik lalu cahaya dan sedikit panas, bukan listrik menjadi kimia.',
    },
    {
      id: 'q_6_10',
      chapterId: 6,
      type: 'kategori',
      indicator: 'Sumber energi dan penerapannya dalam aktivitas harian',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Tentukan Benar atau Salah untuk setiap analisis perubahan energi pada aktivitas sehari-hari berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Makanan yang kita makan merupakan sumber energi kimia yang diolah tubuh menjadi tenaga gerak dan panas tubuh.',
          answer: 0,
        },
        {
          text: 'Dinamo sepeda mengubah energi gerak putaran roda menjadi energi listrik untuk menyalakan lampu.',
          answer: 0,
        },
        {
          text: 'Hair dryer mengubah seluruh energi listrik murni menjadi energi kimia tanpa energi panas.',
          answer: 1,
        },
      ],
      explanation:
        'Makanan sebagai energi kimia dan dinamo pengubah gerak menjadi listrik adalah Benar. Hair dryer mengubah energi listrik menjadi energi panas dan gerak kipas penghembus, bukan energi kimia.',
    },
  ],

  // =====================================================================
  // BAB 7: Jenis Gaya dan Pengaruhnya terhadap Benda (PDF Hal 37 - 44)
  // =====================================================================
  7: [
    {
      id: 'q_7_1',
      chapterId: 7,
      type: 'kategori',
      indicator: 'Analisis jenis gaya pada permainan pancing ikan X, Y, Z',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar permainan pancing ikan magnetik dengan bagian X (ujung kail), Y (tangan memegang gagang pancing), dan Z (ikan menempel di kail). Tentukan Benar atau Salah pernyataan berikut!',
      imageUrl: '/assets/materi/bab07_soal_pancing.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Gaya pegas bekerja pada bagian X sehingga pancing dapat bergerak bebas.',
          answer: 1,
        },
        {
          text: 'Gaya otot bekerja pada bagian Y sehingga anak dapat menggerakkan pancingan.',
          answer: 0,
        },
        {
          text: 'Gaya magnet bekerja pada bagian Z saat ikan mainan menempel pada ujung kail.',
          answer: 0,
        },
      ],
      explanation:
        'Bagian X di ujung kail memanfaatkan gaya magnet (bukan pegas). Bagian Y menggunakan gaya otot tangan anak, dan bagian Z bekerja gaya magnet antara ujung kail dan mulut ikan.',
    },
    {
      id: 'q_7_2',
      chapterId: 7,
      type: 'pg',
      indicator: 'Menentukan pengaruh gaya pada empat gambar peristiwa',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar empat peristiwa berikut: (1) menggunting kertas, (2) kiper menangkap bola, (3) pengendara motor mengerem mendadak saat ada ayam menyeberang, dan (4) anak menendang bola. Penjelasan pengaruh gaya yang tepat adalah ....',
      imageUrl: '/assets/materi/bab07_soal_pengaruh4.png',
      options: [
        'Gambar (1) gaya mengubah bentuk benda, sedangkan gambar (3) gaya mengubah kecepatan gerak benda',
        'Gambar (2) gaya mempercepat gerak benda, sedangkan gambar (4) gaya mengubah bentuk benda',
        'Gambar (3) gaya mengubah bentuk benda, sedangkan gambar (4) gaya memperlambat gerak benda',
        'Gambar (2) gaya menghentikan gerak benda, sedangkan gambar (3) gaya mempercepat gerak benda',
      ],
      key: 0,
      explanation:
        'Menggunting kertas (1) mengubah bentuk kertas, menangkap bola (2) membuat benda bergerak menjadi diam, mengerem motor (3) memperlambat/mengubah kecepatan gerak benda, dan menendang bola (4) menggerakkan/mengubah arah dan kecepatan bola.',
    },
    {
      id: 'q_7_3',
      chapterId: 7,
      type: 'pg',
      indicator: 'Prinsip gaya listrik statis pada penggaris plastik',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika penggaris mika digosok-gosokkan pada rambut kering lalu didekatkan pada potongan kertas kecil, kertas terangkat dan menempel sesaat di penggaris seperti pada gambar. Jenis gaya yang bekerja adalah ....',
      imageUrl: '/assets/materi/bab07_gaya_statis.png',
      options: [
        'gaya magnet karena penggaris terbuat dari besi',
        'gaya listrik statis karena perpindahan muatan listrik sementara',
        'gaya gravitasi karena benda ditarik menuju pusat bumi',
        'gaya pegas karena penggaris bersifat lentur',
      ],
      key: 1,
      explanation:
        'Menggosokkan penggaris mika ke rambut kering menimbulkan muatan listrik diam sementara (gaya listrik statis) yang mampu menarik serpihan kertas kecil.',
    },
    {
      id: 'q_7_4',
      chapterId: 7,
      type: 'mcma',
      indicator: 'Contoh pemanfaatan gaya pegas dalam benda sehari-hari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar contoh pemanfaatan gaya pegas berikut! Pilihlah semua alat atau kegiatan yang memanfaatkan sifat elastis (gaya pegas)! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab07_gaya_pegas.png',
      options: [
        'Ketapel, busur panah, dan permainan trampolin',
        'Pegas pulpen mekanik, penjepit pakaian, dan suspensi sepeda',
        'Pintu kulkas yang menempel rapat memakai karet bermagnet',
        'Kasur pegas dan karet gelang yang direnggangkan',
      ],
      keys: [0, 1, 3],
      explanation:
        'Ketapel, busur panah, trampolin, pulpen, penjepit, suspensi, kasur, dan karet memanfaatkan gaya pegas dari benda elastis, sedangkan pintu kulkas memanfaatkan gaya magnet.',
    },
    {
      id: 'q_7_5',
      chapterId: 7,
      type: 'pg',
      indicator: 'Memperbesar dan memperkecil gaya gesek',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang mekanik memasang bantalan roda (bearing) dan memberi oli pada rantai sepeda, sementara di bagian ban luar tetap dibuat alur/batikan yang dalam. Tujuan kedua perlakuan tersebut secara berturut-turut adalah ....',
      options: [
        'memperbesar gesekan pada rantai dan menghilangkan gesekan pada ban',
        'memperkecil gaya gesek pada rantai agar ringan dikayuh, serta memperbesar gaya gesek pada ban agar tidak tergelincir',
        'menghilangkan gaya gravitasi sepeda saat melaju cepat',
        'mengubah gaya pegas rantai menjadi gaya listrik statis',
      ],
      key: 1,
      explanation:
        'Pelumas oli dan roda memperkecil gaya gesek agar energi mengayuh lebih ringan dan komponen tidak cepat aus, sedangkan batikan/alur ban memperbesar gaya gesek dengan aspal agar tidak selip.',
    },
    {
      id: 'q_7_6',
      chapterId: 7,
      type: 'pg',
      indicator: 'Peran gaya gravitasi bumi dalam aktivitas harian',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Jika selembar kertas utuh dan sebuah batu kerikil yang dijatuhkan dari ketinggian yang sama di ruang terbuka, kerikil menyentuh lantai lebih cepat. Namun keduanya tetap jatuh ke bawah karena ....',
      imageUrl: '/assets/materi/bab07_gaya_gravitasi.png',
      options: [
        'pengaruh gaya gravitasi bumi yang menarik seluruh benda menuju pusat bumi',
        'gaya magnet bumi hanya menarik benda yang mengandung besi',
        'gaya otot udara mendorong batu ke bawah lebih kuat daripada kertas',
        'gaya listrik statis di lantai mengikat batu kerikil',
      ],
      key: 0,
      explanation:
        'Gaya gravitasi bumi menarik setiap benda bermassa ke arah bawah (pusat bumi) sehingga semua benda di bumi memiliki berat dan jatuh kembali ke tanah saat dilepaskan.',
    },
    {
      id: 'q_7_7',
      chapterId: 7,
      type: 'kategori',
      indicator: 'Pengaruh gaya pada permainan olahraga dan kerajinan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah untuk setiap pasangan aktivitas dan pengaruh gaya yang terjadi!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Membuat gerabah dari tanah liat dan membentuk plastisin menunjukkan gaya dapat mengubah bentuk benda.',
          answer: 0,
        },
        {
          text: 'Pemain bulu tangkis menepis kok yang melaju ke arahnya ke sisi lawan menunjukkan gaya mengubah arah gerak benda.',
          answer: 0,
        },
        {
          text: 'Mendorong meja yang tadinya diam agar bergeser menunjukkan gaya dapat membuat benda bergerak menjadi diam.',
          answer: 1,
        },
      ],
      explanation:
        'Membuat gerabah/plastisin mengubah bentuk (Benar) dan menepis kok mengubah arah gerak (Benar). Mendorong meja diam hingga bergeser membuat benda diam menjadi bergerak (pernyataan 3 Salah).',
    },
    {
      id: 'q_7_8',
      chapterId: 7,
      type: 'mcma',
      indicator: 'Alat rumah tangga pemanfaat gaya magnet',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua peralatan yang memanfaatkan gaya magnet dalam cara kerjanya! (Jawaban benar lebih dari satu)',
      options: [
        'Jarum penunjuk arah pada kompas',
        'Bel listrik, dinamo sepeda, dan speaker',
        'Ujung gunting jahit penarik jarum dan penutup pintu kulkas',
        'Bola basket yang memantul karena tekanan udara karetnya',
      ],
      keys: [0, 1, 2],
      explanation:
        'Kompas, bel listrik, dinamo sepeda, speaker, ujung gunting, dan pintu kulkas memanfaatkan gaya magnet. Bola basket memantul karena elastisitas karet dan udara (gaya pegas/tekanan).',
    },
    {
      id: 'q_7_9',
      chapterId: 7,
      type: 'pg',
      indicator: 'Faktor besar kecilnya gaya gesek saat mendorong lemari',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Dua anak kesulitan mendorong lemari kayu berat di atas karpet berbulu tebal. Cara paling efektif untuk memperkecil gaya gesek sehingga lemari mudah dipindahkan adalah ....',
      options: [
        'menambahkan lebih banyak buku ke dalam lemari',
        'mengalas kaki lemari dengan papan licin beroda agar bidang sentuh lebih halus dan bergelinding',
        'mengganti karpet dengan permukaan aspal kasar berkerikil',
        'menekan lemari ke arah lantai saat mendorong',
      ],
      key: 1,
      explanation:
        'Gaya gesek mengecil jika permukaan bidang sentuh dibuat halus atau diberi roda, dan membesar jika permukaan kasar atau beban berat.',
    },
    {
      id: 'q_7_10',
      chapterId: 7,
      type: 'pg',
      indicator: 'Kombinasi dua jenis gaya dalam satu kegiatan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang anak mengasah pisau dapur pada batu asahan kasar lalu menimba air dari sumur dengan katrol. Gaya dominan yang bekerja pada kegiatan mengasah pisau dan menimba air tersebut adalah ....',
      options: [
        'gaya listrik statis dan gaya magnet',
        'gaya otot disertai gaya gesek pada batu asahan dan tali katrol',
        'gaya pegas dan gaya gravitasi saja tanpa gaya otot',
        'gaya magnet bumi dan gaya listrik statis',
      ],
      key: 1,
      explanation:
        'Kedua kegiatan tersebut digerakkan oleh gaya otot tangan serta melibatkan gaya gesek antara mata pisau dengan batu asahan maupun tali dengan roda katrol.',
    },
  ],

  // =====================================================================
  // BAB 8: Alat Gerak dan Fungsinya (PDF Hal 45 - 47)
  // =====================================================================
  8: [
    {
      id: 'q_8_1',
      chapterId: 8,
      type: 'pg',
      indicator: 'Pembagian tulang penyusun rangka kepala (tengkorak)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar rangka kepala (tengkorak) berikut! Bagian tengkorak yang langsung melindungi bagian depan wajah serta membantu proses mengunyah makanan adalah ....',
      imageUrl: '/assets/materi/bab08_tengkorak.png',
      options: [
        'tulang ubun-ubun dan tulang kepala belakang',
        'tulang rahang atas dan tulang rahang bawah',
        'tulang selangka dan tulang belikat',
        'tulang kelangkang dan tulang ekor',
      ],
      key: 1,
      explanation:
        'Tulang rahang atas dan rahang bawah terletak di bagian wajah rangka kepala untuk menopang gigi serta mengunyah makanan (bersama tulang pipi, hidung, dahi, pelipis, baji, ubun-ubun, kepala belakang).',
    },
    {
      id: 'q_8_2',
      chapterId: 8,
      type: 'kategori',
      indicator: 'Fungsi utama rangka manusia',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Berdasarkan konsep rangka sebagai alat gerak pasif, tentukan Benar atau Salah untuk setiap pernyataan tentang fungsi rangka berikut!',
      imageUrl: '/assets/materi/bab08_rangka_badan.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Sumsum tulang merah di dalam tulang berfungsi sebagai tempat pembentukan sel-sel darah merah, putih, dan keping darah.',
          answer: 0,
        },
        {
          text: 'Rangka menjadi tempat penyimpanan cadangan mineral tubuh terutama kalsium dan fosfat.',
          answer: 0,
        },
        {
          text: 'Tulang dapat bergerak sendiri secara aktif tanpa tarikan dari otot rangka.',
          answer: 1,
        },
      ],
      explanation:
        'Rangka membentuk sel darah di sumsum merah dan menyimpan mineral kalsium-fosfat (Benar), namun rangka merupakan alat gerak pasif yang baru bergerak jika ditarik oleh otot sebagai alat gerak aktif (Salah).',
    },
    {
      id: 'q_8_3',
      chapterId: 8,
      type: 'pg',
      indicator: 'Komponen rangka badan pelindung jantung dan paru-paru',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Rongga dada melindungi organ vital seperti jantung dan paru-paru dari benturan luar. Susunan tulang rusuk pada rangka badan yang membentuk rongga tersebut berjumlah ....',
      options: [
        '12 pasang: terdiri atas 7 pasang rusuk sejati, 3 pasang rusuk palsu, dan 2 pasang rusuk melayang',
        '10 pasang: terdiri atas 5 pasang rusuk sejati dan 5 pasang rusuk melayang',
        '7 ruas tulang leher dan 12 ruas tulang punggung tanpa tulang dada',
        '5 ruas tulang pinggang dan 4 ruas tulang ekor',
      ],
      key: 0,
      explanation:
        'Tulang rusuk manusia terdiri atas 12 pasang: 7 pasang tulang rusuk sejati, 3 pasang tulang rusuk palsu, dan 2 pasang tulang rusuk melayang yang bersambung dengan tulang dada dan tulang belakang.',
    },
    {
      id: 'q_8_4',
      chapterId: 8,
      type: 'mcma',
      indicator: 'Tulang anggota gerak atas dan bawah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar rangka anggota gerak atas dan bawah berikut! Pilih semua pasangan tulang dan letaknya yang TEPAT! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab08_gerak_atas.png',
      options: [
        'Tulang lengan atas, tulang pengumpil, dan tulang hasta berada pada anggota gerak atas',
        'Tulang paha, tulang kering, dan tulang betis berada pada anggota gerak bawah',
        'Tulang selangka dan tulang belikat menyusun rangka kepala (tengkorak)',
        'Tempurung lutut dan tulang jari kaki termasuk anggota gerak bawah',
      ],
      keys: [0, 1, 3],
      explanation:
        'Anggota gerak atas terdiri atas tulang lengan atas, pengumpil, hasta, pergelangan, dan jari tangan; anggota gerak bawah terdiri atas paha, tempurung lutut, betis, kering, pergelangan, telapak, dan jari kaki. Selangka dan belikat merupakan bagian rangka badan (gelang bahu).',
    },
    {
      id: 'q_8_5',
      chapterId: 8,
      type: 'pg',
      indicator: 'Perbedaan tulang rawan (kartilago) dan tulang keras (osteon)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Daun telinga dan ujung hidung dapat ditekuk dengan lentur dan kembali ke bentuk semula tanpa terasa sakit, sedangkan tulang paha bersifat kaku dan kokoh menopang berat badan. Perbedaan penyusun kedua jaringan tersebut adalah ....',
      options: [
        'daun telinga tersusun atas tulang rawan (kartilago) yang kaya kolagen dan sedikit kapur, sedangkan paha tersusun atas tulang keras (osteon) yang kaya kalsium karbonat dan fosfat',
        'daun telinga tersusun atas tulang keras tanpa kolagen, sedangkan paha tersusun atas tulang rawan',
        'kedua jaringan sama sekali tidak memiliki sel tulang maupun mineral',
        'tulang paha bersifat lentur karena hanya berisi zat perekat kolagen',
      ],
      key: 0,
      explanation:
        'Tulang rawan (kartilago) bersifat lentur karena banyak mengandung kolagen dan sedikit zat kapur, sementara tulang keras (osteon) bersifat kaku karena kaya mineral kalsium karbonat dan kalsium fosfat.',
    },
    {
      id: 'q_8_6',
      chapterId: 8,
      type: 'pg',
      indicator: 'Identifikasi tulang pengumpil vs tulang hasta',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat seorang siswa memposisikan telapak tangannya menghadap ke depan (posisi anatomis), dua tulang panjang di lengan bawah dapat diraba sejajar dengan ibu jari dan kelingking. Kedua tulang tersebut secara berurutan adalah ....',
      imageUrl: '/assets/materi/bab08_gerak_atas.png',
      options: [
        'tulang kering (sejajar ibu jari) dan tulang betis (sejajar kelingking)',
        'tulang pengumpil (sejajar ibu jari) dan tulang hasta (sejajar kelingking)',
        'tulang belikat dan tulang selangka',
        'tulang lengan atas dan pergelangan tangan',
      ],
      key: 1,
      explanation:
        'Pada lengan bawah anggota gerak atas, tulang pengumpil berada di sisi sejajar ibu jari, sedangkan tulang hasta berada di sisi sejajar kelingking.',
    },
    {
      id: 'q_8_7',
      chapterId: 8,
      type: 'pg',
      indicator: 'Perbandingan tulang kering dan tulang betis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika tulang tungkai bawah terbentur ujung meja, bagian depan betis terasa sangat nyeri karena tulang di bagian depan berukuran tebal dan langsung berada di bawah kulit, berbeda dengan tulang ramping di belakangnya. Dua tulang pada gambar anggota gerak bawah tersebut adalah ....',
      imageUrl: '/assets/materi/bab08_gerak_bawah.png',
      options: [
        'tulang pengumpil di depan dan tulang hasta di belakang',
        'tulang kering di bagian depan dan tulang betis di bagian belakang',
        'tulang paha di depan dan tulang kemaluan di belakang',
        'tulang usus dan tulang duduk',
      ],
      key: 1,
      explanation:
        'Pada tungkai bawah antara lutut dan pergelangan kaki terdapat tulang kering (lebih tebal di depan) dan tulang betis (lebih ramping di belakang).',
    },
    {
      id: 'q_8_8',
      chapterId: 8,
      type: 'mcma',
      indicator: 'Ruas tulang belakang dan gelang panggul',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pernyataan yang BENAR mengenai susunan tulang penyusun rangka badan manusia! (Jawaban benar lebih dari satu)',
      options: [
        'Tulang belakang tersusun dari 7 ruas leher, 12 ruas punggung, 5 ruas pinggang, 5 ruas kelangkang, dan 4 ruas ekor',
        'Gelang panggul terdiri atas tulang usus, tulang duduk, dan tulang kemaluan untuk melindungi organ pencernaan bawah dan reproduksi',
        'Tulang dada terdiri atas bagian hulu, badan, dan taju pedang',
        'Tulang ubun-ubun dan baji merupakan bagian dari gelang bahu',
      ],
      keys: [0, 1, 2],
      explanation:
        'Tulang belakang (33 ruas total), gelang panggul (usus, duduk, kemaluan), dan tulang dada (hulu, badan, taju pedang) semuanya benar. Ubun-ubun dan baji adalah bagian tengkorak (rangka kepala).',
    },
    {
      id: 'q_8_9',
      chapterId: 8,
      type: 'pg',
      indicator: 'Organ yang dilindungi masing-masing bagian rangka',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tulang rangka melindungi organ-organ vital yang lunak. Pasangan rangka dan organ yang dilindunginya berikut yang PALING TEPAT adalah ....',
      options: [
        'rangka kepala melindungi otak, mata, dan telinga dalam; rongga dada melindungi jantung dan paru-paru',
        'tulang anggota gerak atas melindungi jantung dan hati',
        'rangka kepala melindungi lambung dan usus halus',
        'tulang ekor melindungi mata dan hidung',
      ],
      key: 0,
      explanation:
        'Tengkorak melindungi otak dan alat indera (mata, telinga dalam), rangka dada (tulang dada dan rusuk) melindungi jantung dan paru-paru, sedangkan panggul melindungi organ bawah dan reproduksi.',
    },
    {
      id: 'q_8_10',
      chapterId: 8,
      type: 'kategori',
      indicator: 'Identifikasi tulang rawan vs tulang keras pada contoh organ',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Kelompokkan contoh bagian tubuh berikut ke dalam kategori yang tepat (Benar = tersusun tulang rawan, Salah = tersusun tulang keras)!',
      categories: ['Tulang Rawan', 'Tulang Keras'],
      statements: [
        { text: 'Daun telinga dan ujung hidung yang lentur saat disentuh', answer: 0 },
        { text: 'Sambungan ujung-ujung tulang pada persendian', answer: 0 },
        { text: 'Tulang paha dan tulang tengkorak yang kokoh dan kaku', answer: 1 },
      ],
      explanation:
        'Daun telinga, ujung hidung, dan sambungan tulang tersusun dari tulang rawan (kartilago), sedangkan tulang paha dan tulang tengkorak tersusun dari tulang keras (osteon).',
    },
  ],

  // =====================================================================
  // BAB 9: Sistem Sendi (PDF Hal 48 - 50)
  // =====================================================================
  9: [
    {
      id: 'q_9_1',
      chapterId: 9,
      type: 'kategori',
      indicator: 'Identifikasi jenis sendi K, L, M pada gambar rangka',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar rangka manusia yang ditunjuk panah K (pergelangan tangan), L (pangkal paha/panggul), dan M (lutut). Tentukan Benar atau Salah setiap pernyataan berikut!',
      imageUrl: '/assets/materi/bab09_soal_sendi_klm.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Bagian K merupakan sendi putar yang dapat bergerak ke dua arah.',
          answer: 1,
        },
        {
          text: 'Bagian L merupakan sendi peluru yang dapat bergerak ke segala arah.',
          answer: 0,
        },
        {
          text: 'Bagian M merupakan sendi engsel yang bergerak ke satu arah.',
          answer: 0,
        },
      ],
      explanation:
        'K menunjuk pergelangan tangan (sendi geser/gulung, bukan putar 2 arah). L menunjuk sendi panggul (sendi peluru segala arah) dan M menunjuk lutut (sendi engsel satu arah).',
    },
    {
      id: 'q_9_2',
      chapterId: 9,
      type: 'mcma',
      indicator: 'Identifikasi lima titik sendi K, L, M, N, dan O',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar sistem rangka dengan huruf K (leher), L (bahu), M (panggul), N (ruas jari), dan O (lutut). Pilihlah pernyataan yang benar sesuai gambar! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab09_soal_sendi_klmno.png',
      options: [
        'Bagian yang ditunjuk huruf K dan L adalah sendi putar, memungkinkan gerak memutar',
        'Bagian yang ditunjuk huruf L dan M adalah sendi peluru, memungkinkan gerak ke segala arah',
        'Bagian yang ditunjuk huruf N dan O adalah sendi engsel, memungkinkan gerak satu arah',
      ],
      keys: [1, 2],
      explanation:
        'K adalah sendi putar (leher), tetapi L adalah sendi peluru (bahu) sehingga pernyataan pertama salah. L (bahu) dan M (panggul) sama-sama sendi peluru ke segala arah, sedangkan N (ruas jari) dan O (lutut) sama-sama sendi engsel satu arah.',
    },
    {
      id: 'q_9_3',
      chapterId: 9,
      type: 'pg',
      indicator: 'Klasifikasi sendi mati (sinartrosis) dan sendi kaku (amfiartrosis)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Sambungan antartulang tengkorak sama sekali tidak memungkinkan adanya gerakan sehingga otak terlindungi dengan sangat rapat, sedangkan sambungan antarruas tulang belakang memungkinkan gerakan yang terbatas. Kedua jenis sendi tersebut berturut-turut adalah ....',
      options: [
        'sendi gerak (diartrosis) dan sendi mati (sinartrosis)',
        'sendi mati (sinartrosis) dan sendi kaku (amfiartrosis)',
        'sendi peluru dan sendi pelana',
        'sendi putar dan sendi engsel',
      ],
      key: 1,
      explanation:
        'Sendi mati (sinartrosis) tidak dapat digerakkan contohnya sambungan tulang tengkorak, sedangkan sendi kaku (amfiartrosis) memungkinkan gerakan terbatas contohnya antarruas tulang belakang dan sambungan tulang rusuk dengan tulang dada.',
    },
    {
      id: 'q_9_4',
      chapterId: 9,
      type: 'pg',
      indicator: 'Sendi pelana pada pangkal ibu jari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika menulis dengan pensil atau memegang gelas, pangkal ibu jari bergerak bebas ke dua arah yaitu ke depan-belakang dan ke kiri-kanan terhadap tulang telapak tangan. Jenis sendi gerak yang bekerja adalah ....',
      options: [
        'sendi engsel',
        'sendi pelana',
        'sendi putar',
        'sendi mati',
      ],
      key: 1,
      explanation:
        'Sendi pelana memungkinkan gerakan ke dua arah seperti orang menunggang pelana kuda, terletak antara tulang telapak tangan dengan pangkal ibu jari.',
    },
    {
      id: 'q_9_5',
      chapterId: 9,
      type: 'pg',
      indicator: 'Sendi putar pada tulang atlas leher dan lengan bawah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Sebelum menyeberang jalan, Dika menoleh ke kanan dan ke kiri dengan cara memutar kepalanya mengelilingi sumbu leher. Gerakan ini dimungkinkan oleh ....',
      options: [
        'sendi engsel pada siku',
        'sendi pelana pada pergelangan kaki',
        'sendi putar antara tulang atlas (leher pertama) dan tulang tengkorak',
        'sendi kaku pada tulang dada',
      ],
      key: 2,
      explanation:
        'Sendi putar membuat salah satu ujung tulang berputar mengelilingi ujung tulang lain sebagai poros, terdapat antara tulang atlas (leher pertama) dengan tengkorak serta antara tulang hasta dan pengumpil.',
    },
    {
      id: 'q_9_6',
      chapterId: 9,
      type: 'mcma',
      indicator: 'Contoh gerakan sendi peluru vs sendi engsel dalam olahraga',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat melakukan senam pagi, gerakan mana sajakah yang menggunakan sendi peluru? (Jawaban benar lebih dari satu)',
      options: [
        'Memutar lengan lurus membentuk lingkaran penuh di bahu',
        'Menekuk dan meluruskan siku secara satu arah saat push-up',
        'Mengayunkan tungkai kaki ke depan, belakang, dan samping pada pangkal paha (panggul)',
        'Menggerakkan lengan ke segala arah saat melakukan servis tenis atau berenang',
      ],
      keys: [0, 2, 3],
      explanation:
        'Sendi peluru terdapat di bahu dan panggul sehingga memungkinkan gerak ke segala arah. Menekuk dan meluruskan siku satu arah menggunakan sendi engsel.',
    },
    {
      id: 'q_9_7',
      chapterId: 9,
      type: 'pg',
      indicator: 'Perbandingan gerak engsel, pelana, peluru, dan geser',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ibu ingin mengecek kesamaan gerak sendi pada pintu kamar yang hanya membuka dan menutup satu arah. Bagian tubuh manusia yang cara kerjanya paling mirip dengan engsel pintu tersebut adalah ....',
      options: [
        'bahu dan pangkal paha',
        'siku, lutut, dan ruas-ruas jari tangan atau kaki',
        'tengkorak kepala dan tulang selangka',
        'tulang atlas dan tulang leher',
      ],
      key: 1,
      explanation:
        'Sendi engsel hanya bergerak satu arah seperti engsel pintu atau jendela, ditemukan pada siku, lutut, serta ruas jari tangan dan kaki.',
    },
    {
      id: 'q_9_8',
      chapterId: 9,
      type: 'kategori',
      indicator: 'Sendi geser dan fungsi sendi secara umum',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati pernyataan mengenai sendi gerak dan sendi kaku berikut, lalu tentukan Benar atau Salah!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Sendi geser memungkinkan ujung tulang satu menggeser di atas tulang lainnya, misalnya pada ruas tulang belakang dan pergelangan.',
          answer: 0,
        },
        {
          text: 'Tanpa adanya sendi, rangka manusia tetap lentur bergerak ke segala arah dengan bebas.',
          answer: 1,
        },
        {
          text: 'Sambungan antara tulang rusuk dan tulang dada termasuk sendi kaku (amfiartrosis) karena geraknya terbatas saat bernapas.',
          answer: 0,
        },
      ],
      explanation:
        'Sendi geser dan sendi kaku pada rusuk-dada adalah Benar. Tanpa sendi yang menghubungkan antar tulang, tulang tidak bisa bergerak fleksibel karena merupakan benda keras dan kaku.',
    },
    {
      id: 'q_9_9',
      chapterId: 9,
      type: 'pg',
      indicator: 'Evaluasi tabel pasangan sendi dan contohnya',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Kelompok siswa membuat tabel: (1) Sendi Engsel = siku dan lutut; (2) Sendi Peluru = gelang bahu dan panggul; (3) Sendi Pelana = leher dan tengkorak; (4) Sendi Putar = tulang atlas dan lengan bawah. Baris yang SALAH adalah ....',
      options: ['baris (1)', 'baris (2)', 'baris (3)', 'baris (4)'],
      key: 2,
      explanation:
        'Baris (3) salah karena sendi antara leher (tulang atlas) dan tengkorak adalah sendi putar, sedangkan sendi pelana berada di antara tulang telapak tangan dan pangkal ibu jari.',
    },
    {
      id: 'q_9_10',
      chapterId: 9,
      type: 'pg',
      indicator: 'Urutan kerja sendi ketika mengambil buku di rak atas',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Doni mendongakkan kepalanya ke atas, mengangkat lengan di bahu, menekuk siku, lalu menjepit buku memakai ibu jari dan jari lain. Jenis sendi gerak yang berperan pada bahu, siku, dan pangkal ibu jari Doni berturut-turut adalah ....',
      options: [
        'peluru – engsel – pelana',
        'engsel – peluru – putar',
        'putar – geser – engsel',
        'pelana – peluru – geser',
      ],
      key: 0,
      explanation:
        'Mengangkat lengan pada bahu memakai sendi peluru, menekuk siku memakai sendi engsel, dan menggerakkan pangkal ibu jari ke dua arah memakai sendi pelana.',
    },
  ],

  // =====================================================================
  // BAB 10: Sistem Otot (PDF Hal 51 - 53)
  // =====================================================================
  10: [
    {
      id: 'q_10_1',
      chapterId: 10,
      type: 'pg',
      indicator: 'Identifikasi otot lurik berdasarkan gambar dan ciri',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar jaringan otot dengan bentuk silindris memanjang berlurik serta ciri bekerja di bawah kesadaran, mudah lelah, dan kontraksi cepat! Bagian tubuh yang disusun oleh jaringan otot tersebut adalah ....',
      imageUrl: '/assets/materi/bab10_soal_otot_lurik.png',
      options: [
        'usus dan jantung',
        'lambung dan lengan',
        'lambung dan usus',
        'punggung dan paha',
      ],
      key: 3,
      explanation:
        'Gambar menunjukkan otot lurik (rangka) yang berinti banyak di tepi, bekerja sadar, dan cepat lelah. Otot lurik melekat pada rangka tubuh seperti punggung dan paha, sedangkan usus-lambung tersusun atas otot polos dan jantung tersusun atas otot jantung.',
    },
    {
      id: 'q_10_2',
      chapterId: 10,
      type: 'pg',
      indicator: 'Identifikasi otot jantung dari ciri bentuk dan kerja',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Suatu organ dalam tubuh manusia tersusun atas sel otot berbentuk silindris bercabang, berinti satu di tengah, tampak bergaris gelap-terang, bekerja secara tidak sadar, dan tidak pernah lelah. Organ yang dimaksud adalah ....',
      options: ['lambung', 'diafragma', 'jantung', 'paru-paru'],
      key: 2,
      explanation:
        'Hanya otot jantung yang memiliki bentuk sel silindris bercabang, tampak berlurik, bekerja secara tidak sadar (involunter), serta mampu berkontraksi terus-menerus tanpa lelah.',
    },
    {
      id: 'q_10_3',
      chapterId: 10,
      type: 'pg',
      indicator: 'Peran otot sebagai alat gerak aktif vs tulang',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar alat gerak dengan bagian 1 dan 2 berikut! Mengapa bagian 1 disebut sebagai alat gerak aktif sedangkan bagian 2 disebut alat gerak pasif?',
      imageUrl: '/assets/materi/bab10_otot_gerak.png',
      options: [
        'Bagian 1 adalah tulang yang keras dan bagian 2 adalah sendi',
        'Bagian 1 adalah otot yang mampu berkontraksi dan berelaksasi untuk menarik tulang (bagian 2)',
        'Bagian 1 menopang tubuh tanpa bantuan sel saraf',
        'Bagian 2 mampu memendek dan memanjang sendiri saat mengangkat beban',
      ],
      key: 1,
      explanation:
        'Bagian 1 adalah otot (alat gerak aktif) karena mampu berkontraksi (memendek dan menegang) serta berelaksasi (memanjang dan mengendur) sehingga menarik bagian 2 yaitu tulang (alat gerak pasif).',
    },
    {
      id: 'q_10_4',
      chapterId: 10,
      type: 'kategori',
      indicator: 'Perbandingan ciri struktur otot jantung, lurik, dan polos',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Berdasarkan tabel perbandingan tiga jenis otot, tentukan Benar atau Salah untuk setiap pernyataan berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Otot polos berbentuk gelendong dengan ujung meruncing, berinti satu di tengah, dan tidak memiliki garis lurik.',
          answer: 0,
        },
        {
          text: 'Otot lurik memiliki satu inti sel di tengah serta bekerja secara otonom di luar kesadaran manusia.',
          answer: 1,
        },
        {
          text: 'Otot polos terdapat pada dinding organ dalam seperti lambung, usus, dan pembuluh darah serta tidak mudah lelah.',
          answer: 0,
        },
      ],
      explanation:
        'Otot polos berbentuk gelendong di organ dalam bekerja tidak sadar dan tidak mudah lelah (pernyataan 1 dan 3 Benar). Otot lurik berinti BANYAK di tepi sel dan bekerja secara SADAR (pernyataan 2 Salah).',
    },
    {
      id: 'q_10_5',
      chapterId: 10,
      type: 'pg',
      indicator: 'Kerja otot antagonis bisep dan trisep lengan atas',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika seorang anak mengangkat barbel dengan menekuk lengan bawahnya ke atas (posisi fleksi), kondisi kedua otot pada lengan atas yang bekerja secara antagonis adalah ....',
      options: [
        'otot bisep berkontraksi (membesar dan memendek), sedangkan otot trisep berelaksasi (memanjang dan mengendur)',
        'otot bisep dan trisep sama-sama berkontraksi bersamaan',
        'otot bisep berelaksasi, sedangkan otot trisep berkontraksi',
        'kedua otot hanya bekerja saat tulang dalam keadaan lurus',
      ],
      key: 0,
      explanation:
        'Bisep dan trisep bekerja antagonis (berlawanan): saat lengan ditekuk ke atas, otot bisep di bagian depan berkontraksi dan otot trisep di bagian belakang berelaksasi.',
    },
    {
      id: 'q_10_6',
      chapterId: 10,
      type: 'mcma',
      indicator: 'Perbedaan kerja otot antagonis dan sinergis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pernyataan yang BENAR mengenai sifat kerja otot antagonis dan sinergis! (Jawaban benar lebih dari satu)',
      options: [
        'Kerja otot antagonis adalah dua otot yang bekerja secara berlawanan arah (satu berkontraksi, satu berelaksasi)',
        'Otot bisep dan otot trisep saat menekuk dan meluruskan lengan merupakan contoh kerja otot antagonis',
        'Kerja otot sinergis adalah dua otot atau lebih yang bekerja secara searah dan saling mendukung',
        'Otot pronator teres dan pronator kuadratus saat menelungkupkan telapak tangan adalah contoh kerja antagonis',
      ],
      keys: [0, 1, 2],
      explanation:
        'Antagonis bekerja berlawanan (contoh: bisep-trisep), sedangkan sinergis bekerja searah saling mendukung seperti otot pronator teres dan pronator kuadratus serta otot antartulang rusuk saat bernapas.',
    },
    {
      id: 'q_10_7',
      chapterId: 10,
      type: 'pg',
      indicator: 'Contoh kerja otot sinergis pada pernapasan dan lengan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat menarik napas dalam-dalam, sekelompok otot antartulang rusuk berkontraksi bersama-sama mengangkat tulang rusuk agar rongga dada membesar. Sifat kerja otot pada peristiwa tersebut adalah ....',
      options: [
        'antagonis karena otot saling menghambat gerakan',
        'sinergis karena otot-otot tersebut bekerja searah dan saling membantu',
        'involunter otot polos pada tulang rusuk',
        'hipertrofi karena ukuran rongga dada mengecil',
      ],
      key: 1,
      explanation:
        'Otot-otot antartulang rusuk bekerja bersama-sama secara searah ketika menarik dan mengembuskan napas, sehingga merupakan contoh kerja otot sinergis.',
    },
    {
      id: 'q_10_8',
      chapterId: 10,
      type: 'pg',
      indicator: 'Ketahanan dan kelelahan tiga jenis otot',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Mengapa otot betis pelari cepat merasa pegal dan lelah setelah berlari beberapa menit, sedangkan otot pada dinding lambung dan jantung tetap bekerja terus-menerus sepanjang hari tanpa terasa pegal?',
      options: [
        'otot betis adalah otot lurik yang cepat lelah saat bekerja keras, sedangkan otot polos lambung tidak mudah lelah dan otot jantung tidak pernah lelah',
        'otot betis tidak mendapat suplai darah dari arteri',
        'otot jantung dan lambung tersusun atas tulang rawan',
        'otot betis bekerja di luar kesadaran sehingga sulit dikendalikan',
      ],
      key: 0,
      explanation:
        'Ketahanan tiap otot berbeda: otot lurik cepat lelah, otot polos tidak mudah lelah, dan otot jantung tidak pernah lelah seumur hidup.',
    },
    {
      id: 'q_10_9',
      chapterId: 10,
      type: 'kategori',
      indicator: 'Penentuan jenis otot pada lima organ tubuh',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Siswa mengamati sampel otot dengan ciri bekerja tidak sadar (involunter). Tentukan Benar atau Salah untuk organ yang cocok dengan ciri tersebut!',
      categories: ['Benar', 'Salah'],
      statements: [
        { text: 'Otot pada dinding jantung bekerja tidak sadar.', answer: 0 },
        { text: 'Otot pada dinding usus halus bekerja tidak sadar.', answer: 0 },
        { text: 'Otot pada lengan dan paha bekerja tidak sadar.', answer: 1 },
      ],
      explanation:
        'Otot jantung dan otot polos usus bekerja secara tidak sadar (involunter). Otot lengan dan paha adalah otot lurik yang bekerja di bawah kehendak/sadar (volunter).',
    },
    {
      id: 'q_10_10',
      chapterId: 10,
      type: 'pg',
      indicator: 'Analisis kekeliruan klasifikasi otot bercabang dan berlurik',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Di bawah mikroskop, seorang siswa melihat jaringan otot yang memiliki garis gelap-terang (lurik), sehingga ia langsung menyimpulkan jaringan itu pasti melekat pada tulang rangka. Kesimpulan tersebut kurang tepat apabila pada sel itu juga tampak ciri ....',
      options: [
        'sel berbentuk silindris bercabang dengan satu inti di tengah sel (merupakan otot jantung)',
        'sel silindris memanjang dengan banyak inti sel di tepi',
        'berkontraksi hanya saat diperintah secara sadar',
        'mudah merasa pegal setelah aktivitas berat',
      ],
      key: 0,
      explanation:
        'Baik otot lurik maupun otot jantung sama-sama bergaris gelap-terang (lurik). Namun jika selnya silindris bercabang dengan satu inti di tengah, maka jaringan itu adalah otot jantung yang terletak di dinding jantung, bukan di rangka.',
    },
  ],

  // =====================================================================
  // BAB 11: Sistem Pernapasan Manusia (PDF Hal 53 - 57)
  // =====================================================================
  11: [
    {
      id: 'q_11_1',
      chapterId: 11,
      type: 'kategori',
      indicator: 'Fungsi organ pernapasan Q, R, dan S',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar organ pernapasan bertanda Q (rongga hidung), R (trakea), dan S (alveolus). Tentukan Benar atau Salah setiap pernyataan berikut!',
      imageUrl: '/assets/materi/bab11_soal_qrs.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Penyesuaian suhu dan kelembapan udara terjadi di bagian R dan S.',
          answer: 1,
        },
        {
          text: 'Penyaringan kotoran yang masuk bersama udara terjadi di bagian Q dan R.',
          answer: 0,
        },
        {
          text: 'Pertukaran oksigen dengan karbondioksida terjadi pada bagian S.',
          answer: 0,
        },
      ],
      explanation:
        'Penyesuaian suhu dan kelembapan terjadi di rongga hidung (Q) oleh selaput lendir, bukan di trakea dan alveolus. Penyaringan kotoran berlangsung di hidung (rambut hidung) dan trakea (silia), serta pertukaran O2-CO2 terjadi di alveolus (S).',
    },
    {
      id: 'q_11_2',
      chapterId: 11,
      type: 'mcma',
      indicator: 'Analisis proses pada tiga kartu organ pernapasan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Guru menunjukkan Kartu 1 (alveolus), Kartu 2 (rongga hidung), dan Kartu 3 (paru-paru utuh) seperti gambar. Pilih semua pernyataan proses pernapasan yang sesuai dengan kartu! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab11_soal_kartu.png',
      options: [
        'Pengikatan oksigen oleh hemoglobin terjadi pada organ di kartu 1',
        'Penyaringan partikel padat udara terjadi pada organ di kartu 2',
        'Penyaluran udara ke paru-paru kanan dan kiri terjadi pada organ di kartu 3',
      ],
      keys: [0, 1],
      explanation:
        'Kartu 1 (alveolus) tempat pertukaran gas dan pengikatan O2 oleh hemoglobin; Kartu 2 (rongga hidung) menyaring partikel debu tahap pertama. Organ penyalur udara ke paru-paru kanan dan kiri adalah bronkus (percabangan trakea), bukan seluruh paru-paru pada kartu 3.',
    },
    {
      id: 'q_11_3',
      chapterId: 11,
      type: 'pg',
      indicator: 'Mekanisme percobaan model botol dan balon paru-paru',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan alat peraga model sistem pernapasan dari botol plastik, pipa bercabang, dua balon, dan lembaran karet penutup bawah seperti gambar! Ketika membran karet di bawah ditarik ke bawah, peristiwa yang terjadi adalah ....',
      imageUrl: '/assets/materi/bab11_percobaan_balon.png',
      options: [
        'tekanan udara di dalam botol mengecil sehingga udara dari luar masuk dan kedua balon mengembang (inspirasi)',
        'tekanan udara dalam botol membesar sehingga balon mengempis (ekspirasi)',
        'karet bawah yang ditarik mewakili tulang rusuk saat buang napas',
        'kedua balon mewakili saluran trakea dan faring',
      ],
      key: 0,
      explanation:
        'Pipa mewakili trakea-bronkus, balon mewakili paru-paru, dan karet bawah mewakili diafragma. Saat karet ditarik ke bawah (diafragma berkontraksi), volume botol membesar, tekanan turun, sehingga udara luar masuk mengembangkan balon.',
    },
    {
      id: 'q_11_4',
      chapterId: 11,
      type: 'pg',
      indicator: 'Urutan jalannya udara dan peran faring-laring',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat makan sambil berbicara terburu-buru, Edo tiba-tiba tersedak karena makanan hampir masuk ke saluran napas. Katup pada faring yang belum sempat menutup sempurna saat kejadian tersebut adalah ....',
      imageUrl: '/assets/materi/bab11_organ_napas.png',
      options: [
        'selaput pleura',
        'katup epiglotis',
        'pita suara di laring',
        'gelembung alveolus',
      ],
      key: 1,
      explanation:
        'Faring adalah persimpangan saluran napas dan pencernaan yang dilengkapi katup epiglotis untuk menutup laring/tenggorokan ketika menelan makanan.',
    },
    {
      id: 'q_11_5',
      chapterId: 11,
      type: 'pg',
      indicator: 'Fungsi pembakaran sel dan hasil sisa pernapasan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Mengapa manusia bernapas menghirup oksigen (O2) sekaligus mengeluarkan karbon dioksida (CO2) dan uap air (H2O), yang tampak saat kita mengembuskan napas ke cermin hingga berembun?',
      options: [
        'O2 digunakan untuk pembakaran sari-sari makanan dalam sel guna menghasilkan energi, dengan sisa CO2 dan H2O',
        'O2 langsung diubah oleh trakea menjadi air liur dan energi panas',
        'CO2 diperlukan paru-paru untuk membentuk tulang rusuk',
        'H2O berasal dari air minum yang mengalir naik ke bronkus',
      ],
      key: 0,
      explanation:
        'Tujuan pernapasan adalah menghirup O2 untuk pembakaran (oksidasi) sari makanan di dalam sel guna menghasilkan energi, dengan hasil samping berupa CO2 dan uap air (H2O) yang diembuskan keluar.',
    },
    {
      id: 'q_11_6',
      chapterId: 11,
      type: 'mcma',
      indicator: 'Mekanisme pernapasan dada dan pernapasan perut saat inspirasi',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilihlah semua peristiwa yang terjadi pada fase INSPIRASI (menghirup udara masuk ke paru-paru)! (Jawaban benar lebih dari satu)',
      options: [
        'Otot antartulang rusuk berkontraksi sehingga tulang rusuk terangkat dan rongga dada membesar',
        'Otot diafragma berkontraksi sehingga posisinya mendatar',
        'Tekanan udara di dalam paru-paru menjadi lebih kecil daripada udara luar sehingga udara masuk',
        'Otot antartulang rusuk relaksasi sehingga rongga dada menyempit dan tekanan membesar',
      ],
      keys: [0, 1, 2],
      explanation:
        'Pada saat inspirasi, otot antartulang rusuk dan diafragma berkontraksi sehingga rongga dada membesar, tekanan paru-paru mengecil, dan udara masuk. Otot relaksasi terjadi saat ekspirasi.',
    },
    {
      id: 'q_11_7',
      chapterId: 11,
      type: 'pg',
      indicator: 'Penyaringan dua tahap dan letak paru-paru kanan-kiri',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Paru-paru kanan manusia memiliki 3 lobus sedangkan paru-paru kiri memiliki 2 lobus dan keduanya dibungkus oleh selaput ganda. Penyebab perbedaan jumlah lobus serta nama selaput pelindungnya berturut-turut adalah ....',
      options: [
        'paru-paru kiri memberi ruang bagi jantung; selaput pembungkusnya bernama pleura',
        'paru-paru kanan menampung lambung; selaputnya bernama epiglotis',
        'paru-paru kiri tidak memiliki bronkiolus; selaputnya bernama mukus',
        'paru-paru kanan tidak terhubung ke trakea; selaputnya bernama silia',
      ],
      key: 0,
      explanation:
        'Paru-paru dibungkus selaput ganda bernama pleura, dengan paru-paru kanan 3 lobus dan kiri 2 lobus untuk memberi ruang bagi letak jantung.',
    },
    {
      id: 'q_11_8',
      chapterId: 11,
      type: 'pg',
      indicator: 'Urutan saluran pernapasan dari luar hingga tempat difusi gas',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika udara segar dihirup melalui hidung, urutan organ pernapasan yang dilalui hingga terjadi pertukaran gas O2 dan CO2 adalah ....',
      options: [
        'Hidung → Laring → Faring → Bronkus → Trakea → Alveolus',
        'Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus',
        'Hidung → Trakea → Faring → Laring → Bronkiolus → Bronkus → Alveolus',
        'Hidung → Epiglotis → Alveolus → Bronkus → Trakea',
      ],
      key: 1,
      explanation:
        'Urutan saluran napas yang benar adalah Rongga Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus.',
    },
    {
      id: 'q_11_9',
      chapterId: 11,
      type: 'kategori',
      indicator: 'Peran selaput lendir, silia, dan pita suara',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah setiap pernyataan tentang organ penyaring dan penghasil suara pada saluran napas berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Di dalam trakea terdapat bulu getar (silia) yang melakukan penyaringan debu kotoran tahap kedua.',
          answer: 0,
        },
        {
          text: 'Di dalam laring terdapat pita suara yang bergetar saat udara keluar melewatinya untuk menghasilkan suara.',
          answer: 0,
        },
        {
          text: 'Selaput lendir (mukus) di hidung berfungsi untuk mengubah O2 langsung menjadi CO2.',
          answer: 1,
        },
      ],
      explanation:
        'Silia di trakea menyaring kotoran tahap kedua dan pita suara berada di laring (Benar). Selaput lendir di hidung berfungsi menghangatkan dan melembapkan udara yang masuk, bukan menukar O2-CO2.',
    },
    {
      id: 'q_11_10',
      chapterId: 11,
      type: 'pg',
      indicator: 'Evaluasi pernapasan perut saat melepaskan napas (ekspirasi)',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Pada model paru-paru dari botol plastik, setelah ditarik ke bawah, membran karet kembali dilepaskan hingga melengkung ke atas. Proses pernapasan manusia yang diwakili oleh kondisi itu adalah ....',
      options: [
        'ekspirasi pernapasan perut karena diafragma relaksasi melengkung ke atas sehingga rongga dada mengecil dan udara terdorong keluar',
        'inspirasi pernapasan dada karena tulang rusuk terangkat ke atas',
        'ekspirasi pernapasan karena tekanan di dalam paru-paru mengecil',
        'inspirasi pernapasan perut karena diafragma mendatar',
      ],
      key: 0,
      explanation:
        'Saat diafragma relaksasi dan melengkung ke atas, volume rongga dada menyempit sehingga tekanan udara di paru-paru meningkat dan udara terdorong keluar (ekspirasi pernapasan perut).',
    },
  ],

  // =====================================================================
  // BAB 12: Sistem Pencernaan pada Manusia (PDF Hal 58 - 62)
  // =====================================================================
  12: [
    {
      id: 'q_12_1',
      chapterId: 12,
      type: 'pg',
      indicator: 'Identifikasi fungsi organ pencernaan P, Q, R, dan S',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar organ pencernaan yang ditunjuk huruf P (mulut), Q (lambung), R (usus besar), dan S (usus halus) berikut! Penyerapan air dan garam mineral serta pembusukan sisa makanan oleh bakteri terjadi pada bagian huruf ....',
      imageUrl: '/assets/materi/bab12_soal_pqrs.png',
      options: ['P', 'Q', 'R', 'S'],
      key: 2,
      explanation:
        'Huruf R menunjuk usus besar (kolon) tempat penyerapan air, garam mineral, dan vitamin serta pembusukan sisa makanan menjadi feses oleh bakteri Escherichia coli.',
    },
    {
      id: 'q_12_2',
      chapterId: 12,
      type: 'kategori',
      indicator: 'Proses pencernaan mekanis dan kimiawi di lambung',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan organ yang ditunjuk tanda panah pada gambar (lambung)! Tentukan Benar atau Salah pernyataan mengenai proses pencernaan pada organ tersebut!',
      imageUrl: '/assets/materi/bab12_soal_lambung.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Otot lambung berkontraksi untuk mengaduk makanan secara mekanis.',
          answer: 0,
        },
        {
          text: 'Enzim ptialin dihasilkan lambung untuk memecah protein menjadi asam amino.',
          answer: 1,
        },
        {
          text: 'Asam klorida (HCl) berperan mengasamkan makanan dan membunuh kuman.',
          answer: 0,
        },
      ],
      explanation:
        'Otot lambung mengaduk makanan (Benar) dan HCl membunuh kuman serta mengasamkan makanan (Benar). Enzim ptialin dihasilkan di rongga mulut untuk mengubah amilum menjadi glukosa, sedangkan pemecah protein di lambung adalah pepsin.',
    },
    {
      id: 'q_12_3',
      chapterId: 12,
      type: 'pg',
      indicator: 'Organ pendukung pencernaan: hati dan pankreas',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar organ pencernaan dan organ pendukung berikut! Terdapat dua kelenjar pendukung yang tidak dilewati makanan secara langsung, tetapi mengalirkan empedu pengemulsi lemak dan enzim amilase-lipase-tripsin ke usus dua belas jari. Kedua organ itu adalah ....',
      imageUrl: '/assets/materi/bab12_organ_cerna.png',
      options: [
        'kerongkongan dan lambung',
        'hati dan pankreas',
        'usus besar dan rektum',
        'kelenjar ludah dan epiglotis',
      ],
      key: 1,
      explanation:
        'Makanan tidak masuk ke dalam hati dan pankreas. Hati menghasilkan cairan empedu untuk mengemulsikan lemak dan pankreas menghasilkan getah pankreas (amilase, lipase, tripsin) menuju usus dua belas jari (duodenum).',
    },
    {
      id: 'q_12_4',
      chapterId: 12,
      type: 'mcma',
      indicator: 'Peran tiga enzim pankreas di duodenum',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pasangan enzim pencernaan di usus dua belas jari (hasil sekresi pankreas) beserta fungsinya yang TEPAT! (Jawaban benar lebih dari satu)',
      options: [
        'Amilase mengubah amilum menjadi glukosa (gula)',
        'Lipase mengubah lemak yang telah diemulsi menjadi asam lemak dan gliserol',
        'Tripsin mengubah protein/pepton menjadi asam amino',
        'Renin mengubah zat tepung menjadi pepton di dalam rektum',
      ],
      keys: [0, 1, 2],
      explanation:
        'Tiga enzim pankreas di usus halus adalah Amilase (amilum → glukosa), Lipase (lemak → asam lemak & gliserol), dan Tripsin (protein/pepton → asam amino). Renin bekerja di lambung untuk mengendapkan protein susu.',
    },
    {
      id: 'q_12_5',
      chapterId: 12,
      type: 'pg',
      indicator: 'Pencernaan mekanis dan kimiawi di rongga mulut',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat mengunyah nasi putih selama 32 kali di dalam mulut sebelum ditelan, nasi terasa semakin manis. Perubahan rasa tersebut membuktikan bahwa di rongga mulut terjadi ....',
      options: [
        'pencernaan mekanis oleh gigi dan lidah disertai pencernaan kimiawi oleh enzim ptialin yang mengubah amilum menjadi glukosa',
        'penyerapan sari makanan oleh jonjot usus mulut',
        'pengendapan kasein susu oleh enzim renin',
        'gerak peristaltik oleh katup epiglotis',
      ],
      key: 0,
      explanation:
        'Di mulut, gigi (seri memotong, taring merobek, geraham mengunyah) dan lidah mencerna secara mekanis, sementara air ludah mengandung enzim ptialin (amilase) yang mengubah zat tepung (amilum) menjadi gula sederhana (glukosa).',
    },
    {
      id: 'q_12_6',
      chapterId: 12,
      type: 'pg',
      indicator: 'Pencernaan protein susu dan kuman di lambung',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang bayi hanya mengonsumsi air susu, sementara kakaknya makan nasi dan daging ayam. Enzim di lambung yang khusus berperan mengendapkan protein susu (kasein) serta enzim pemecah protein menjadi pepton adalah ....',
      options: [
        'lipase dan ptialin',
        'renin (kasein susu) dan pepsin (protein → pepton)',
        'amilase dan cairan empedu',
        'tripsin dan bakteri E. coli',
      ],
      key: 1,
      explanation:
        'Di dalam lambung dihasilkan enzim renin untuk mengendapkan protein susu (kasein) serta enzim pepsin (diaktifkan oleh HCl) untuk memecah protein menjadi pepton.',
    },
    {
      id: 'q_12_7',
      chapterId: 12,
      type: 'pg',
      indicator: 'Jalur penyerapan sari makanan pada jonjot usus halus (vili)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Dinding bagian dalam usus penyerapan (ileum) dipenuhi lipatan jonjot halus (vili). Setelah makanan dicerna di duodenum dan jejunum, zat gizi yang langsung diserap oleh pembuluh kapiler darah pada vili menuju hati adalah ....',
      options: [
        'glukosa (dari karbohidrat) dan asam amino (dari protein)',
        'serat selulosa utuh dan ampas makanan',
        'empedu dan asam klorida',
        'oksigen dari trakea',
      ],
      key: 0,
      explanation:
        'Pada vili usus halus (ileum), glukosa dan asam amino diserap melalui pembuluh darah menuju hati lalu diedarkan, sedangkan asam lemak dan gliserol diserap melalui pembuluh limfa (getah bening).',
    },
    {
      id: 'q_12_8',
      chapterId: 12,
      type: 'kategori',
      indicator: 'Peran kerongkongan, usus halus, usus besar, dan rektum',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati pernyataan urutan fungsi saluran pencernaan berikut, lalu tentukan Benar atau Salah!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Di kerongkongan (esofagus) makanan didorong ke lambung melalui gerak meremas-remas yang disebut gerak peristaltik.',
          answer: 0,
        },
        {
          text: 'Usus halus terdiri dari tiga bagian berurutan yaitu usus dua belas jari (duodenum), usus kosong (jejunum), dan usus penyerapan (ileum).',
          answer: 0,
        },
        {
          text: 'Rektum bertugas memproduksi enzim pepsin sebelum feses dikeluarkan melalui anus.',
          answer: 1,
        },
      ],
      explanation:
        'Gerak peristaltik kerongkongan dan pembagian usus halus (duodenum, jejunum, ileum) adalah Benar. Rektum hanya berfungsi sebagai tempat penyimpanan sementara feses sebelum dikeluarkan lewat anus.',
    },
    {
      id: 'q_12_9',
      chapterId: 12,
      type: 'mcma',
      indicator: 'Pengelompokan gigi dan fungsinya dalam pencernaan mekanis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pasangan jenis gigi dan fungsinya dalam pencernaan mekanis yang benar! (Jawaban benar lebih dari satu)',
      options: [
        'Gigi seri berfungsi memotong makanan',
        'Gigi taring berfungsi merobek makanan',
        'Gigi geraham berfungsi mengunyah dan melumatkan makanan',
        'Gigi taring menghasilkan asam klorida untuk mengasamkan makanan',
      ],
      keys: [0, 1, 2],
      explanation:
        'Gigi seri memotong, gigi taring merobek, dan gigi geraham mengunyah makanan secara mekanis; asam klorida dihasilkan oleh dinding lambung.',
    },
    {
      id: 'q_12_10',
      chapterId: 12,
      type: 'pg',
      indicator: 'Dampak gangguan aliran cairan empedu terhadap pencernaan lemak',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Jika saluran empedu dari hati menuju duodenum tersumbat sehingga cairan empedu tidak dapat mengalir ke usus dua belas jari, proses pencernaan zat makanan yang paling terganggu adalah ....',
      options: [
        'pemecahan amilum di dalam rongga mulut',
        'pengemulsian lemak menjadi butiran halus sebelum dicerna oleh enzim lipase',
        'gerak peristaltik pada kerongkongan',
        'pembusukan sisa makanan oleh bakteri E. coli di usus besar',
      ],
      key: 1,
      explanation:
        'Cairan empedu yang dihasilkan hati dan ditampung kantung empedu berfungsi mengemulsikan lemak di duodenum agar mudah dicerna lebih lanjut oleh enzim lipase.',
    },
  ],

  // =====================================================================
  // BAB 13: Peredaran Darah pada Manusia (PDF Hal 62 - 67)
  // =====================================================================
  13: [
    {
      id: 'q_13_1',
      chapterId: 13,
      type: 'pg',
      indicator: 'Evaluasi kesalahan diagram pembuluh darah Dayu',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan diagram peredaran darah hasil karya Dayu berikut! Bagian II menunjuk pembuluh nadi (aorta) menuju seluruh tubuh, tetapi terdapat kesalahan pada kartu keterangan nomor 3. Perbaikan yang paling tepat adalah ....',
      imageUrl: '/assets/materi/bab13_soal_dayu.png',
      options: [
        'Keterangan I nomor 1 seharusnya menerima darah kaya O2 dari seluruh tubuh',
        'Keterangan I nomor 3 seharusnya dinding otot lebih tipis dibandingkan bilik kanan',
        'Keterangan II nomor 3 seharusnya dinding pembuluh darah tebal, kuat, dan elastis',
        'Keterangan III nomor 2 seharusnya mengalirkan darah dari serambi kanan ke paru-paru',
      ],
      key: 2,
      explanation:
        'Keterangan II pada gambar Dayu menunjuk arteri besar (aorta) yang membawa darah kaya O2 ke seluruh tubuh. Pembuluh arteri selalu memiliki dinding yang tebal, kuat, dan elastis serta tidak memiliki katup di sepanjang pembuluhnya (itu ciri vena).',
    },
    {
      id: 'q_13_2',
      chapterId: 13,
      type: 'pg',
      indicator: 'Identifikasi bagian jantung dan pembuluh kaya oksigen (O2)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar organ peredaran darah bertanda (I), (II), (III), dan (IV) berikut! Bagian yang mengalirkan darah kaya akan oksigen (O2) untuk proses metabolisme sel ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab13_soal_oksigen.png',
      options: ['(I) dan (II)', '(I) dan (IV)', '(II) dan (III)', '(III) dan (IV)'],
      key: 0,
      explanation:
        'Nomor (I) adalah bilik kiri jantung dan (II) adalah aorta (arteri utama), keduanya mengalirkan darah bersih kaya O2 ke seluruh tubuh. Nomor (III) bilik kanan dan (IV) vena kava superior mengalirkan darah miskin O2 (kaya CO2).',
    },
    {
      id: 'q_13_3',
      chapterId: 13,
      type: 'mcma',
      indicator: 'Urutan peredaran darah besar dan kecil pada skema 1-10',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan skema peredaran darah 1–10 berikut! Pilih pernyataan yang benar tentang jalannya aliran darah! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab13_soal_skema.png',
      options: [
        'Peredaran darah kaya oksigen mengikuti jalur 5 → 7 → 1 → 2 → 8',
        'Peredaran darah besar mengikuti urutan 4 → 10 → 5 → 7 → 1',
        'Peredaran darah kecil mengikuti urutan 2 → 8 → 6 → 9 → 3',
      ],
      keys: [1, 2],
      explanation:
        'Pada skema ini: 4 (bilik kiri) → 10 (aorta) → 5 (seluruh tubuh) → 7 (vena kava) → 1 (serambi kanan) adalah peredaran darah besar. Sementara 2 (bilik kanan) → 8 (arteri pulmonalis) → 6 (paru-paru) → 9 (vena pulmonalis) → 3 (serambi kiri) adalah peredaran darah kecil. Jalur 5→7→1→2→8 berwarna biru membawa darah miskin O2 (kaya CO2).',
    },
    {
      id: 'q_13_4',
      chapterId: 13,
      type: 'pg',
      indicator: 'Urutan peredaran darah pada skema buku materi 1-11',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati gambar siklus peredaran darah bernomor 1–11 berikut! Jika angka 1 adalah bilik kanan, 3 adalah paru-paru, 5 adalah bilik kiri, dan 8 adalah seluruh tubuh, maka urutan siklus peredaran darah kecil dan besar yang benar adalah ....',
      imageUrl: '/assets/materi/bab13_siklus_nomor.png',
      options: [
        'kecil: 1-2-3-11-4 dan besar: 5-6-7-8-9-10',
        'kecil: 5-6-7-8-9-10 dan besar: 1-2-3-11-4',
        'kecil: 4-5-6-7 dan besar: 8-9-10-1',
        'kecil: 10-1-2-3 dan besar: 4-5-8-9',
      ],
      key: 0,
      explanation:
        'Sesuai skema buku materi, peredaran darah kecil dimulai dari bilik kanan → arteri pulmonalis → paru-paru → vena pulmonalis → serambi kiri (1-2-3-11-4), sedangkan peredaran darah besar dari bilik kiri → aorta → arteri → seluruh tubuh → vena → serambi kanan (5-6-7-8-9-10).',
    },
    {
      id: 'q_13_5',
      chapterId: 13,
      type: 'pg',
      indicator: 'Pengecualian arteri pulmonalis dan vena pulmonalis',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada umumnya pembuluh arteri mengangkut darah bersih kaya oksigen dan pembuluh vena mengangkut darah kotor kaya CO2. Pembuluh yang menjadi pengecualian dari aturan tersebut adalah ....',
      imageUrl: '/assets/materi/bab13_pembuluh_darah.png',
      options: [
        'aorta membawa CO2 dan vena kava membawa O2',
        'arteri pulmonalis membawa darah kaya CO2 ke paru-paru dan vena pulmonalis membawa darah kaya O2 ke serambi kiri',
        'kapiler paru membawa CO2 ke seluruh tubuh',
        'pembuluh balik kaki membawa O2 ke bilik kanan',
      ],
      key: 1,
      explanation:
        'Arteri pulmonalis keluar dari bilik kanan membawa darah kaya CO2 ke paru-paru, sedangkan vena pulmonalis masuk ke serambi kiri membawa darah bersih kaya O2 dari paru-paru.',
    },
    {
      id: 'q_13_6',
      chapterId: 13,
      type: 'kategori',
      indicator: 'Perbandingan ciri pembuluh nadi (arteri) dan pembuluh balik (vena)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah untuk setiap pernyataan perbandingan pembuluh arteri dan vena berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Pembuluh arteri (nadi) letaknya agak tersembunyi di dalam, berdinding tebal-elastis, dan darah memancar jika terluka.',
          answer: 0,
        },
        {
          text: 'Pembuluh vena (balik) mengalirkan darah keluar meninggalkan jantung serta denyutnya terasa sangat kuat.',
          answer: 1,
        },
        {
          text: 'Pembuluh vena memiliki banyak katup di sepanjang pembuluh untuk mencegah darah mengalir balik menjauhi jantung.',
          answer: 0,
        },
      ],
      explanation:
        'Arteri mengalir keluar meninggalkan jantung, terasa denyutnya, berdinding tebal, dan memancar jika luka; vena kembali menuju jantung, dekat permukaan kulit, berdinding tipis, memiliki banyak katup di sepanjang pembuluh, dan menetes jika luka.',
    },
    {
      id: 'q_13_7',
      chapterId: 13,
      type: 'pg',
      indicator: 'Fungsi empat komponen penyusun darah manusia',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika lutut terjatuh dan berdarah, dalam beberapa menit luka berhenti mengeluarkan darah dan membeku. Komponen darah yang khusus berperan dalam proses pembekuan darah sekaligus komponen yang bertugas mengangkut O2 secara berurutan adalah ....',
      options: [
        'trombosit (keping darah) dan eritrosit (sel darah merah)',
        'leukosit (sel darah putih) dan plasma darah',
        'eritrosit dan leukosit',
        'plasma darah dan trombosit',
      ],
      key: 0,
      explanation:
        'Trombosit berperan dalam pembekuan darah dan penyembuhan luka; eritrosit mengandung hemoglobin pengangkut oksigen; leukosit melawan infeksi kuman; dan plasma membawa nutrisi, hormon, serta sisa metabolisme.',
    },
    {
      id: 'q_13_8',
      chapterId: 13,
      type: 'pg',
      indicator: 'Perbedaan ketebalan dinding bilik kiri jantung',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Mengapa dinding otot bilik kiri pada gambar penampang jantung terlihat jauh lebih tebal dibandingkan bilik kanan maupun kedua serambi?',
      imageUrl: '/assets/materi/bab13_jantung.png',
      options: [
        'karena bilik kiri harus menghasilkan tekanan pompa paling besar untuk mengedarkan darah ke seluruh tubuh melalui aorta',
        'karena bilik kiri hanya menerima darah dari serambi kiri tanpa memompa',
        'karena bilik kiri merupakan tempat terbentuknya sel darah putih',
        'karena bilik kiri lebih dekat dengan paru-paru kanan',
      ],
      key: 0,
      explanation:
        'Bilik kanan memompa darah hanya ke paru-paru yang dekat, sedangkan bilik kiri memompa darah ke seluruh tubuh dari kepala hingga ujung kaki sehingga dinding ototnya paling tebal.',
    },
    {
      id: 'q_13_9',
      chapterId: 13,
      type: 'mcma',
      indicator: 'Fungsi empat ruang jantung kanan dan kiri',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pasangan ruang jantung dan fungsinya yang BENAR! (Jawaban benar lebih dari satu)',
      options: [
        'Serambi kanan menerima darah kotor kaya CO2 dari seluruh tubuh melalui vena kava',
        'Bilik kanan memompa darah miskin oksigen menuju paru-paru melalui arteri pulmonalis',
        'Serambi kiri menerima darah kaya oksigen dari paru-paru melalui vena pulmonalis',
        'Bilik kiri menerima langsung darah kotor dari seluruh tubuh untuk diteruskan ke hati',
      ],
      keys: [0, 1, 2],
      explanation:
        'Ruang kanan jantung (serambi kanan dan bilik kanan) menangani darah kaya CO2 menuju paru-paru, sedangkan ruang kiri (serambi kiri dan bilik kiri) menangani darah bersih kaya O2 dari paru-paru untuk dipompa ke seluruh tubuh.',
    },
    {
      id: 'q_13_10',
      chapterId: 13,
      type: 'kategori',
      indicator: 'Peran pembuluh kapiler dalam pertukaran zat',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah setiap pernyataan tentang fungsi pembuluh kapiler dan darah berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Pembuluh kapiler berdinding sangat tipis untuk memudahkan pertukaran O2, CO2, nutrisi, dan zat sisa antara darah dan jaringan tubuh.',
          answer: 0,
        },
        {
          text: 'Leukosit (sel darah putih) berperan utama dalam melawan infeksi kuman dan penyakit.',
          answer: 0,
        },
        {
          text: 'Arteri memiliki banyak katup di sepanjang salurannya karena tekanannya sangat lemah.',
          answer: 1,
        },
      ],
      explanation:
        'Kapiler menjadi tempat pertukaran gas/nutrisi dan leukosit melawan kuman (Benar). Arteri hanya memiliki satu katup di pangkal dekat jantung karena aliran darahnya sangat kuat dan memancar (Salah).',
    },
  ],

  // =====================================================================
  // BAB 14: Kesehatan Organ Tubuh (PDF Hal 68 - 80)
  // =====================================================================
  14: [
    {
      id: 'q_14_1',
      chapterId: 14,
      type: 'pg',
      indicator: 'Evaluasi empat poster pencegahan gangguan pencernaan',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan empat poster pencegahan penyakit pencernaan berikut: (I) Maag, (II) Sembelit, (III) Diare, dan (IV) Usus buntu. Poster yang memuat cara pencegahan TEPAT ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab14_soal_poster4.png',
      options: ['(I) dan (II)', '(I) dan (IV)', '(II) dan (III)', '(III) dan (IV)'],
      key: 2,
      explanation:
        'Poster (II) sembelit tepat (tinggi serat, minum ≥8 gelas air, jangan tunda BAB) dan poster (III) diare tepat (cuci tangan sabun, kebersihan alat, cuci sayur-buah). Poster (I) keliru menyarankan lemak tinggi dan obat rutin, poster (IV) keliru menganjurkan makanan cepat saji.',
    },
    {
      id: 'q_14_2',
      chapterId: 14,
      type: 'kategori',
      indicator: 'Upaya pencegahan berdasarkan poster gejala anemia',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati poster gejala penyakit (pusing, mudah lelah, napas pendek, kuku pucat, detak jantung cepat) berikut! Tentukan Benar atau Salah upaya pencegahannya!',
      imageUrl: '/assets/materi/bab14_soal_anemia.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Mengonsumsi makanan tinggi gula secara rutin setiap hari.',
          answer: 1,
        },
        {
          text: 'Mengonsumsi sayuran kaya zat besi seperti bayam dan brokoli.',
          answer: 0,
        },
        {
          text: 'Mengonsumsi makanan sumber vitamin B12 seperti hati ayam.',
          answer: 0,
        },
      ],
      explanation:
        'Gejala pada poster adalah Anemia (kekurangan sel darah merah/hemoglobin). Pencegahannya adalah mengonsumsi zat besi (bayam, brokoli) dan vitamin B12 (hati ayam), bukan tinggi gula.',
    },
    {
      id: 'q_14_3',
      chapterId: 14,
      type: 'kategori',
      indicator: 'Pencegahan gaya hidup kasus nyeri dada jantung koroner',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Pak Budi (50 tahun) mengeluhkan nyeri dada kiri menjalar ke lengan kiri dan leher, sesak napas, serta keringat dingin seperti ilustrasi. Tentukan Benar atau Salah upaya perubahan gaya hidup berikut!',
      imageUrl: '/assets/materi/bab14_soal_jantung.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Mengurangi waktu tidur malam demi menyelesaikan pekerjaan kantor.',
          answer: 1,
        },
        {
          text: 'Berolahraga kardio ringan seperti jalan cepat atau bersepeda secara teratur.',
          answer: 0,
        },
        {
          text: 'Menerapkan pola makan bergizi seimbang, tinggi serat, dan rendah garam/lemak jenuh.',
          answer: 0,
        },
      ],
      explanation:
        'Gejala Pak Budi mengarah ke penyakit jantung koroner. Kurang tidur meningkatkan stres pembuluh jantung (Salah), sedangkan olahraga teratur minimal 30 menit/hari dan pola makan sehat rendah garam/lemak jenuh sangat dianjurkan (Benar).',
    },
    {
      id: 'q_14_4',
      chapterId: 14,
      type: 'pg',
      indicator: 'Tanggapan perbaikan murid terhadap kartu Pak Nawan',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Pak Nawan menunjukkan kartu cara mencegah (a) sembelit, (b) maag, dan (c) GERD. Empat murid mengusulkan perbaikan: Abi (kartu a no. 2 diganti 18 gelas/hari), Hara (kartu a no. 3 diganti rutin antibiotik), Adzka (kartu b no. 1 diganti hindari terlalu pedas & asam), dan Arka (kartu c no. 3 diganti hindari soda & kafein). Tanggapan tepat berasal dari ....',
      imageUrl: '/assets/materi/bab14_soal_kartu_nawan.png',
      options: [
        'Abi dan Hara',
        'Abi dan Adzka',
        'Hara dan Arka',
        'Adzka dan Arka',
      ],
      key: 3,
      explanation:
        'Kebutuhan air harian yang dianjurkan adalah minimal 8 gelas (bukan 18 gelas seperti kata Abi), dan probiotik yoghurt sudah benar (bukan antibiotik rutin tanpa resep seperti kata Hara). Usulan Adzka (hindari makanan terlalu pedas/asam untuk maag) dan Arka (hindari soda/kafein untuk GERD) benar.',
    },
    {
      id: 'q_14_5',
      chapterId: 14,
      type: 'kategori',
      indicator: 'Memasangkan gejala gangguan pencernaan Tina dan solusinya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tina mengalami 4 kondisi: (1) sulit BAB feses keras, (2) nyeri ulu hati terlambat makan, (3) BAB encer terus-menerus, (4) nyeri dan perdarahan anus. Solusi: P=makan teratur hindari asam, Q=jangan tunda BAB & hindari duduk terlalu lama, R=cuci tangan & jaga kebersihan makanan, S=konsumsi serat & air cukup. Tentukan Benar/Salah pasangan berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        { text: 'Kondisi (1) diatasi dengan S, dan kondisi (2) diatasi dengan P.', answer: 0 },
        { text: 'Kondisi (1) diatasi dengan R, dan kondisi (3) diatasi dengan Q.', answer: 1 },
        { text: 'Kondisi (2) diatasi dengan P, dan kondisi (4) diatasi dengan Q.', answer: 0 },
      ],
      explanation:
        '(1) sembelit → S, (2) maag → P, (3) diare → R, dan (4) ambeien/wasir → Q. Oleh karena itu pasangan (1-S & 2-P) serta (2-P & 4-Q) Benar, sedangkan (1-R & 3-Q) Salah.',
    },
    {
      id: 'q_14_6',
      chapterId: 14,
      type: 'pg',
      indicator: 'Penyakit sistem gerak dan bakteri penyebab tetanus',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang anak tertusuk paku berkarat di kebun lalu mengalami kejang otot rahang dan tubuh. Penyakit tersebut beserta bakteri penyebab dan pencegahannya yang tepat adalah ....',
      options: [
        'rakitis akibat kurang vitamin D; dicegah minum kalsium',
        'tetanus akibat bakteri Clostridium tetani dari luka kotor; dicegah imunisasi DPT/TT',
        'atrofi akibat otot kurang bergerak; dicegah peregangan',
        'kifosis akibat posisi duduk membungkuk; dicegah olahraga beban',
      ],
      key: 1,
      explanation:
        'Tetanus disebabkan infeksi bakteri Clostridium tetani melalui luka kotor/berkarat dan dicegah melalui imunisasi DPT (anak) atau TT.',
    },
    {
      id: 'q_14_7',
      chapterId: 14,
      type: 'pg',
      indicator: 'Penyakit pernapasan akibat bakteri (TBC, pneumonia, difteri)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pasangkan penyakit pernapasan berikut dengan penyebabnya secara tepat: TBC, pneumonia, dan difteri berturut-turut disebabkan oleh ....',
      options: [
        'virus influenza, alergi debu, dan kurang vitamin C',
        'Mycobacterium tuberculosis, bakteri/jamur/virus radang alveoli (Diplococcus pneumoniae), dan Corynebacterium diphtheriae',
        'Salmonella typhi, Clostridium tetani, dan Escherichia coli',
        'kekurangan zat besi, kolesterol tinggi, dan virus demam berdarah',
      ],
      key: 1,
      explanation:
        'TBC disebabkan Mycobacterium tuberculosis, pneumonia menyerang kantung alveolus (misalnya Diplococcus pneumoniae), dan difteri disebabkan Corynebacterium diphtheriae yang membentuk selaput abu-abu di tenggorokan.',
    },
    {
      id: 'q_14_8',
      chapterId: 14,
      type: 'mcma',
      indicator: 'Membedakan gangguan peredaran darah (hemofilia, varises, leukimia, hipertensi)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pernyataan yang BENAR mengenai penyakit sistem peredaran darah berikut! (Jawaban benar lebih dari satu)',
      options: [
        'Varises adalah pelebaran pembuluh vena di kaki, sedangkan ambeien/wasir adalah pelebaran vena di sekitar anus',
        'Hemofilia adalah kelainan darah sukar membeku, sedangkan talasemia adalah kelainan bentuk hemoglobin keturunan',
        'Leukimia terjadi akibat kelebihan sel darah putih yang tidak terkendali (kanker darah)',
        'Hipertensi dapat dicegah dengan memperbanyak makanan tinggi garam dan lemak jenuh',
      ],
      keys: [0, 1, 2],
      explanation:
        'Pengertian varises/ambeien, hemofilia/talasemia, dan leukimia tepat. Hipertensi justru dicegah dengan MEMBATASI garam, gula, lemak jenuh, kolesterol, dan kafein serta rutin berolahraga.',
    },
    {
      id: 'q_14_9',
      chapterId: 14,
      type: 'pg',
      indicator: 'Perbedaan kelainan tulang belakang dan gangguan kekuatan tulang',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Kebiasaan membawa tas ransel sangat berat hanya di satu bahu dan duduk miring setiap hari berisiko menyebabkan tulang belakang melengkung ke samping membentuk huruf S/C. Kelainan tersebut beserta langkah pencegahannya adalah ....',
      options: [
        'lordosis; dicegah tidur tengkurap',
        'skoliosis; dicegah duduk tegak dan memakai kedua tali ransel seimbang serta cukup kalsium-vitamin D',
        'kifosis; dicegah mengangkat beban lebih berat lagi',
        'osteoporosis; dicegah menghindari sinar matahari pagi',
      ],
      key: 1,
      explanation:
        'Skoliosis adalah kelainan tulang belakang melengkung ke samping (huruf C/S), kifosis melengkung ke belakang (bungkuk), dan lordosis melengkung ke depan. Pencegahannya menjaga postur duduk tegak, ransel seimbang di dua bahu, asupan kalsium, dan berjemur pagi <09.00 selama 10–15 menit.',
    },
    {
      id: 'q_14_10',
      chapterId: 14,
      type: 'pg',
      indicator: 'Langkah menjaga kesehatan tulang, pernapasan, cerna, dan darah',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Agar sistem gerak, pernapasan, pencernaan, dan peredaran darah tetap sehat sekaligus pada usia sekolah, kombinasi kebiasaan harian yang paling sesuai dengan anjuran kesehatan adalah ....',
      options: [
        'berjemur di bawah jam 09.00 selama 10–15 menit, memakai masker di tempat berdebu, minum ≥8 gelas air + konsumsi serat & probiotik, serta berolahraga rutin minimal 30 menit',
        'langsung berbaring setelah makan agar lambung rileks dan minum 18 gelas air sekaligus',
        'menghindari sinar matahari pagi dan mengonsumsi makanan cepat saji rendah serat',
        'duduk terus-menerus selama 8 jam tanpa peregangan untuk menghemat energi jantung',
      ],
      key: 0,
      explanation:
        'Semua komponen pada pilihan A (berjemur pagi <09.00, masker, ≥8 gelas air + serat + probiotik, dan olahraga ≥30 menit/hari) sesuai pedoman pemeliharaan keempat sistem organ.',
    },
  ],

  // =====================================================================
  // BAB 15: Rantai Makanan (PDF Hal 81 - 83)
  // =====================================================================
  15: [
    {
      id: 'q_15_1',
      chapterId: 15,
      type: 'pg',
      indicator: 'Analisis rantai makanan ekosistem sungai dari gambar',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar makhluk hidup ekosistem sungai berikut: (1) lumut, (2) ikan kecil/wader, (3) udang, (4) capung, (5) ikan gabus, dan (6) burung pelikan. Jika terjadi penangkapan ikan gabus besar-besaran hingga populasinya menurun drastis, dampak yang tepat adalah ....',
      imageUrl: '/assets/materi/bab15_soal_sungai.png',
      options: [
        'populasi ikan kecil/wader meningkat dan populasi burung pelikan menurun karena kekurangan mangsa',
        'populasi lumut meningkat pesat karena dimakan burung pelikan',
        'populasi udang dan ikan kecil menurun karena tidak ada ikan gabus',
        'populasi pelikan meningkat karena lumut tumbuh makin banyak',
      ],
      key: 0,
      explanation:
        'Ikan gabus (konsumen pemangsa ikan kecil) dimangsa oleh burung pelikan. Jika ikan gabus berkurang drastis, ikan kecil/wader yang dimangsa ikan gabus meningkat, sedangkan pelikan kekurangan makanan sehingga populasinya menurun.',
    },
    {
      id: 'q_15_2',
      chapterId: 15,
      type: 'pg',
      indicator: 'Dampak kompetisi datangnya kawanan burung pipit di sawah',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Di sebuah sawah terdapat rantai makanan Padi → Tikus → Ular sawah → Burung elang. Suatu hari datang kawanan burung pipit pemakan biji-bijian dalam jumlah banyak sehingga terjadi kompetisi memperebutkan padi. Kemungkinan yang terjadi di ekosistem tersebut adalah ....',
      options: [
        'populasi padi meningkat pesat',
        'populasi tikus meningkat tajam',
        'populasi ular sawah menurun',
        'populasi burung elang meningkat',
      ],
      key: 3,
      explanation:
        'Kedatangan kawanan burung pipit membuat tikus kalah bersaing dan kelaparan, tetapi ular sawah tetap mendapat mangsa baru berupa burung pipit sehingga ular meningkat dan berdampak pada meningkatnya populasi burung elang.',
    },
    {
      id: 'q_15_3',
      chapterId: 15,
      type: 'kategori',
      indicator: 'Peran produsen, konsumen puncak, dan dekomposer',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan bagan siklus rantai makanan berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan tentang peran trofik makhluk hidup!',
      imageUrl: '/assets/materi/bab15_rantai_makanan.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Produsen adalah makhluk hidup yang dapat membuat makanannya sendiri melalui fotosintesis, seperti tumbuhan hijau, ganggang, lumut, dan fitoplankton.',
          answer: 0,
        },
        {
          text: 'Konsumen 1 pada rantai makanan merupakan hewan herbivora yang memakan produsen.',
          answer: 0,
        },
        {
          text: 'Jamur dan bakteri merupakan konsumen puncak yang hanya memangsa hewan tingkat atas.',
          answer: 1,
        },
      ],
      explanation:
        'Produsen membuat makanan sendiri dan konsumen 1 memakan produsen (Benar). Jamur, cacing, dan bakteri berperan sebagai dekomposer (pengurai) yang menguraikan sisa makhluk hidup mati menjadi unsur hara, bukan konsumen puncak.',
    },
    {
      id: 'q_15_4',
      chapterId: 15,
      type: 'mcma',
      indicator: 'Penyusunan urutan rantai makanan pada enam ekosistem',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua susunan rantai makanan yang BENAR sesuai ekosistemnya! (Jawaban benar lebih dari satu)',
      options: [
        'Ekosistem kebun: Jambu → Ulat → Burung kutilang → Ular → Jamur',
        'Ekosistem kolam: Ganggang → Ikan lele → Ular → Pengurai',
        'Ekosistem laut: Zooplankton → Fitoplankton → Ikan besar → Ikan kecil → Hiu',
        'Ekosistem hutan: Rumput → Kelinci → Harimau → Pengurai',
      ],
      keys: [0, 1, 3],
      explanation:
        'Ekosistem kebun, kolam, dan hutan sudah berurutan dari produsen hingga pengurai. Pada ekosistem laut, rantai makanan harus diawali produsen fitoplankton terlebih dahulu baru zooplankton → ikan kecil → ikan besar → hiu → bakteri.',
    },
    {
      id: 'q_15_5',
      chapterId: 15,
      type: 'pg',
      indicator: 'Makna arah tanda panah dan pengurai dalam rantai makanan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada rantai makanan sawah Padi → Belalang → Katak → Ular → Elang → Bakteri, jika seluruh katak dan ular di sawah punah akibat perburuan dan pestisida, akibat yang paling cepat muncul pada tanaman padi adalah ....',
      options: [
        'populasi belalang melonjak tanpa pengendali sehingga tanaman padi habis dimakan hama belalang',
        'padi tumbuh lebih subur karena bakteri mengurai elang',
        'elang langsung beralih menjadi produsen memakan matahari',
        'tidak ada perubahan pada jumlah belalang maupun padi',
      ],
      key: 0,
      explanation:
        'Katak merupakan pemangsa langsung belalang. Jika katak hilang, populasi belalang meledak karena kehilangan pemangsa sehingga merusak dan menghabiskan tanaman padi.',
    },
    {
      id: 'q_15_6',
      chapterId: 15,
      type: 'pg',
      indicator: 'Kesalahan peletakan produsen di ekosistem laut',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Seorang siswa menulis rantai makanan laut: "Zooplankton → Ikan kecil → Ikan besar → Hiu → Bakteri". Kekeliruan utama dalam susunan tersebut dan cara memperbaikinya adalah ....',
      options: [
        'ikan besar seharusnya menjadi produsen pertama',
        'rantai makanan harus diawali produsen yang mampu berfotosintesis yaitu fitoplankton sebelum zooplankton',
        'bakteri harus diletakkan paling awal sebelum ikan kecil',
        'hiu seharusnya dimakan oleh zooplankton',
      ],
      key: 1,
      explanation:
        'Zooplankton adalah hewan kecil (konsumen I), bukan produsen. Di perairan laut, produsen utamanya adalah fitoplankton yang mampu berfotosintesis.',
    },
    {
      id: 'q_15_7',
      chapterId: 15,
      type: 'pg',
      indicator: 'Dampak hilangnya dekomposer dalam ekosistem kebun',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada ekosistem kebun, cacing, jamur, dan bakteri berperan sebagai pengurai (dekomposer). Apa yang terjadi pada tanah dan tumbuhan jambu jika seluruh pengurai di kebun musnah?',
      options: [
        'sisa makhluk hidup mati dan daun gugur menumpuk tidak terurai, serta tanah kehabisan unsur hara bagi tumbuhan',
        'pohon jambu berbuah dua kali lebih lebat tanpa memerlukan hara',
        'ulat berubah menjadi pengurai menggantikan jamur',
        'burung kutilang memakan daun jambu secara langsung',
      ],
      key: 0,
      explanation:
        'Dekomposer menguraikan organisme mati menjadi zat anorganik/unsur hara yang diserap kembali oleh produsen. Tanpa dekomposer, bangkai menumpuk dan kesuburan tanah menurun.',
    },
    {
      id: 'q_15_8',
      chapterId: 15,
      type: 'pg',
      indicator: 'Menentukan peran konsumen puncak pada ekosistem sungai',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada rantai makanan ekosistem sungai: Lumut → Ikan kecil → Ikan gabus → Pelikan → Pengurai, organisme yang berperan sebagai konsumen tingkat II dan konsumen puncak secara berturut-turut adalah ....',
      options: [
        'lumut dan ikan kecil',
        'ikan gabus dan burung pelikan',
        'ikan kecil dan ikan gabus',
        'pelikan dan pengurai',
      ],
      key: 1,
      explanation:
        'Lumut = produsen; Ikan kecil = konsumen I; Ikan gabus = konsumen II; Burung pelikan = konsumen III (konsumen puncak dalam rantai tersebut); Pengurai = dekomposer.',
    },
    {
      id: 'q_15_9',
      chapterId: 15,
      type: 'mcma',
      indicator: 'Contoh organisme produsen dan pengurai di berbagai habitat',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua organisme yang berperan sebagai PRODUSEN dalam rantai makanan! (Jawaban benar lebih dari satu)',
      options: [
        'Ganggang di kolam dan lumut di sungai',
        'Fitoplankton di perairan laut',
        'Tanaman padi, pohon jambu, dan rumput',
        'Cacing tanah dan jamur kuping di kayu lapuk',
      ],
      keys: [0, 1, 2],
      explanation:
        'Ganggang, lumut, fitoplankton, padi, jambu, dan rumput mampu berfotosintesis menghasilkan makanan sendiri (produsen), sedangkan cacing tanah dan jamur merupakan dekomposer (pengurai).',
    },
    {
      id: 'q_15_10',
      chapterId: 15,
      type: 'kategori',
      indicator: 'Prediksi perubahan populasi dalam ekosistem hutan dan sawah',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan rantai makanan hutan: Rumput → Kelinci → Harimau → Pengurai. Tentukan Benar atau Salah prediksi dampak yang terjadi!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Jika harimau diburu hingga hampir punah, jumlah kelinci mula-mula meningkat lalu rumput menurun drastis.',
          answer: 0,
        },
        {
          text: 'Jika rumput mati karena kemarau panjang, hanya kelinci yang terdampak sementara harimau tetap berlimpah mangsa.',
          answer: 1,
        },
        {
          text: 'Pengurai mengembalikan unsur hara dari sisa tubuh harimau dan kelinci yang mati ke tanah untuk menyuburkan rumput.',
          answer: 0,
        },
      ],
      explanation:
        'Hilangnya harimau membuat kelinci tak terkendali sehingga menghabiskan rumput (Benar). Jika rumput mati, kelinci kelaparan dan harimau pun ikut kekurangan mangsa (pernyataan 2 Salah). Pengurai mendaur ulang hara kembali ke tanah (Benar).',
    },
  ],

  // =====================================================================
  // BAB 16: Simbiosis (PDF Hal 83 - 87)
  // =====================================================================
  16: [
    {
      id: 'q_16_1',
      chapterId: 16,
      type: 'kategori',
      indicator: 'Identifikasi simbiosis pada gambar K, L, dan M',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar hubungan simbiosis K (burung makan biji benalu), L (anggrek menempel di pohon), dan M (bunga Rafflesia menempel di pohon inang)! Tentukan Benar atau Salah setiap pernyataan berikut!',
      imageUrl: '/assets/materi/bab16_soal_klm.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'K merupakan simbiosis mutualisme karena burung mendapat makanan dan benalu terbantu penyebaran bijinya.',
          answer: 0,
        },
        {
          text: 'L merupakan simbiosis komensalisme karena anggrek mendapat tempat hidup dan cahaya tanpa merugikan pohon.',
          answer: 0,
        },
        {
          text: 'M merupakan simbiosis komensalisme karena bunga Rafflesia hanya menumpang tempat pada inangnya.',
          answer: 1,
        },
      ],
      explanation:
        'Burung pemakan biji benalu dengan tumbuhan benalu (K) saling menguntungkan (mutualisme). Anggrek di pohon (L) adalah komensalisme. Bunga Rafflesia (M) menyerap sari makanan dari akar pohon inang sehingga merugikan inangnya (parasitisme, bukan komensalisme).',
    },
    {
      id: 'q_16_2',
      chapterId: 16,
      type: 'mcma',
      indicator: 'Menentukan interaksi yang sama jenisnya dengan anggrek',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di sebuah hutan terdapat tumbuhan anggrek yang menempel pada pohon inang. Pilihlah interaksi makhluk hidup lain yang memiliki jenis simbiosis SAMA dengan anggrek dan pohon inangnya! (Jawaban benar lebih dari satu)',
      options: [
        'Bunga raflesia yang menempel dan menyerap sari makanan tanaman inangnya',
        'Tumbuhan sirih yang melekat merambat di batang tanaman lain',
        'Tumbuhan vanili yang menempel pada pohon kelor',
      ],
      keys: [1, 2],
      explanation:
        'Anggrek menumpang tempat untuk cahaya tanpa merugikan pohon inang (komensalisme). Sirih dan vanili yang menumpang pada pohon kelor/tanaman lain juga komensalisme, sedangkan Rafflesia adalah parasitisme.',
    },
    {
      id: 'q_16_3',
      chapterId: 16,
      type: 'pg',
      indicator: 'Membedakan simbiosis amensalisme dari tiga simbiosis lain',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di lahan pertanian, pertumbuhan gulma tertentu mengeluarkan senyawa alelopati yang menghambat pertumbuhan tanaman padi di dekatnya, sementara gulma tidak diuntungkan maupun dirugikan oleh keberadaan padi. Hubungan khas tersebut termasuk simbiosis ....',
      options: [
        'mutualisme (+/+)',
        'komensalisme (+/0)',
        'parasitisme (+/-)',
        'amensalisme (-/0)',
      ],
      key: 3,
      explanation:
        'Simbiosis amensalisme (-/0) adalah hubungan ketika satu pihak dirugikan sementara pihak lainnya tidak diuntungkan maupun dirugikan, contohnya gulma & padi, jamur penisilin & bakteri kudis, brokoli & kembang kol, serta pohon pinus & tumbuhan sekitar.',
    },
    {
      id: 'q_16_4',
      chapterId: 16,
      type: 'mcma',
      indicator: 'Contoh-contoh simbiosis mutualisme unik',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pasangan interaksi yang termasuk simbiosis MUTUALISME (saling menguntungkan kedua pihak)! (Jawaban benar lebih dari satu)',
      options: [
        'Bakteri Escherichia coli di usus besar manusia (mendapat sisa makanan dan menghasilkan vitamin K)',
        'Bakteri Rhizobium di bintil akar tanaman kacang-kacangan pengikat nitrogen',
        'Udang pistol dan ikan gobi yang berbagi lubang perlindungan dan tanda bahaya',
        'Tali putri yang melilit dan menyerap makanan tanaman teh-tehan hingga layu',
      ],
      keys: [0, 1, 2],
      explanation:
        'E. coli di usus manusia, Rhizobium di bintil akar kacang, dan udang pistol dengan ikan gobi (juga flagellata & rayap, kutu daun & semut, kantong semar & kelelawar berbulu wol, ikan badut & anemon, burung plover & buaya) adalah mutualisme. Tali putri adalah parasitisme.',
    },
    {
      id: 'q_16_5',
      chapterId: 16,
      type: 'pg',
      indicator: 'Hubungan kantong semar dan kelelawar berbulu wol serta kutu daun-semut',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Kelelawar berbulu wol beristirahat di dalam kantong semar sambil meninggalkan kotoran kaya nitrogen yang menyuburkan tumbuhan tersebut; sementara semut melindungi kutu daun untuk mendapatkan cairan manisnya. Kedua hubungan tersebut sama-sama termasuk ....',
      options: [
        'simbiosis parasitisme',
        'simbiosis mutualisme',
        'simbiosis amensalisme',
        'simbiosis komensalisme',
      ],
      key: 1,
      explanation:
        'Kedua pasangan sama-sama saling menguntungkan (+/+): kelelawar mendapat tempat berlindung sementara kantong semar mendapat nutrisi kotoran, serta semut mendapat cairan manis sementara kutu daun mendapat perlindungan.',
    },
    {
      id: 'q_16_6',
      chapterId: 16,
      type: 'pg',
      indicator: 'Contoh amensalisme pada mikroorganisme dan tumbuhan budidaya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Jamur Penicillium (penisilin) menghasilkan zat yang membunuh bakteri kudis tanpa jamur mendapat keuntungan nutrisi dari bakteri itu; hal serupa terjadi antara sisa residu akar brokoli yang membuat kembang kol layu. Kedua contoh ini menunjukkan simbiosis ....',
      options: [
        'amensalisme',
        'mutualisme',
        'komensalisme',
        'parasitisme',
      ],
      key: 0,
      explanation:
        'Jamur penisilin & bakteri kudis serta brokoli & kembang kol (residu zat penghambat) merupakan contoh nyata simbiosis amensalisme (-/0).',
    },
    {
      id: 'q_16_7',
      chapterId: 16,
      type: 'kategori',
      indicator: 'Analisis sifat simbiosis komensalisme dan parasitisme',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah setiap pernyataan tentang interaksi dua makhluk hidup berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Paku tanduk rusa di pohon hutan, binahong di pohon rambutan, dan kodok di bawah tanaman berdaun lebar merupakan simbiosis komensalisme.',
          answer: 0,
        },
        {
          text: 'Cacing perut pada usus manusia, jamur panu di kulit manusia, dan kutu di tubuh kucing adalah simbiosis parasitisme.',
          answer: 0,
        },
        {
          text: 'Rayap mampu mencerna selulosa kayu sendiri tanpa bantuan flagellata di saluran pencernaannya.',
          answer: 1,
        },
      ],
      explanation:
        'Contoh komensalisme dan parasitisme pada pernyataan 1 dan 2 Benar. Rayap membutuhkan flagellata di ususnya untuk mencerna selulosa kayu sebagai bentuk simbiosis mutualisme (pernyataan 3 Salah).',
    },
    {
      id: 'q_16_8',
      chapterId: 16,
      type: 'pg',
      indicator: 'Perbedaan benalu dengan pohon mangga vs benalu dengan burung pemakan biji',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Di atas dahan pohon mangga tumbuh benalu yang menyerap air dan sari makanan dari dahan tersebut, lalu datang seekor burung memakan buah benalu dan membuang bijinya di dahan pohon lain. Jenis simbiosis kedua interaksi tersebut secara berurutan adalah ....',
      options: [
        'komensalisme dan parasitisme',
        'parasitisme (benalu–mangga) dan mutualisme (burung–benalu)',
        'mutualisme dan amensalisme',
        'keduanya parasitisme',
      ],
      key: 1,
      explanation:
        'Benalu merugikan pohon mangga karena mengisap sari makanannya (parasitisme), sedangkan burung memperoleh makanan buah dan benalu terbantu penyebaran bijinya (mutualisme).',
    },
    {
      id: 'q_16_9',
      chapterId: 16,
      type: 'pg',
      indicator: 'Simbiosis ikan badut dan anemon laut serta burung plover dan buaya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ikan badut bersembunyi di sela tentakel anemon laut yang beracun bagi predator sambil memakan sisa parasit pada tubuh anemon, sama seperti burung plover yang membersihkan sisa makanan di antara gigi buaya yang membuka mulutnya. Hubungan kedua contoh ini adalah ....',
      options: [
        'mutualisme karena kedua makhluk hidup saling diuntungkan',
        'komensalisme karena hanya ikan badut dan burung plover yang aman',
        'parasitisme karena anemon dan buaya dirugikan',
        'amensalisme karena buaya terganggu oleh burung plover',
      ],
      key: 0,
      explanation:
        'Ikan badut–anemon laut dan burung plover–buaya merupakan contoh simbiosis mutualisme (+/+): keduanya saling memberi keuntungan perlindungan, makanan, dan kebersihan.',
    },
    {
      id: 'q_16_10',
      chapterId: 16,
      type: 'pg',
      indicator: 'Menguji miskonsepsi pohon pinus dengan tumbuhan di bawahnya',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Di bawah tegakan pohon pinus yang lebat, banyak tumbuhan lain sulit tumbuh karena zat kimia alelopati dari guguran daun dan akar pinus, sementara pohon pinus sendiri tidak diuntungkan maupun dirugikan. Bagaimana seorang siswa seharusnya mengelompokkan interaksi ini?',
      options: [
        'Simbiosis amensalisme (-/0)',
        'Simbiosis komensalisme (+/0)',
        'Simbiosis mutualisme (+/+)',
        'Simbiosis parasitisme karena pinus mengisap nutrisi tumbuhan lain',
      ],
      key: 0,
      explanation:
        'Pohon pinus yang mengeluarkan alelopati sehingga merugikan pertumbuhan tumbuhan sekitar tanpa pinus sendiri untung atau rugi termasuk simbiosis amensalisme (-/0).',
    },
  ],

  // =====================================================================
  // BAB 17: Adaptasi Makhluk Hidup (PDF Hal 88 - 100)
  // =====================================================================
  17: [
    {
      id: 'q_17_1',
      chapterId: 17,
      type: 'pg',
      indicator: 'Kesamaan adaptasi hewan P dengan empat hewan I-IV',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar belalang daun bertanda huruf P serta hewan (I) kepik, (II) gurita, (III) tawon, dan (IV) bunglon! Hewan yang memiliki kesamaan cara adaptasi melindungi diri dari pemangsa dengan hewan P adalah ....',
      imageUrl: '/assets/materi/bab17_soal_p.png',
      options: ['I dan II', 'I dan III', 'II dan III', 'II dan IV'],
      key: 3,
      explanation:
        'Belalang daun (P) berkamuflase menyesuaikan bentuk dan warna menyerupai daun. Gurita (II) dan bunglon (IV) juga melindungi diri dengan mengubah warna/penampilan kulit menyesuaikan lingkungannya.',
    },
    {
      id: 'q_17_2',
      chapterId: 17,
      type: 'pg',
      indicator: 'Evaluasi pasangan tumbuhan-hewan dan cara adaptasinya (Edo)',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan kartu tugas Edo dalam memasangkan makhluk hidup dan cara adaptasinya: (i) salak, (ii) landak semut, (iii) venus flytrap, (iv) gajah! Hasil pasangan Edo yang TEPAT ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab17_soal_edo.png',
      options: ['(i) dan (ii)', '(i) dan (iii)', '(ii) dan (iv)', '(iii) dan (iv)'],
      key: 0,
      explanation:
        'Salak memiliki duri tajam pelindung diri (i tepat) dan landak semut memiliki lidah panjang lengket penangkap serangga (ii tepat). Bau feromon dimiliki semut (bukan venus flytrap) dan gajah menyesuaikan suhu dengan daun telinga lebar serta kulit berkerut serta memakai belalai (bukan bau khas).',
    },
    {
      id: 'q_17_3',
      chapterId: 17,
      type: 'kategori',
      indicator: 'Tiga jenis adaptasi: morfologi, fisiologi, dan tingkah laku',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Cermati perbedaan jenis adaptasi berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Paruh elang yang kuat dan melengkung serta selaput kaki bebek termasuk adaptasi morfologi (penyesuaian bentuk tubuh).',
          answer: 0,
        },
        {
          text: 'Cacing tanah memiliki kelenjar penghasil zat kapur untuk menetralkan keasaman makanan sebagai contoh adaptasi fisiologi.',
          answer: 0,
        },
        {
          text: 'Paus dan lumba-lumba muncul ke permukaan air secara berkala untuk menghirup oksigen adalah contoh adaptasi morfologi.',
          answer: 1,
        },
      ],
      explanation:
        'Bentuk paruh/kaki adalah morfologi dan kerja kelenjar kapur cacing tanah adalah fisiologi (Benar). Munculnya paus ke permukaan laut untuk bernapas adalah adaptasi TINGKAH LAKU (pernyataan 3 Salah).',
    },
    {
      id: 'q_17_4',
      chapterId: 17,
      type: 'pg',
      indicator: 'Adaptasi paruh, kaki burung, dan mulut serangga',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seekor burung memiliki paruh seperti sudu yang bergerigi di pangkal untuk menyaring makanan di lumpur serta kaki berselaput untuk berenang. Di sisi lain, nyamuk memiliki tipe alat mulut khusus untuk menembus kulit. Pasangan contoh hewan dan tipe mulut nyamuk berturut-turut adalah ....',
      options: [
        'bebek dan tipe mulut menusuk-mengisap',
        'elang dan tipe mulut menjilat',
        'pipit dan tipe mulut mengunyah',
        'pelatuk dan tipe mulut mengisap madu',
      ],
      key: 0,
      explanation:
        'Paruh sudu bergerigi di pangkal dan kaki berselaput dimiliki bebek/itik, sedangkan nyamuk memiliki tipe mulut menusuk dan mengisap (lalat menjilat, kupu-kupu mengisap, belalang mengunyah).',
    },
    {
      id: 'q_17_5',
      chapterId: 17,
      type: 'mcma',
      indicator: 'Klasifikasi adaptasi tumbuhan berdasarkan habitatnya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pasangan kelompok tumbuhan dan ciri adaptasi lingkungannya yang BENAR! (Jawaban benar lebih dari satu)',
      options: [
        'Hidrofit (teratai, eceng gondok): tangkai daun berongga atau menggembung untuk mengapung dan daun lebar mempercepat penguapan',
        'Xerofit (kaktus, kurma, lidah buaya): daun termodifikasi duri, batang penyimpan air berlapis lilin, akar panjang',
        'Halofit (pohon bakau/mangrove): akar tunjang penopang ombak dan akar napas di lumpur pasang surut',
        'Higrofit (keladi, tumbuhan lembap): hidup di gurun tandus dengan daun menyusut seperti duri',
      ],
      keys: [0, 1, 2],
      explanation:
        'Hidrofit (air), Xerofit (kering), dan Halofit (asin/pantai) tepat. Higrofit adalah tumbuhan yang hidup di lingkungan lembap dengan daun lebar dan tipis serta banyak stomata untuk mempercepat penguapan, bukan tumbuhan gurun.',
    },
    {
      id: 'q_17_6',
      chapterId: 17,
      type: 'pg',
      indicator: 'Perbedaan fungsi ekolokasi pada kelelawar dan paus serta bau pada semut',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Kelelawar dapat terbang mencari mangsa di gua gelap gulita dan paus orca/beluga dapat menavigasi air laut keruh berkat kemampuan ekolokasi, sedangkan semut meninggalkan jejak bagi kawanannya menggunakan ....',
      options: [
        'bau feromon dan antena komunikasi',
        'cairan tinta dari kantung khusus seperti cumi-cumi',
        'bau busuk seperti bunga Rafflesia',
        'labirin pernapasan seperti lele',
      ],
      key: 0,
      explanation:
        'Kelelawar, lumba-lumba, dan paus orca/beluga memakai ekolokasi, sedangkan semut berkomunikasi dengan antena dan meninggalkan jejak memakai bau feromon.',
    },
    {
      id: 'q_17_7',
      chapterId: 17,
      type: 'pg',
      indicator: 'Cara perlindungan diri pada tumbuhan insektivora dan bunga bangkai',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Kantong semar dan venus flytrap hidup di rawa miskin unsur nitrogen sehingga beradaptasi menangkap serangga, sedangkan Rafflesia arnoldii dan Amorphophallus titanum mengeluarkan bau busuk. Tujuan adaptasi kedua kelompok tumbuhan tersebut berturut-turut adalah ....',
      options: [
        'memenuhi kebutuhan nitrogen dan menarik serangga untuk membantu penyerbukan',
        'mengurangi penguapan saat kemarau dan mengusir semua serangga agar tidak mendekat',
        'mengapung di permukaan air dan menghasilkan racun mematikan',
        'menyimpan air di batang dan melakukan autotomi',
      ],
      key: 0,
      explanation:
        'Kantong semar (nektar harum & kantong cairan) serta venus flytrap (daun berengsel) menjebak serangga untuk memenuhi nitrogen, sementara bau busuk dan bagian pemantul cahaya Rafflesia/bunga bangkai menarik lalat/serangga penyerbuk.',
    },
    {
      id: 'q_17_8',
      chapterId: 17,
      type: 'mcma',
      indicator: 'Adaptasi spesifik gajah, burung hantu, ikan lele/mujair, dan unta',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua ciri khusus hewan beserta fungsinya yang TEPAT sesuai materi! (Jawaban benar lebih dari satu)',
      options: [
        'Burung hantu: bulu halus terbang senyap, plat pengumpul suara di wajah, leher berputar 180°',
        'Gajah: kulit berkerut memperluas pelepasan panas tubuh dan daun telinga lebar untuk mengusir panas dan serangga',
        'Ikan lele dan mujair: memiliki alat bantu napas labirin untuk bertahan hidup di perairan berlumpur miskin oksigen',
        'Unta: punuk menyimpan cadangan air murni untuk langsung diminum saat di gurun',
      ],
      keys: [0, 1, 2],
      explanation:
        'Ciri burung hantu, gajah, dan lele/mujair tepat. Punuk unta menyimpan cadangan LEMAK (yang saat dipecah menghasilkan energi dan air metabolik), bukan air murni.',
    },
    {
      id: 'q_17_9',
      chapterId: 17,
      type: 'pg',
      indicator: 'Cara pertahanan diri bau menyengat dan autotomi',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Walang sangit, sigung, dan tikus celurut sama-sama melindungi diri dengan mengeluarkan bau menyengat, sedangkan cicak, tokek, dan kadal melindungi diri saat dikejar musuh dengan cara ....',
      options: [
        'mengubah warna kulit setiap saat (mimikri)',
        'autotomi yaitu memutuskan ekornya yang tetap bergerak untuk mengelabui pemangsa',
        'menyemprotkan cairan tinta hitam ke udara',
        'mengeluarkan duri beracun dari ujung lidahnya',
      ],
      key: 1,
      explanation:
        'Cicak, tokek, dan kadal memiliki kemampuan autotomi (memutuskan ekor) untuk mengalihkan perhatian pemangsa; ekor tersebut dapat tumbuh kembali.',
    },
    {
      id: 'q_17_10',
      chapterId: 17,
      type: 'kategori',
      indicator: 'Adaptasi meranggas, talas, dan putri malu',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Tentukan Benar atau Salah setiap pernyataan tentang adaptasi tumbuhan berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Pohon jati, kapuk, kedondong, ketapang, dan mahoni menggugurkan daunnya (meranggas) saat kemarau untuk mengurangi penguapan.',
          answer: 0,
        },
        {
          text: 'Daun talas berbentuk lebar untuk mempercepat penguapan dan berlapis lilin agar daun tidak mudah membusuk terkena genangan air.',
          answer: 0,
        },
        {
          text: 'Putri malu mengatupkan daun saat disentuh semata-mata agar lebih cepat menyerap air hujan.',
          answer: 1,
        },
      ],
      explanation:
        'Jati cs meranggas di kemarau dan talas berdaun lebar berlapis lilin (Benar). Putri malu mengatupkan daun dan memiliki duri batang sebagai bentuk pertahanan diri terhadap pemangsa atau gangguan (Salah).',
    },
  ],

  // =====================================================================
  // BAB 18: Pelestarian Lingkungan & Ekosistem (PDF Hal 100 - 107)
  // =====================================================================
  18: [
    {
      id: 'q_18_1',
      chapterId: 18,
      type: 'kategori',
      indicator: 'Upaya memulihkan kerusakan akibat penambangan terbuka',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan gambar kerusakan bentang alam akibat aktivitas penambangan terbuka berikut! Tentukan Benar atau Salah upaya mengatasi masalah tersebut!',
      imageUrl: '/assets/materi/bab18_soal_tambang.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Menggali dasar sungai lebih dalam lagi untuk menambah hasil galian.',
          answer: 1,
        },
        {
          text: 'Melakukan reklamasi dan penanaman kembali pada lahan bekas penambangan.',
          answer: 0,
        },
        {
          text: 'Menerapkan kegiatan ekowisata yang ramah lingkungan daripada penambangan ilegal.',
          answer: 0,
        },
      ],
      explanation:
        'Menggali dasar sungai memperparah erosi, longsor, dan kerusakan ekosistem (Salah). Solusi pemulihan lahan bekas tambang adalah reklamasi (penghijauan kembali) dan pengembangan ekowisata berkelanjutan (Benar).',
    },
    {
      id: 'q_18_2',
      chapterId: 18,
      type: 'pg',
      indicator: 'Solusi tepat menangani abrasi pantai alami',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Garis pantai di pesisir mengalami abrasi berat akibat terjangan gelombang laut. Perhatikan tindakan: (1) penanaman pohon bakau, (2) pelestarian terumbu karang, (3) perluasan tambang pasir pantai, (4) pembatasan wisatawan, (5) pembuatan pemecah ombak, (6) memindahkan TPA ke tepi pantai. Langkah tepat mengatasi abrasi adalah ....',
      options: [
        '(1), (2), dan (3)',
        '(1), (2), dan (5)',
        '(2), (3), dan (4)',
        '(4), (5), dan (6)',
      ],
      key: 1,
      explanation:
        'Menanam bakau/mangrove (1), menjaga terumbu karang pemecah alami energi laut (2), dan membangun pemecah ombak (5) langsung menahan erosi pantai akibat gelombang laut.',
    },
    {
      id: 'q_18_3',
      chapterId: 18,
      type: 'mcma',
      indicator: 'Solusi pencemaran sungai berbusa dan penuh sampah',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan komik percakapan dua anak yang prihatin melihat sungai yang dulunya jernih kini dipenuhi busa dan sampah! Pilih cara tepat mengatasi masalah sungai tersebut! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab18_soal_komik_sungai.png',
      options: [
        'Mengelola limbah rumah tangga sebelum dibuang agar tidak menimbulkan busa di sungai',
        'Membangun tanggul beton tinggi di sepanjang aliran sungai',
        'Membuat perangkap sampah di aliran sungai dan membersihkannya secara berkala',
      ],
      keys: [0, 2],
      explanation:
        'Masalahnya adalah pencemaran busa limbah rumah tangga dan tumpukan sampah di sungai. Solusi tepat adalah mengolah limbah rumah tangga dan memasang perangkap sampah dengan pembersihan rutin; tanggul tidak membersihkan pencemaran air.',
    },
    {
      id: 'q_18_4',
      chapterId: 18,
      type: 'pg',
      indicator: 'Penanganan gunungan sampah permukiman secara tepat',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Di sebuah perkotaan terjadi penumpukan gunungan sampah yang berbau dan mencemari lingkungan sekitar. Strategi pengelolaan paling tepat dan berkelanjutan adalah ....',
      options: [
        'hanya menambah jumlah bak penampungan sampah terbuka di tiap gang',
        'memilah sampah untuk mengolah sampah organik menjadi pupuk kompos serta mendaur ulang sampah anorganik',
        'membakar seluruh gunungan sampah di ruang terbuka saat malam hari',
        'membuang sampah ke aliran sungai yang berarus deras',
      ],
      key: 1,
      explanation:
        'Menambah bak sampah saja tidak mengurangi volume sampah, sedangkan membakar dan membuang ke sungai mencemari udara/air. Solusi berkelanjutan adalah mengolah sampah organik menjadi kompos dan mendaur ulang sampah anorganik.',
    },
    {
      id: 'q_18_5',
      chapterId: 18,
      type: 'pg',
      indicator: 'Dampak penangkapan ikan dengan bom, racun, dan setrum',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Beberapa nelayan ilegal menggunakan bom dan setrum untuk menangkap ikan di kawasan terumbu karang. Dampak jangka panjang aktivitas tersebut terhadap ekosistem laut adalah ....',
      options: [
        'ikan kecil dan larva mati sehingga memutus regenerasi ikan, terumbu karang hancur, dan abrasi pesisir meningkat',
        'populasi ikan dewasa berkembang biak lebih cepat di antara karang pecah',
        'ombak pantai melemah karena terumbu karang hilang',
        'air laut menjadi lebih jernih dan kaya oksigen',
      ],
      key: 0,
      explanation:
        'Bom, racun, dan setrum memusnahkan ikan kecil dan merusak terumbu karang tempat tinggal ikan serta peredam gelombang alami, sehingga memutus regenerasi ikan dan meningkatkan abrasi.',
    },
    {
      id: 'q_18_6',
      chapterId: 18,
      type: 'kategori',
      indicator: 'Dampak urbanisasi, pabrik, dan bahan bakar fosil',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah setiap pernyataan tentang dampak aktivitas pembangunan tidak terkendali terhadap ekosistem!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Betonisasi dan urbanisasi tak terkendali mempersempit daerah resapan air sehingga memicu banjir saat hujan lebat.',
          answer: 0,
        },
        {
          text: 'Limbah cair pabrik yang dibuang tanpa diolah dapat mencemari sungai hingga meresap mencemari air sumur warga.',
          answer: 0,
        },
        {
          text: 'Penggunaan bahan bakar fosil secara besar-besaran tidak berpengaruh pada peningkatan gas rumah kaca di atmosfer.',
          answer: 1,
        },
      ],
      explanation:
        'Urbanisasi menyempitkan daerah resapan air dan limbah pabrik mencemari air bersih (Benar). Pembakaran bahan bakar fosil meningkatkan gas rumah kaca yang memicu pemanasan global dan perubahan iklim (Salah).',
    },
    {
      id: 'q_18_7',
      chapterId: 18,
      type: 'mcma',
      indicator: 'Upaya perbaikan kerusakan hutan dan lahan pertanian',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua langkah pelestarian ekosistem darat yang BENAR untuk mencegah banjir, longsor, dan kerusakan tanah! (Jawaban benar lebih dari satu)',
      options: [
        'Reboisasi hutan gundul serta sistem tebang pilih dan tebang tanam',
        'Pembuatan terasering pada lahan pertanian miring',
        'Rotasi tanaman untuk menjaga kesuburan tanah dan mencegah ledakan hama tertentu',
        'Pembakaran hutan setiap musim kemarau agar lahan cepat bersih',
      ],
      keys: [0, 1, 2],
      explanation:
        'Reboisasi, tebang pilih-tebang tanam, terasering, dan rotasi tanaman menjaga keseimbangan ekosistem darat, sedangkan pembakaran hutan menimbulkan kabut asap, rusaknya habitat, dan hilangnya mata air.',
    },
    {
      id: 'q_18_8',
      chapterId: 18,
      type: 'pg',
      indicator: 'Dampak pertambangan liar terhadap kestabilan tanah dan udara',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Suatu perbukitan dieksploitasi oleh penambang liar tanpa reklamasi sehingga meninggalkan lubang galian tandus tanpa vegetasi. Dampak lingkungan yang paling mungkin dirasakan warga sekitar lereng tersebut adalah ....',
      options: [
        'tanah menjadi tidak stabil sehingga rawan tanah longsor, kesuburan tanah turun, dan debu tambang mengganggu pernapasan',
        'produksi oksigen meningkat karena tidak ada pepohonan yang menghalangi angin',
        'sumber mata air bersih di bawah bukit mengalir semakin jernih dan deras',
        'keanekaragaman satwa liar bertambah pesat di lubang tambang tandus',
      ],
      key: 0,
      explanation:
        'Pertambangan berlebihan merusak tutupan vegetasi, menyisakan lahan tandus tidak stabil yang rawan longsor, menurunkan kesuburan tanah, serta menghasilkan debu polusi udara.',
    },
    {
      id: 'q_18_9',
      chapterId: 18,
      type: 'pg',
      indicator: 'Hubungan cagar alam/suaka margasatwa dan keanekaragaman hayati',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Mengapa pembentukan cagar alam dan suaka margasatwa penting dilakukan di kawasan hutan yang mulai terancam perburuan liar?',
      options: [
        'agar hutan bisa ditebang secara serempak untuk dijadikan kawasan industri',
        'untuk melindungi habitat alami tumbuhan dan satwa langka agar keanekaragaman hayati serta rantai makanan ekosistem tetap terjaga',
        'agar hewan liar hanya dipelihara dalam kandang sempit di kota',
        'untuk mengganti seluruh tanaman asli hutan dengan pohon sejenis',
      ],
      key: 1,
      explanation:
        'Cagar alam dan suaka margasatwa menjaga ekosistem dan habitat asli tetap utuh agar tumbuhan maupun satwa terlindungi dari perburuan liar dan kepunahan.',
    },
    {
      id: 'q_18_10',
      chapterId: 18,
      type: 'pg',
      indicator: 'Dampak penggunaan pestisida kimia berlebih terhadap ekosistem sawah',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Setelah menyemprotkan pestisida kimia dalam dosis tinggi terus-menerus, petani heran karena populasi katak dan serangga penyerbuk ikut mati sementara wereng hama padi justru semakin sulit dibasmi. Mengapa fenomena ini terjadi?',
      options: [
        'pestisida berlebih membunuh pemangsa alami dan organisme bukan sasaran, merusak mikroorganisme tanah, serta memunculkan hama baru yang kebal',
        'katak memakan pupuk kimia sehingga berubah menjadi hama wereng',
        'pestisida membuat tanaman padi berfotosintesis terlalu cepat',
        'serangga penyerbuk berpindah menjadi pengurai di dalam tanah',
      ],
      key: 0,
      explanation:
        'Penggunaan pestisida kimia berlebihan membunuh musuh alami hama (organisme non-target), merusak kesuburan biologi tanah, dan memicu hama menjadi kebal (resisten).',
    },
  ],

  // =====================================================================
  // BAB 19: Sifat Cahaya (PDF Hal 108 - 112)
  // =====================================================================
  19: [
    {
      id: 'q_19_1',
      chapterId: 19,
      type: 'kategori',
      indicator: 'Identifikasi sifat cahaya pada 3 gambar percobaan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan tiga gambar peristiwa cahaya: Gambar 1 (bayangan apel di cermin datar), Gambar 2 (bayang-bayang pohon di tanah), dan Gambar 3 (sinar senter menembus piring kaca bening)! Tentukan Benar atau Salah pernyataan berikut!',
      imageUrl: '/assets/materi/bab19_soal_3gambar.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Gambar 1 menunjukkan bahwa cahaya dapat dipantulkan oleh permukaan halus dan rata.',
          answer: 0,
        },
        {
          text: 'Gambar 2 menunjukkan bahwa cahaya dibiaskan ketika mengenai pohon.',
          answer: 1,
        },
        {
          text: 'Gambar 3 menunjukkan sifat cahaya merambat lurus dan menembus benda bening.',
          answer: 0,
        },
      ],
      explanation:
        'Gambar 1 = pemantulan pada cermin (Benar); Gambar 2 = terbentuknya bayang-bayang pohon adalah bukti cahaya MERAMBAT LURUS terhalang benda gelap, bukan dibiaskan (Salah); Gambar 3 = merambat lurus menembus benda bening (Benar).',
    },
    {
      id: 'q_19_2',
      chapterId: 19,
      type: 'pg',
      indicator: 'Sifat cahaya pada peristiwa sedotan tampak patah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Edo memasukkan sedotan ke dalam gelas kaca berisi air jernih dan melihat sedotan itu seolah patah seperti pada gambar berikut! Sifat-sifat cahaya yang bekerja pada peristiwa tersebut adalah ....',
      imageUrl: '/assets/materi/bab19_soal_sedotan.png',
      options: [
        'merambat lurus, menembus benda bening, dan dapat dibiaskan',
        'menembus benda bening, dapat diuraikan, dan dapat dipantulkan',
        'dapat dipantulkan, menembus benda bening, dan merambat lurus',
        'merambat lurus, dapat diuraikan, dan dapat dipantulkan',
      ],
      key: 0,
      explanation:
        'Kita dapat melihat sedotan dalam gelas berisi air karena cahaya merambat lurus menembus gelas kaca dan air (benda bening) serta mengalami pembiasan (pembelokan arah rambat) saat berpindah dari medium air ke udara sehingga sedotan tampak patah.',
    },
    {
      id: 'q_19_3',
      chapterId: 19,
      type: 'pg',
      indicator: 'Pembuktian cahaya merambat lurus lewat terbentuknya bayangan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Saat senter disorotkan ke arah sebuah batu besar di lantai ruang gelap seperti pada gambar, di belakang batu terbentuk daerah bayangan gelap yang tegas. Peristiwa ini membuktikan bahwa ....',
      imageUrl: '/assets/materi/bab19_cahaya_lurus.png',
      options: [
        'cahaya tidak dapat menembus semua jenis benda termasuk kaca',
        'cahaya selalu merambat lurus sehingga tidak dapat berbelok memutari batu yang gelap',
        'cahaya dibiaskan menjadi warna pelangi oleh batu',
        'batu menjadi sumber cahaya sekunder di ruangan gelap',
      ],
      key: 1,
      explanation:
        'Bayangan gelap terbentuk di belakang benda tidak tembus cahaya karena cahaya merambat lurus dan terhalang oleh benda tersebut.',
    },
    {
      id: 'q_19_4',
      chapterId: 19,
      type: 'pg',
      indicator: 'Penguraian warna pelangi (dispersi) pada prisma dan gelembung sabun',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika cahaya putih Matahari mengenai gelembung air sabun seperti pada gambar atau melewati kaca prisma, terlihat berbagai warna spektrum pelangi. Sifat cahaya yang ditunjukkan peristiwa tersebut adalah ....',
      imageUrl: '/assets/materi/bab19_cahaya_urai.png',
      options: [
        'cahaya dapat diuraikan (dispersi)',
        'cahaya merambat lurus tanpa pembelokan',
        'cahaya hanya menembus benda keruh',
        'cahaya diserap seluruhnya menjadi panas',
      ],
      key: 0,
      explanation:
        'Cahaya putih terdiri dari berbagai spektrum warna (merah hingga ungu) yang dapat terurai (dispersi) ketika melewati prisma kaca, butiran air hujan (pelangi), atau lapisan tipis gelembung sabun.',
    },
    {
      id: 'q_19_5',
      chapterId: 19,
      type: 'mcma',
      indicator: 'Syarat pemantulan teratur dan benda penembus cahaya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar pemantulan cermin dan benda bening berikut! Pilih semua pernyataan yang BENAR tentang sifat pemantulan dan penembusan cahaya! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab19_cahaya_pantul.png',
      options: [
        'Cermin datar yang permukaannya halus dan rata menghasilkan pemantulan cahaya teratur sehingga membentuk bayangan jelas',
        'Sudut datang sinar cahaya terhadap permukaan cermin datar sama besar dengan sudut pantulnya',
        'Gelas kaca bening dan air jernih termasuk benda bening yang dapat ditembus cahaya',
        'Karton tebal dan dinding kayu termasuk benda bening yang meneruskan seluruh cahaya senter',
      ],
      keys: [0, 1, 2],
      explanation:
        'Permukaan halus cermin datar memantulkan cahaya secara teratur (sudut datang = sudut pantul) dan gelas/air jernih menembuskan cahaya, sedangkan karton tebal dan kayu adalah benda gelap yang menghalangi cahaya.',
    },
    {
      id: 'q_19_6',
      chapterId: 19,
      type: 'pg',
      indicator: 'Mengapa dasar kolam renang jernih terlihat lebih dangkal (pembiasan)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika berdiri di tepi kolam renang berair jernih, dasar kolam tampak lebih dangkal daripada kedalaman aslinya, mirip seperti pensil yang terlihat bengkok saat dicelupkan ke gelas air. Hal ini disebabkan oleh ....',
      imageUrl: '/assets/materi/bab19_pembiasan_pensil.png',
      options: [
        'cahaya dibiaskan (dibelokkan) ketika melewati dua medium berbeda kerapatan yaitu air dan udara',
        'cahaya terurai menjadi warna merah, kuning, dan hijau oleh keramik kolam',
        'air kolam memantulkan seluruh cahaya ke atas seperti cermin',
        'cahaya merambat melengkung karena suhu air yang dingin',
      ],
      key: 0,
      explanation:
        'Pembiasan (refraksi) terjadi saat cahaya merambat melewati dua medium dengan kerapatan optik berbeda (misalnya udara dan air), membuat pensil tampak patah dan dasar kolam jernih tampak lebih dangkal.',
    },
    {
      id: 'q_19_7',
      chapterId: 19,
      type: 'pg',
      indicator: 'Membedakan sumber cahaya dan sifat benda terhadap cahaya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Ketika menyorotkan lampu senter ke arah tiga wadah berbeda di meja gelap: wadah P (gelas kaca bening), wadah Q (kertas tisu buram), dan wadah R (kaleng logam tertutup). Hasil yang tampak di dinding belakang ketiga wadah berturut-turut adalah ....',
      imageUrl: '/assets/materi/bab19_cahaya_bening.png',
      options: [
        'P diteruskan terang (benda bening), Q diteruskan sebagian samar (benda buram), dan R terhalang membentuk bayangan gelap (benda gelap)',
        'P terhalang gelap, Q terang benderang, dan R membentuk pelangi',
        'ketiganya sama-sama ditembus cahaya senter secara utuh',
        'R membiaskan cahaya menjadi pensil patah',
      ],
      key: 0,
      explanation:
        'Gelas kaca bening menembuskan cahaya hampir seluruhnya, benda buram meneruskan sebagian cahaya secara samar, dan kaleng logam sebagai benda gelap menghalangi cahaya sehingga membentuk bayangan.',
    },
    {
      id: 'q_19_8',
      chapterId: 19,
      type: 'kategori',
      indicator: 'Klasifikasi contoh penerapan lima sifat cahaya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah untuk setiap pasangan fenomena sehari-hari dan sifat cahaya yang bekerja!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Cahaya matahari masuk lurus melalui celah genting atau jendela rumah membuktikan cahaya merambat lurus.',
          answer: 0,
        },
        {
          text: 'Kaca spion kendaraan membantu pengemudi melihat area belakang karena memanfaatkan sifat pemantulan cahaya.',
          answer: 0,
        },
        {
          text: 'Terjadinya pelangi setelah hujan membuktikan sifat cahaya hanya dapat memantul tanpa diuraikan.',
          answer: 1,
        },
      ],
      explanation:
        'Berkas cahaya di celah genting (merambat lurus) dan spion (pemantulan) Benar. Pelangi membuktikan cahaya dapat dibiaskan sekaligus DIURAIKAN (dispersi) menjadi spektrum warna.',
    },
    {
      id: 'q_19_9',
      chapterId: 19,
      type: 'pg',
      indicator: 'Kombinasi sifat cahaya pada kerja lampu senter',
      cognitive: 'C5 (Menganalisis)',
      question:
        'Di dalam kepala senter terdapat mangkuk mengilap (reflektor) di belakang bohlam dan kaca bening penutup di bagian depan. Ketika senter dinyalakan, dua sifat cahaya yang bekerja langsung pada bagian reflektor dan kaca senter adalah ....',
      options: [
        'dipantulkan oleh reflektor dan menembus benda bening pada kaca penutup',
        'dibiaskan oleh reflektor dan diuraikan oleh udara',
        'diserap reflektor dan dibelokkan benda gelap',
        'merambat zig-zag oleh kaca penutup',
      ],
      key: 0,
      explanation:
        'Reflektor mengilap memantulkan cahaya bohlam agar terarah ke depan, lalu cahaya merambat lurus keluar menembus kaca penutup yang bening.',
    },
    {
      id: 'q_19_10',
      chapterId: 19,
      type: 'mcma',
      indicator: 'Identifikasi sumber cahaya alami dan buatan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Manakah di antara benda berikut yang termasuk SUMBER CAHAYA (dapat memancarkan cahaya sendiri), bukan sekadar memantulkan cahaya? (Jawaban benar lebih dari satu)',
      options: [
        'Matahari sebagai sumber cahaya utama di Tata Surya',
        'Lampu pijar yang menyala dan senter yang dihidupkan',
        'Nyala api lilin atau api unggun',
        'Cermin datar dan purnama Bulan pada malam hari',
      ],
      keys: [0, 1, 2],
      explanation:
        'Sesuai materi, sumber cahaya menghasilkan cahaya sendiri yaitu Matahari, lampu, senter, dan api. Cermin dan Bulan hanya memantulkan cahaya dari sumber cahaya.',
    },
  ],

  // =====================================================================
  // BAB 20: Percobaan Bunyi (PDF Hal 112 - 116)
  // =====================================================================
  20: [
    {
      id: 'q_20_1',
      chapterId: 20,
      type: 'pg',
      indicator: 'Urutan tinggi rendah nada pada empat gelas air dipukul',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Adik memukul empat gelas kaca berisi air dengan ketinggian berbeda menggunakan sendok: gelas (1) sedang-penuh, (2) paling penuh, (3) setengah, dan (4) berisi air paling sedikit seperti gambar! Urutan gelas dari penghasil nada TERTINGGI ke terendah adalah ....',
      imageUrl: '/assets/materi/bab20_soal_gelas.png',
      options: ['4 - 3 - 2 - 1', '4 - 3 - 1 - 2', '2 - 1 - 3 - 4', '1 - 2 - 3 - 4'],
      key: 1,
      explanation:
        'Saat DIPUKUL, gelas dengan air paling sedikit bergetar paling cepat karena massa cairan penahannya kecil sehingga menghasilkan nada tertinggi. Urutan dari air paling sedikit ke paling penuh adalah 4 → 3 → 1 → 2.',
    },
    {
      id: 'q_20_2',
      chapterId: 20,
      type: 'mcma',
      indicator: 'Perbandingan tinggi rendah nada bilah gamelan P, Q, R, S',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar bilah alat musik pukul gamelan yang ukurannya makin panjang dari P ke Q, R, dan S! Pilih pernyataan yang benar ketika setiap bilah dipukul bergantian! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab20_soal_gamelan.png',
      options: [
        'Bunyi dengan nada tertinggi dihasilkan oleh bilah bertanda huruf S',
        'Bilah Q menghasilkan bunyi dengan nada lebih tinggi daripada bilah R dan S',
        'Bunyi bilah R memiliki nada lebih rendah daripada bilah Q',
      ],
      keys: [1, 2],
      explanation:
        'Semakin pendek bilah gamelan/kolintang, getaran semakin cepat sehingga nadanya semakin tinggi; sebaliknya bilah paling panjang (S) bernada paling rendah. Maka bilah Q lebih tinggi dari R dan S, dan R lebih rendah dari Q.',
    },
    {
      id: 'q_20_3',
      chapterId: 20,
      type: 'pg',
      indicator: 'Perbedaan aturan percobaan botol DITIUP vs DIPUKUL',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Rina mengisi botol A hampir penuh air, botol B setengah air, dan botol C hanya seperempat air. Jika Rina MENIUP mulut ketiga botol tersebut, lalu membandingkannya dengan memukul badan botol menggunakan sendok, botol penghasil nada TERTINGGI pada kedua perlakuan secara berturut-turut adalah ....',
      imageUrl: '/assets/materi/bab20_botol_ditiup.png',
      options: [
        'botol C saat ditiup dan botol A saat dipukul',
        'botol A (air paling banyak) saat ditiup dan botol C (air paling sedikit) saat dipukul',
        'botol A pada kedua perlakuan ditiup maupun dipukul',
        'ketiga botol menghasilkan tinggi nada sama persis',
      ],
      key: 1,
      explanation:
        'Saat DITIUP, yang bergetar adalah kolom udara: botol A berair paling banyak memiliki sisa ruang udara terkecil sehingga getaran udara tercepat (nada tertinggi). Saat DIPUKUL, botol C yang airnya paling sedikit bergetar paling cepat (nada tertinggi).',
    },
    {
      id: 'q_20_4',
      chapterId: 20,
      type: 'pg',
      indicator: 'Syarat perambatan bunyi memerlukan medium',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Mengapa dua astronot yang berada di luar angkasa yang hampa udara tidak dapat berbicara secara langsung tanpa radio komunikasi meskipun jarak helm mereka saling berdekatan?',
      options: [
        'karena bunyi termasuk gelombang yang memerlukan medium perantara (padat, cair, atau gas) untuk merambat dan tidak dapat merambat di ruang hampa',
        'karena pita suara astronot tidak dapat bergetar di ruang hampa',
        'karena di luar angkasa hanya cahaya yang tidak dapat merambat',
        'karena tekanan gravitasi memantulkan bunyi ke bumi',
      ],
      key: 0,
      explanation:
        'Bunyi berasal dari benda yang bergetar dan membutuhkan medium (zat padat, cair, atau gas) untuk merambat. Di ruang hampa udara, gelombang bunyi tidak dapat merambat.',
    },
    {
      id: 'q_20_5',
      chapterId: 20,
      type: 'kategori',
      indicator: 'Faktor ukuran dan volume pada kolintang dan gong',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar alat musik pukul kolintang dan gong berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan!',
      imageUrl: '/assets/materi/bab20_kolintang.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Pada kolintang, bilah kayu yang berukuran paling pendek menghasilkan nada paling tinggi.',
          answer: 0,
        },
        {
          text: 'Gong yang berdiameter besar bergetar lebih cepat daripada gong kecil sehingga menghasilkan nada lebih tinggi.',
          answer: 1,
        },
        {
          text: 'Pada percobaan botol dipukul, botol yang kosong menghasilkan nada lebih tinggi dibandingkan botol berisi air penuh.',
          answer: 0,
        },
      ],
      explanation:
        'Bilah kolintang pendek dan botol kosong saat dipukul bergetar cepat menghasilkan nada tinggi (Benar). Gong berukuran besar justru bergetar lebih lambat sehingga menghasilkan nada lebih RENDAH daripada gong kecil (Salah).',
    },
    {
      id: 'q_20_6',
      chapterId: 20,
      type: 'pg',
      indicator: 'Analisis percobaan botol air dipukul',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar deretan botol kaca dengan variasi isi air dari penuh hingga kosong ketika dipukul dengan batang pengaduk! Mengapa botol yang terisi penuh air terdengar paling rendah (berat) nadanya?',
      imageUrl: '/assets/materi/bab20_botol_dipukul.png',
      options: [
        'volume air yang banyak menambah massa getar sehingga dinding botol bergetar lebih lambat dan frekuensi nada menjadi rendah',
        'ruang udara yang tersisa terlalu sedikit sehingga getaran menjadi sangat cepat',
        'air penuh menyerap seluruh getaran sehingga botol tidak berbunyi sama sekali',
        'kaca botol menjadi lebih pendek ketika terisi air penuh',
      ],
      key: 0,
      explanation:
        'Ketika dipukul, cairan air yang banyak menahan getaran dinding botol sehingga laju getaran melambat dan nada yang terdengar lebih rendah.',
    },
    {
      id: 'q_20_7',
      chapterId: 20,
      type: 'mcma',
      indicator: 'Bukti medium perambatan bunyi (padat, cair, dan gas)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua kegiatan yang membuktikan bahwa bunyi dapat merambat melalui medium zat PADAT atau CAIR! (Jawaban benar lebih dari satu)',
      options: [
        'Menempelkan telinga di ujung meja kayu saat teman mengetuk pelan ujung meja lainnya',
        'Bermain telepon benang atau gelas plastik bertali yang ditegangkan',
        'Mengetukkan dua batu di dalam bak berisi air lalu mendengarkannya lewat corong di permukaan air',
        'Mendengarkan suara teman berbicara di ruangan kelas terbuka',
      ],
      keys: [0, 1, 2],
      explanation:
        'Meja kayu dan tali telepon benang membuktikan perambatan bunyi lewat zat padat, sedangkan batu di dalam air membuktikan perambatan lewat zat cair. Berbicara di kelas membuktikan perambatan bunyi lewat medium gas (udara).',
    },
    {
      id: 'q_20_8',
      chapterId: 20,
      type: 'pg',
      indicator: 'Membandingkan dua gong berukuran berbeda',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Di ruang karawitan sekolah terdapat dua gong kuningan identik bahan namun berbeda ukuran: gong P berdiameter 80 cm dan gong Q berdiameter 40 cm seperti pada gambar. Jika dipukul dengan kekuatan sama, perbandingan bunyinya adalah ....',
      imageUrl: '/assets/materi/bab20_gong.png',
      options: [
        'gong P bernada lebih tinggi karena ukurannya lebih besar',
        'gong Q (berukuran kecil) bergetar lebih cepat sehingga nadanya lebih tinggi daripada gong P',
        'keduanya menghasilkan nada sama karena terbuat dari kuningan',
        'gong P tidak dapat bergetar karena terlalu berat',
      ],
      key: 1,
      explanation:
        'Gong berukuran lebih kecil (Q) memiliki massa getar lebih ringan sehingga bergetar lebih cepat menghasilkan nada lebih tinggi, sedangkan gong besar (P) menghasilkan nada lebih rendah.',
    },
    {
      id: 'q_20_9',
      chapterId: 20,
      type: 'pg',
      indicator: 'Kesimpulan percobaan siswa meniup sederet tabung reaksi',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Siswa meniup bibir tiga tabung reaksi: tabung 1 (ruang udara 15 cm), tabung 2 (ruang udara 10 cm), dan tabung 3 (ruang udara 5 cm karena hampir penuh air). Urutan tabung dari nada paling RENDAH ke paling TINGGI adalah ....',
      options: [
        'tabung 3 → tabung 2 → tabung 1',
        'tabung 1 → tabung 2 → tabung 3',
        'tabung 2 → tabung 3 → tabung 1',
        'tabung 1 → tabung 3 → tabung 2',
      ],
      key: 1,
      explanation:
        'Saat ditiup, makin panjang kolom udara (tabung 1) getaran udara makin lambat sehingga nadanya paling rendah; makin pendek sisa ruang udara (tabung 3) getaran makin cepat sehingga nadanya paling tinggi.',
    },
    {
      id: 'q_20_10',
      chapterId: 20,
      type: 'kategori',
      indicator: 'Evaluasi sumber bunyi dan prinsip tinggi rendah nada',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Tentukan Benar atau Salah untuk setiap kesimpulan percobaan bunyi yang ditulis siswa berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Setiap benda yang menghasilkan bunyi pasti mengalami getaran.',
          answer: 0,
        },
        {
          text: 'Apabila dua botol identik berair banyak dan sedikit sama-sama ditiup, botol berair banyak bernada lebih rendah.',
          answer: 1,
        },
        {
          text: 'Makin pendek ukuran bilah kayu kolintang, makin tinggi nada bunyi yang dihasilkan ketika dipukul.',
          answer: 0,
        },
      ],
      explanation:
        'Bunyi dihasilkan oleh getaran dan bilah kolintang pendek bernada tinggi (Benar). Ketika ditiup, botol berair banyak justru memiliki sisa ruang udara lebih sedikit sehingga bernada lebih TINGGI (Salah).',
    },
  ],

  // =====================================================================
  // BAB 21: Penghematan Energi & Energi Alternatif (PDF Hal 117 - 121)
  // =====================================================================
  21: [
    {
      id: 'q_21_1',
      chapterId: 21,
      type: 'pg',
      indicator: 'Memilih energi alternatif sesuai kondisi wilayah (Pak Edo)',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Pak Edo menyurvei sebuah desa yang terletak di lembah curam seperti pada gambar. Sinar matahari di desa itu sering terhalang pegunungan, tetapi terdapat sungai dengan aliran air deras dan stabil sepanjang tahun. Pemanfaatan energi alternatif yang PALING TEPAT untuk desa tersebut adalah ....',
      imageUrl: '/assets/materi/bab21_soal_pak_edo.png',
      options: [
        'memanfaatkan panas bumi dengan mengebor lembah dangkal',
        'menggunakan generator diesel berbahan bakar bensin sepanjang hari',
        'memasang panel sel surya di seluruh atap rumah lembah',
        'memanfaatkan aliran air sungai untuk memutar turbin yang terhubung dengan generator listrik (PLTA/mikrohidro)',
      ],
      key: 3,
      explanation:
        'Karena sinar matahari sering terhalang pegunungan sedangkan sungai mengalir deras dan stabil sepanjang tahun, sumber energi alternatif terbarukan paling efektif adalah tenaga air untuk memutar turbin dan generator listrik.',
    },
    {
      id: 'q_21_2',
      chapterId: 21,
      type: 'pg',
      indicator: 'Membaca infografis potensi sumber energi wilayah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan infografis potensi wilayah berikut (kecepatan angin lemah, potensi panas bumi rendah, tetapi sinar matahari cerah stabil dan sungai besar beraliran deras)! Kombinasi pembangkit listrik ramah lingkungan yang paling tepat dibangun adalah ....',
      imageUrl: '/assets/materi/bab21_soal_infografis.png',
      options: [
        'PLTB (Angin) dan PLTA (Air)',
        'PLTU (Uap Batu Bara) dan PLTN (Nuklir)',
        'PLTS (Surya) dan PLTA (Air)',
        'PLTU (Batu Bara) dan PLTB (Angin)',
      ],
      key: 2,
      explanation:
        'Dua potensi paling kuat pada infografis adalah paparan matahari cerah stabil sepanjang tahun (cocok untuk PLTS/panel surya) dan aliran sungai besar yang deras (cocok untuk PLTA/tenaga air).',
    },
    {
      id: 'q_21_3',
      chapterId: 21,
      type: 'mcma',
      indicator: 'Empat jenis energi biomassa beserta bahan bakunya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan diagram pemanfaatan biomassa berikut! Pilih semua pasangan jenis bahan bakar biomassa dan bahan bakunya yang BENAR! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab21_biomassa_biogas.png',
      options: [
        'Biogas dibuat dari kotoran hewan ternak melalui proses fermentasi anaerob',
        'Biodiesel dibuat dari minyak biji jarak, kelapa, dan kelapa sawit',
        'Bioetanol dibuat dari bahan berpati seperti singkong dan kentang',
        'Biodiesel dibuat dari uranium untuk memutar turbin uap',
      ],
      keys: [0, 1, 2],
      explanation:
        'Biomassa mencakup biofuel (tebu), biogas (kotoran hewan), biodiesel (biji jarak, kelapa, sawit), dan bioetanol (singkong, kentang). Uranium adalah bahan bakar energi nuklir, bukan biodiesel.',
    },
    {
      id: 'q_21_4',
      chapterId: 21,
      type: 'pg',
      indicator: 'Prinsip kerja panel surya vs pembangkit turbin generator',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perbedaan mendasar prinsip pembangkitan listrik antara panel surya dan pembangkit tenaga air/angin/panas bumi pada gambar adalah ....',
      imageUrl: '/assets/materi/bab21_panel_surya.png',
      options: [
        'panel surya mengubah energi cahaya matahari langsung menjadi listrik melalui sel surya tanpa memutar turbin, sedangkan PLTA/PLTB/geothermal memutar turbin penggerak generator',
        'panel surya menggunakan batu bara sebagai pemanas air',
        'tenaga air mengubah cahaya bulan menjadi listrik tanpa kincir',
        'aerogenerator menggunakan air pasang untuk mendinginkan panel surya',
      ],
      key: 0,
      explanation:
        'Sel/panel surya mengonversi energi cahaya matahari langsung menjadi energi listrik, sedangkan tenaga air, angin (aerogenerator), panas bumi, ombak, dan nuklir menghasilkan putaran mekanik turbin untuk menggerakkan generator.',
    },
    {
      id: 'q_21_5',
      chapterId: 21,
      type: 'kategori',
      indicator: 'Tujuan penggunaan energi alternatif dan kekurangannya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah setiap pernyataan tentang keunggulan dan tantangan energi alternatif pengganti bahan bakar fosil berikut!',
      imageUrl: '/assets/materi/bab21_tenaga_air.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Penggunaan energi alternatif terbarukan bertujuan mengurangi ketergantungan pada minyak bumi, batu bara, dan gas alam serta menekan polusi udara.',
          answer: 0,
        },
        {
          text: 'Salah satu tantangan energi alternatif saat ini adalah biaya instalasi awal yang tinggi serta ketergantungan pada kondisi alam setempat.',
          answer: 0,
        },
        {
          text: 'Pembangkit listrik tenaga panas bumi (geothermal) membakar sampah plastik untuk mendapatkan uap air.',
          answer: 1,
        },
      ],
      explanation:
        'Pembangkit panas bumi (geothermal) memanfaatkan panas alami dari dalam kerak bumi untuk menghasilkan uap pemutar turbin, bukan dengan membakar sampah plastik.',
    },
    {
      id: 'q_21_6',
      chapterId: 21,
      type: 'pg',
      indicator: 'Prinsip kerja pembangkit tenaga nuklir dan geothermal',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Dalam sistem energi alternatif terdapat tujuh kelompok utama termasuk tenaga panas bumi dan tenaga nuklir. Persamaan prinsip kerja pembangkit listrik tenaga panas bumi (geothermal) dan tenaga nuklir adalah ....',
      options: [
        'sama-sama menghasilkan uap bertekanan untuk memutar turbin generator listrik',
        'sama-sama menggunakan kincir angin di pesisir pantai',
        'sama-sama mengubah cahaya matahari langsung pada sel silikon',
        'sama-sama menggunakan kotoran sapi untuk memasak di dapur',
      ],
      key: 0,
      explanation:
        'Geothermal memanfaatkan panas geologi bumi sementara tenaga nuklir memanfaatkan energi panas dari batang uranium; keduanya memanaskan air menghasilkan uap bertekanan pemutar turbin generator.',
    },
    {
      id: 'q_21_7',
      chapterId: 21,
      type: 'pg',
      indicator: 'Energi ombak dan pasang surut air laut',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Sebuah pulau kecil yang terpisah dari jaringan listrik utama dikelilingi laut berombak stabil dan mengalami pasang surut teratur setiap hari. Jenis energi alternatif laut yang dapat dimanfaatkan warga pulau tersebut adalah ....',
      options: [
        'energi nuklir berbahan bakar gambut',
        'tenaga ombak dan pasang surut air laut yang menggerakkan turbin generator secara terus-menerus',
        'bioetanol dari air asin laut',
        'batu bara lepas pantai',
      ],
      key: 1,
      explanation:
        'Gelombang ombak dan aliran naik-turun air laut saat pasang surut dapat dimanfaatkan untuk menggerakkan turbin generator secara berkelanjutan.',
    },
    {
      id: 'q_21_8',
      chapterId: 21,
      type: 'mcma',
      indicator: 'Perilaku penghematan energi di rumah dan sekolah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Selain memakai energi terbarukan, siswa perlu membiasakan penghematan energi sehari-hari untuk memitigasi perubahan iklim. Pilih perilaku hemat energi yang TEPAT! (Jawaban benar lebih dari satu)',
      options: [
        'Mematikan lampu dan kipas angin kelas saat jam pelajaran berakhir atau cahaya matahari cukup terang',
        'Mencabut pengisi daya ponsel dari stopkontak setelah baterai penuh',
        'Berjalan kaki, bersepeda, atau memakai transportasi umum untuk jarak dekat',
        'Menyalakan seluruh AC dan lampu ruang sepanjang hari agar suhu tetap seragam saat ruangan kosong',
      ],
      keys: [0, 1, 2],
      explanation:
        'Mematikan peralatan listrik tidak terpakai, mencabut charger, dan mengurangi pemakaian kendaraan pribadi berbahan bakar fosil merupakan tindakan nyata penghematan energi dan mitigasi perubahan iklim.',
    },
    {
      id: 'q_21_9',
      chapterId: 21,
      type: 'pg',
      indicator: 'Manfaat ganda digester biogas bagi peternak desa',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Peternak sapi perah menyalurkan kotoran ternaknya ke tangki tertutup (digester biogas). Dua manfaat utama yang diperoleh peternak dari teknologi energi alternatif tersebut adalah ....',
      imageUrl: '/assets/materi/bab21_biomassa_biogas.png',
      options: [
        'menghasilkan gas metana bahan bakar memasak/penerangan sekaligus ampas padat/cair sebagai pupuk organik dan mengurangi bau pencemar',
        'mengubah kotoran ternak langsung menjadi bensin pesawat dan solar murni',
        'menghilangkan kebutuhan pakan rumput bagi sapi perah',
        'meningkatkan jumlah emisi gas karbon bebas di kandang terbuka',
      ],
      key: 0,
      explanation:
        'Instalasi biogas mengolah kotoran ternak menjadi bahan bakar gas untuk kompor dan lampu, menyisakan ampas bernilai pupuk organik, serta mengurangi limbah dan bau.',
    },
    {
      id: 'q_21_10',
      chapterId: 21,
      type: 'pg',
      indicator: 'Keterkaitan penggunaan biofuel tebu dan mitigasi iklim',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Mengapa peralihan dari bahan bakar fosil ke energi alternatif seperti biofuel dari tebu, tenaga angin (aerogenerator), dan tenaga surya membantu memitigasi perubahan iklim?',
      options: [
        'karena mengurangi pembakaran bahan bakar fosil penyebab utama pencemaran udara dan peningkatan gas rumah kaca serta mencegah kelangkaan energi',
        'karena energi alternatif tidak membutuhkan biaya pemasangan sama sekali',
        'karena penggunaan sel surya menghentikan perputaran rotasi bumi',
        'karena bahan bakar fosil dapat diperbarui dalam waktu dua hari',
      ],
      key: 0,
      explanation:
        'Energi fosil bersifat terbatas dan menghasilkan gas emisi pemicu perubahan iklim, sedangkan energi alternatif terbarukan lebih ramah lingkungan dan menjaga keberlanjutan energi.',
    },
  ],

  // =====================================================================
  // BAB 22: Planet dalam Tata Surya (PDF Hal 122 - 129)
  // =====================================================================
  22: [
    {
      id: 'q_22_1',
      chapterId: 22,
      type: 'pg',
      indicator: 'Identifikasi potongan 4 orbit planet dari matahari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar lintasan empat planet terdalam berikut! Planet nomor 2 diketahui memiliki arah rotasi dari timur ke barat dan dijuluki bintang kejora. Planet nomor 1, 3, dan 4 secara berturut-turut adalah ....',
      imageUrl: '/assets/materi/bab22_soal_orbit4.png',
      options: [
        'Merkurius, Bumi, Mars',
        'Mars, Saturnus, Uranus',
        'Bumi, Jupiter, Saturnus',
        'Jupiter, Uranus, Neptunus',
      ],
      key: 0,
      explanation:
        'Dari Matahari, orbit ke-1 adalah Merkurius, ke-2 adalah Venus (rotasi timur ke barat / bintang kejora), ke-3 adalah Bumi, dan ke-4 adalah Mars.',
    },
    {
      id: 'q_22_2',
      chapterId: 22,
      type: 'pg',
      indicator: 'Identifikasi urutan 8 planet dari terluar ke Matahari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar posisi planet yang diberi nomor 1 (terluar) hingga 8 (terdekat Matahari) berikut! Planet yang memiliki jarak lintasan revolusi paling panjang dan planet yang kaya oksigen ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab22_soal_urutan8.png',
      options: ['1 dan 6', '2 dan 7', '3 dan 5', '4 dan 8'],
      key: 0,
      explanation:
        'Urutan dari terjauh (1) ke terdekat (8): 1=Neptunus (lintasan revolusi paling panjang, kala revolusi 165 tahun), 2=Uranus, 3=Saturnus, 4=Jupiter, 5=Mars, 6=Bumi (kaya oksigen), 7=Venus, 8=Merkurius.',
    },
    {
      id: 'q_22_3',
      chapterId: 22,
      type: 'kategori',
      indicator: 'Tiga jenis pengelompokan planet Tata Surya',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar pengelompokan planet dalam dan planet luar berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan!',
      imageUrl: '/assets/materi/bab22_planet_dalam_luar.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Berdasarkan orbit Bumi sebagai pembatas, planet inferior terdiri dari Merkurius dan Venus, sedangkan planet superior meliputi Mars hingga Neptunus.',
          answer: 0,
        },
        {
          text: 'Planet dalam (Merkurius, Venus, Bumi, Mars) dan planet luar (Jupiter, Saturnus, Uranus, Neptunus) dipisahkan oleh sabuk asteroid antara Mars dan Jupiter.',
          answer: 0,
        },
        {
          text: 'Planet Jovian merupakan planet berukuran kecil dan tersusun dari batuan padat seperti Mars dan Merkurius.',
          answer: 1,
        },
      ],
      explanation:
        'Planet inferior vs superior dan planet dalam vs luar beserta sabuk asteroidnya Benar. Planet tersusun dari batuan disebut planet Terestrial, sedangkan planet Jovian adalah planet gas/cairan/es raksasa (Jupiter, Saturnus, Uranus, Neptunus).',
    },
    {
      id: 'q_22_4',
      chapterId: 22,
      type: 'pg',
      indicator: 'Alasan Venus lebih panas daripada Merkurius',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Meskipun Merkurius adalah planet terdekat dari Matahari (58 juta km), gelar planet terpanas di Tata Surya justru dipegang oleh Venus (108 juta km) seperti tampak pada data infografis Tata Surya. Penyebab utamanya adalah ....',
      imageUrl: '/assets/materi/bab22_tata_surya.png',
      options: [
        'Venus memiliki atmosfer karbon dioksida (CO2) yang sangat tebal sehingga memerangkap panas matahari, sedangkan atmosfer Merkurius sangat tipis',
        'Venus dikelilingi cincin es tebal dari metana',
        'Merkurius memiliki kala revolusi lebih lambat daripada Neptunus',
        'Venus berotasi sangat cepat hanya dalam 10 jam',
      ],
      key: 0,
      explanation:
        'Atmosfer Venus kaya gas karbon dioksida tebal yang menimbulkan efek rumah kaca ekstrem sehingga suhunya paling panas, dan kala rotasinya lebih lama daripada kala revolusinya dengan arah timur ke barat.',
    },
    {
      id: 'q_22_5',
      chapterId: 22,
      type: 'mcma',
      indicator: 'Ciri khusus Jupiter, Saturnus, Uranus, dan Neptunus',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pernyataan yang BENAR mengenai karakteristik planet-planet luar (Jovian)! (Jawaban benar lebih dari satu)',
      options: [
        'Jupiter adalah planet terbesar ("Raja Langit") dengan kala rotasi tercepat sekitar 10 jam dan satelit terbesar Ganymede',
        'Saturnus dijuluki planet tercantik karena cincinnya yang menonjol dengan satelit terbesar Titan',
        'Uranus berotasi dari timur ke barat dengan sumbu miring sehingga tampak menggelinding seperti bola',
        'Neptunus memiliki kala revolusi tercepat (88 hari) karena berada paling dekat dengan sabuk asteroid',
      ],
      keys: [0, 1, 2],
      explanation:
        'Jupiter (terbesar, rotasi tercepat), Saturnus (cincin, Titan), dan Uranus (rotasi timur-barat menggelinding, planet terdingin) tepat. Neptunus dijuluki "si pembuat ulah" dan memiliki kala revolusi TERLAMA (165 tahun), bukan 88 hari (itu Merkurius).',
    },
    {
      id: 'q_22_6',
      chapterId: 22,
      type: 'pg',
      indicator: 'Identifikasi dua planet yang berotasi dari timur ke barat',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Sebagian besar planet di Tata Surya berotasi dari barat ke timur. Dua planet yang memiliki arah rotasi berlawanan (dari timur ke barat) adalah ....',
      options: [
        'Merkurius dan Mars',
        'Venus dan Uranus',
        'Bumi dan Jupiter',
        'Saturnus dan Neptunus',
      ],
      key: 1,
      explanation:
        'Hanya Venus dan Uranus yang berotasi dari timur ke barat (searah jarum jam / berlawanan arah putaran rotasi planet-planet lainnya).',
    },
    {
      id: 'q_22_7',
      chapterId: 22,
      type: 'pg',
      indicator: 'Julukan planet dan pasangan satelit alami',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pasangan planet, julukan khasnya, dan satelit alaminya berikut yang PALING TEPAT sesuai materi adalah ....',
      options: [
        'Mars – Planet Merah ("Si Joko Belek") – satelit Phobos dan Deimos',
        'Venus – Kembaran Bumi – satelit Triton dan Nereid',
        'Merkurius – Planet Terpanas – satelit Titan',
        'Neptunus – Raja Langit – tidak memiliki satelit',
      ],
      key: 0,
      explanation:
        'Mars dijuluki Planet Merah/Si Joko Belek dengan satelit Phobos dan Deimos. Merkurius dan Venus tidak memiliki satelit; Triton & Nereid milik Neptunus; Titan milik Saturnus.',
    },
    {
      id: 'q_22_8',
      chapterId: 22,
      type: 'pg',
      indicator: 'Membandingkan benda langit selain planet (asteroid, komet, satelit)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Antara orbit planet keempat dan kelima dari Matahari terdapat kumpulan benda langit berbatu kecil-kecil yang beredar mengelilingi Matahari dan menjadi batas alami Planet Dalam dengan Planet Luar. Kumpulan benda tersebut berada di antara planet ....',
      options: [
        'Bumi dan Mars',
        'Mars dan Jupiter (disebut sabuk asteroid)',
        'Jupiter dan Saturnus',
        'Uranus dan Neptunus',
      ],
      key: 1,
      explanation:
        'Sabuk asteroid terletak di antara orbit Mars (planet ke-4) dan Jupiter (planet ke-5), sekaligus memisahkan Planet Dalam dari Planet Luar.',
    },
    {
      id: 'q_22_9',
      chapterId: 22,
      type: 'mcma',
      indicator: 'Ciri khusus planet terestrial (Merkurius, Venus, Bumi, Mars)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua ciri khas planet TERESTRIAL yang BENAR! (Jawaban benar lebih dari satu)',
      options: [
        'Terdiri atas Merkurius, Venus, Bumi, dan Mars yang tersusun dari batuan padat',
        'Merkurius merupakan planet terdekat Matahari dengan kala revolusi tercepat yaitu 88 hari',
        'Bumi memiliki atmosfer kaya O2, N2, CO2, uap air, dan kala revolusi 365¼ hari (tahun kabisat 366 hari)',
        'Keempat planet terestrial berukuran lebih besar daripada Jupiter dan Saturnus',
      ],
      keys: [0, 1, 2],
      explanation:
        'Planet terestrial berukuran relatif kecil dan tersusun dari batuan (Merkurius, Venus, Bumi, Mars), berbeda dengan planet Jovian (gas raksasa) seperti Jupiter dan Saturnus.',
    },
    {
      id: 'q_22_10',
      chapterId: 22,
      type: 'kategori',
      indicator: 'Verifikasi kartu ciri planet siswa',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Guru meminta siswa menuliskan kartu ciri planet. Tentukan Benar atau Salah untuk setiap kartu ciri yang ditulis siswa berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Venus dikenal dengan sebutan Bintang Kejora, Bintang Fajar, maupun Bintang Senja dan tidak memiliki satelit.',
          answer: 0,
        },
        {
          text: 'Uranus adalah planet terdingin di Tata Surya dan memiliki 27 satelit termasuk Titania dan Miranda.',
          answer: 0,
        },
        {
          text: 'Kala rotasi Jupiter berlangsung paling lambat dibandingkan semua planet lainnya yaitu 29 tahun Bumi.',
          answer: 1,
        },
      ],
      explanation:
        'Ciri Venus dan Uranus Benar. Jupiter memiliki kala rotasi TERCEPAT (±10 jam), sedangkan 29 tahun Bumi adalah kala revolusi planet Saturnus.',
    },
  ],

  // =====================================================================
  // BAB 23: Gerakan Bumi dan Bulan (PDF Hal 129 - 133)
  // =====================================================================
  23: [
    {
      id: 'q_23_1',
      chapterId: 23,
      type: 'mcma',
      indicator: 'Menentukan akibat gerakan rotasi Bumi pada gambar',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar Bumi yang berputar pada poros sumbu utara–selatannya berikut! Pilihlah semua pernyataan yang merupakan AKIBAT dari gerakan Bumi tersebut! (Jawaban benar lebih dari satu)',
      imageUrl: '/assets/materi/bab23_soal_rotasi.png',
      options: [
        'Belahan Bumi utara mengalami musim hangat sementara belahan selatan mengalami musim dingin',
        'Matahari seolah-olah bergerak melintas dari sebelah timur ke barat setiap hari',
        'Terjadinya pergantian waktu siang dan malam secara bergantian di permukaan Bumi',
      ],
      keys: [1, 2],
      explanation:
        'Gambar menunjukkan rotasi Bumi pada porosnya dari barat ke timur, yang mengakibatkan gerak semu harian Matahari terbit di timur dan tenggelam di barat serta pergantian siang dan malam. Pergantian musim adalah dampak revolusi Bumi.',
    },
    {
      id: 'q_23_2',
      chapterId: 23,
      type: 'pg',
      indicator: 'Mengoreksi kesalahan poster akibat rotasi & revolusi Bumi',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Perhatikan poster karya Kelompok 1, Kelompok 2, dan Kelompok 3 mengenai akibat rotasi dan revolusi Bumi berikut! Kelompok yang menuliskan akibat rotasi dan revolusi Bumi secara BENAR adalah ....',
      imageUrl: '/assets/materi/bab23_soal_poster3.png',
      options: [
        'Kelompok 1 dan Kelompok 2',
        'Kelompok 1 dan Kelompok 3',
        'Kelompok 2 dan Kelompok 3',
        'hanya Kelompok 1',
      ],
      key: 2,
      explanation:
        'Poster Kelompok 1 tertukar dua poin: perbedaan lamanya siang dan malam adalah dampak REVOLUSI Bumi, sedangkan perbedaan zona waktu (WIB/WITA/WIT) adalah dampak ROTASI Bumi. Poster Kelompok 2 dan Kelompok 3 benar.',
    },
    {
      id: 'q_23_3',
      chapterId: 23,
      type: 'pg',
      indicator: 'Perbedaan waktu WIB, WITA, dan WIT akibat rotasi barat ke timur',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada saat siswa di Yogyakarta bersiap masuk sekolah pukul 07.00 WIB, siswa di Jayapura (WIT) sudah berada di kelas pada pukul 09.00 WIT. Mengapa wilayah Indonesia bagian timur mengalami pagi lebih dahulu?',
      imageUrl: '/assets/materi/bab23_rotasi_bumi.png',
      options: [
        'karena Bumi berotasi pada porosnya dari arah barat ke timur selama 24 jam sehingga wilayah timur menghadap Matahari lebih awal',
        'karena Bumi berotasi dari timur ke barat setiap 365 hari',
        'karena Bulan menarik air laut di wilayah timur Indonesia',
        'karena wilayah Papua terletak lebih dekat dengan orbit Venus',
      ],
      key: 0,
      explanation:
        'Bumi berotasi dari barat ke timur dalam 24 jam sehingga wilayah di sebelah timur terlebih dahulu menghadap Matahari, menimbulkan perbedaan waktu di Bumi (WIB, WITA, WIT).',
    },
    {
      id: 'q_23_4',
      chapterId: 23,
      type: 'pg',
      indicator: 'Mengapa wajah Bulan yang menghadap ke Bumi selalu sama',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Setiap malam dari minggu ke minggu sepanjang tahun, bagian permukaan Bulan yang tampak menghadap ke arah pengamat di Bumi selalu sisi yang sama. Penyebab fenomena tersebut adalah ....',
      options: [
        'Bulan hanya berotasi pada porosnya dan tidak pernah mengelilingi Bumi',
        'waktu rotasi Bulan pada porosnya sama persis dengan waktu revolusi Bulan mengelilingi Bumi, yaitu sekitar 29,5 hari',
        'Bulan berotasi setiap 24 jam bersama Bumi',
        'rotasi Bumi berhenti setiap tanggal purnama',
      ],
      key: 1,
      explanation:
        'Bulan melakukan tiga gerakan sekaligus, namun kala rotasi dan kala revolusi Bulan terhadap Bumi sama (sekitar 29,5 hari) sehingga sisi Bulan yang menghadap Bumi selalu sama.',
    },
    {
      id: 'q_23_5',
      chapterId: 23,
      type: 'kategori',
      indicator: 'Membedakan dampak rotasi Bumi vs revolusi Bumi',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar revolusi Bumi mengelilingi Matahari berikut! Tentukan apakah pernyataan akibat gerak Bumi berikut Benar atau Salah!',
      imageUrl: '/assets/materi/bab23_revolusi_bumi.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Revolusi Bumi (365¼ hari) menjadi dasar perhitungan kalender Masehi dan menyebabkan adanya tahun kabisat 366 hari setiap 4 tahun.',
          answer: 0,
        },
        {
          text: 'Terjadinya pergantian musim, gerak semu tahunan Matahari, dan perbedaan rasi bintang tiap bulan merupakan akibat revolusi Bumi.',
          answer: 0,
        },
        {
          text: 'Pembelokan arah angin dan arus laut serta bentuk Bumi pepat di kutub merupakan akibat revolusi Bulan.',
          answer: 1,
        },
      ],
      explanation:
        'Dasar kalender Masehi/tahun kabisat, pergantian musim, gerak semu tahunan Matahari, dan perbedaan rasi bintang adalah akibat revolusi Bumi (Benar). Pembelokan arah angin/arus laut dan bentuk Bumi pepat di kutub adalah akibat ROTASI BUMI (Salah).',
    },
    {
      id: 'q_23_6',
      chapterId: 23,
      type: 'mcma',
      indicator: 'Lima dampak rotasi dan revolusi Bulan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua fenomena alam atau penanggalan yang merupakan dampak dari gerakan Bulan mengelilingi Bumi! (Jawaban benar lebih dari satu)',
      options: [
        'Terjadinya perubahan penampakan fase-fase Bulan (sabit, paruh, cembung, purnama)',
        'Terjadinya pasang naik dan pasang surut air laut akibat gaya tarik gravitasi Bulan',
        'Menjadi dasar perhitungan penanggalan kalender Hijriah / Komariah',
        'Terjadinya pergantian empat musim di negara subtropis',
      ],
      keys: [0, 1, 2],
      explanation:
        'Gerakan Bulan menyebabkan wajah Bulan selalu tampak sama, fase-fase Bulan, pasang surut air laut, gerhana, dan dasar kalender Hijriah/Komariah. Pergantian empat musim disebabkan oleh revolusi Bumi terhadap Matahari.',
    },
    {
      id: 'q_23_7',
      chapterId: 23,
      type: 'pg',
      indicator: 'Membedakan dasar kalender Masehi dan Hijriah',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Kalender Syamsiah (Masehi) memiliki 365 hari pada tahun biasa dan 366 hari pada tahun kabisat (bulan Februari 29 hari), sedangkan kalender Komariah (Hijriah) berpatokan pada siklus 29,5 hari. Dasar perhitungan kedua kalender tersebut berturut-turut adalah ....',
      options: [
        'rotasi Bumi dan rotasi Matahari',
        'revolusi Bumi mengelilingi Matahari dan revolusi Bulan mengelilingi Bumi',
        'revolusi Bulan mengelilingi Bumi dan rotasi Bumi',
        'gerak semu harian Matahari dan pasang surut air laut',
      ],
      key: 1,
      explanation:
        'Kalender Masehi dihitung berdasarkan kala revolusi Bumi mengelilingi Matahari (365¼ hari), sedangkan kalender Hijriah/Komariah didasarkan pada kala revolusi Bulan mengelilingi Bumi (29,5 hari per bulan).',
    },
    {
      id: 'q_23_8',
      chapterId: 23,
      type: 'pg',
      indicator: 'Membedakan pergantian siang-malam vs perbedaan lamanya siang-malam',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Pada bulan Juni, lama waktu siang di negara belahan Bumi utara lebih panjang daripada malam hari, padahal di khatulistiwa siang dan malam selalu bergantian teratur sekitar 12 jam setiap hari. Kedua peristiwa tersebut berturut-turut disebabkan oleh ....',
      options: [
        'perbedaan lamanya siang-malam akibat REVOLUSI Bumi; pergantian siang-malam akibat ROTASI Bumi',
        'keduanya semata-mata akibat rotasi Bumi tanpa kemiringan sumbu',
        'perbedaan lamanya siang-malam akibat rotasi Bulan; pergantian siang-malam akibat revolusi Bumi',
        'keduanya akibat pasang surut air laut',
      ],
      key: 0,
      explanation:
        'Pergantian siang dan malam terjadi setiap hari karena rotasi Bumi, sedangkan perbedaan lamanya waktu siang dan malam di berbagai belahan Bumi pada musim berbeda disebabkan oleh revolusi Bumi.',
    },
    {
      id: 'q_23_9',
      chapterId: 23,
      type: 'pg',
      indicator: 'Tiga gerakan yang dilakukan Bulan secara bersamaan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Selama satu tahun, Bulan tidak hanya berputar mengelilingi Bumi. Tiga gerakan yang dilakukan oleh Bulan secara bersamaan adalah ....',
      options: [
        'berotasi pada porosnya, berevolusi mengelilingi Bumi, dan bersama Bumi mengelilingi Matahari',
        'berotasi pada porosnya, mengelilingi Venus, dan mengelilingi Saturnus',
        'diam di tempat sementara Bumi dan Matahari yang mengelilinginya',
        'hanya berevolusi mengelilingi Bumi tanpa berotasi',
      ],
      key: 0,
      explanation:
        'Bulan melakukan tiga gerakan sekaligus: (1) rotasi pada porosnya, (2) revolusi mengelilingi Bumi, dan (3) bersama-sama Bumi berevolusi mengelilingi Matahari.',
    },
    {
      id: 'q_23_10',
      chapterId: 23,
      type: 'kategori',
      indicator: 'Pasang surut air laut dan gerak semu Matahari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Tentukan Benar atau Salah untuk setiap pernyataan fenomena astronomi yang dapat diamati dari Bumi berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Bagian lautan Bumi yang menghadap dan membelakangi posisi Bulan mengalami pasang naik air laut akibat tarikan gravitasi Bulan.',
          answer: 0,
        },
        {
          text: 'Setiap sore Matahari tampak tenggelam di ufuk barat karena sebenarnya Matahari bergerak mengelilingi Bumi dalam 24 jam.',
          answer: 1,
        },
        {
          text: 'Rasi bintang yang terlihat di langit malam berganti-ganti dari bulan ke bulan akibat posisi Bumi berubah saat berevolusi mengelilingi Matahari.',
          answer: 0,
        },
      ],
      explanation:
        'Pasang surut akibat gravitasi Bulan dan perubahan rasi bintang tiap bulan akibat revolusi Bumi (Benar). Matahari tampak terbit di timur dan tenggelam di barat hanya gerak semu harian karena BUMI yang berotasi dari barat ke timur (Salah).',
    },
  ],

  // =====================================================================
  // BAB 24: Gerhana Matahari dan Bulan (PDF Hal 133 - 136)
  // =====================================================================
  24: [
    {
      id: 'q_24_1',
      chapterId: 24,
      type: 'pg',
      indicator: 'Membedakan skema Gerhana Matahari Total dan Cincin (w, x, y, z)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan empat skema posisi Matahari, Bumi, dan Bulan yang diberi tanda (w), (x), (y), dan (z) berikut! Gambar terjadinya Gerhana Matahari Total dan Gerhana Matahari Cincin secara berturut-turut ditunjukkan oleh huruf ....',
      imageUrl: '/assets/materi/bab24_soal_wxyz.png',
      options: [
        '(w) dan (y)',
        '(w) dan (z)',
        '(x) dan (y)',
        '(x) dan (z)',
      ],
      key: 1,
      explanation:
        'Pada posisi (w), Bulan berada di antara Matahari dan Bumi cukup dekat sehingga bayangan umbra Bulan langsung jatuh mengenai Bumi (Gerhana Matahari Total). Pada posisi (z), Bulan berada pada jarak terjauh sehingga perpanjangan umbra Bulan jatuh di Bumi (Gerhana Matahari Cincin).',
    },
    {
      id: 'q_24_2',
      chapterId: 24,
      type: 'pg',
      indicator: 'Menentukan posisi orbit Bulan saat Gerhana Bulan Total (1-4)',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan gambar skema Gerhana Bulan dengan posisi orbit Bulan bernomor 1, 2, 3, dan 4 berikut! Ketika Bulan berada pada posisi yang menyebabkan terjadinya Gerhana Bulan Total, posisi tersebut ditunjukkan oleh nomor ....',
      imageUrl: '/assets/materi/bab24_soal_posisi14.png',
      options: ['1', '2', '3', '4'],
      key: 2,
      explanation:
        'Gerhana Bulan Total terjadi apabila seluruh permukaan Bulan masuk tepat ke dalam daerah bayangan inti (umbra) Bumi yang paling gelap, ditunjukkan oleh posisi nomor 3.',
    },
    {
      id: 'q_24_3',
      chapterId: 24,
      type: 'pg',
      indicator: 'Syarat fase Bulan dan susunan benda langit saat Gerhana Matahari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan diagram posisi gerhana Matahari berikut! Kapan peristiwa gerhana Matahari dapat terjadi dan bagaimana susunan benda langitnya?',
      imageUrl: '/assets/materi/bab24_gerhana_matahari.png',
      options: [
        'pada malam hari saat fase Bulan purnama dengan susunan Matahari – Bumi – Bulan',
        'pada siang hari saat fase Bulan baru (Bulan mati) dengan susunan Matahari – Bulan – Bumi pada satu garis lurus',
        'pada pagi hari setiap akhir bulan dengan susunan Bumi – Matahari – Bulan',
        'pada malam hari saat seluruh Bulan masuk ke penumbra',
      ],
      key: 1,
      explanation:
        'Gerhana Matahari terjadi pada siang hari saat fase Bulan baru ketika Bulan berada di antara Matahari dan Bumi pada satu garis lurus sehingga bayangan Bulan jatuh ke permukaan Bumi.',
    },
    {
      id: 'q_24_4',
      chapterId: 24,
      type: 'kategori',
      indicator: 'Membedakan bayangan umbra dan penumbra pada tiga jenis gerhana Matahari',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Perhatikan ilustrasi tiga jenis gerhana Matahari berikut, lalu tentukan Benar atau Salah untuk setiap pernyataan!',
      imageUrl: '/assets/materi/bab24_jenis_gerhana_matahari.png',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Gerhana Matahari Total terjadi pada daerah permukaan Bumi yang terkena bayangan inti (umbra) Bulan.',
          answer: 0,
        },
        {
          text: 'Gerhana Matahari Sebagian terjadi pada daerah Bumi yang terkena bayangan samar (penumbra) Bulan.',
          answer: 0,
        },
        {
          text: 'Gerhana Matahari Cincin terjadi apabila seluruh permukaan Bulan tertutupi umbra Bumi saat purnama.',
          answer: 1,
        },
      ],
      explanation:
        'Gerhana Matahari Total terjadi di daerah umbra Bulan dan Sebagian di daerah penumbra Bulan (Benar). Gerhana Matahari Cincin terjadi saat jarak Bulan terjauh dari Bumi sehingga perpanjangan bayangan umbra Bulan jatuh ke permukaan Bumi (Salah).',
    },
    {
      id: 'q_24_5',
      chapterId: 24,
      type: 'pg',
      indicator: 'Mengapa Bulan berwarna kemerahan saat Gerhana Bulan Total',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada saat terjadi Gerhana Bulan Total, piringan Bulan yang masuk seluruhnya ke dalam umbra Bumi tidak hilang gelap gulita, melainkan sering terlihat berwarna kemerahan seperti gambar. Penyebabnya adalah ....',
      imageUrl: '/assets/materi/bab24_jenis_gerhana_bulan.png',
      options: [
        'cahaya Matahari yang melewati atmosfer Bumi dibiaskan menuju umbra Bumi dengan warna merah yang lebih dominan diteruskan',
        'Bulan menghasilkan panas sendiri saat berada di umbra Bumi',
        'cahaya planet Mars memantul langsung ke permukaan Bulan',
        'Bulan memantulkan cahaya cincin Saturnus',
      ],
      key: 0,
      explanation:
        'Saat Gerhana Bulan Total, seluruh Bulan berada di dalam umbra Bumi dan tampak kemerahan karena pembelokan (pembiasan) cahaya Matahari oleh atmosfer Bumi.',
    },
    {
      id: 'q_24_6',
      chapterId: 24,
      type: 'pg',
      indicator: 'Ciri pengamatan Gerhana Bulan Penumbra',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pada suatu malam purnama, Bulan berada tepat sejajar di belakang Bumi namun seluruh bagian Bulan hanya melintasi bayangan samar luar Bumi (bukan umbra). Peristiwa beserta penampakan Bulan yang teramati adalah ....',
      imageUrl: '/assets/materi/bab24_gerhana_bulan.png',
      options: [
        'Gerhana Bulan Total: Bulan gelap total selama lima jam',
        'Gerhana Bulan Penumbra: Bulan hanya tampak sedikit lebih redup dan hampir sama dengan Bulan purnama biasa',
        'Gerhana Matahari Sebagian: tepi Matahari tampak terpotong',
        'Gerhana Bulan Sebagian: separuh piringan Bulan hilang total',
      ],
      key: 1,
      explanation:
        'Jika seluruh Bulan masuk ke bayangan penumbra Bumi, terjadi Gerhana Bulan Penumbra yang membuat piringan Bulan terlihat sedikit redup dan hampir mirip purnama biasa.',
    },
    {
      id: 'q_24_7',
      chapterId: 24,
      type: 'mcma',
      indicator: 'Perbandingan ciri Gerhana Matahari dan Gerhana Bulan',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Pilih semua pernyataan yang BENAR mengenai perbandingan Gerhana Matahari dan Gerhana Bulan! (Jawaban benar lebih dari satu)',
      options: [
        'Gerhana Matahari terjadi pada siang hari saat fase Bulan baru (Matahari – Bulan – Bumi)',
        'Gerhana Bulan terjadi pada malam hari saat fase Bulan purnama (Matahari – Bumi – Bulan)',
        'Umbra adalah bayangan inti paling gelap akibat penghalangan penuh, sedangkan penumbra adalah bayangan samar di sekitar umbra',
        'Gerhana Bulan hanya dapat dilihat selama beberapa menit di satu titik sempit wilayah Bumi',
      ],
      keys: [0, 1, 2],
      explanation:
        'Susunan posisi, fase Bulan, serta definisi umbra dan penumbra pada opsi 1–3 benar. Wilayah cakupan bayangan Bumi jauh lebih besar dari Bulan sehingga Gerhana Bulan berlangsung lebih lama dan teramati dari seluruh belahan Bumi yang sedang malam hari.',
    },
    {
      id: 'q_24_8',
      chapterId: 24,
      type: 'pg',
      indicator: 'Kondisi terjadinya Gerhana Bulan Sebagian',
      cognitive: 'C4 (Menganalisis)',
      question:
        'Seorang pengamat malam melihat setengah bagian Bulan tampak terang purnama sementara separuh bagian lainnya tertutup bayangan gelap melengkung. Posisi Bulan saat fenomena tersebut adalah ....',
      options: [
        'seluruh bagian Bulan masuk ke dalam umbra Bumi',
        'sebagian permukaan Bulan masuk ke bayangan umbra Bumi dan sebagian lainnya berada di bayangan penumbra Bumi',
        'Bulan berada tepat di antara Matahari dan Bumi',
        'seluruh permukaan Bulan berada di luar area penumbra maupun umbra',
      ],
      key: 1,
      explanation:
        'Gerhana Bulan Sebagian terjadi apabila hanya sebagian permukaan Bulan yang masuk ke daerah bayangan inti (umbra) Bumi, sedangkan sebagian lainnya masih berada di penumbra.',
    },
    {
      id: 'q_24_9',
      chapterId: 24,
      type: 'pg',
      indicator: 'Menguji miskonsepsi mengapa gerhana tidak terjadi tiap bulan',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Mengapa Gerhana Matahari dan Gerhana Bulan hanya terjadi ketika Matahari, Bumi, dan Bulan berada pada satu garis lurus, sehingga tidak terjadi setiap kali fase Bulan baru dan purnama tiba?',
      options: [
        'karena cahaya Matahari hanya terhalang dan membentuk umbra-penumbra apabila ketiga benda langit benar-benar sejajar pada satu garis lurus bidang edar',
        'karena ukuran Bulan berubah membesar dan mengecil setiap bulan',
        'karena rotasi Bumi menghentikan peredaran Bulan selama enam bulan',
        'karena umbra hanya terbentuk saat tahun kabisat saja',
      ],
      key: 0,
      explanation:
        'Gerhana baru terjadi apabila cahaya Matahari benar-benar terhalang benda langit lain ketika posisi Matahari, Bumi, dan Bulan berada pada satu garis lurus sehingga umbra/penumbra jatuh mengenai Bumi atau Bulan.',
    },
    {
      id: 'q_24_10',
      chapterId: 24,
      type: 'kategori',
      indicator: 'Ringkasan identifikasi enam jenis gerhana',
      cognitive: 'C5 (Mengevaluasi)',
      question:
        'Tentukan Benar atau Salah setiap identifikasi jenis gerhana berikut!',
      categories: ['Benar', 'Salah'],
      statements: [
        {
          text: 'Gerhana Matahari ada tiga jenis yaitu total, sebagian, dan cincin.',
          answer: 0,
        },
        {
          text: 'Gerhana Bulan ada tiga jenis yaitu total, sebagian, dan penumbra.',
          answer: 0,
        },
        {
          text: 'Pada saat terjadi Gerhana Matahari Total, Bumi berada di antara Matahari dan Bulan.',
          answer: 1,
        },
      ],
      explanation:
        'Pembagian 3 jenis Gerhana Matahari (total, sebagian, cincin) dan 3 jenis Gerhana Bulan (total, sebagian, penumbra) adalah Benar. Saat Gerhana Matahari, BULAN yang berada di antara Matahari dan Bumi (pernyataan 3 Salah).',
    },
  ],
};
