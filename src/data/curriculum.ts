import type {
  BadgeDefinition,
  Chapter,
  ChapterDetail,
  ChapterTarget,
  QuizQuestion,
  TopicInfo,
} from '../types';
import { chapterQuestionsBank } from './chapterQuestions';
import {
  tkadP1Questions,
  tkadP2Questions,
  tkadP3Questions,
  tkadProvQuestions,
} from './examPackages';

export const masterChapters: Chapter[] = [
  { id: 1, title: 'Bentuk dan Fungsi Pancaindera', page: '4 - 11', est: '25 Menit' },
  { id: 2, title: 'Daur Hidup Hewan', page: '12 - 15', est: '15 Menit' },
  { id: 3, title: 'Bagian Tubuh Hewan & Manfaat SDA', page: '16 - 17', est: '15 Menit' },
  { id: 4, title: 'Pelestarian Sumber Daya Alam', page: '18 - 25', est: '20 Menit' },
  { id: 5, title: 'Proses Perubahan Wujud Zat', page: '26 - 29', est: '20 Menit' },
  { id: 6, title: 'Energi dan Perubahannya', page: '30 - 36', est: '20 Menit' },
  { id: 7, title: 'Jenis Gaya dan Pengaruhnya terhadap Benda', page: '37 - 44', est: '20 Menit' },
  { id: 8, title: 'Alat Gerak dan Fungsinya', page: '45 - 47', est: '15 Menit' },
  { id: 9, title: 'Sistem Sendi', page: '48 - 50', est: '15 Menit' },
  { id: 10, title: 'Sistem Otot', page: '51 - 53', est: '15 Menit' },
  { id: 11, title: 'Sistem Pernapasan Manusia', page: '53 - 57', est: '20 Menit' },
  { id: 12, title: 'Sistem Pencernaan pada Manusia', page: '58 - 62', est: '20 Menit' },
  { id: 13, title: 'Peredaran Darah pada Manusia', page: '62 - 67', est: '25 Menit' },
  { id: 14, title: 'Kesehatan Organ Tubuh', page: '68 - 80', est: '25 Menit' },
  { id: 15, title: 'Rantai Makanan', page: '81 - 83', est: '15 Menit' },
  { id: 16, title: 'Simbiosis', page: '83 - 87', est: '20 Menit' },
  { id: 17, title: 'Adaptasi Makhluk Hidup', page: '88 - 100', est: '25 Menit' },
  { id: 18, title: 'Pelestarian Lingkungan & Ekosistem', page: '100 - 107', est: '20 Menit' },
  { id: 19, title: 'Sifat Cahaya', page: '108 - 112', est: '20 Menit' },
  { id: 20, title: 'Percobaan Bunyi', page: '112 - 116', est: '15 Menit' },
  { id: 21, title: 'Penghematan Energi & Energi Alternatif', page: '117 - 121', est: '20 Menit' },
  { id: 22, title: 'Planet dalam Tata Surya', page: '122 - 129', est: '25 Menit' },
  { id: 23, title: 'Gerakan Bumi dan Bulan', page: '129 - 133', est: '20 Menit' },
  { id: 24, title: 'Gerhana Matahari dan Bulan', page: '133 - 136', est: '15 Menit' },
];

export const topicsInfo: Record<number, TopicInfo> = {
  1: {
    ytId: 'PrH5Uwy6IDc',
    desc: 'Panca indera adalah lima alat tubuh yang menerima rangsangan dari lingkungan sekitar: mata (penglihatan), telinga (pendengaran & keseimbangan), hidung (penciuman), lidah (pengecap), dan kulit (peraba).',
    tips: 'Kenali bagian dan gangguan tiap indera! Misalnya, gendang telinga bergetar saat menerima gelombang suara, saluran setengah lingkaran menjaga keseimbangan, dan retina menangkap bayangan di mata.',
  },
  2: {
    ytId: 'P7Q9qst71Fc',
    desc: 'Daur hidup hewan adalah tahapan perubahan bentuk dan fungsi tubuh hewan sejak menetas atau lahir hingga dewasa, terbagi atas hewan tanpa metamorfosis dan hewan bermetamorfosis (sempurna dan tidak sempurna).',
    tips: 'Kunci pembedanya adalah fase pupa (kepompong): kupu-kupu, nyamuk, katak, lebah, kumbang, semut, lalat, dan ngengat mengalami metamorfosis sempurna, sedangkan belalang, jangkrik, capung, kecoa, dan laron mengalami metamorfosis tidak sempurna.',
  },
  3: {
    ytId: 'SMS416WHYPc',
    desc: 'Setiap bagian tubuh hewan (mata, kaki, sayap, sirip, ekor, bulu) memiliki fungsi khusus, dan berbagai sumber daya alam tumbuhan serta hewan memberi manfaat pangan, sandang, bangunan, kerajinan, maupun obat.',
    tips: 'Teliti mencocokkan manfaat SDA! Bambu untuk bangunan/mebel/kerajinan, sapi untuk pangan/pupuk/kerajinan, sedangkan singkong untuk bioetanol (bukan biodiesel) dan lidah buaya untuk obat/kosmetik (bukan nilon).',
  },
  4: {
    ytId: 'lYznomaVWNc',
    desc: 'Pelestarian sumber daya alam menjaga agar lingkungan tetap sehat, seimbang, dan berkelanjutan melalui pengurangan limbah, pengelolaan sampah, penghijauan, pelestarian tanah-air-laut, serta konservasi in situ dan ex situ.',
    tips: 'Bedakan pelestarian IN SITU (di habitat asli: cagar alam, suaka margasatwa, taman nasional) dengan EX SITU (di luar habitat asli: kebun binatang, kebun raya, penangkaran hewan).',
  },
  5: {
    ytId: 'b2zRk9xGapo',
    desc: 'Perubahan wujud benda terjadi karena benda menerima atau melepaskan kalor (panas), meliputi mencair, membeku, menguap, mengembun, menyublim, dan mengkristal/menghablur.',
    tips: 'Mencair, Menguap, dan Menyublim MEMERLUKAN kalor. Membeku, Mengembun, dan Mengkristal MELEPASKAN kalor. Pembuatan gula merah dan membatik dengan lilin panas memanfaatkan peristiwa membeku.',
  },
  6: {
    ytId: 'nuH1lNBXLRw',
    desc: 'Energi adalah kemampuan melakukan kerja dan dapat berubah bentuk dari satu bentuk ke bentuk lain (Hukum Kekekalan Energi), seperti listrik menjadi gerak, panas, cahaya, bunyi, maupun kimia.',
    tips: 'Kelompokkan alat rumah tangga berdasarkan perubahan energinya! Blender, kipas angin, dan mesin cuci mengubah listrik menjadi gerak; setrika, solder, dan teko listrik mengubah listrik menjadi panas.',
  },
  7: {
    ytId: '-whzxEfRcmQ',
    desc: 'Gaya berupa tarikan atau dorongan (gesek, pegas, magnet, listrik statis, gravitasi, otot) dapat mengubah bentuk, arah gerak, kecepatan, membuat benda diam bergerak, atau menghentikan benda bergerak.',
    tips: 'Gaya gesek diperbesar dengan permukaan kasar/beralur seperti batikan ban dan rem, serta diperkecil dengan permukaan halus, pelumas, atau roda agar energi gerak lebih ringan.',
  },
  8: {
    ytId: 'bcLnAeYPynw',
    desc: 'Rangka adalah alat gerak pasif yang tersusun atas tulang-tulang (rangka kepala, badan, anggota gerak atas dan bawah) untuk menopang tubuh, membentuk sel darah di sumsum merah, menyimpan mineral, dan melindungi organ vital.',
    tips: 'Bedakan tulang rawan (kartilago: lentur berkolagen seperti daun telinga & ujung hidung) dengan tulang keras (osteon: kaya kalsium karbonat & kalsium fosfat seperti paha & kering).',
  },
  9: {
    ytId: 'UZzqoJF8K-k',
    desc: 'Sendi menghubungkan tulang dan memungkinkan gerakan tubuh, terdiri dari sendi mati (sinartrosis), sendi kaku (amfiartrosis), serta sendi gerak (diartrosis: engsel, pelana, peluru, putar, geser).',
    tips: 'Hafalkan letak sendi gerak: bahu & panggul (peluru: segala arah), lutut/siku/ruas jari (engsel: satu arah), leher/atlas (putar: memutar), pangkal ibu jari (pelana: dua arah), ruas tulang belakang (geser).',
  },
  10: {
    ytId: 'GfuDWkt88bc',
    desc: 'Otot adalah alat gerak aktif yang berkontraksi (memendek dan menegang) serta berelaksasi (memanjang dan mengendur) untuk menarik tulang, terdiri dari otot jantung, otot lurik, dan otot polos.',
    tips: 'Perhatikan sifat kerja otot! Antagonis bekerja berlawanan (bisep-trisep saat menekuk/meluruskan lengan), sedangkan Sinergis bekerja searah saling mendukung (otot antartulang rusuk saat bernapas).',
  },
  11: {
    ytId: 'AKW3Zen8DD4',
    desc: 'Sistem pernapasan menghirup oksigen (O2) untuk pembakaran sari makanan dalam sel guna menghasilkan energi serta mengeluarkan karbon dioksida (CO2) dan uap air (H2O) melalui saluran napas hingga alveolus.',
    tips: 'Pada percobaan botol dan balon, pipa mewakili tenggorokan & bronkus, balon mewakili paru-paru, dan membran karet mewakili diafragma: saat membran ditarik ke bawah, udara masuk dan balon mengembang.',
  },
  12: {
    ytId: '8gvvB9POcVQ',
    desc: 'Sistem pencernaan mengubah makanan berukuran besar menjadi sari-sari makanan larut melalui pencernaan mekanis dan kimiawi dari rongga mulut, kerongkongan, lambung, usus halus, usus besar, rektum, hingga anus.',
    tips: 'Ingat organ pendukung yang tidak dilewati makanan namun menyalurkan cairan ke usus dua belas jari: hati menghasilkan empedu untuk mengemulsikan lemak, dan pankreas menghasilkan Amilase, Lipase, serta Tripsin.',
  },
  13: {
    ytId: '_vMIvibgEcg',
    desc: 'Sistem peredaran darah (kardiovaskular) terdiri atas jantung empat ruang, pembuluh darah (arteri/aorta, vena, kapiler), dan darah (plasma, eritrosit, leukosit, trombosit) untuk mengedarkan O2, sari makanan, dan mengangkut sisa metabolisme.',
    tips: 'Arteri pulmonalis adalah satu-satunya arteri yang membawa darah kaya CO2 menuju paru-paru, sedangkan vena pulmonalis membawa darah kaya O2 dari paru-paru ke serambi kiri jantung.',
  },
  14: {
    ytId: '3HRDOa8jomA',
    desc: 'Kesehatan sistem gerak, pernapasan, pencernaan, dan peredaran darah perlu dijaga dengan gizi seimbang, minum air minimal 8 gelas sehari, olahraga rutin, posisi duduk benar, istirahat cukup, serta imunisasi lengkap.',
    tips: 'Kenali gejala khas gangguan: pusing, lelah, napas pendek, kuku pucat = Anemia (cegah dengan zat besi & B12); nyeri dada kiri menjalar ke lengan/leher & keringat dingin = Jantung Koroner.',
  },
  15: {
    ytId: 'Ibv6duDhWeU',
    desc: 'Rantai makanan adalah peristiwa makan dan dimakan antarmakhluk hidup dengan urutan tertentu yang melibatkan produsen (tumbuhan/fitoplankton/lumut), konsumen tingkat I–IV hingga konsumen puncak, dan dekomposer/pengurai.',
    tips: 'Jika suatu populasi baru datang dan bersaing memakan sumber makanan yang sama (kompetisi), hewan pesaing yang kalah bisa kelaparan sementara pemangsa tingkat atasnya dapat ikut terpengaruh.',
  },
  16: {
    ytId: '-oL3m-BkMC4',
    desc: 'Simbiosis adalah hubungan khas antara dua makhluk hidup yang hidup berdampingan, dibedakan menjadi empat jenis: Mutualisme (+/+), Parasitisme (+/-), Komensalisme (+/0), dan Amensalisme (-/0).',
    tips: 'Pada simbiosis Amensalisme (misalnya gulma & padi, jamur penisilin & bakteri kudis, brokoli & kembang kol, pohon pinus & tumbuhan lain), satu pihak dirugikan karena senyawa alelopati/residu sementara pihak lain tidak untung maupun rugi.',
  },
  17: {
    ytId: 'nB7HNBsJNFc',
    desc: 'Adaptasi adalah proses penyesuaian diri makhluk hidup terhadap lingkungannya agar bertahan hidup, meliputi adaptasi morfologi (bentuk tubuh), fisiologi (fungsi organ/enzim), dan tingkah laku.',
    tips: 'Bedakan ciri adaptasi tumbuhan lingkungan: Hidrofit (air: teratai, eceng gondok), Xerofit (kering: kaktus, kurma, lidah buaya), Higrofit (lembap: keladi, kantong semar, venus flytrap), dan Halofit (asin: bakau/mangrove).',
  },
  18: {
    ytId: 'HoiWcywfRHg',
    desc: 'Pelestarian lingkungan dan ekosistem mencegah kerusakan akibat penebangan hutan, pencemaran air, limbah industri, bahan bakar fosil, dan tambang liar melalui reklamasi, ekowisata, kompos, daur ulang, serta rehabilitasi pesisir.',
    tips: 'Pilih solusi yang tepat sesuai kasus: lahan bekas tambang diatasi dengan reklamasi & ekowisata; pantai abrasi dengan bakau, terumbu karang, dan pemecah ombak; sungai tercemar dengan kelola limbah rumah tangga & perangkap sampah.',
  },
  19: {
    ytId: 'sIEIxvbqxHM',
    desc: 'Cahaya dari sumber cahaya (matahari, lampu, senter, api) memiliki lima sifat utama: merambat lurus, menembus benda bening, dapat dipantulkan (refleksi), dapat diuraikan (dispersi), dan dapat dibiaskan (refraksi).',
    tips: 'Pada peristiwa sedotan atau pensil terlihat patah di dalam gelas air, bekerja tiga sifat cahaya sekaligus: merambat lurus, menembus benda bening (gelas kaca), dan dibiaskan karena perbedaan kerapatan udara-air.',
  },
  20: {
    ytId: 'zTehAP1I_uQ',
    desc: 'Bunyi berasal dari benda yang bergetar dan merambat memerlukan medium (padat, cair, atau gas), tidak dapat terdengar di ruang hampa udara, serta memiliki tinggi rendah nada yang dipengaruhi ukuran dan volume benda.',
    tips: 'Jangan tertukar percobaan botol berisi air! Jika DITIUP, air makin banyak = ruang udara makin sedikit = nada makin TINGGI. Jika DIPUKUL, botol berisi air paling sedikit = getaran lebih cepat = nada makin TINGGI.',
  },
  21: {
    ytId: 'icW71M07P30',
    desc: 'Energi alternatif terbarukan ramah lingkungan (surya, angin/aerogenerator, panas bumi/geothermal, ombak-pasang surut, air, nuklir, dan biomassa) mengurangi ketergantungan energi fosil dan memitigasi perubahan iklim.',
    tips: 'Sesuaikan pembangkit dengan potensi wilayah pada infografis! Wilayah dengan sungai deras sepanjang tahun namun terhalang pegunungan paling tepat memakai tenaga air (PLTA/mikrohidro), bukan panel surya.',
  },
  22: {
    ytId: 'wAr5DARC6rc',
    desc: 'Tata surya berpusat pada Matahari dan terdiri atas delapan planet (Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus), satelit, komet, dan asteroid yang dikelompokkan berdasarkan orbit dan penyusunnya.',
    tips: 'Bedakan tiga pengelompokan planet: Inferior (di dalam orbit Bumi: Merkurius, Venus) vs Superior (di luar orbit Bumi); Terestrial (batuan) vs Jovian (gas/cairan/es); Planet Dalam vs Planet Luar (dipisahkan sabuk asteroid antara Mars dan Jupiter).',
  },
  23: {
    ytId: '4VeDjYu87SQ',
    desc: 'Bumi berotasi pada porosnya dari barat ke timur (24 jam) dan berevolusi mengelilingi Matahari (365¼ hari; tahun kabisat 366 hari), sementara Bulan berotasi dan berevolusi selama 29,5 hari sehingga wajahnya selalu tampak sama.',
    tips: 'Hati-hati pada poster kelompok! Perbedaan waktu (WIB/WITA/WIT) dan pergantian siang-malam adalah dampak ROTASI Bumi, sedangkan perbedaan LAMANYA siang dan malam serta pergantian musim adalah dampak REVOLUSI Bumi.',
  },
  24: {
    ytId: '9awMyKdSnko',
    desc: 'Gerhana terjadi saat posisi Matahari, Bumi, dan Bulan berada pada satu garis lurus sehingga cahaya Matahari terhalang dan membentuk bayangan inti (umbra) serta bayangan samar (penumbra).',
    tips: 'Gerhana Matahari terjadi siang hari saat fase Bulan baru (Matahari–Bulan–Bumi: total, sebagian, cincin). Gerhana Bulan terjadi malam hari saat fase Bulan purnama (Matahari–Bumi–Bulan: total, sebagian, penumbra).',
  },
};

export const chapterDetailedContent: Record<number, ChapterDetail> = {
  1: {
    subtitle: 'Bab I · Panca Indera',
    concept: 'Bentuk, Fungsi, dan Gangguan Panca Indera',
    points: [
      'Mata menangkap cahaya lalu mengubahnya menjadi impuls saraf ke otak melalui bagian kornea, iris, pupil, lensa mata, retina (sel batang & sel kerucut), bintik kuning (makula), bintik buta, dan saraf optik.',
      'Telinga berperan untuk pendengaran dan keseimbangan tubuh: terdiri dari telinga luar (daun & saluran telinga berserumen), telinga tengah (gendang telinga, tulang martil-landasan-sanggurdi), dan telinga dalam (koklea, saluran setengah lingkaran, saluran Eustachius, saraf pendengaran).',
      'Hidung mendeteksi molekul bau di udara menggunakan reseptor olfaktori dan saraf olfaktori; gangguannya berupa anosmia dan alergi.',
      'Lidah mengecap 5 rasa (manis, asam, asin, pahit, umami/gurih) melalui papila lidah dan saraf pengecap; gangguannya berupa ageusia (hilang rasa) dan disgeusia (perubahan rasa).',
      'Kulit menerima rangsangan tekanan, suhu, sentuhan, dan nyeri melalui reseptor sentuhan serta lapisan epidermis dan dermis.',
    ],
    images: [
      { src: '/assets/materi/bab01_mata.png', caption: 'Penampang dan bagian-bagian indera penglihatan (mata).' },
      { src: '/assets/materi/bab01_telinga.png', caption: 'Tiga bagian utama indera pendengaran: telinga luar, tengah, dan dalam.' },
      { src: '/assets/materi/bab01_hidung.png', caption: 'Bagian-bagian indera penciuman (hidung).' },
      { src: '/assets/materi/bab01_lidah.png', caption: 'Bagian papila dan area kepekaan rasa pada lidah.' },
      { src: '/assets/materi/bab01_kulit.png', caption: 'Struktur lapisan epidermis, dermis, reseptor, dan kelenjar pada kulit.' },
    ],
    sections: [
      {
        title: '1. Bagian-Bagian Mata (12 Komponen) & Gangguannya',
        items: [
          'Kornea: selaput bening di depan mata yang membiaskan (menerima/membelokkan) cahaya pertama kali.',
          'Aqueous Humor: cairan di ruang depan mata untuk menjaga tekanan bola mata dan memberi nutrisi.',
          'Iris: bagian berwarna yang mengatur besar kecilnya pupil (banyak sedikitnya cahaya masuk).',
          'Pupil: lubang hitam di tengah iris sebagai jalan masuk cahaya.',
          'Lensa Mata: lensa cembung di belakang pupil yang memfokuskan cahaya ke retina.',
          'Vitreous Humor: cairan bening seperti gel di ruang belakang mata untuk menjaga bentuk bola mata.',
          'Retina: lapisan peka cahaya berisi sel batang (hitam-putih) dan sel kerucut (warna) untuk menangkap bayangan.',
          'Koroid: lapisan tengah kaya pembuluh darah dan pigmen untuk menyuplai nutrisi, menyerap cahaya berlebih, dan mengatur suhu mata.',
          'Bintik Buta (titik fisiologis): area kecil tempat serabut saraf optik dan pembuluh darah keluar dari bola mata ke otak.',
          'Bintik Kuning (Makula): bagian tengah retina paling peka cahaya untuk penglihatan tajam, jelas, dan detail.',
          'Sklera: lapisan putih keras di luar bola mata untuk melindungi mata.',
          'Saraf Optik: membawa impuls penglihatan menuju otak.',
          'Gangguan mata: Miopi (rabun jauh, bayangan di depan retina -> lensa cekung/negatif), Hipermetropi (rabun dekat, bayangan di belakang retina -> lensa cembung/positif), Presbiopi (rabun tua -> lensa rangkap), Astigmatisme (kelengkungan kornea/lensa tidak sempurna -> lensa silindris), Buta Warna (kelainan sel kerucut retina), Katarak (lensa keruh), dan Glaukoma (tekanan bola mata meningkat merusak saraf optik).',
        ],
      },
      {
        title: '2. Bagian-Bagian Telinga & Gangguannya',
        items: [
          'Telinga Luar: Daun telinga/aurikula/pinna (mengumpulkan gelombang suara) dan saluran telinga/meatus auditorius eksternus (menyalurkan suara dan menghasilkan serumen untuk melindungi dari debu/kuman).',
          'Telinga Tengah: Gendang telinga/membran timpani (bergetar menerima gelombang suara) dan tiga tulang pendengaran/osikula (martil/maleus, landasan/inkus, sanggurdi/stapes untuk memperkuat dan meneruskan getaran).',
          'Telinga Dalam: Koklea/rumah siput (sel rambut mengubah getaran mekanik menjadi sinyal listrik), saluran setengah lingkaran/kanalis semisirkularis (mendeteksi gerakan kepala & menjaga keseimbangan), saluran Eustachius (menyeimbangkan tekanan udara), dan saraf pendengaran.',
          'Gangguan telinga luar: Otitis Eksterna (Swimmer’s Ear), Penumpukan Serumen, dan Perikondritis.',
          'Gangguan telinga tengah: Otitis Media, Gendang Telinga Pecah (Perforasi), Otosklerosis (kekakuan tulang osikel), dan Kolesteatoma.',
          'Gangguan telinga dalam: Tinnitus (berdenging), Penyakit Meniere (vertigo, telinga penuh, tinnitus), Labirinitis, serta Gangguan Pendengaran/Tuli (konduktif, sensorineural, dan campuran).',
        ],
      },
      {
        title: '3. Indera Penciuman, Pengecap, dan Peraba',
        items: [
          'Hidung: reseptor olfaktori mendeteksi bau zat kimia di udara dan saraf olfaktori mengirim sinyal ke otak; gangguan berupa anosmia dan alergi.',
          'Lidah: mengecap rasa manis, asam, asin, pahit, dan umami (gurih) melalui papila lidah dan saraf pengecap; gangguan berupa ageusia (hilang rasa) dan disgeusia (perubahan rasa).',
          'Kulit: memiliki reseptor sentuhan serta lapisan epidermis dan dermis pelindung tubuh untuk merasakan tekanan, suhu, sentuhan, dan rasa sakit; gangguan berupa luka bakar, kerusakan saraf, dan gangguan sensasi.',
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Bagian Telinga)',
        question:
          'Salah satu bagian telinga berfungsi menerima gelombang suara. Ketika gelombang suara mencapai bagian ini, ia akan bergetar dan menggerakkan tulang pendengaran. Bagian yang dimaksud ditunjukkan nomor .... (A. 1, B. 2, C. 3, D. 4)',
        image: '/assets/materi/bab01_soal_telinga.png',
        answer: 'A. (1)',
        explanation: 'Bagian nomor (1) adalah gendang telinga (membran timpani) yang bergetar saat menerima gelombang suara untuk menggerakkan tulang pendengaran.',
      },
      {
        title: 'Contoh Soal 2 (Kartu Mata Fahila)',
        question:
          'Fahila membuat kartu bagian mata (T, U, V). Tentukan tanggapan Kayla yang benar (jawaban benar lebih dari satu):\n[ ] Fungsi T seharusnya menangkap bayangan benda yang dilihat\n[ ] Fungsi U seharusnya meneruskan rangsang ke otak\n[ ] Fungsi V seharusnya mengatur banyak sedikit cahaya masuk ke mata',
        image: '/assets/materi/bab01_soal_mata.png',
        answer: 'Pernyataan 1 dan 2',
        explanation:
          'T adalah retina (menangkap bayangan benda yang dilihat), U adalah saraf optik (meneruskan rangsang ke otak), sedangkan V adalah lensa mata yang fungsinya pada kartu sudah benar yaitu memfokuskan cahaya ke retina (pengatur cahaya adalah iris/pupil).',
      },
    ],
    caseStudy: 'Ketika belajar terlalu dekat dalam pencahayaan redup, otot siliaris lensa mata bekerja keras memfokuskan bayangan sehingga mata cepat lelah dan berisiko memicu miopi.',
    misconception: 'Saluran setengah lingkaran di telinga dalam berfungsi menjaga keseimbangan tubuh, bukan untuk menangkap getaran bunyi seperti koklea.',
  },
  2: {
    subtitle: 'Bab II · Siklus Hidup Makhluk Hidup dan Upaya Pelestariannya',
    concept: 'Daur Hidup Hewan (Tanpa & Melalui Metamorfosis)',
    points: [
      'Daur hidup hewan tanpa metamorfosis tidak mengalami perubahan bentuk tubuh yang mencolok (contoh: kucing, ayam, kerbau, sapi, burung).',
      'Metamorfosis sempurna ditandai perbedaan bentuk tubuh yang mencolok antara hewan muda dan induknya serta melewati fase kepompong (pupa): Telur -> Larva -> Pupa -> Dewasa (contoh: kupu-kupu, nyamuk, katak, lebah, kumbang, semut, lalat, ngengat).',
      'Metamorfosis tidak sempurna memiliki kemiripan bentuk antara nimfa dan dewasa tanpa melewati fase pupa: Telur -> Nimfa -> Dewasa (contoh: belalang, jangkrik, capung, kecoa/lipas, laron/rayap).',
    ],
    images: [
      { src: '/assets/materi/bab02_met_kupu.png', caption: 'Daur hidup kupu-kupu (metamorfosis sempurna melalui fase ulat dan kepompong).' },
      { src: '/assets/materi/bab02_met_belalang.png', caption: 'Daur hidup belalang (metamorfosis tidak sempurna melalui fase nimfa tanpa pupa).' },
    ],
    tables: [
      {
        title: 'Contoh Hewan Bermetamorfosis & Jenisnya',
        headers: ['No', 'Hewan', 'Tahapan Daur Hidup', 'Jenis Metamorfosis'],
        rows: [
          ['1', 'Kupu-kupu', 'Telur -> Ulat (Larva) -> Kepompong (Pupa) -> Kupu-kupu dewasa', 'Sempurna'],
          ['2', 'Nyamuk', 'Telur -> Jentik (Larva) -> Pupa -> Nyamuk dewasa', 'Sempurna'],
          ['3', 'Katak', 'Telur -> Berudu -> Berudu 2 kaki -> Berudu 4 kaki -> Katak muda -> Katak dewasa', 'Sempurna'],
          ['4', 'Lebah', 'Telur -> Larva -> Pupa -> Lebah dewasa', 'Sempurna'],
          ['5', 'Kumbang', 'Telur -> Larva -> Pupa -> Kumbang dewasa', 'Sempurna'],
          ['6', 'Semut', 'Telur -> Larva -> Pupa -> Semut dewasa', 'Sempurna'],
          ['7', 'Belalang', 'Telur -> Nimfa -> Belalang dewasa', 'Tidak Sempurna'],
          ['8', 'Jangkrik', 'Telur -> Nimfa -> Jangkrik dewasa', 'Tidak Sempurna'],
          ['9', 'Capung', 'Telur -> Nimfa -> Capung dewasa', 'Tidak Sempurna'],
          ['10', 'Kecoak / Lipas', 'Telur -> Nimfa -> Kecoa dewasa', 'Tidak Sempurna'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Teka-Teki Silang Metamorfosis Sempurna)',
        question:
          'Isian TTS hewan yang memiliki kesamaan tahapan daur hidup dengan kupu-kupu (1 menurun: imago membawa penyakit; 2 mendatar: tahapan daur hidupnya merusak pohon kelapa; 3 mendatar: salah satu tahap daur hidup berada di air). Pilihan tepat adalah .... (A. 1 lebah, 2 ngengat, 3 capung | B. 1 rayap, 2 klabang, 3 biawak | C. 1 rayap, 2 kumbang, 3 nyamuk | D. 1 lalat, 2 kumbang, 3 nyamuk)',
        image: '/assets/materi/bab02_soal_tts.png',
        answer: 'D. 1 lalat, 2 kumbang, 3 nyamuk',
        explanation: 'Lalat membawa penyakit, kumbang kelapa merusak pucuk kelapa saat fase larva/dewasa, dan larva (jentik) nyamuk hidup di air; ketiganya mengalami metamorfosis sempurna seperti kupu-kupu.',
      },
      {
        title: 'Contoh Soal 2 (Klasifikasi Metamorfosis 4 Hewan)',
        question:
          'Perhatikan hewan (1) ngengat, (2) lalat, (3) lebah, dan (4) laron. Tentukan Benar/Salah:\n1. Hewan nomor (1) dan (2) mengalami metamorfosis sempurna\n2. Tahap pupa dialami hewan nomor (1) dan (3)\n3. Metamorfosis tidak sempurna dialami hewan nomor (3) dan (4)',
        image: '/assets/materi/bab02_soal_hewan4.png',
        answer: 'Benar - Benar - Salah',
        explanation: 'Hewan (1) ngengat, (2) lalat, dan (3) lebah mengalami metamorfosis sempurna (melewati pupa), sedangkan hewan (4) laron mengalami metamorfosis tidak sempurna.',
      },
    ],
    caseStudy: 'Memberantas jentik nyamuk dengan menutup tempat penampungan air memutus fase larva dalam metamorfosis sempurna nyamuk sebelum menjadi nyamuk dewasa.',
    misconception: 'Capung memang bertelur di air dan memiliki nimfa air, tetapi TIDAK memiliki fase kepompong (pupa), sehingga termasuk metamorfosis tidak sempurna.',
  },
  3: {
    subtitle: 'Bab II (Bagian B) · Siklus Hidup & Manfaat Sumber Daya Alam',
    concept: 'Bagian Tubuh Hewan dan Manfaat Sumber Daya Alam',
    points: [
      'Bagian tubuh hewan memiliki fungsi khusus menunjang kelangsungan hidup: mata untuk melihat, kaki untuk bergerak/berjalan, sayap untuk terbang, sirip untuk berenang, ekor sebagai alat keseimbangan, dan bulu sebagai penutup tubuh.',
      'Sumber daya alam hayati (tumbuhan dan hewan) dimanfaatkan sebagai bahan pangan, bahan sandang, bahan bangunan, mebel, kerajinan, bahan baku industri, bumbu masak, obat-obatan, pupuk, dan energi terbarukan.',
      'Ketepatan memasangkan contoh SDA dengan manfaatnya: bambu (bangunan, mebel, kerajinan), sapi dan kambing (pangan, bahan baku industri/kerajinan, pupuk/sandang kulit), lidah buaya (obat dan kosmetik, bukan nilon), singkong (pangan dan bioetanol, bukan biodiesel).',
    ],
    sections: [
      {
        title: '1. Bagian Tubuh Hewan dan Fungsinya',
        items: [
          'Mata: untuk melihat keadaan sekitar dan mencari makanan.',
          'Kaki: untuk bergerak, berjalan, berlari, atau melompat.',
          'Sayap: untuk terbang.',
          'Sirip: untuk berenang dan mengatur keseimbangan di dalam air.',
          'Ekor: sebagai alat keseimbangan tubuh saat bergerak.',
          'Bulu: sebagai penutup dan pelindung tubuh.',
        ],
      },
      {
        title: '2. Pengelompokan Manfaat Sumber Daya Alam',
        items: [
          'Bambu: bahan bangunan, mebel, dan kerajinan.',
          'Lidah buaya: bahan obat dan kosmetik (bukan bahan nilon).',
          'Sapi: bahan pangan (daging/susu), pupuk organik, dan kerajinan (kulit).',
          'Singkong: bahan pangan serta bahan baku bioetanol (bukan biodiesel).',
          'Kelapa: bahan baku minyak kelapa dan pembuatan sampo (bukan bahan sandang).',
          'Jahe: bahan obat-obatan dan bumbu masak (bukan bahan kerajinan).',
          'Kambing: sumber bahan pangan (daging/susu), bahan baku industri, dan bahan sandang (kulit/wol).',
          'Ayam: sumber bahan pangan (daging/telur) dan kerajinan bulu (bukan bahan sandang).',
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Pasangan SDA dan Manfaatnya)',
        question:
          'Perhatikan empat gambar SDA: (I) Bambu (bangunan, mebel, kerajinan), (II) Lidah buaya (obat, kosmetik, nilon), (III) Sapi (pangan, pupuk, kerajinan), dan (IV) Singkong (pangan, sandang, biodiesel). Pasangan yang tepat ditunjukkan nomor .... (A. I dan II | B. I dan III | C. II dan III | D. II dan IV)',
        image: '/assets/materi/bab03_soal_sda.png',
        answer: 'B. I dan III',
        explanation: 'Gambar (I) bambu dan (III) sapi sesuai dengan manfaatnya. Pada (II) lidah buaya bukan bahan nilon, dan pada (IV) singkong bahan baku bioetanol, bukan biodiesel.',
      },
      {
        title: 'Contoh Soal 2 (Tabel SDA dan Manfaatnya)',
        question:
          'Perhatikan pasangan SDA berikut:\n1. Kelapa -> minyak kelapa, sampo, dan bahan sandang\n2. Jahe -> obat-obatan, bumbu masak, dan bahan kerajinan\n3. Kambing -> bahan pangan, bahan baku industri, dan bahan sandang\n4. Ayam -> bahan pangan, bahan baku kerajinan, dan bahan sandang\nPasangan yang tepat ditunjukkan nomor .... (A. 1 | B. 2 | C. 3 | D. 4)',
        answer: 'C. 3',
        explanation: 'Kambing tepat sebagai sumber pangan, bahan baku industri, dan bahan sandang (kulit/bulu). Kelapa bukan bahan sandang, jahe bukan bahan kerajinan, dan ayam bukan bahan sandang.',
      },
    ],
    caseStudy: 'Peternakan sapi dan kambing terpadu menghasilkan daging serta susu sebagai pangan, kulit untuk kerajinan maupun sandang, serta kotoran untuk pupuk dan biogas.',
    misconception: 'Singkong dan umbi-umbian diolah menjadi BIOETANOL (pengganti bensin), sedangkan BIODIESEL berasal dari minyak nabati seperti biji jarak, kelapa, atau kelapa sawit.',
  },
  4: {
    subtitle: 'Bab III · Pelestarian Sumber Daya Alam',
    concept: 'Upaya Pelestarian Alam & Dampak Kerusakan Lingkungan',
    points: [
      'Pelestarian lingkungan bertujuan menjaga keseimbangan ekosistem dan keanekaragaman hayati, mengurangi risiko banjir/longsor/abrasi, menjaga kualitas udara-air-tanah, serta mempertahankan ketersediaan SDA bagi generasi mendatang.',
      'Upaya pelestarian meliputi mengurangi limbah, memilah & mendaur ulang sampah, penghijauan (reboisasi, tebang pilih dan tebang tanam, cegah illegal logging), menghemat SDA, menjaga tanah & air (terasering, sumur resapan, rotasi tanaman), serta melindungi pantai (menanam bakau/mangrove, terumbu karang).',
      'Konservasi keanekaragaman hayati dibagi menjadi In situ (di habitat asli: cagar alam, suaka margasatwa, taman nasional) dan Ex situ (di luar habitat asli: kebun binatang, kebun raya, penangkaran hewan).',
      'Aktivitas manusia yang merusak ekosistem antara lain penebangan/pembakaran hutan, pupuk & pestisida kimia berlebih, perburuan liar, pencemaran air (bom/racun/setrum ikan), limbah pabrik, urbanisasi tak terkendali, bahan bakar fosil, dan pertambangan berlebihan.',
    ],
    tables: [
      {
        title: 'Upaya Pelestarian Sumber Daya Alam Menurut Bidang',
        headers: ['Bidang Upaya', 'Contoh Langkah Nyata'],
        rows: [
          ['Mengurangi Limbah & Kelola Sampah', 'Memakai barang daur ulang, membawa tas belanja dan botol minum pakai ulang, memilah sampah organik-anorganik, mendaur ulang plastik & kertas.'],
          ['Penghijauan Hutan', 'Menanam pohon di rumah/sekolah, reboisasi hutan gundul, tebang pilih dan tebang tanam, melarang illegal logging, mencegah karhutla.'],
          ['Menghemat SDA', 'Menghemat air dan listrik, memakai sepeda/transportasi umum, memakai energi terbarukan (matahari, angin, air), tidak mengeksploitasi SDA berlebihan.'],
          ['Menjaga Tanah & Air', 'Membuat terasering/sengkedan di lahan miring, menjaga resapan air & sumur resapan, rotasi tanaman, tidak membuang limbah ke sungai.'],
          ['Melindungi Pantai & Laut', 'Menanam mangrove/bakau pencegah abrasi, melindungi terumbu karang, melarang bom/racun/setrum ikan, tidak membuang sampah ke laut.'],
          ['Konservasi Hayati', 'In situ (cagar alam, suaka margasatwa, taman nasional) dan Ex situ (kebun binatang, kebun raya, penangkaran hewan).'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Penanganan Sampah Kawasan Wisata Pantai)',
        question:
          'Upaya menangani sampah plastik dan kaleng di wisata pantai:\nI. menimbun sampah kaleng ke dalam tanah\nII. menyediakan bak sampah berdasarkan jenisnya\nIII. membakar sampah plastik yang menumpuk\nIV. memanfaatkan sampah plastik dan kaleng menjadi kerajinan\nV. mengumpulkan dan membawa sampah ke unit pengelola sampah\nUpaya yang tepat ditunjukkan nomor .... (A. I dan II | B. I dan III | C. II, III, dan V | D. II, IV, dan V)',
        answer: 'D. II, IV, dan V',
        explanation: 'Menimbun kaleng mencemari tanah dan membakar plastik menimbulkan polusi asap beracun, sehingga langkah tepat adalah memilah tempat sampah (II), mendaur ulang jadi kerajinan (IV), dan menyalurkan ke unit pengelola sampah (V).',
      },
      {
        title: 'Contoh Soal 2 (Mencegah Sungai Meluap)',
        question:
          'Warga mengeluhkan sungai meluap setiap tahun karena aliran terhambat. Pilih pernyataan benar untuk mencegahnya dari keluarga (lebih dari satu):\n[ ] Membuang sampah pada tempatnya\n[ ] Membuat sumur resapan air\n[ ] Membersihkan sungai dari sampah',
        image: '/assets/materi/bab04_soal_banjir.png',
        answer: 'Pernyataan (1) dan (3)',
        explanation: 'Fokus masalah pada ilustrasi adalah aliran sungai yang tersumbat sampah, sehingga solusinya membuang sampah pada tempatnya (1) dan membersihkan sungai dari sampah (3); sumur resapan berfungsi meresapkan air hujan ke tanah, bukan membersihkan sumbatan di sungai.',
      },
      {
        title: 'Contoh Soal 3 (Dampak Alih Fungsi Hutan)',
        question:
          'Dampak negatif alih fungsi hutan menjadi pemukiman elit terhadap lingkungan dari pernyataan: (1) rusaknya habitat hewan dan tumbuhan, (2) hujan asam, (3) berkurangnya keanekaragaman hayati, (4) meningkatnya emisi gas karbon, (5) hilangnya mata pencaharian warga sekitar. Jawaban tepat adalah .... (A. 1,2,3 | B. 1,3,4 | C. 3,5 | D. 4,5)',
        answer: 'B. (1), (3), dan (4)',
        explanation: 'Alih fungsi hutan merusak habitat alami (1), menurunkan keanekaragaman hayati (3), dan mengurangi penyerap karbon sehingga emisi karbon meningkat (4).',
      },
      {
        title: 'Contoh Soal 4 (Perilaku Penurun Produksi Oksigen)',
        question:
          'Berdasarkan 4 gambar perilaku manusia (I menebang pohon tanpa menanam kembali, II memburu binatang, III penyemprotan pestisida kimia berlebih, IV menanam pohon), perilaku yang menyebabkan berkurangnya produksi oksigen di udara adalah .... (A. I | B. II | C. III | D. IV)',
        image: '/assets/materi/bab04_soal_oksigen.png',
        answer: 'A. (I)',
        explanation: 'Pohon menghasilkan oksigen melalui fotosintesis, sehingga penebangan hutan secara liar tanpa menanam kembali (I) langsung menurunkan produksi oksigen di udara.',
      },
    ],
    caseStudy: 'Reboisasi dan pembuatan terasering di lahan lereng pegunungan mencegah erosi serta tanah longsor, sedangkan mangrove di pesisir menahan gelombang penyebab abrasi.',
    misconception: 'Membakar sampah plastik dan menimbun kaleng ke dalam tanah bukanlah solusi pelestarian lingkungan karena merusak kualitas udara dan kesuburan tanah.',
  },
  5: {
    subtitle: 'Bab IV · Proses Perubahan Wujud Zat',
    concept: 'Menerima dan Melepaskan Kalor dalam Perubahan Wujud',
    points: [
      'Perubahan wujud benda terjadi ketika suatu benda menerima (menyerap) atau melepaskan kalor (panas).',
      'Menerima kalor: Mencair (Padat -> Cair), Menguap (Cair -> Gas), dan Menyublim (Padat -> Gas).',
      'Melepaskan kalor: Membeku (Cair -> Padat), Mengembun (Gas -> Cair), dan Mengkristal/Menghablur (Gas -> Padat).',
      'Contoh nyata di sekitar kita: lilin cair atau adonan gula merah yang mengeras saat dingin (membeku), kamper yang mengecil (menyublim), titik air di luar gelas es (mengembun), dan bunga es/jelaga/belerang kawah (mengkristal).',
    ],
    images: [
      { src: '/assets/materi/bab05_diagram_wujud.png', caption: 'Diagram enam perubahan wujud benda yang memerlukan dan melepaskan kalor.' },
    ],
    tables: [
      {
        title: 'Enam Jenis Perubahan Wujud Zat dan Contohnya',
        headers: ['Perubahan Wujud', 'Arah Wujud & Kalor', 'Contoh Peristiwa Sehari-hari'],
        rows: [
          ['Mencair', 'Padat -> Cair (Memerlukan kalor)', 'Es batu dibiarkan terbuka, mentega/cokelat dipanaskan, memanaskan malam/lilin membatik.'],
          ['Membeku', 'Cair -> Padat (Melepaskan kalor)', 'Air menjadi es di freezer, pembuatan gula merah/aren, tetesan lilin dingin kembali mengeras, cokelat cair didinginkan.'],
          ['Menguap', 'Cair -> Gas (Memerlukan kalor)', 'Air direbus menguap, air laut menguap, menjemur pakaian basah, menyemprotkan parfum, keringat mengering.'],
          ['Mengembun', 'Gas -> Cair (Melepaskan kalor)', 'Titik air di luar gelas berisi es, embun pagi di daun, titik air di tutup panci panas, kaca jendela basah saat udara dingin.'],
          ['Menyublim', 'Padat -> Gas (Memerlukan kalor)', 'Kamper/kapur barus mengecil di lemari, es kering (dry ice) menjadi gas, pengharum ruangan padat mengecil.'],
          ['Mengkristal / Menghablur', 'Gas -> Padat (Melepaskan kalor)', 'Kristal es (frost) di freezer sangat dingin, jelaga di dinding lampu minyak, belerang pada kawah gunung.'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Pembuatan Gula Merah)',
        question:
          'Produsen gula merah di Rembang mencetak cairan gula kental hingga menjadi gula padat. Peristiwa yang memiliki kesamaan perubahan wujud dengan kegiatan tersebut adalah .... (A. air mendidih | B. titik air di luar gelas es | C. kamper mengecil | D. tetesan lilin panas pada kain saat membatik)',
        answer: 'D. tetesan lilin panas pada lembar kain ketika membatik',
        explanation: 'Pembuatan gula merah memanfaatkan proses membeku (cair menjadi padat), sama seperti tetesan lilin batik panas yang kembali memadat saat dingin.',
      },
      {
        title: 'Contoh Soal 2 (Empat Gambar Perubahan Wujud)',
        question:
          'Perhatikan 4 gambar: (1) mentega dipanaskan, (2) baju basah dijemur, (3) titik air di luar gelas es, (4) titik air di tutup panci panas. Penjelasan yang tepat adalah .... (A. menyublim pada 1 | B. menguap pada 2: gas->cair | C. mengembun pada 3: padat->cair | D. mengembun pada 4: gas->cair)',
        image: '/assets/materi/bab05_soal_peristiwa4.png',
        answer: 'D. mengembun terjadi pada gambar (4) yaitu benda gas menjadi cair',
        explanation: 'Titik-titik air pada tutup panci (4) berasal dari uap air panas (gas) yang menyentuh tutup lebih dingin lalu berubah menjadi air (cair), disebut mengembun.',
      },
      {
        title: 'Contoh Soal 3 (Bagan 1, 2, dan 3)',
        question:
          'Pada bagan wujud zat (1: Padat->Gas, 2: Cair->Gas, 3: Cair->Padat), pilih semua pernyataan yang tepat:\n[ ] Mengecilnya kamper di kamar mandi contoh nomor 1\n[ ] Mengeringnya keringat setelah olahraga contoh nomor 2\n[ ] Melelehnya mentega di penggorengan contoh nomor 3',
        image: '/assets/materi/bab05_soal_bagan.png',
        answer: 'Pernyataan (1) dan (2)',
        explanation: 'Nomor 1 adalah menyublim (kamper mengecil) dan nomor 2 adalah menguap (keringat mengering). Nomor 3 pada bagan adalah membeku (cair->padat), sedangkan mentega meleleh adalah mencair.',
      },
    ],
    caseStudy: 'Keringat di permukaan kulit tubuh menyerap panas tubuh lalu menguap menjadi gas sehingga tubuh terasa lebih sejuk setelah berolahraga.',
    misconception: 'Titik-titik air pada bagian luar gelas berisi es bukan berasal dari air di dalam gelas yang merembes menembus kaca, melainkan dari uap air udara sekitar yang mengembun.',
  },
  6: {
    subtitle: 'Bab V · Energi dan Perubahannya',
    concept: 'Sumber Energi, Hukum Kekekalan Energi, dan Perubahan Energi',
    points: [
      'Energi adalah kemampuan benda untuk melakukan kerja, dan benda penghasil energi disebut sumber energi (energi kimia, panas/kalor, listrik, bunyi/suara, dan cahaya).',
      'Menurut Hukum Kekekalan Energi, energi tidak dapat diciptakan dan tidak dapat dimusnahkan, tetapi dapat diubah dari satu bentuk ke bentuk lainnya.',
      'Energi listrik dapat berubah menjadi gerak (motor listrik: kipas angin, bor, mixer, mesin jahit, mesin cuci, pompa air, blender), panas (setrika, solder, lem tembak, oven listrik, rice cooker, hair dryer, catokan rambut, teko listrik), cahaya (lampu pijar, termometer digital, jam digital), bunyi (speaker, headphone, radio, bel listrik, alarm, klakson), dan kimia (mengisi daya/men-charge HP atau aki).',
      'Energi kimia dalam baterai dan aki (accu) dapat berubah menjadi energi listrik untuk menyalakan senter, jam, laptop, ponsel, maupun kendaraan.',
    ],
    images: [
      { src: '/assets/materi/bab06_listrik_gerak.png', caption: 'Alat rumah tangga pengubah energi listrik menjadi energi gerak (kinetik).' },
      { src: '/assets/materi/bab06_listrik_panas.png', caption: 'Alat rumah tangga pengubah energi listrik menjadi energi panas (kalor).' },
    ],
    tables: [
      {
        title: 'Lima Macam Energi dan Sumbernya',
        headers: ['No', 'Macam Energi', 'Keterangan', 'Contoh Sumber Energi'],
        rows: [
          ['1', 'Energi Kimia', 'Energi yang timbul dari reaksi kimia', 'Batu baterai, akumulator (aki), bahan bakar, makanan'],
          ['2', 'Energi Panas / Kalor', 'Energi yang dihasilkan oleh sumber panas', 'Matahari, api, benda yang bergesekan'],
          ['3', 'Energi Listrik', 'Energi yang dimiliki oleh arus listrik', 'Generator, dinamo'],
          ['4', 'Energi Bunyi / Suara', 'Energi yang dimiliki oleh bunyi', 'Benda yang bergetar (pita suara, gitar, speaker)'],
          ['5', 'Energi Cahaya', 'Energi yang dimiliki oleh cahaya', 'Matahari, lampu yang dinyalakan'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Tebak Kartu Blender Bu Ani)',
        question:
          'Bu Ani menunjukkan gambar blender, lalu membagikan kartu bergambar kepada Andi (kipas angin), Budi (rice cooker), Candra (mesin cuci), dan Deni (setrika). Peralatan yang memiliki kesamaan perubahan energi dengan blender adalah kartu milik .... (A. Andi dan Budi | B. Andi dan Candra | C. Budi dan Deni | D. Candra dan Deni)',
        image: '/assets/materi/bab06_soal_bu_ani1.png',
        answer: 'B. Andi dan Candra',
        explanation: 'Blender mengubah energi listrik menjadi energi gerak. Kartu Andi (kipas angin) dan kartu Candra (mesin cuci) sama-sama mengubah energi listrik menjadi gerak.',
      },
      {
        title: 'Contoh Soal 2 (Tebak Kartu Setrika Bu Ani)',
        question:
          'Bu Ani menunjukkan gambar setrika listrik, lalu membagikan kartu bergambar kepada Alena (solder), Beti (mixer), Caca (teko listrik), dan Dinda (blender). Peralatan yang memiliki kesamaan perubahan energi dengan setrika adalah kartu milik .... (A. Alena dan Beti | B. Alena dan Caca | C. Beti dan Dinda | D. Caca dan Dinda)',
        image: '/assets/materi/bab06_soal_bu_ani2.png',
        answer: 'B. Alena dan Caca',
        explanation: 'Setrika mengubah energi listrik menjadi energi panas. Kartu Alena (solder) dan kartu Caca (teko pemanas listrik) sama-sama mengubah energi listrik menjadi energi panas.',
      },
    ],
    caseStudy: 'Saat baterai ponsel diisi ulang (di-charge), terjadi perubahan energi listrik menjadi energi kimia; ketika ponsel digunakan kembali, energi kimia baterai berubah menjadi listrik, cahaya layar, dan bunyi.',
    misconception: 'Jangan mengira baterai hanya menghasilkan listrik tanpa perubahan bentuk: di dalam baterai dan aki terjadi reaksi kimia yang diubah menjadi energi listrik.',
  },
  7: {
    subtitle: 'Bab VI · Jenis Gaya dan Pengaruhnya terhadap Benda',
    concept: 'Macam-Macam Gaya dan Lima Pengaruhnya pada Benda',
    points: [
      'Gaya adalah tarikan atau dorongan yang dapat memengaruhi keadaan suatu benda.',
      'Enam macam gaya: gaya gesek, gaya pegas, gaya magnet, gaya listrik statis, gaya gravitasi bumi, dan gaya otot.',
      'Gaya gesek diperbesar dengan permukaan kasar, bidang sentuh lebih luas, atau menambah beban (ban beralur, alas sepatu, rem). Gaya gesek diperkecil dengan permukaan halus, pelumas, atau memasang roda.',
      'Lima pengaruh gaya terhadap benda: mengubah bentuk benda, mengubah arah gerak benda, membuat benda diam menjadi bergerak, membuat benda bergerak menjadi diam, serta mempercepat atau memperlambat gerak benda.',
    ],
    images: [
      { src: '/assets/materi/bab07_gaya_pegas.png', caption: 'Contoh pemanfaatan gaya pegas: per, karet, ketapel, busur, trampolin, pulpen, penjepit, suspensi, kasur.' },
      { src: '/assets/materi/bab07_gaya_statis.png', caption: 'Penggaris mika yang digosokkan ke rambut menarik potongan kertas kecil akibat gaya listrik statis.' },
      { src: '/assets/materi/bab07_gaya_gravitasi.png', caption: 'Gaya gravitasi bumi menyebabkan buah jatuh ke bawah dan benda di bumi memiliki berat.' },
    ],
    sections: [
      {
        title: '1. Enam Macam Gaya dalam Kehidupan Sehari-hari',
        items: [
          'Gaya Gesek: terjadi saat dua permukaan saling bersentuhan. Makin besar gaya gesek, gerak benda makin lambat dan energi yang dibutuhkan makin besar.',
          'Gaya Pegas: timbul dari sifat elastis/lentur benda seperti per, ketapel, busur panah, trampolin, suspensi sepeda, dan pegas pulpen.',
          'Gaya Magnet: tarik-menarik atau tolak-menolak pada benda magnetis (besi/baja), contohnya bel listrik, kompas, ujung gunting, pintu kulkas, dinamo sepeda, dan speaker.',
          'Gaya Listrik Statis: penggaris mika digosokkan ke rambut mampu menarik potongan kertas kecil.',
          'Gaya Gravitasi Bumi (Tarik Bumi): membuat benda yang dilempar jatuh kembali ke bumi, benda memiliki berat, dan benda tidak melayang.',
          'Gaya Otot: dihasilkan dari kerja otot saat menendang bola, menarik timba sumur, atau bermain jungkat-jungkit.',
        ],
      },
      {
        title: '2. Lima Pengaruh Gaya terhadap Benda',
        items: [
          'Mengubah bentuk benda: meremas bola karet, membuat gerabah dari tanah liat, meremas kertas, membentuk plastisin, menggunting kertas.',
          'Mengubah arah gerak benda: memukul bola pingpong, bulu tangkis, atau tenis.',
          'Membuat benda diam menjadi bergerak: menendang bola diam, menggeser meja, melempar batu.',
          'Membuat benda bergerak menjadi diam: kiper menangkap bola dan mengerem sepeda yang melaju.',
          'Mempercepat atau memperlambat gerak benda: mendorong papan luncur lebih kuat (mempercepat) atau menarik rem sepeda ketika ada ayam menyeberang (memperlambat).',
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Permainan Pancing Ikan X, Y, Z)',
        question:
          'Ina bermain pancing ikan magnetik dengan bagian X (ujung kail), Y (tangan memegang pancing), dan Z (ikan menempel di kail). Tentukan Benar/Salah:\n1. Gaya pegas bekerja pada bagian X sehingga pancing bergerak bebas\n2. Gaya otot bekerja pada bagian Y sehingga anak dapat menggerakkan pancing\n3. Gaya magnet bekerja pada bagian Z saat ikan mainan menempel pada kail',
        image: '/assets/materi/bab07_soal_pancing.png',
        answer: 'Salah - Benar - Benar',
        explanation: 'Bagian X adalah kail bermagnet (bukan pegas), bagian Y melibatkan gaya otot tangan anak, dan bagian Z memanfaatkan gaya magnet antara ujung kail dan mulut ikan mainan.',
      },
      {
        title: 'Contoh Soal 2 (Empat Gambar Pengaruh Gaya)',
        question:
          'Tentukan penjelasan tepat dari gambar (1) menggunting kertas, (2) kiper menangkap bola, (3) rem mendadak, dan (4) menendang bola!\nA. Gambar (1) mengubah bentuk, gambar (3) mengubah kecepatan\nB. Gambar (2) mempercepat, gambar (4) mengubah bentuk\nC. Gambar (3) mengubah bentuk, gambar (4) memperlambat\nD. Gambar (2) menghentikan gerak, gambar (3) mempercepat',
        image: '/assets/materi/bab07_soal_pengaruh4.png',
        answer: 'A. Gambar (1) gaya mengubah bentuk, sedangkan gambar (3) gaya mengubah kecepatan gerak benda',
        explanation: 'Menggunting kertas (1) mengubah bentuk kertas, kiper menangkap bola (2) menghentikan gerak, rem mendadak (3) memperlambat/mengubah kecepatan gerak motor, dan menendang bola (4) menggerakkan/mengubah kecepatan dan arah bola.',
      },
    ],
    caseStudy: 'Pembuatan alur (batikan) pada ban sepeda motor memperbesar gaya gesek dengan aspal agar motor tidak tergelincir dan dapat direm dengan aman saat jalan licin.',
    misconception: 'Makin besar gaya gesek tidak selalu merugikan: pada rem kendaraan dan alas sepatu, gaya gesek sengaja diperbesar demi keselamatan.',
  },
  8: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 1)',
    concept: 'Rangka Manusia, Fungsi Tulang, dan Jenis Zat Penyusunnya',
    points: [
      'Rangka adalah susunan tulang-tulang yang bersambungan teratur sebagai alat gerak pasif.',
      'Enam fungsi rangka: memberi bentuk & menegakkan tubuh, menentukan bentuk tubuh, tempat melekatnya otot lurik, tempat pembentukan sel darah di sumsum tulang merah, penyimpanan mineral kalsium & fosfat, serta melindungi organ vital (otak, mata, jantung, paru-paru, organ pencernaan bawah & reproduksi).',
      'Rangka dibagi menjadi 3 bagian: rangka kepala (tengkorak), rangka badan (tulang leher, dada, rusuk 7 sejati + 3 palsu + 2 melayang, selangka, belikat, belakang, kemaluan, duduk, ekor), serta rangka anggota gerak atas (tangan) dan bawah (kaki).',
      'Berdasarkan zat penyusunnya, tulang terbagi atas Tulang Rawan/Kartilago (lentur, banyak kolagen, sedikit kapur: daun telinga, ujung hidung, sambungan tulang) dan Tulang Keras/Osteon (kaku, banyak kalsium karbonat & fosfat: paha, kering, tengkorak).',
    ],
    images: [
      { src: '/assets/materi/bab08_tengkorak.png', caption: 'Susunan tulang rangka kepala (tengkorak): dahi, hidung, rahang atas, rahang bawah, pipi, baji, pelipis, kepala belakang, ubun-ubun.' },
      { src: '/assets/materi/bab08_rangka_badan.png', caption: 'Rangka badan: tulang belakang (leher, punggung, pinggang, kelangkang, ekor), dada & rusuk, gelang panggul, serta gelang bahu.' },
      { src: '/assets/materi/bab08_gerak_atas.png', caption: 'Tulang anggota gerak atas: lengan atas, pengumpil, hasta, pergelangan tangan, dan jari tangan.' },
      { src: '/assets/materi/bab08_gerak_bawah.png', caption: 'Tulang anggota gerak bawah: paha, tempurung lutut, betis, kering, pergelangan kaki, telapak kaki, dan jari kaki.' },
    ],
    sections: [
      {
        title: 'Pembagian Rangka Manusia Lengkap',
        items: [
          'Rangka Kepala (Tengkorak): tulang dahi, ubun-ubun, kepala belakang, pelipis, baji, pipi, hidung, rahang atas, dan rahang bawah.',
          'Rangka Badan: tulang leher (7 ruas), punggung (12 ruas), pinggang (5 ruas), kelangkang (5 ruas), ekor (4 ruas); tulang dada (hulu, badan, taju pedang); tulang rusuk (7 pasang sejati, 3 pasang palsu, 2 pasang melayang); tulang selangka, belikat, usus, duduk, dan kemaluan.',
          'Anggota Gerak Atas: tulang lengan atas, pengumpil (sejajar ibu jari), hasta (sejajar kelingking), pergelangan tangan, dan jari tangan.',
          'Anggota Gerak Bawah: tulang paha, tempurung lutut, tulang kering (bagian depan lebih tebal), tulang betis (bagian belakang lebih ramping), pergelangan kaki, telapak kaki, dan jari kaki.',
        ],
      },
    ],
    caseStudy: 'Tulang dada dan 12 pasang tulang rusuk membentuk rongga pelindung yang kuat bagi organ jantung dan paru-paru dari benturan luar.',
    misconception: 'Sel darah merah, sel darah putih, dan keping darah tidak dibuat di jantung, melainkan dibentuk di bagian sumsum tulang merah di dalam tulang.',
  },
  9: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 2)',
    concept: 'Sendi Mati, Sendi Kaku, dan Lima Jenis Sendi Gerak',
    points: [
      'Sendi menghubungkan tulang satu dengan tulang lainnya dan membantu tubuh bergerak.',
      'Tiga kelompok sendi: Sendi Mati (sinartrosis, tidak dapat digerakkan: antartulang tengkorak), Sendi Kaku (amfiartrosis, gerak terbatas: ruas tulang belakang dan rusuk-dada), dan Sendi Gerak (diartrosis, bergerak leluasa).',
      'Lima jenis sendi gerak: Sendi Engsel (1 arah: siku, lutut, ruas jari), Sendi Pelana (2 arah: pangkal ibu jari-telapak tangan), Sendi Peluru (segala arah: bahu-lengan atas, paha-panggul), Sendi Putar (memutar poros: tulang atlas leher-tengkorak, hasta-pengumpil), dan Sendi Geser (menggeser: ruas tulang belakang).',
    ],
    tables: [
      {
        title: 'Lima Jenis Sendi Gerak (Diartrosis)',
        headers: ['No', 'Nama Sendi', 'Pengertian Arah Gerak', 'Contoh Letak'],
        rows: [
          ['1', 'Sendi Engsel', 'Bergerak ke satu arah seperti engsel pintu dan jendela', 'Siku, lutut, ruas jari tangan dan kaki'],
          ['2', 'Sendi Pelana', 'Bergerak ke dua arah', 'Antara tulang telapak tangan dan pangkal ibu jari'],
          ['3', 'Sendi Peluru', 'Memungkinkan gerakan bebas ke semua/segala arah', 'Pertemuan lengan atas & gelang bahu; tulang paha & panggul'],
          ['4', 'Sendi Putar', 'Tulang satu berputar mengelilingi tulang lain sebagai poros', 'Tulang atlas (leher pertama) dengan tengkorak; lengan bawah'],
          ['5', 'Sendi Geser', 'Tulang satu menggeser di atas tulang lainnya', 'Ruas-ruas tulang belakang (serta sendi gulung/kondiloid & geser di pergelangan)'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Sendi K, L, dan M)',
        question:
          'Berdasarkan gambar rangka dengan panah K (pergelangan tangan), L (pangkal paha), dan M (lutut), tentukan Benar/Salah:\n1. K merupakan sendi putar dua arah\n2. L merupakan sendi peluru ke segala arah\n3. M merupakan sendi engsel satu arah',
        image: '/assets/materi/bab09_soal_sendi_klm.png',
        answer: 'Salah - Benar - Benar',
        explanation: 'K (pergelangan tangan) adalah sendi gulung/geser, bukan sendi putar. L (pangkal paha/panggul) adalah sendi peluru segala arah, dan M (lutut) adalah sendi engsel satu arah.',
      },
      {
        title: 'Contoh Soal 2 (Sendi K, L, M, N, dan O)',
        question:
          'Pada gambar rangka K (leher), L (bahu), M (panggul), N (ruas jari), O (lutut), pilih semua pernyataan yang benar:\n[ ] Bagian K dan L sendi putar, bergerak memutar\n[ ] Bagian L dan M sendi peluru, bergerak ke segala arah\n[ ] Bagian N dan O sendi engsel, bergerak satu arah',
        image: '/assets/materi/bab09_soal_sendi_klmno.png',
        answer: 'Pernyataan 2 dan 3 benar',
        explanation: 'K (leher) adalah sendi putar sedangkan L (bahu) adalah sendi peluru sehingga pernyataan 1 salah. L & M sama-sama sendi peluru, dan N & O sama-sama sendi engsel.',
      },
    ],
    caseStudy: 'Saat menoleh ke kanan dan ke kiri, sendi putar antara tulang atlas leher dan tengkorak bekerja sebagai poros gerakan memutar kepala.',
    misconception: 'Sendi putar hanya berputar mengelilingi poros, bukan bergerak bebas ke segala arah seperti sendi peluru pada bahu dan panggul.',
  },
  10: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 3)',
    concept: 'Tiga Jenis Otot dan Sifat Kerja Otot',
    points: [
      'Otot adalah alat gerak aktif karena mampu berkontraksi (memendek dan menegang) serta berelaksasi (memanjang dan mengendur) untuk menarik tulang (alat gerak pasif).',
      'Otot Jantung: terletak di jantung, silindris bercabang, 1 inti di tengah sel, bergaris lurik, bekerja tidak sadar (involunter), tidak pernah lelah.',
      'Otot Lurik: melekat pada tulang rangka, silindris memanjang tidak bercabang, banyak inti di tepi sel, bergaris gelap-terang, bekerja sadar (volunter), cepat lelah.',
      'Otot Polos: pada organ dalam (lambung, usus, pembuluh darah, saluran napas kecuali jantung), bentuk gelendong meruncing di ujung, 1 inti di tengah sel, polos tidak bergaris, bekerja tidak sadar, tidak mudah lelah.',
      'Sifat kerja otot: Antagonis (berlawanan: bisep dan trisep lengan atas) dan Sinergis (searah: pronator teres-kuadratus serta otot antartulang rusuk saat bernapas).',
    ],
    images: [
      { src: '/assets/materi/bab10_otot_gerak.png', caption: 'Bagian 1 adalah otot (alat gerak aktif) yang menempel pada bagian 2 yaitu tulang (alat gerak pasif).' },
    ],
    tables: [
      {
        title: 'Perbandingan Otot Jantung, Otot Lurik, dan Otot Polos',
        headers: ['Perbedaan', 'Otot Jantung', 'Otot Lurik', 'Otot Polos'],
        rows: [
          ['Letak', 'Terdapat di dinding jantung', 'Melekat pada tulang (rangka)', 'Organ dalam (lambung, usus, pembuluh darah, saluran napas)'],
          ['Jumlah & Letak Inti', 'Satu, di tengah sel', 'Banyak, di tepi sel', 'Satu, di tengah sel'],
          ['Bentuk Sel', 'Silindris bercabang', 'Silindris memanjang, tidak bercabang', 'Gelendong (ujung meruncing, tengah menggelembung)'],
          ['Struktur', 'Bergaris (lurik gelap-terang)', 'Bergaris (lurik gelap-terang)', 'Polos (tidak bergaris)'],
          ['Tipe Kerja', 'Tidak sadar (involunter)', 'Sadar, atas kehendak (volunter)', 'Tidak sadar (involunter)'],
          ['Ketahanan', 'Tidak pernah lelah', 'Cepat lelah', 'Tidak mudah lelah'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Ciri dan Gambar Otot Lurik)',
        question:
          'Gambar menunjukkan sel otot silindris berlurik berinti banyak di tepi dengan ciri bekerja sadar, mudah lelah, dan kontraksi cepat. Bagian tubuh yang memiliki otot tersebut adalah .... (A. usus dan jantung | B. lambung dan lengan | C. lambung dan usus | D. punggung dan paha)',
        image: '/assets/materi/bab10_soal_otot_lurik.png',
        answer: 'D. punggung dan paha',
        explanation: 'Gambar dan ciri tersebut menunjukkan otot lurik yang melekat pada rangka tubuh seperti otot punggung dan paha (usus & lambung tersusun atas otot polos, sedangkan jantung tersusun atas otot jantung).',
      },
      {
        title: 'Contoh Soal 2 (Otot Serabut Bercabang Tak Sadar)',
        question:
          'Suatu organ tersusun atas otot berbentuk serabut silindris bercabang dan bekerja secara tidak sadar (otonom). Organ yang dimaksud adalah .... (A. lambung | B. diafragma | C. jantung | D. paru-paru)',
        answer: 'C. jantung',
        explanation: 'Satu-satunya otot yang serabut selnya silindris bercabang dan bekerja secara tidak sadar tanpa pernah lelah adalah otot jantung.',
      },
    ],
    caseStudy: 'Ketika mengangkat barbel dengan menekuk lengan bawah, otot bisep berkontraksi (membesar dan memendek) sementara otot trisep berelaksasi secara antagonis.',
    misconception: 'Meskipun otot jantung sama-sama memiliki garis gelap-terang (lurik), otot jantung bekerja di luar kesadaran dan berbentuk bercabang, berbeda dengan otot lurik rangka.',
  },
  11: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 4)',
    concept: 'Organ Pernapasan, Mekanisme Inspirasi-Ekspirasi, dan Model Paru-Paru',
    points: [
      'Pernapasan menghirup oksigen (O2) untuk pembakaran sari makanan di dalam sel guna menghasilkan energi, lalu mengeluarkan karbon dioksida (CO2) dan uap air (H2O).',
      'Urutan saluran napas: Rongga Hidung (penyaringan tahap 1 & penyesuaian suhu/kelembapan) -> Faring/tekak (katup epiglotis menutup laring saat menelan) -> Laring (pita suara) -> Trakea (silia penyaring tahap 2) -> Bronkus -> Bronkiolus -> Alveolus (pertukaran gas O2 dan CO2).',
      'Paru-paru terletak di rongga dada di atas diafragma dan dibungkus selaput ganda bernama pleura (kanan 3 lobus, kiri 2 lobus memberi ruang bagi jantung).',
      'Inspirasi (menghirup): otot antartulang rusuk/diafragma berkontraksi -> rongga dada membesar -> tekanan paru-paru mengecil -> udara masuk. Ekspirasi: otot relaksasi -> rongga dada mengecil -> tekanan membesar -> udara keluar.',
    ],
    images: [
      { src: '/assets/materi/bab11_organ_napas.png', caption: 'Organ penyusun sistem pernapasan manusia hingga gelembung alveolus.' },
      { src: '/assets/materi/bab11_percobaan_balon.png', caption: 'Model alat peraga paru-paru: pipa (trakea-bronkus), balon (paru-paru), karet bawah (diafragma).' },
    ],
    sections: [
      {
        title: '1. Organ Pernapasan Manusia dan Fungsinya',
        items: [
          'Hidung: rambut halus menyaring kotoran tahap pertama; selaput lendir (mukus) menyesuaikan suhu dan kelembapan udara.',
          'Faring (Tekak): persimpangan saluran napas dan cerna; terdapat katup epiglotis yang menutup saluran napas saat menelan makanan.',
          'Laring (Pangkal Tenggorokan): berisi pita suara yang bergetar menghasilkan suara.',
          'Trakea (Tenggorokan): berisi bulu getar (silia) untuk menyaring debu lolos tahap kedua.',
          'Bronkus dan Bronkiolus: cabang tenggorokan menuju paru-paru kanan dan kiri hingga ujung alveolus.',
          'Alveolus: gelembung halus tempat pertukaran oksigen (O2) masuk ke darah dan karbon dioksida (CO2) dikeluarkan.',
        ],
      },
      {
        title: '2. Mekanisme Pernapasan Dada & Pernapasan Perut',
        items: [
          'Pernapasan Dada: Inspirasi terjadi bila otot antartulang rusuk berkontraksi -> tulang rusuk terangkat -> rongga dada membesar -> tekanan mengecil -> udara masuk. Ekspirasi terjadi saat otot antartulang rusuk relaksasi.',
          'Pernapasan Perut: Inspirasi terjadi bila otot diafragma berkontraksi (menjadi mendatar) -> rongga dada membesar -> tekanan mengecil -> udara masuk (seperti membran balon ditarik). Ekspirasi terjadi saat diafragma relaksasi (melengkung ke atas).',
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Organ Pernapasan Q, R, dan S)',
        question:
          'Pada gambar organ pernapasan Q (rongga hidung), R (trakea), dan S (alveolus), tentukan Benar/Salah:\n1. Penyesuaian suhu dan kelembapan udara terjadi di R dan S\n2. Penyaringan kotoran udara terjadi di Q dan R\n3. Pertukaran oksigen dengan karbondioksida terjadi di S',
        image: '/assets/materi/bab11_soal_qrs.png',
        answer: 'Salah - Benar - Benar',
        explanation: 'Penyesuaian suhu/kelembapan berlangsung di rongga hidung (Q), bukan di alveolus (S). Penyaringan debu terjadi di hidung (Q) dan trakea (R), sedangkan pertukaran O2-CO2 terjadi di alveolus (S).',
      },
      {
        title: 'Contoh Soal 2 (Kartu Organ Pernapasan Kelas VI)',
        question:
          'Guru menunjukkan Kartu 1 (Alveolus), Kartu 2 (Rongga Hidung), dan Kartu 3 (Paru-paru utuh). Pilih proses yang benar (lebih dari satu):\n[ ] Pengikatan oksigen oleh hemoglobin terjadi pada kartu 1\n[ ] Penyaringan partikel padat udara terjadi pada kartu 2\n[ ] Penyaluran udara ke paru-paru kanan dan kiri terjadi pada kartu 3',
        image: '/assets/materi/bab11_soal_kartu.png',
        answer: 'Pernyataan 1 dan 2 benar (Benar - Benar - Salah)',
        explanation: 'Kartu 1 (alveolus) tempat difusi O2 ke kapiler darah untuk diikat hemoglobin; Kartu 2 (hidung) menyaring partikel padat; penyalur udara ke paru-paru kanan-kiri adalah bronkus, bukan kartu 3.',
      },
    ],
    caseStudy: 'Ketika karet penutup di bagian bawah model botol paru-paru ditarik ke bawah, tekanan udara di dalam botol turun sehingga balon di dalam botol mengembang penuh udara.',
    misconception: 'Katup epiglotis terletak di faring bagian bawah untuk mencegah makanan masuk ke laring/trakea saat menelan; tersedak terjadi jika katup belum menutup sempurna.',
  },
  12: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 5)',
    concept: 'Pencernaan Mekanis-Kimiawi, Enzim, dan Organ Pendukung',
    points: [
      'Pencernaan mekanis mengecilkan makanan secara fisik tanpa enzim (gigi, lidah, otot lambung), sedangkan pencernaan kimiawi menguraikan zat makanan dengan bantuan enzim pencernaan.',
      'Urutan saluran pencernaan: Rongga Mulut -> Kerongkongan (esofagus) -> Lambung -> Usus Halus (duodenum, jejunum, ileum) -> Usus Besar (kolon) -> Rektum -> Anus.',
      'Organ pendukung yang tidak dilewati makanan namun mengalirkan cairan ke duodenum adalah Hati (penghasil empedu pengemulsi lemak) dan Pankreas (penghasil Amilase, Lipase, dan Tripsin).',
    ],
    images: [
      { src: '/assets/materi/bab12_organ_cerna.png', caption: 'Urutan organ pencernaan manusia dan organ pendukung (hati, kantung empedu, pankreas).' },
    ],
    tables: [
      {
        title: 'Proses Pencernaan dan Enzim pada Setiap Organ',
        headers: ['Organ', 'Jenis Proses', 'Zat / Enzim & Fungsinya'],
        rows: [
          ['Rongga Mulut', 'Mekanis & Kimiawi', 'Gigi seri (memotong), taring (merobek), geraham (mengunyah); lidah membalik makanan; air ludah berisi enzim ptialin/amilase (amilum -> glukosa).'],
          ['Kerongkongan', 'Mekanis', 'Gerak peristaltik meremas-remas mendorong makanan menuju lambung; katup epiglotis mencegah makanan masuk saluran napas.'],
          ['Lambung', 'Mekanis & Kimiawi', 'Remasan otot lambung; Pepsin (protein -> pepton); Renin (mengendapkan protein susu/kasein); HCl (membunuh kuman & mengasamkan makanan agar pepsin aktif).'],
          ['Usus Halus', 'Kimiawi & Penyerapan', 'Duodenum dibantu empedu & enzim pankreas (Amilase: amilum->glukosa; Lipase: lemak->asam lemak & gliserol; Tripsin: protein/pepton->asam amino). Ileum punya jonjot/vili penyerap sari makanan.'],
          ['Usus Besar', 'Penyerapan Air & Pembusukan', 'Menyerap air dan garam mineral/vitamin serta pembusukan sisa makanan oleh bakteri Escherichia coli.'],
          ['Rektum & Anus', 'Penyimpanan & Pembuangan', 'Rektum (13–15 cm) menyimpan feses sementara sebelum dikeluarkan lewat anus.'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Organ P, Q, R, dan S)',
        question:
          'Pada gambar organ pencernaan P (mulut), Q (lambung), R (usus besar), dan S (usus halus), proses penyerapan air dan garam mineral serta pembusukan sisa makanan oleh bakteri terjadi pada huruf .... (A. P | B. Q | C. R | D. S)',
        image: '/assets/materi/bab12_soal_pqrs.png',
        answer: 'C. R',
        explanation: 'Huruf R menunjuk usus besar (kolon) tempat penyerapan kembali air serta garam mineral dan pembusukan sisa makanan menjadi feses oleh bakteri Escherichia coli.',
      },
      {
        title: 'Contoh Soal 2 (Proses Pencernaan pada Lambung)',
        question:
          'Perhatikan organ yang ditunjuk anak panah (lambung). Tentukan Benar/Salah pernyataan terkait proses pada organ tersebut:\n1. Otot lambung berkontraksi untuk mengaduk makanan\n2. Enzim ptialin memecah protein menjadi asam amino\n3. Asam klorida berperan mengasamkan makanan',
        image: '/assets/materi/bab12_soal_lambung.png',
        answer: 'Benar - Salah - Benar',
        explanation: 'Di lambung terjadi pengadukan makanan (1 benar) dan pengasaman oleh HCl untuk membunuh kuman serta mengaktifkan pepsinogen (3 benar). Enzim ptialin dihasilkan di mulut untuk amilum, sedangkan pemecah protein di lambung adalah pepsin.',
      },
    ],
    caseStudy: 'Lipatan jonjot usus halus (vili) memperluas permukaan penyerapan sehingga glukosa dan asam amino diserap kapiler darah menuju hati, sementara asam lemak dan gliserol diangkut pembuluh limfa.',
    misconception: 'Hati dan pankreas tidak pernah dilalui oleh makanan yang kita telan, tetapi cairan empedu dan getah pankreas dialirkan ke usus dua belas jari.',
  },
  13: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 6)',
    concept: 'Jantung, Pembuluh Darah, dan Siklus Peredaran Darah Ganda',
    points: [
      'Sistem peredaran darah (kardiovaskular) tersusun atas darah (plasma, eritrosit, leukosit, trombosit), jantung 4 ruang, dan pembuluh darah (arteri/nadi, vena/balik, kapiler).',
      'Ruang jantung kanan (serambi kanan menerima, bilik kanan memompa ke paru-paru) membawa darah kotor kaya CO2; ruang kiri (serambi kiri menerima dari paru-paru, bilik kiri memompa ke seluruh tubuh) membawa darah bersih kaya O2.',
      'Pengecualian pembuluh darah: Arteri pulmonalis membawa darah miskin O2 ke paru-paru, sedangkan Vena pulmonalis membawa darah kaya O2 dari paru-paru ke jantung.',
      'Peredaran darah besar: Bilik kiri -> Aorta -> Arteri -> Kapiler seluruh tubuh -> Vena -> Serambi kanan. Peredaran darah kecil: Bilik kanan -> Arteri pulmonalis -> Paru-paru -> Vena pulmonalis -> Serambi kiri.',
    ],
    images: [
      { src: '/assets/materi/bab13_jantung.png', caption: 'Empat ruang jantung dan fungsinya: serambi kanan, bilik kanan, serambi kiri, dan bilik kiri.' },
      { src: '/assets/materi/bab13_pembuluh_darah.png', caption: 'Arah aliran arteri, aorta, arteri pulmonalis, vena pulmonalis, vena, dan kapiler.' },
      { src: '/assets/materi/bab13_siklus_nomor.png', caption: 'Penomoran siklus peredaran darah buku materi: 5-6-7-8-9-10 (besar) dan 1-2-3-11-4 (kecil).' },
    ],
    tables: [
      {
        title: 'Perbedaan Pembuluh Nadi (Arteri) dan Pembuluh Balik (Vena)',
        headers: ['Perbedaan', 'Pembuluh Nadi (Arteri)', 'Pembuluh Balik (Vena)'],
        rows: [
          ['Letak', 'Agak ke dalam (tersembunyi)', 'Dekat permukaan kulit, agak kebiruan'],
          ['Dinding Pembuluh', 'Tebal, kuat, dan elastis', 'Tipis, lemah, dan tidak elastis'],
          ['Arah Aliran Darah', 'Keluar meninggalkan jantung', 'Menuju kembali ke jantung'],
          ['Denyut', 'Terasa kuat (di pergelangan tangan & leher)', 'Tidak terasa'],
          ['Katup', 'Satu katup dekat jantung (katup aorta & pulmonal)', 'Banyak katup di sepanjang pembuluh mencegah aliran balik'],
          ['Jika Terluka', 'Darah memancar keluar', 'Darah menetes / tidak memancar'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Evaluasi Diagram Dayu)',
        question:
          'Pada diagram peredaran darah Dayu, Keterangan II (aorta/arteri ke seluruh tubuh) tertulis: (1) menyalurkan darah kaya O2 ke seluruh tubuh, (2) aliran kuat memancar, (3) dinding tipis dan memiliki katup. Kesalahan diagram Dayu adalah ....',
        image: '/assets/materi/bab13_soal_dayu.png',
        answer: 'C. Keterangan II nomor 3 seharusnya dinding pembuluh darah tebal, kuat, dan elastis',
        explanation: 'Keterangan II menunjuk pembuluh nadi (aorta) yang semestinya berdinding tebal, kuat, dan elastis (bukan tipis dan berkatup di sepanjang pembuluh seperti vena).',
      },
      {
        title: 'Contoh Soal 2 (Bagian Jantung & Pembuluh Kaya Oksigen)',
        question:
          'Bagian peredaran darah yang mengalirkan darah kaya oksigen (O2) untuk metabolisme sel ditunjukkan oleh nomor .... (I = bilik kiri, II = aorta, III = bilik kanan, IV = vena kava superior)',
        image: '/assets/materi/bab13_soal_oksigen.png',
        answer: 'A. (I) dan (II)',
        explanation: 'Bilik kiri (I) memompa darah bersih kaya O2 menuju aorta (II) untuk diedarkan ke seluruh tubuh, sedangkan III dan IV mengalirkan darah kaya CO2.',
      },
      {
        title: 'Contoh Soal 3 (Urutan Skema Bernomor 1–10)',
        question:
          'Berdasarkan skema bernomor 1=Serambi kanan, 2=Bilik kanan, 3=Serambi kiri, 4=Bilik kiri, 5=Seluruh tubuh, 6=Paru-paru, 7=Vena kava, 8=Arteri pulmonalis, 9=Vena pulmonalis, 10=Aorta, pilih pernyataan benar (lebih dari satu):\n[ ] Peredaran darah kaya oksigen: 5 - 7 - 1 - 2 - 8\n[ ] Peredaran darah besar: 4 - 10 - 5 - 7 - 1\n[ ] Peredaran darah kecil: 2 - 8 - 6 - 9 - 3',
        image: '/assets/materi/bab13_soal_skema.png',
        answer: 'Pernyataan 2 dan 3 benar',
        explanation: 'Jalur 5-7-1-2-8 berwarna biru adalah aliran darah miskin O2 (kaya CO2). Peredaran darah besar (4-10-5-7-1) dan peredaran darah kecil (2-8-6-9-3) sudah tepat.',
      },
    ],
    caseStudy: 'Dinding otot bilik kiri paling tebal di antara ruang jantung lainnya karena harus menghasilkan tekanan besar untuk memompa darah melalui aorta ke seluruh tubuh.',
    misconception: 'Perhatikan penomoran gambar! Skema buku materi halaman 64 memakai nomor 1–11, sedangkan skema latihan halaman 67 memakai nomor 1–10—selalu baca keterangan ruang jantung dan arah panahnya.',
  },
  14: {
    subtitle: 'Bab VII · Sistem Organ Tubuh Manusia (Bagian 7)',
    concept: 'Gangguan Penyakit pada 4 Sistem Organ & Cara Memeliharanya',
    points: [
      'Gangguan sistem gerak: osteoporosis, rakitis, kifosis-lordosis-skoliosis, fraktura-fisura, artritis, kram-keseleo, tetanus (Clostridium tetani, dicegah imunisasi DPT/TT), atrofi dan hipertrofi otot.',
      'Gangguan pernapasan: asma, influenza, TBC (Mycobacterium tuberculosis), pneumonia (Diplococcus pneumoniae), emfisema, bronchitis, pleuritis, faringitis, laringitis, sinusitis, dan difteri (Corynebacterium diphtheriae).',
      'Gangguan pencernaan: sariawan (kurang vitamin C), diare, sembelit/konstipasi (kurang serat/air, BAB < 3x seminggu), tifus (Salmonella typhi), maag/gastritis, dan apendisitis (radang usus buntu).',
      'Gangguan peredaran darah: jantung koroner, hipotensi, hipertensi, anemia, leukimia, hemofilia, talasemia, varises (pelebaran vena kaki), dan ambeien/wasir (pelebaran vena anus).',
      'Pemeliharaan kesehatan: kalsium & vitamin D matahari pagi, pemanasan-pendinginan olahraga, hindari asap rokok & polusi, konsumsi serat + 8 gelas air + probiotik (yoghurt/tempe), kunyah makanan 32 kali, batasi garam/lemak jenuh/kafein, serta olahraga rutin minimal 30 menit per hari.',
    ],
    tables: [
      {
        title: 'Ringkasan Gangguan pada Empat Sistem Organ',
        headers: ['Sistem Organ', 'Daftar Penyakit & Penyebab Utama'],
        rows: [
          ['Sistem Gerak', 'Osteoporosis (kurang kalsium & vit D); Rakitis (kaki O/X); Kifosis/Lordosis/Skoliosis; Fraktura (patah) & Fisura (retak); Artritis (radang sendi); Kram & Keseleo; Tetanus (Clostridium tetani dari luka kotor, cegah DPT/TT); Atrofi (otot mengecil) & Hipertrofi (otot membesar).'],
          ['Sistem Pernapasan', 'Asma (alergi/sesak mengi); Influenza (virus); TBC (bakteri batuk >2 minggu); Pneumonia (radang alveoli); Emfisema (kerusakan kantung udara); Bronchitis; Pleuritis; Faringitis; Laringitis; Sinusitis; Difteri (Corynebacterium diphtheriae, selaput abu-abu tenggorokan, cegah imunisasi).'],
          ['Sistem Pencernaan', 'Sariawan (kurang vit C); Diare (infeksi bakteri di usus, risiko dehidrasi); Sembelit/konstipasi (kurang serat & air, tahan BAB); Tifus (Salmonella typhi); Maag/gastritis (asam lambung naik); Apendisitis (radang usus buntu).'],
          ['Sistem Peredaran Darah', 'Jantung koroner (sumbatan lemak/kolesterol pembuluh jantung); Hipotensi (tekanan rendah); Hipertensi (tekanan tinggi); Anemia (kurang eritrosit/Hb); Leukimia (kanker darah putih berlebih); Hemofilia (darah sukar beku, keturunan/kurang vit K); Talasemia (kelainan Hb keturunan); Varises (vena kaki melebar); Ambeien/wasir (vena anus melebar).'],
        ],
      },
      {
        title: 'Cara Memelihara Kesehatan Organ Tubuh',
        headers: ['Organ', 'Langkah Pemeliharaan yang Tepat'],
        rows: [
          ['Rangka & Otot', 'Konsumsi kalsium (susu, ikan teri, tempe, brokoli), berjemur pagi <09.00 selama 10–15 menit, duduk tegak & ransel seimbang; pemanasan-pendinginan olahraga & cukupi protein.'],
          ['Pernapasan', 'Tidak merokok, hindari asap kendaraan/bakaran sampah, pakai masker saat sakit/berdebu, perbanyak ventilasi dan tanaman hijau, olahraga teratur, imunisasi lengkap.'],
          ['Pencernaan', 'Makan teratur, jangan langsung berbaring seusai makan, konsumsi serat harian, minum minimal 8 gelas/hari, konsumsi probiotik (yoghurt/tempe), kunyah lembut 32 kali, jaga kebersihan makanan & cuci tangan.'],
          ['Peredaran Darah', 'Berat badan ideal, tidur cukup, batasi garam/gula/lemak jenuh/kolesterol/kafein, jangan duduk terlalu lama (lakukan peregangan cegah varises/wasir), makan zat besi & vit C (cegah anemia), olahraga rutin ≥30 menit/hari.'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Empat Poster Pencernaan)',
        question:
          'Dari 4 poster pencegahan: (I) Maag: konsumsi lemak & rutin obat maag, (II) Sembelit: tinggi serat, minum ≥8 gelas, jangan tunda BAB, (III) Diare: cuci tangan pakai sabun, kebersihan alat, cuci sayur-buah, (IV) Usus Buntu: makan cepat saji. Poster yang tepat adalah .... (A. I & II | B. I & IV | C. II & III | D. III & IV)',
        image: '/assets/materi/bab14_soal_poster4.png',
        answer: 'C. (II) dan (III)',
        explanation: 'Poster (II) sembelit dan (III) diare memuat langkah pencegahan tepat. Poster (I) keliru menyarankan lemak tinggi dan obat maag rutin, sedangkan poster (IV) keliru menganjurkan makanan cepat saji rendah serat.',
      },
      {
        title: 'Contoh Soal 2 (Poster Gejala Anemia)',
        question:
          'Poster menampilkan gejala pusing, mudah lelah, napas pendek, kuku pucat, jantung berdebar cepat. Tentukan Benar/Salah upaya pencegahannya:\n1. Makan makanan tinggi gula\n2. Konsumsi sayur tinggi zat besi (bayam, brokoli)\n3. Makan makanan bervitamin B12 (hati ayam)',
        image: '/assets/materi/bab14_soal_anemia.png',
        answer: 'Salah - Benar - Benar',
        explanation: 'Gejala pada poster menunjukkan Anemia. Zat besi (bayam, brokoli) dan vitamin B12 (hati ayam) membantu pembentukan hemoglobin dan sel darah merah sehat, sedangkan makanan tinggi gula tidak membentuk sel darah merah.',
      },
      {
        title: 'Contoh Soal 3 (Kondisi Pak Budi 50 Tahun)',
        question:
          'Pak Budi mengeluhkan nyeri dada kiri menjalar ke lengan kiri dan leher, sesak napas, dan keringat dingin. Tentukan Benar/Salah pencegahan gaya hidup:\n1. Mengurangi waktu tidur untuk produktivitas\n2. Jalan cepat atau bersepeda secara teratur\n3. Makanan bergizi seimbang, tinggi serat, rendah garam',
        image: '/assets/materi/bab14_soal_jantung.png',
        answer: 'Salah - Benar - Benar',
        explanation: 'Keluhan Pak Budi adalah gejala jantung koroner. Kurang tidur meningkatkan stres jantung, sedangkan kardio teratur dan diet tinggi serat rendah garam menyehatkan jantung.',
      },
      {
        title: 'Contoh Soal 4 (Tabel Pasangan Gejala Tina)',
        question:
          'Pasangkan gejala: 1=sulit BAB feses keras, 2=nyeri ulu hati terlambat makan, 3=BAB encer terus-menerus, 4=nyeri & perdarahan anus dengan upaya: P=makan teratur hindari asam, Q=jangan tunda BAB & hindari duduk lama, R=jaga kebersihan makanan & cuci tangan, S=makan berserat. Tentukan Benar/Salah: (1-S & 2-P), (1-R & 3-Q), (2-P & 4-Q).',
        answer: 'Benar - Salah - Benar',
        explanation: '1 (sembelit)->S, 2 (maag)->P, 3 (diare)->R, dan 4 (wasir)->Q. Maka 1-S & 2-P benar, 1-R & 3-Q salah, dan 2-P & 4-Q benar.',
      },
      {
        title: 'Contoh Soal 5 (Evaluasi Kartu Pak Nawan)',
        question:
          'Pak Nawan menampilkan kartu (a) sembelit, (b) maag, (c) GERD. Tanggapan perbaikan murid: Abi (kartu a no. 2 -> 18 gelas), Hara (kartu a no. 3 -> rutin minum antibiotik), Adzka (kartu b no. 1 -> hindari makanan terlalu pedas dan asam), Arka (kartu c no. 3 -> hindari soda dan kafein). Murid yang tepat adalah ....',
        image: '/assets/materi/bab14_soal_kartu_nawan.png',
        answer: 'D. Adzka dan Arka',
        explanation: 'Abi salah karena kebutuhan air harian adalah 8 gelas (bukan 18 gelas); Hara salah karena probiotik yoghurt sudah benar sedangkan antibiotik tidak boleh diminum rutin tanpa resep. Adzka (hindari pedas & asam) dan Arka (hindari soda & kafein) benar.',
      },
    ],
    caseStudy: 'Kebiasaan mengonsumsi sayur berserat, minum minimal 8 gelas air sehari, dan tidak menunda BAB menjaga kelancaran usus besar serta mencegah sembelit dan wasir.',
    misconception: 'Minuman ber-elektrolit tidak berbahaya bagi penderita asam lambung; yang perlu dihindari penderita GERD/maag adalah soda, kafein, serta makanan terlalu pedas dan asam.',
  },
  15: {
    subtitle: 'Bab VII · Hubungan Komponen Biotik-Abiotik & Ekosistem (Bagian A)',
    concept: 'Rantai Makanan, Peran Trofik, dan Keseimbangan Ekosistem',
    points: [
      'Rantai makanan adalah peristiwa makan dan dimakan antarmakhluk hidup dalam suatu ekosistem dengan urutan tertentu.',
      'Produsen adalah organisme yang mampu membuat makanan sendiri melalui fotosintesis (tumbuhan hijau, ganggang, lumut, fitoplankton).',
      'Konsumen terdiri dari Konsumen 1 (herbivora pemakan produsen), Konsumen 2, Konsumen 3, hingga Konsumen Puncak (konsumen terakhir).',
      'Dekomposer (pengurai) adalah organisme yang menguraikan sisa makhluk hidup mati menjadi unsur hara tanah, seperti cacing, jamur, dan bakteri.',
    ],
    images: [
      { src: '/assets/materi/bab15_rantai_makanan.png', caption: 'Siklus rantai makanan: produsen -> konsumen 1–4 -> dekomposer.' },
    ],
    tables: [
      {
        title: 'Contoh Rantai Makanan pada Enam Ekosistem',
        headers: ['Ekosistem', 'Urutan Rantai Makanan'],
        rows: [
          ['Sawah', 'Padi -> Belalang -> Katak -> Ular -> Elang -> Bakteri'],
          ['Kebun', 'Jambu -> Ulat -> Burung kutilang -> Ular -> Jamur'],
          ['Kolam', 'Ganggang -> Ikan lele -> Ular -> Pengurai'],
          ['Sungai', 'Lumut -> Ikan kecil -> Ikan gabus -> Pelikan / Bangau -> Pengurai'],
          ['Laut', 'Fitoplankton -> Zooplankton -> Ikan kecil -> Ikan besar -> Hiu -> Bakteri'],
          ['Hutan', 'Rumput -> Kelinci -> Harimau -> Pengurai'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Kompetisi Burung Pipit di Sawah)',
        question:
          'Di sawah terdapat rantai makanan padi -> tikus -> ular sawah -> elang. Suatu hari datang kawanan burung pipit (pemakan biji-bijian) dalam jumlah banyak sehingga terjadi kompetisi. Hal yang akan terjadi adalah .... (A. padi meningkat | B. tikus meningkat | C. ular sawah menurun | D. burung elang meningkat)',
        answer: 'D. populasi burung elang meningkat',
        explanation: 'Burung pipit bersaing dengan tikus memakan padi hingga tikus banyak mati kelaparan. Namun ular sawah tetap mendapat banyak mangsa burung pipit sehingga ular meningkat dan populasi elang ikut meningkat.',
      },
      {
        title: 'Contoh Soal 2 (Rantai Makanan Sungai Dito)',
        question:
          'Dito mengamati (1) lumut, (2) ikan kecil/wader, (3) udang, (4) capung, (5) ikan gabus, dan (6) burung pelikan di sungai. Rantai makanan yang tepat adalah .... (A. 1->2->3->4 | B. 1->2->5->6 | C. 1->3->4->5 | D. 1->5->4->6)',
        image: '/assets/materi/bab15_soal_sungai.png',
        answer: 'B. (1) -> (2) -> (5) -> (6)',
        explanation: 'Lumut (1) berperan sebagai produsen yang dimakan ikan kecil (2), lalu dimakan ikan gabus (5), dan akhirnya dimangsa burung pelikan (6).',
      },
    ],
    caseStudy: 'Burung pemakan biji-bijian seperti pipit, gereja, perkutut, love bird, merpati, dan kenari menempati peran konsumen tingkat I apabila langsung memakan tanaman biji-bijian.',
    misconception: 'Pada ekosistem sungai maupun kolam, produsennya dapat berupa lumut atau ganggang hijau, sedangkan di laut diawali oleh fitoplankton (bukan zooplankton).',
  },
  16: {
    subtitle: 'Bab VII · Hubungan Komponen Biotik-Abiotik & Ekosistem (Bagian B)',
    concept: 'Empat Jenis Simbiosis: Mutualisme, Parasitisme, Komensalisme, Amensalisme',
    points: [
      'Simbiosis Mutualisme (+/+): saling menguntungkan, contohnya lebah/kupu-kupu & bunga, jalak & kerbau, bakteri E. coli di usus besar manusia, bakteri Rhizobium & tanaman kacang, kutu daun & semut, flagellata & rayap, kantong semar & kelelawar berbulu wol, udang pistol & ikan gobi, ikan badut & anemon laut, burung plover & buaya.',
      'Simbiosis Parasitisme (+/-): satu untung dan satu dirugikan, contohnya benalu & pohon inang, tali putri & teh-tehan, Rafflesia & akar pohon inang, cacing perut & manusia, jamur panu & kulit manusia, kutu & kucing.',
      'Simbiosis Komensalisme (+/0): satu untung dan pihak lain tidak untung/rugi, contohnya sirih di pohon, anggrek & inang, paku tanduk rusa & pohon besar, binahong & pohon rambutan, kodok & tanaman berdaun lebar, vanili & pohon kelor.',
      'Simbiosis Amensalisme (-/0): satu dirugikan dan pihak lain tidak untung/rugi, contohnya jamur penisilin & bakteri kudis, gulma & padi (alelopati), brokoli & kembang kol (residu penyebab layu), serta pohon pinus & tumbuhan lain.',
    ],
    tables: [
      {
        title: 'Empat Macam Simbiosis Beserta Contohnya',
        headers: ['Jenis Simbiosis', 'Sifat Hubungan', 'Contoh Khas (Sesuai Materi)'],
        rows: [
          ['Mutualisme', 'Kedua pihak saling diuntungkan (+/+)', 'Lebah/kupu-kupu & bunga; jalak & kerbau; E. coli di usus manusia (vitamin K); Rhizobium di bintil akar kacang; kutu daun & semut; flagellata & rayap; kantong semar & kelelawar berbulu wol; udang pistol & ikan gobi; ikan badut & anemon; burung plover & buaya; burung pemakan biji benalu & benalu.'],
          ['Parasitisme', 'Satu untung, satu pihak lain dirugikan (+/-)', 'Benalu & pohon inang; tali putri & teh-tehan; bunga Rafflesia & pohon inang; cacing perut & manusia; jamur panu & kulit manusia; kutu & kucing.'],
          ['Komensalisme', 'Satu untung, pihak lain tidak untung maupun rugi (+/0)', 'Sirih di pohon; anggrek & pohon inang; paku tanduk rusa & pohon hutan; binahong & rambutan; kodok & tanaman berdaun lebar; vanili & pohon kelor.'],
          ['Amensalisme', 'Satu pihak dirugikan, pihak lain tidak untung/rugi (-/0)', 'Jamur penisilin & bakteri kudis; gulma & padi (alelopati); brokoli & kembang kol; pohon pinus & tumbuhan sekitar (alelopati).'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Gambar Simbiosis K, L, dan M)',
        question:
          'Perhatikan K (burung makan biji benalu), L (anggrek di pohon), M (bunga Rafflesia di inang). Tentukan Benar/Salah:\n1. K mutualisme karena burung memakan biji dan benalu dibantu penyebarannya\n2. L komensalisme karena anggrek mendapat tempat & cahaya matahari tanpa merugikan inang\n3. M komensalisme karena Rafflesia hanya menumpang tempat',
        image: '/assets/materi/bab16_soal_klm.png',
        answer: 'Benar - Benar - Salah',
        explanation: 'K (burung & biji benalu) = mutualisme; L (anggrek & pohon) = komensalisme; sedangkan M (Rafflesia) = parasitisme karena menyerap makanan dari pohon inangnya.',
      },
      {
        title: 'Contoh Soal 2 (Interaksi Sejenis Anggrek di Pohon)',
        question:
          'Di hutan terdapat anggrek yang menempel pada pohon inangnya. Pilih interaksi makhluk hidup yang sama jenisnya (lebih dari satu):\n[ ] Bunga raflesia menempel pada tanaman inangnya\n[ ] Tumbuhan sirih melekat di tanaman lain\n[ ] Tumbuhan vanili menempel pada pohon kelor',
        answer: 'Pernyataan 2 dan 3 (Simbiosis Komensalisme)',
        explanation: 'Anggrek, sirih, dan vanili hanya menumpang merambat/menempel untuk mendapat sinar matahari tanpa mengambil nutrisi inangnya (komensalisme), sedangkan Rafflesia bersifat parasit.',
      },
    ],
    caseStudy: 'Pada simbiosis mutualisme udang pistol dan ikan gobi, udang menggali pasir menjadi lubang berlindung bagi keduanya, sedangkan ikan gobi bermata tajam memberi tanda bahaya dengan mengibaskan ekor.',
    misconception: 'Hubungan burung pemakan biji benalu dengan tumbuhan benalu adalah MUTUALISME (burung dapat makan dan biji benalu tersebar), berbeda dengan benalu dan pohon mangga yang PARASITISME.',
  },
  17: {
    subtitle: 'Bab VII · Hubungan Komponen Biotik-Abiotik & Ekosistem (Bagian C)',
    concept: 'Adaptasi Morfologi, Fisiologi, dan Tingkah Laku Hewan & Tumbuhan',
    points: [
      'Adaptasi dibedakan menjadi tiga macam: Morfologi (penyesuaian bentuk tubuh/alat tubuh), Fisiologi (fungsi organ dalam/enzim), dan Tingkah Laku (perilaku seperti paus muncul ke permukaan mengambil oksigen).',
      'Bentuk paruh, kaki/cakar burung, dan mulut serangga disesuaikan dengan jenis makanan dan habitatnya.',
      'Cara hewan melindungi diri: senjata (tanduk, taring, sengat), mengelabui musuh (kamuflase, autotomi, mimikri, menggulung tubuh, pura-pura mati), dan bau menyengat (walang sangit, sigung, tikus celurut).',
      'Tumbuhan beradaptasi berdasarkan lingkungan (Hidrofit, Xerofit, Higrofit, Halofit, parasit akar, meranggas saat kemarau) dan perlindungan diri (duri tajam, getah, gelugut, bulu racun, rasa pahit/asam/pedas/sepat, daun katup).',
    ],
    tables: [
      {
        title: 'Adaptasi Morfologi Paruh, Kaki Burung, dan Mulut Serangga',
        headers: ['Kelompok', 'Bentuk / Ciri & Fungsi', 'Contoh Hewan'],
        rows: [
          ['Paruh Burung', 'Pendek kuat (biji: pipit); kuat tajam melengkung (daging: elang); seperti sudu bergerigi di pangkal (makanan lumpur: bebek); kuat agak panjang runcing (serangga: pelatuk); panjang berkantong (ikan: pelikan); panjang runcing (madu: kolibri).', 'Pipit, elang, bebek, pelatuk, pelikan, kolibri'],
          ['Kaki/Cakar Burung', 'Bertengger (pipit); mencengkeram mangsa (elang); berselaput renang (bebek); memanjat (pelatuk); mengais makanan (ayam); memanjat & memegang makanan (kakatua).', 'Pipit, elang, bebek, pelatuk, ayam, kakatua'],
          ['Mulut Serangga', 'Mengunyah (belalang); mengisap (kupu-kupu); menjilat (lalat); menusuk dan mengisap (nyamuk).', 'Belalang, kupu-kupu, lalat, nyamuk'],
        ],
      },
      {
        title: '20 Contoh Ciri Khusus Hewan dan Fungsinya',
        headers: ['No', 'Hewan', 'Ciri Khusus & Fungsi Adaptasinya'],
        rows: [
          ['1', 'Cicak & Tokek', 'Autotomi (mengelabui musuh), perekat telapak kaki (merayap di dinding), lidah panjang lengket (tangkap mangsa).'],
          ['2', 'Bunglon', 'Mengubah warna kulit/mimikri (mengelabui musuh) dan lidah panjang lengket (tangkap mangsa).'],
          ['3', 'Kelelawar', 'Ekolokasi (arah terbang & cari mangsa), sayap kulit tipis (terbang), ibu jari bercakar (bergantung terbalik).'],
          ['4', 'Unta', 'Punuk penyimpan lemak, bulu mata panjang pelindung debu, kaki lebar panjang agar tak terperosok, bantalan kaki pelindung pasir panas.'],
          ['5', 'Kalajengking', 'Sengat beracun di ujung ekor untuk menyerang/melindungi diri dari musuh.'],
          ['6', 'Beruang', 'Lapisan lemak tebal dan rambut lebat untuk bertahan pada suhu dingin.'],
          ['7', 'Walang Sangit', 'Mengeluarkan bau menyengat untuk melindungi diri dari pemangsa.'],
          ['8', 'Burung Hantu', 'Mata dan pendengaran tajam, bulu halus terbang senyap, plat pengumpul suara di wajah, leher dapat berputar 180°.'],
          ['9', 'Landak Semut', 'Moncong panjang, lidah panjang lengket penangkap serangga dalam lubang, kulit tebal berduri pelindung diri.'],
          ['10', 'Bebek', 'Selaput kaki untuk berenang/berjalan di lumpur, paruh sudu, bulu berlapis minyak agar tidak basah.'],
          ['11', 'Lele', 'Misai pendeteksi lingkungan lumpur, alat bantu napas labirin, tubuh berlendir memudahkan gerak & pertahanan.'],
          ['12', 'Elang', 'Kaki kuat berkuku tajam pencengkeram mangsa; paruh kuat tajam pencabik daging.'],
          ['13', 'Ular', 'Sensor panas/gerak di kepala, bisa/racun, menjulurkan lidah sebagai indera pembau.'],
          ['14', 'Semut', 'Antena untuk berkomunikasi dan bau feromon untuk meninggalkan jejak.'],
          ['15', 'Cumi-cumi', '8 tentakel untuk meluncur cepat, kantung tinta pelindung diri, cahaya berpendar penarik mangsa.'],
          ['16', 'Paus Orca/Beluga & Belalang', 'Paus orca/beluga (dan lumba-lumba) punya ekolokasi di air gelap; belalang punya kaki belakang lebih panjang untuk melompat.'],
          ['17', 'Katak', 'Telapak kaki berselaput untuk mempercepat gerak saat berenang.'],
          ['18', 'Kadal', 'Lidah panjang lengket penangkap mangsa dan autotomi memutuskan ekor mengelabui musuh.'],
          ['19', 'Gajah', 'Belalai panjang pencari makan, bulu pendek tipis, kulit berkerut memperluas pelepasan panas tubuh, daun telinga lebar pengusir serangga.'],
          ['20', 'Ikan Mujair', 'Memiliki labirin untuk bertahan hidup di perairan berlumpur yang miskin oksigen.'],
        ],
      },
      {
        title: '12 Contoh Adaptasi Tumbuhan dan Fungsinya',
        headers: ['No', 'Tumbuhan', 'Ciri Khusus & Fungsinya'],
        rows: [
          ['1', 'Teratai', 'Tangkai daun berongga menyalurkan udara & mengapung; daun lebar tipis mempercepat penguapan; lapisan pembersih daun.'],
          ['2', 'Eceng Gondok', 'Pangkal tangkai daun menggembung untuk mengapung; akar serabut lebat menjaga keseimbangan.'],
          ['3', 'Kaktus', 'Batang menggembung berspons penyimpan air; daun berbentuk duri & batang berlapis lilin menekan penguapan; akar panjang mencari air.'],
          ['4', 'Kantong Semar', 'Nektar harum penarik serangga, daun berkantong (piala) berisi cairan pencerna serangga pemenuh kebutuhan nitrogen.'],
          ['5', 'Venus Flytrap', 'Daun berengsel, berbau khas dan berwarna mencolok untuk menarik dan menangkap serangga guna memenuhi nitrogen.'],
          ['6', 'Mawar', 'Batang berduri tajam untuk melindungi diri dari pemangsa.'],
          ['7', 'Pohon Bakau', 'Akar tunjang penopang terpaan ombak dan akar napas membantu bernapas di lumpur pasang surut.'],
          ['8', 'Pohon Jati', 'Menggugurkan daun saat kemarau (meranggas) untuk mengurangi penguapan (juga kapuk, kedondong, ketapang, mahoni).'],
          ['9', 'Rafflesia arnoldii', 'Mengeluarkan bau busuk & bagian pemantul cahaya untuk menarik serangga penyerbuk; hidup parasit menempel pada akar.'],
          ['10', 'Amorphophallus titanum', 'Mengeluarkan bau busuk dan bagian pemantul cahaya untuk menarik perhatian serangga penyerbuk.'],
          ['11', 'Talas', 'Daun lebar mempercepat penguapan dan berlapis lilin melindungi daun agar tidak kemasukan air.'],
          ['12', 'Putri Malu', 'Berduri pada batang serta mengatupkan daun saat disentuh untuk pertahanan diri terhadap musuh.'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Kesamaan Adaptasi Belalang Daun P)',
        question:
          'Hewan bertanda P adalah belalang daun (kamuflase). Hewan yang memiliki kesamaan cara adaptasi melindungi diri dari pemangsa dengan P dari gambar (I kepik, II gurita, III tawon, IV bunglon) adalah .... (A. I & II | B. I & III | C. II & III | D. II & IV)',
        image: '/assets/materi/bab17_soal_p.png',
        answer: 'D. II dan IV',
        explanation: 'Belalang daun (P), gurita (II), dan bunglon (IV) sama-sama melindungi diri dengan menyesuaikan tampilan/warna tubuh terhadap lingkungan (kamuflase/mimikri).',
      },
      {
        title: 'Contoh Soal 2 (Pasangan Adaptasi Tugas Edo)',
        question:
          'Edo menjodohkan: (i) pohon salak -> duri tajam, (ii) landak semut -> lidah lengket, (iii) venus flytrap -> bau feromon, (iv) gajah -> bau khas. Hasil pasangan Edo yang tepat adalah .... (A. i & ii | B. i & iii | C. ii & iv | D. iii & iv)',
        image: '/assets/materi/bab17_soal_edo.png',
        answer: 'A. (i) dan (ii)',
        explanation: 'Pohon salak memiliki duri tajam pelindung diri (i tepat), dan landak semut memiliki lidah panjang lengket penangkap serangga (ii tepat). Bau feromon dimiliki semut, bukan venus flytrap.',
      },
    ],
    caseStudy: 'Cacing tanah memiliki kelenjar penghasil zat kapur sebagai adaptasi fisiologi untuk menetralkan keasaman makanan yang ditelannya.',
    misconception: 'Rafflesia arnoldii dan Amorphophallus titanum sama-sama mengeluarkan bau busuk penarik lalat, tetapi hanya Rafflesia yang merupakan tumbuhan parasit tanpa akar/batang/daun sejati.',
  },
  18: {
    subtitle: 'Bab VII · Hubungan Komponen Biotik-Abiotik & Ekosistem (Bagian D)',
    concept: 'Pelestarian Lingkungan & Penanganan Kerusakan Ekosistem',
    points: [
      'Menjaga ekosistem tetap sehat melibatkan pengurangan limbah, pemilahan & daur ulang sampah, penghijauan (reboisasi & tebang pilih-tebang tanam), penghematan SDA, terasering lahan miring, reklamasi pantai, cagar alam/suaka margasatwa, menjaga resapan air, rotasi tanaman, dan penanaman bakau.',
      'Aktivitas manusia yang merusak ekosistem meliputi penebangan/pembakaran hutan, pupuk & pestisida kimia berlebihan (memicu hama kebal & merusak mikroorganisme tanah), perburuan liar, pencemaran air (bom/racun/setrum ikan & ambil terumbu karang), limbah pabrik, urbanisasi, bahan bakar fosil, dan pertambangan liar.',
      'Penanganan kasus nyata disesuaikan jenis kerusakannya: reklamasi & ekowisata untuk bekas tambang; bakau, terumbu karang, & pemecah ombak untuk abrasi pantai; kompos & daur ulang untuk gunungan sampah; serta pengelolaan limbah rumah tangga & perangkap sampah untuk sungai tercemar.',
    ],
    sections: [
      {
        title: 'Dampak Buruk Aktivitas Perusak Ekosistem',
        items: [
          'Penebangan & pembakaran hutan: memicu perubahan iklim, hilangnya mata air, tanah tandus erosi, hilangnya habitat, banjir/longsor, serta kabut asap.',
          'Pupuk & pestisida berlebih: membunuh organisme bukan sasaran, memunculkan hama baru/kebal, merusak kesuburan tanah, dan membahayakan kesehatan.',
          'Perburuan liar & perusakan laut (bom/racun/setrum, pengambilan karang): mengurangi keanekaragaman hayati, memutus regenerasi ikan kecil, dan meningkatkan abrasi.',
          'Pembangunan pabrik, urbanisasi, & energi fosil: limbah beracun mencemari air sumur, mengurangi daerah resapan air, dan meningkatkan gas rumah kaca pemicu pemanasan global.',
          'Pertambangan berlebihan: meninggalkan lahan tandus tak bervegetasi, debu pernapasan, tanah tidak stabil rawan longsor, dan turunnya kesuburan tanah.',
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Pemulihan Lahan Tambang)',
        question:
          'Gambar memperlihatkan aktivitas penambangan terbuka yang merusak bentang alam. Tentukan Benar/Salah upaya mengatasinya:\n1. Menggali dasar sungai lebih dalam lagi\n2. Melakukan reklamasi lahan penambangan\n3. Menerapkan ekowisata daripada penambangan ilegal',
        image: '/assets/materi/bab18_soal_tambang.png',
        answer: 'Salah - Benar - Benar',
        explanation: 'Menggali sungai lebih dalam justru memperparah kerusakan erosi/longsor, sedangkan reklamasi lahan dan alih fungsi menjadi ekowisata memulihkan ekosistem bekas tambang.',
      },
      {
        title: 'Contoh Soal 2 (Penanganan Abrasi Pantai & Gunungan Sampah)',
        question:
          'Untuk mengatasi abrasi pantai karena faktor alam dari daftar: (1) penanaman pohon bakau, (2) pelestarian terumbu karang, (3) perluasan tambang pasir, (4) pembatasan wisatawan, (5) pembuatan pemecah ombak, (6) TPA di pesisir. Pilihan tepat adalah .... (A. 1,2,3 | B. 1,2,5 | C. 2,3,4 | D. 4,5,6)',
        answer: 'B. (1), (2), dan (5)',
        explanation: 'Penanaman bakau (1), pelestarian terumbu karang (2), dan pemecah ombak gelombang laut (5) langsung menahan energi gelombang penyebab abrasi pantai. Untuk masalah gunungan sampah, solusinya mengolah sampah organik menjadi kompos dan mendaur ulang sampah anorganik.',
      },
      {
        title: 'Contoh Soal 3 (Mengatasi Pencemaran Air Sungai)',
        question:
          'Dua anak melihat sungai yang dulunya jernih kini dipenuhi busa dan sampah. Pilih cara tepat mengatasinya (lebih dari satu):\n[ ] Mengelola limbah rumah tangga\n[ ] Membangun tanggul di sepanjang aliran sungai\n[ ] Membuat perangkap sampah dan membersihkan secara berkala',
        image: '/assets/materi/bab18_soal_komik_sungai.png',
        answer: 'Pernyataan 1 dan 3',
        explanation: 'Tanggul tidak membersihkan air tercemar; solusinya adalah mengelola limbah rumah tangga sebelum masuk sungai (1) serta memasang perangkap sampah dan pembersihan berkala (3).',
      },
    ],
    caseStudy: 'Reklamasi lahan bekas tambang mengembalikan lapisan tanah subur dan vegetasi penutup lahan sehingga air kembali meresap dan risiko longsor berkurang.',
    misconception: 'Menambah jumlah bak penampungan sampah saja tidak menyelesaikan masalah tumpukan sampah jika tidak disertai pengomposan organik dan daur ulang anorganik.',
  },
  19: {
    subtitle: 'Bab IX · Gelombang Bunyi dan Cahaya (Bagian A)',
    concept: 'Lima Sifat Cahaya dan Penerapannya',
    points: [
      'Sumber cahaya utama adalah Matahari; sumber lainnya berupa lampu, senter, dan api.',
      'Cahaya merambat lurus: dibuktikan oleh terbentuknya bayangan ketika cahaya terhalang benda gelap.',
      'Cahaya menembus benda bening: cahaya melewati kaca, piring bening, atau air jernih.',
      'Cahaya dapat dipantulkan (refleksi): permukaan halus dan rata seperti cermin memantulkan cahaya dengan sudut datang sama dengan sudut pantul.',
      'Cahaya dapat diuraikan (dispersi) menjadi spektrum warna pelangi lewat prisma/gelembung sabun, serta dapat dibiaskan (refraksi) saat melewati dua medium berbeda kerapatan seperti udara ke air (pensil/sedotan terlihat patah).',
    ],
    images: [
      { src: '/assets/materi/bab19_cahaya_lurus.png', caption: 'Cahaya merambat lurus menghasilkan bayangan ketika terhalang batu.' },
      { src: '/assets/materi/bab19_cahaya_bening.png', caption: 'Cahaya menembus gelas kaca sebagai benda bening.' },
      { src: '/assets/materi/bab19_cahaya_pantul.png', caption: 'Pemantulan cahaya pada permukaan cermin datar yang halus.' },
      { src: '/assets/materi/bab19_cahaya_urai.png', caption: 'Penguraian warna spektrum pelangi pada gelembung air sabun.' },
      { src: '/assets/materi/bab19_pembiasan_pensil.png', caption: 'Pembiasan cahaya membuat pensil tampak patah saat dicelupkan ke air.' },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Tiga Gambar Sifat Cahaya)',
        question:
          'Perhatikan Gambar 1 (bayangan apel di cermin), Gambar 2 (bayang-bayang pohon di tanah), Gambar 3 (sinar senter menembus piring kaca). Tentukan Benar/Salah:\n1. Gambar 1 menunjukkan cahaya dapat dipantulkan\n2. Gambar 2 menunjukkan cahaya dibiaskan\n3. Gambar 3 menunjukkan cahaya merambat lurus dan menembus benda bening',
        image: '/assets/materi/bab19_soal_3gambar.png',
        answer: 'Benar - Salah - Benar',
        explanation: 'Gambar 1 adalah pemantulan pada cermin (benar); Gambar 2 adalah bayang-bayang karena cahaya merambat lurus terhalang pohon (bukan dibiaskan); Gambar 3 cahaya senter merambat lurus menembus piring bening (benar).',
      },
      {
        title: 'Contoh Soal 2 (Sedotan di Gelas Berisi Air)',
        question:
          'Edo memasukkan sedotan ke dalam gelas kaca berisi air dan melihatnya tampak patah. Sifat cahaya pada peristiwa tersebut adalah .... (A. merambat lurus, menembus benda bening, dan dapat dibiaskan | B. menembus benda bening, diuraikan, dipantulkan | C. dipantulkan, menembus benda bening, merambat lurus | D. merambat lurus, diuraikan, dipantulkan)',
        image: '/assets/materi/bab19_soal_sedotan.png',
        answer: 'A. merambat lurus, menembus benda bening, dan dapat dibiaskan',
        explanation: 'Cahaya merambat lurus menembus gelas kaca bening lalu mengalami pembiasan (pembelokan arah) saat berpindah dari medium udara ke air sehingga sedotan tampak patah.',
      },
    ],
    caseStudy: 'Gelembung sabun memantulkan cahaya putih dari permukaan luar dan dalamnya sekaligus sehingga terjadi interferensi dan penguraian menjadi warna pelangi.',
    misconception: 'Munculnya bayang-bayang pohon bukan disebabkan pembiasan cahaya, melainkan bukti bahwa cahaya merambat lurus dan tidak menembus benda gelap.',
  },
  20: {
    subtitle: 'Bab IX · Gelombang Bunyi dan Cahaya (Bagian B)',
    concept: 'Perambatan Bunyi & Faktor Tinggi Rendah Nada',
    points: [
      'Bunyi berasal dari getaran suatu benda dan memerlukan medium perantara (padat, cair, atau gas) untuk merambat sehingga tidak dapat terdengar di ruang hampa udara.',
      'Percobaan botol air DITIUP: makin banyak air dalam botol berarti makin sedikit sisa ruang udara di dalamnya sehingga getaran udara lebih cepat dan nada terdengar makin TINGGI.',
      'Percobaan botol/gelas air DIPUKUL: botol kosong atau berair paling sedikit menghasilkan nada paling TINGGI karena cairan yang sedikit tidak banyak menahan getaran botol; makin banyak air membuat getaran melambat dan nada makin RENDAH.',
      'Alat musik pukul (kolintang, gong, gamelan): bilah kayu lebih pendek atau gong berukuran lebih kecil bergetar lebih cepat menghasilkan nada lebih TINGGI, sedangkan bilah panjang atau gong besar menghasilkan nada lebih RENDAH.',
    ],
    images: [
      { src: '/assets/materi/bab20_botol_ditiup.png', caption: 'Ditiup: botol dengan air paling banyak (udara sedikit) bernada paling tinggi.' },
      { src: '/assets/materi/bab20_botol_dipukul.png', caption: 'Dipukul: botol kosong/air paling sedikit bergetar paling cepat (nada tertinggi).' },
      { src: '/assets/materi/bab20_kolintang.png', caption: 'Kolintang: bilah kayu panjang bernada rendah, bilah pendek bernada tinggi.' },
      { src: '/assets/materi/bab20_gong.png', caption: 'Gong: ukuran besar bergetar lambat bernada rendah, ukuran kecil bergetar cepat bernada tinggi.' },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Empat Gelas Air Dipukul Sendok)',
        question:
          'Adik memukul empat gelas berisi air dengan ketinggian berbeda: 1 (sedang-penuh), 2 (paling penuh), 3 (setengah), 4 (paling sedikit). Urutan gelas dari nada tertinggi adalah .... (A. 4-3-2-1 | B. 4-3-1-2 | C. 2-1-3-4 | D. 1-2-3-4)',
        image: '/assets/materi/bab20_soal_gelas.png',
        answer: 'B. 4 - 3 - 1 - 2',
        explanation: 'Saat dipukul, gelas dengan isi air paling sedikit memiliki ruang tahanan cairan paling kecil sehingga bergetar paling cepat dan bernada paling tinggi: urutannya dari air paling sedikit adalah 4 -> 3 -> 1 -> 2.',
      },
      {
        title: 'Contoh Soal 2 (Bilah Gamelan P, Q, R, S)',
        question:
          'Sebuah alat musik gamelan dipukul berurutan pada bilah pendek ke panjang (P -> Q -> R -> S). Pilih pernyataan yang benar (lebih dari satu):\n[ ] Bunyi nada tertinggi dihasilkan oleh bilah bertanda huruf S\n[ ] Bilah Q menghasilkan bunyi dengan nada lebih tinggi daripada bilah R dan S\n[ ] Bunyi bilah R memiliki nada lebih rendah daripada bilah Q',
        image: '/assets/materi/bab20_soal_gamelan.png',
        answer: 'Pernyataan 2 dan 3 benar',
        explanation: 'Bilah S paling panjang sehingga menghasilkan nada paling rendah (pernyataan 1 salah). Bilah Q lebih pendek daripada R dan S sehingga bernada lebih tinggi, sedangkan R lebih panjang daripada Q sehingga bernada lebih rendah.',
      },
    ],
    caseStudy: 'Jika dua botol identik diisi air setengah dan seperempat lalu ditiup, botol setengah air berbunyi lebih tinggi; sebaliknya jika keduanya dipukul sendok, botol seperempat air berbunyi lebih tinggi.',
    misconception: 'Jangan menyamakan aturan botol DITIUP dan botol DIPUKUL karena yang bergetar saat ditiup adalah kolom udara, sedangkan saat dipukul yang bergetar adalah dinding botol beserta massa air di dalamnya.',
  },
  21: {
    subtitle: 'Bab X · Penghematan Energi, Energi Alternatif & Mitigasi Perubahan Iklim',
    concept: 'Tujuh Sumber Energi Alternatif Terbarukan dan Pemanfaatannya',
    points: [
      'Energi alternatif adalah sumber energi terbarukan ramah lingkungan pengganti bahan bakar fosil (minyak, batu bara, gas alam) untuk mengurangi ketergantungan fosil, mencegah kelangkaan energi, mengurangi polusi udara, dan menjaga kualitas lingkungan.',
      'Tujuh energi alternatif: Tenaga surya (panel/sel surya), Tenaga angin (aerogenerator), Tenaga panas bumi (geothermal), Tenaga ombak dan pasang surut, Tenaga air (turbin/kincir air & generator), Tenaga nuklir (uranium memanaskan air pemutar turbin), dan Biomassa (biofuel dari tebu, biogas dari kotoran hewan, biodiesel dari biji jarak/kelapa/sawit, bioetanol dari singkong/kentang).',
      'Kekurangan energi alternatif antara lain biaya instalasi awal yang tinggi serta ketergantungan pada kondisi alam setempat.',
    ],
    images: [
      { src: '/assets/materi/bab21_panel_surya.png', caption: 'Pembangkit tenaga surya mengubah cahaya matahari langsung menjadi listrik lewat panel surya.' },
      { src: '/assets/materi/bab21_tenaga_air.png', caption: 'Tenaga air memanfaatkan aliran sungai stabil memutar kincir/turbin dan dinamo.' },
      { src: '/assets/materi/bab21_biomassa_biogas.png', caption: 'Konversi energi biomassa dan instalasi biogas dari kotoran ternak untuk memasak & penerangan.' },
    ],
    tables: [
      {
        title: 'Tujuh Sumber Energi Alternatif dan Cara Kerjanya',
        headers: ['No', 'Jenis Energi Alternatif', 'Prinsip Kerja & Syarat / Bahan Baku'],
        rows: [
          ['1', 'Tenaga Surya', 'Panel surya/sel surya mengubah cahaya matahari menjadi listrik; butuh paparan matahari memadai.'],
          ['2', 'Tenaga Angin', 'Angin memutar baling-baling penggerak generator (aerogenerator); butuh kecepatan angin cukup & konsisten.'],
          ['3', 'Tenaga Panas Bumi', 'Uap panas geologi kerak bumi memutar turbin generator (geothermal).'],
          ['4', 'Tenaga Ombak & Pasang Surut', 'Aliran air laut pasang surut harian memutar turbin generator secara terus-menerus.'],
          ['5', 'Tenaga Air', 'Aliran sungai stabil disalurkan memutar kincir/turbin dan dinamo generator.'],
          ['6', 'Tenaga Nuklir', 'Batang uranium/elemen radioaktif memanaskan air menghasilkan uap pemutar turbin generator.'],
          ['7', 'Biomassa', 'Konversi limbah pertanian/organik menjadi biofuel (tebu), biogas (kotoran hewan), biodiesel (biji jarak, kelapa, sawit), dan bioetanol (singkong, kentang).'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Perencanaan Desa Oleh Pak Edo)',
        question:
          'Pak Edo menyurvei desa di lembah dengan sungai beraliran deras dan stabil sepanjang tahun, namun sinar matahari terhalang pegunungan. Pemanfaatan energi alternatif paling tepat adalah .... (A. panas bumi | B. genset bensin | C. sel surya | D. aliran air memutar turbin generator)',
        image: '/assets/materi/bab21_soal_pak_edo.png',
        answer: 'D. memanfaatkan aliran air untuk memutar turbin yang terhubung dengan generator listrik',
        explanation: 'Karena matahari sering terhalang pegunungan namun aliran air sungai deras dan stabil sepanjang tahun, pembangkit paling tepat adalah PLTA skala kecil / mikrohidro.',
      },
      {
        title: 'Contoh Soal 2 (Infografis Potensi Wilayah)',
        question:
          'Infografis menunjukkan angin lemah, panas bumi lemah, tetapi penyinaran matahari cerah stabil sepanjang tahun dan terdapat sungai besar beraliran deras. Pembangkit tepat adalah .... (A. PLTB & PLTA | B. PLTU & PLTN | C. PLTS & PLTA | D. PLTU & PLTB)',
        image: '/assets/materi/bab21_soal_infografis.png',
        answer: 'C. Pembangkit Listrik Tenaga Surya (PLTS) dan Pembangkit Listrik Tenaga Air (PLTA)',
        explanation: 'Dua sumber daya paling berpotensi pada infografis adalah matahari cerah stabil sepanjang tahun (PLTS) dan sungai besar berarus deras (PLTA).',
      },
    ],
    caseStudy: 'Peternak sapi perah menyalurkan kotoran ternak ke digester biogas sehingga menghasilkan gas metana untuk menyalakan kompor sekaligus ampas pupuk organik.',
    misconception: 'Jangan tertukar bahan bakar biomassa: BIODIESEL dibuat dari minyak biji jarak, kelapa, dan sawit; BIOETANOL dibuat dari umbi-umbian seperti singkong dan kentang; BIOGAS dibuat dari kotoran hewan.',
  },
  22: {
    subtitle: 'Bab XI · Sistem Tata Surya (Bagian A)',
    concept: 'Delapan Planet, Pengelompokannya, dan Karakteristik Tiap Planet',
    points: [
      'Tata surya adalah sistem benda langit yang berpusat pada Matahari dan dikelilingi delapan planet beserta satelit, komet, dan asteroid.',
      'Planet Inferior berada di dalam orbit Bumi (Merkurius, Venus), sedangkan Planet Superior berada di luar orbit Bumi (Mars, Jupiter, Saturnus, Uranus, Neptunus).',
      'Planet Terestrial tersusun dari batuan kecil dengan atmosfer tipis (Merkurius, Venus, Bumi, Mars); Planet Jovian tersusun dari gas, cairan, dan es tebal berukuran besar (Jupiter, Saturnus, Uranus, Neptunus).',
      'Berdasarkan letaknya terhadap sabuk asteroid (antara Mars dan Jupiter): Planet Dalam adalah Merkurius, Venus, Bumi, Mars; Planet Luar adalah Jupiter, Saturnus, Uranus, Neptunus.',
    ],
    images: [
      { src: '/assets/materi/bab22_tata_surya.png', caption: 'Susunan tata surya beserta jarak, suhu, kala revolusi, dan kala rotasi tiap planet.' },
      { src: '/assets/materi/bab22_planet_dalam_luar.png', caption: 'Pengelompokan Planet Dalam (bebatuan) dan Planet Luar (gas raksasa) dibatasi sabuk asteroid.' },
    ],
    tables: [
      {
        title: 'Karakteristik Delapan Planet dalam Tata Surya',
        headers: ['No', 'Planet', 'Sebutan / Ciri Khas', 'Atmosfer & Satelit', 'Jarak / Diameter / Gerak'],
        rows: [
          ['1', 'Merkurius', 'Planet terdekat dari Matahari', 'Atmosfer sangat tipis; tidak punya satelit', '58 juta km | 4.900 km | Kala revolusi tercepat (88 hari)'],
          ['2', 'Venus', 'Planet terpanas, kembaran Bumi, bintang kejora/pagi/sore/timur/barat/fajar/senja', 'CO2 tebal, sedikit H2, N2, uap air; tidak punya satelit', '108 juta km | 12.100 km | Rotasi lebih lama dari revolusi; arah rotasi timur ke barat'],
          ['3', 'Bumi', 'Planet berpenghuni kaya oksigen & air cair', 'Banyak O2, N2, CO2, uap air; satelit: Bulan', '150 juta km | 12.750 km | Revolusi 365¼ hari (kabisat 366 hari), rotasi 1 hari (24 jam)'],
          ['4', 'Mars', 'Planet merah, si joko belek', 'Gas CO2 dan nitrogen; satelit: Phobos dan Deimos', '228 juta km | 6.800 km | Revolusi 687 hari'],
          ['5', 'Jupiter', 'Raja langit, si planet raksasa (terbesar)', 'Hidrogen dan helium; satelit terbesar Ganymede, Io, Europa, Callisto', '778 juta km | 142.700 km | Kala rotasi tercepat (±10 jam)'],
          ['6', 'Saturnus', 'Planet tercantik, planet bercincin', 'Hidrogen, helium, sedikit metana & amonia; satelit terbesar Titan', '1.425 juta km | 120.000 km | Revolusi 29 tahun Bumi'],
          ['7', 'Uranus', 'Planet terdingin, mengelinding seperti bola', 'Hidrogen, helium, metana; 27 satelit (Titania, Miranda, Ariel, Umbriel, Oberon)', '2.867 juta km | 50.800 km | Arah rotasi timur ke barat (berlawanan jarum jam)'],
          ['8', 'Neptunus', 'Si pembuat ulah (sering beredar keluar orbitnya)', 'Gas hidrogen dan helium; satelit terbesar Triton, Nereid, Proteus', '4.487 juta km | 48.600 km | Kala revolusi terlama (165 tahun)'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Potongan Orbit Planet 1–4)',
        question:
          'Pada gambar orbit terdalam ke-4, planet nomor 2 diketahui berotasi dari timur ke barat (Venus). Planet nomor 1, 3, dan 4 berturut-turut adalah .... (A. Merkurius, Bumi, Mars | B. Mars, Saturnus, Uranus | C. Bumi, Jupiter, Saturnus | D. Jupiter, Uranus, Neptunus)',
        image: '/assets/materi/bab22_soal_orbit4.png',
        answer: 'A. Merkurius, Bumi, Mars',
        explanation: 'Orbit ke-1 dari Matahari adalah Merkurius, ke-2 adalah Venus (rotasi timur ke barat), ke-3 adalah Bumi, dan ke-4 adalah Mars.',
      },
      {
        title: 'Contoh Soal 2 (Urutan Planet 1–8 dari Terluar)',
        question:
          'Pada gambar urutan 1 (terluar) hingga 8 (terdekat Matahari), planet yang jarak revolusinya paling panjang dan planet kaya oksigen ditunjukkan nomor .... (A. 1 dan 6 | B. 2 dan 7 | C. 3 dan 5 | D. 4 dan 8)',
        image: '/assets/materi/bab22_soal_urutan8.png',
        answer: 'A. 1 dan 6',
        explanation: 'Neptunus (nomor 1) berada paling jauh dari Matahari sehingga jarak revolusinya terpanjang, sedangkan Bumi (nomor 6 dari urutan terluar ke dalam) kaya akan oksigen.',
      },
    ],
    caseStudy: 'Venus memiliki suhu permukaan lebih panas dibandingkan Merkurius meskipun lebih jauh dari Matahari karena atmosfer karbon dioksidanya yang sangat tebal memerangkap panas.',
    misconception: 'Dua planet yang berotasi dari timur ke barat (berlawanan arah planet umumnya) adalah Venus dan Uranus.',
  },
  23: {
    subtitle: 'Bab XI · Sistem Tata Surya (Bagian B)',
    concept: 'Rotasi Bumi, Revolusi Bumi, serta Gerakan Bulan',
    points: [
      'Rotasi Bumi adalah perputaran Bumi pada porosnya dari barat ke timur selama 24 jam (1 hari).',
      'Revolusi Bumi adalah peredaran Bumi mengelilingi Matahari selama 365¼ hari, sedangkan setiap 4 tahun sekali pada tahun kabisat berjumlah 366 hari.',
      'Bulan melakukan tiga gerakan sekaligus: berotasi pada porosnya, berevolusi mengelilingi Bumi (keduanya membutuhkan waktu sama yaitu sekitar 29,5 hari), dan bersama Bumi mengelilingi Matahari.',
      'Karena waktu rotasi dan revolusi Bulan sama (29,5 hari), bagian wajah Bulan yang menghadap ke Bumi selalu tampak sama.',
    ],
    images: [
      { src: '/assets/materi/bab23_rotasi_bumi.png', caption: 'Rotasi Bumi berputar pada porosnya dari arah barat ke timur selama 24 jam.' },
      { src: '/assets/materi/bab23_revolusi_bumi.png', caption: 'Revolusi Bumi mengelilingi Matahari selama 365¼ hari (tahun kabisat 366 hari).' },
    ],
    tables: [
      {
        title: 'Perbandingan Dampak Rotasi Bumi dan Revolusi Bumi',
        headers: ['Dampak Rotasi Bumi (Poros, 24 jam)', 'Dampak Revolusi Bumi (Keliling Matahari, 365¼ hari)'],
        rows: [
          ['Terjadinya pergantian siang dan malam', 'Terjadinya pergantian musim'],
          ['Gerak semu harian Matahari (terbit di timur, tenggelam di barat)', 'Gerak semu tahunan Matahari'],
          ['Perbedaan waktu di berbagai belahan dunia (WIB, WITA, WIT)', 'Perbedaan lamanya waktu siang dan malam di berbagai belahan Bumi'],
          ['Pembelokan arah angin dan arus laut', 'Terlihatnya rasi bintang yang berbeda setiap bulan'],
          ['Bentuk Bumi sedikit pepat di kutub dan menggembung di khatulistiwa', 'Dasar penanggalan kalender Masehi dan adanya tahun kabisat'],
        ],
      },
      {
        title: 'Lima Dampak Rotasi dan Revolusi Bulan (29,5 hari)',
        headers: ['Dampak Gerak Bulan', 'Penjelasan'],
        rows: [
          ['Wajah Bulan selalu tampak sama', 'Waktu rotasi dan revolusi Bulan sama (29,5 hari) sehingga permukaan yang menghadap Bumi selalu sama.'],
          ['Terjadinya fase-fase Bulan', 'Perubahan bentuk tampak Bulan (Bulan baru, sabit, paruh, cembung, purnama) akibat perubahan posisi terhadap Bumi & Matahari.'],
          ['Pasang surut air laut', 'Gaya tarik gravitasi Bulan menarik air laut; bagian Bumi menghadap/membelakangi Bulan mengalami pasang, sisi lain surut.'],
          ['Gerhana Bulan & Gerhana Matahari', 'Terjadi saat Matahari, Bumi, dan Bulan berada tepat pada satu garis lurus.'],
          ['Dasar kalender Hijriah / Komariah', 'Perhitungan penanggalan kalender Hijriah didasarkan pada kala revolusi Bulan mengelilingi Bumi.'],
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Akibat Gerakan Rotasi Bumi)',
        question:
          'Gambar menunjukkan Bumi berputar pada sumbunya (kutub utara–selatan). Pilih semua akibat gerakan tersebut (lebih dari satu):\n[ ] Belahan Bumi utara menghangat sementara selatan mendingin\n[ ] Matahari seolah berpindah posisi dari timur ke barat\n[ ] Terjadinya peristiwa pergantian siang dan malam di permukaan Bumi',
        image: '/assets/materi/bab23_soal_rotasi.png',
        answer: 'Pernyataan 2 dan 3',
        explanation: 'Gambar menampilkan rotasi Bumi yang mengakibatkan gerak semu harian Matahari dari timur ke barat dan pergantian siang-malam. Pergantian musim hangat-dingin merupakan dampak revolusi Bumi.',
      },
      {
        title: 'Contoh Soal 2 (Poster Kelompok 1, 2, dan 3)',
        question:
          'Kelompok 1 menulis perbedaan lamanya siang-malam sebagai akibat rotasi dan perbedaan waktu sebagai akibat revolusi, sedangkan Kelompok 2 dan 3 memetakan akibat rotasi & revolusi secara tepat. Kelompok yang benar adalah ....',
        image: '/assets/materi/bab23_soal_poster3.png',
        answer: 'Kelompok 2 dan 3',
        explanation: 'Pada poster Kelompok 1 tertukar dua poinnya: perbedaan lamanya siang dan malam adalah dampak revolusi Bumi, sedangkan perbedaan waktu (WIB/WITA/WIT) adalah dampak rotasi Bumi.',
      },
    ],
    caseStudy: 'Ketika di Yogyakarta pukul 08.00 WIB, waktu di Jayapura sudah menunjukkan pukul 10.00 WIT karena Bumi berotasi dari barat ke timur sehingga wilayah timur lebih dahulu menghadap Matahari.',
    misconception: 'Jangan tertukar antara "pergantian siang dan malam" (akibat ROTASI Bumi) dengan "perbedaan lamanya waktu siang dan malam" (akibat REVOLUSI Bumi).',
  },
  24: {
    subtitle: 'Bab XI · Sistem Tata Surya (Bagian C)',
    concept: 'Umbra, Penumbra, Gerhana Matahari, dan Gerhana Bulan',
    points: [
      'Gerhana terjadi ketika cahaya Matahari terhalang oleh benda langit lain sehingga bayangan jatuh ke benda langit di belakangnya.',
      'Umbra adalah bayangan inti yang paling gelap (penghalangan penuh), sedangkan Penumbra adalah bayangan samar di sekitar umbra (penghalangan sebagian).',
      'Gerhana Matahari terjadi ketika Bulan berada di antara Matahari dan Bumi (fase Bulan baru): terdiri dari Gerhana Matahari Total (di umbra), Sebagian (di penumbra), dan Cincin (di perpanjangan umbra Bulan saat terjauh).',
      'Gerhana Bulan terjadi ketika Bumi berada di antara Matahari dan Bulan (fase Bulan purnama): terdiri dari Gerhana Bulan Total (seluruh Bulan di umbra), Sebagian (sebagian di umbra & penumbra), dan Penumbra (seluruh Bulan di penumbra).',
    ],
    images: [
      { src: '/assets/materi/bab24_gerhana_matahari.png', caption: 'Posisi gerhana Matahari: Matahari - Bulan - Bumi dalam satu garis lurus.' },
      { src: '/assets/materi/bab24_jenis_gerhana_matahari.png', caption: 'Tiga jenis gerhana Matahari: Total, Sebagian, dan Cincin.' },
      { src: '/assets/materi/bab24_gerhana_bulan.png', caption: 'Posisi gerhana Bulan: Matahari - Bumi - Bulan dalam satu garis lurus.' },
      { src: '/assets/materi/bab24_jenis_gerhana_bulan.png', caption: 'Tiga jenis gerhana Bulan: Total (kemerahan), Sebagian, dan Penumbra.' },
    ],
    sections: [
      {
        title: 'Perbandingan Jenis Gerhana Matahari & Gerhana Bulan',
        items: [
          'Gerhana Matahari Total: terjadi pada bagian Bumi yang terkena bayangan umbra Bulan.',
          'Gerhana Matahari Sebagian: terjadi pada bagian Bumi yang terkena bayangan penumbra Bulan.',
          'Gerhana Matahari Cincin: terjadi pada bagian Bumi yang terkena perpanjangan bayangan umbra Bulan.',
          'Gerhana Bulan Total: seluruh permukaan Bulan masuk ke dalam bayangan umbra Bumi (tampak kemerahan karena pembelokan cahaya oleh atmosfer Bumi).',
          'Gerhana Bulan Sebagian: hanya sebagian permukaan Bulan yang masuk umbra Bumi dan sebagian di penumbra.',
          'Gerhana Bulan Penumbra: seluruh bagian Bulan hanya masuk ke bayangan penumbra (tampak redup, mirip purnama biasa).',
        ],
      },
    ],
    examples: [
      {
        title: 'Contoh Soal 1 (Skema Gerhana w, x, y, dan z)',
        question:
          'Perhatikan 4 posisi gerhana: (w) Bulan dekat Bumi umbra mengenai Bumi, (x) dan (y) Bumi di antara Matahari dan Bulan, (z) Bulan lebih jauh sehingga perpanjangan umbra jatuh ke Bumi. Gambar Gerhana Matahari Total dan Cincin berturut-turut adalah .... (A. w & y | B. w & z | C. x & y | D. x & z)',
        image: '/assets/materi/bab24_soal_wxyz.png',
        answer: 'B. (w) dan (z)',
        explanation: 'Posisi (w) menunjukkan umbra Bulan langsung mengenai permukaan Bumi (Gerhana Matahari Total), sedangkan posisi (z) menunjukkan perpanjangan umbra mengenai Bumi (Gerhana Matahari Cincin).',
      },
      {
        title: 'Contoh Soal 2 (Posisi Bulan Nomor 1–4)',
        question:
          'Pada skema Gerhana Bulan dengan posisi orbit Bulan nomor 1, 2, 3, dan 4, posisi Bulan ketika terjadi gerhana bulan total ditunjukkan oleh gambar nomor .... (A. 1 | B. 2 | C. 3 | D. 4)',
        image: '/assets/materi/bab24_soal_posisi14.png',
        answer: 'C. 3',
        explanation: 'Gerhana Bulan Total terjadi apabila seluruh permukaan Bulan masuk tepat ke dalam daerah bayangan inti (umbra) Bumi, yang pada gambar berada tepat di posisi nomor 3.',
      },
    ],
    caseStudy: 'Pada saat Gerhana Bulan Total, piringan Bulan terlihat berwarna merah tembaga karena cahaya Matahari yang melewati atmosfer Bumi dibiaskan menuju umbra.',
    misconception: 'Gerhana Bulan Penumbra tidak membuat Bulan gelap gulita; Bulan hanya terlihat sedikit redup dan hampir sama dengan Bulan purnama biasa.',
  },
};

export const allBadges: BadgeDefinition[] = [
  { id: 'b1', name: 'Langkah Pertama', desc: 'Lulus bab 1', iconName: 'footprints', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b2', name: 'Pecinta Alam', desc: 'Kuasai Bab 1-3', iconName: 'leaf', accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800' },
  { id: 'b3', name: 'Dokter Cilik', desc: 'Kuasai Organ Tubuh', iconName: 'stethoscope', accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800' },
  { id: 'b4', name: 'Master Energi', desc: 'Kuasai Bab 5 & 6', iconName: 'zap', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b5', name: 'Astronot Cilik', desc: 'Paham Tata Surya', iconName: 'rocket', accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800' },
  { id: 'b6', name: 'Sempurna!', desc: 'Dapat Nilai 100', iconName: 'star', accent: 'text-amber-500 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b7', name: 'Rajin Belajar', desc: 'Selesaikan 5 Kuis', iconName: 'book', accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800' },
  { id: 'b8', name: 'Bintang Kecil', desc: 'Kumpulkan 100 XP', iconName: 'medal', accent: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50 border-orange-200 dark:border-orange-800' },
  { id: 'b9', name: 'Bintang Kejora', desc: 'Kumpulkan 500 XP', iconName: 'trophy', accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800' },
  { id: 'b10', name: 'Sang Penjelajah', desc: 'Tuntaskan 24 Bab', iconName: 'map', accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800' },
  { id: 'b11', name: 'Pahlawan Bumi', desc: 'Kuasai Pelestarian', iconName: 'globe', accent: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800' },
  { id: 'b12', name: 'Mata Elang', desc: 'Bab Sifat Cahaya', iconName: 'eye', accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800' },
  { id: 'b13', name: 'Master Gaya', desc: 'Lulus Kuis Gaya', iconName: 'magnet', accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800' },
  { id: 'b14', name: 'Penjaga Wujud', desc: 'Lulus Wujud Zat', iconName: 'droplets', accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800' },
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

export function generateQuestionsForChapter(
  chapterId: ChapterTarget,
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
  if (chapterId === 'eval_p1') {
    return [...tkadP1Questions];
  }
  if (chapterId === 'eval_p2') {
    return [...tkadP2Questions];
  }
  if (chapterId === 'eval_p3') {
    return [...tkadP3Questions];
  }
  if (chapterId === 'eval_prov') {
    return [...tkadProvQuestions];
  }

  const dedicated = chapterQuestionsBank[chapterId];
  if (dedicated && dedicated.length > 0) {
    return dedicated.map((q) => ({
      ...q,
      options: q.options ? [...q.options] : undefined,
      keys: q.keys ? [...q.keys] : undefined,
      statements: q.statements ? q.statements.map((s) => ({ ...s })) : undefined,
    }));
  }

  return (chapterQuestionsBank[1] ?? []).map((sample, idx) => ({
    ...sample,
    id: `q_${chapterId}_${idx + 1}`,
    chapterId,
    indicator: `${title} · ${sample.indicator}`,
    options: sample.options ? [...sample.options] : undefined,
  }));
}

export function buildInitialQuestionBank(): QuizQuestion[] {
  const list: QuizQuestion[] = [
    ...tkadP1Questions.map((q) => ({ ...q })),
    ...tkadP2Questions.map((q) => ({ ...q })),
    ...tkadP3Questions.map((q) => ({ ...q })),
    ...officialSlemanEvaluasiQuestions.map((q) => ({ ...q })),
    ...tkadProvQuestions.map((q) => ({ ...q })),
  ];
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
