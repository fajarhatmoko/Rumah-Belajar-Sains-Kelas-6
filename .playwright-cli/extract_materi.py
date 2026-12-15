import os, subprocess

CROPS = [
    (4, "bab01_mata.png", 0.20, 0.405, 0.77, 0.655),
    (6, "bab01_telinga.png", 0.20, 0.34, 0.67, 0.675),
    (9, "bab01_hidung.png", 0.175, 0.105, 0.495, 0.285),
    (9, "bab01_lidah.png", 0.175, 0.465, 0.68, 0.665),
    (10, "bab01_kulit.png", 0.135, 0.095, 0.66, 0.312),
    (10, "bab01_soal_telinga.png", 0.145, 0.495, 0.425, 0.635),
    (11, "bab01_soal_mata.png", 0.145, 0.11, 0.545, 0.295),
    (12, "bab02_met_kupu.png", 0.205, 0.48, 0.45, 0.635),
    (12, "bab02_met_belalang.png", 0.215, 0.71, 0.555, 0.86),
    (14, "bab02_soal_tts.png", 0.115, 0.615, 0.60, 0.875),
    (15, "bab02_soal_hewan4.png", 0.115, 0.415, 0.785, 0.555),
    (16, "bab03_soal_sda.png", 0.15, 0.335, 0.88, 0.51),
    (20, "bab04_soal_banjir.png", 0.125, 0.388, 0.455, 0.622),
    (25, "bab04_soal_oksigen.png", 0.235, 0.085, 0.765, 0.388),
    (26, "bab05_diagram_wujud.png", 0.235, 0.21, 0.745, 0.435),
    (28, "bab05_soal_peristiwa4.png", 0.12, 0.415, 0.635, 0.695),
    (29, "bab05_soal_bagan.png", 0.115, 0.22, 0.44, 0.412),
    (31, "bab06_listrik_gerak.png", 0.27, 0.455, 0.81, 0.605),
    (32, "bab06_listrik_panas.png", 0.27, 0.105, 0.745, 0.292),
    (34, "bab06_soal_bu_ani1.png", 0.14, 0.155, 0.775, 0.568),
    (35, "bab06_soal_bu_ani2.png", 0.145, 0.355, 0.81, 0.748),
    (38, "bab07_gaya_pegas.png", 0.23, 0.16, 0.77, 0.405),
    (39, "bab07_gaya_statis.png", 0.32, 0.12, 0.70, 0.265),
    (39, "bab07_gaya_gravitasi.png", 0.27, 0.38, 0.80, 0.515),
    (41, "bab07_soal_pancing.png", 0.185, 0.458, 0.495, 0.668),
    (42, "bab07_soal_pengaruh4.png", 0.21, 0.648, 0.62, 0.898),
    (46, "bab08_tengkorak.png", 0.205, 0.088, 0.68, 0.278),
    (46, "bab08_rangka_badan.png", 0.205, 0.40, 0.68, 0.715),
    (47, "bab08_gerak_atas.png", 0.245, 0.105, 0.555, 0.412),
    (47, "bab08_gerak_bawah.png", 0.245, 0.53, 0.615, 0.745),
    (49, "bab09_soal_sendi_klm.png", 0.145, 0.575, 0.43, 0.868),
    (50, "bab09_soal_sendi_klmno.png", 0.145, 0.38, 0.39, 0.592),
    (51, "bab10_otot_gerak.png", 0.18, 0.175, 0.415, 0.36),
    (53, "bab10_soal_otot_lurik.png", 0.185, 0.095, 0.51, 0.205),
    (54, "bab11_organ_napas.png", 0.17, 0.088, 0.785, 0.355),
    (56, "bab11_percobaan_balon.png", 0.22, 0.105, 0.645, 0.335),
    (56, "bab11_soal_qrs.png", 0.16, 0.50, 0.48, 0.692),
    (57, "bab11_soal_kartu.png", 0.17, 0.372, 0.60, 0.548),
    (58, "bab12_organ_cerna.png", 0.205, 0.35, 0.735, 0.605),
    (61, "bab12_soal_pqrs.png", 0.165, 0.175, 0.345, 0.385),
    (61, "bab12_soal_lambung.png", 0.155, 0.755, 0.345, 0.905),
    (62, "bab13_jantung.png", 0.205, 0.72, 0.735, 0.895),
    (63, "bab13_pembuluh_darah.png", 0.21, 0.11, 0.72, 0.43),
    (64, "bab13_siklus_nomor.png", 0.175, 0.375, 0.72, 0.772),
    (65, "bab13_soal_dayu.png", 0.14, 0.485, 0.815, 0.675),
    (66, "bab13_soal_oksigen.png", 0.15, 0.51, 0.44, 0.712),
    (67, "bab13_soal_skema.png", 0.135, 0.305, 0.425, 0.535),
    (74, "bab14_soal_poster4.png", 0.15, 0.68, 0.625, 0.918),
    (75, "bab14_soal_anemia.png", 0.155, 0.735, 0.555, 0.925),
    (76, "bab14_soal_jantung.png", 0.155, 0.63, 0.735, 0.855),
    (79, "bab14_soal_kartu_nawan.png", 0.15, 0.085, 0.91, 0.385),
    (81, "bab15_rantai_makanan.png", 0.15, 0.305, 0.76, 0.665),
    (83, "bab15_soal_sungai.png", 0.185, 0.22, 0.78, 0.435),
    (87, "bab16_soal_klm.png", 0.12, 0.15, 0.85, 0.31),
    (99, "bab17_soal_p.png", 0.115, 0.15, 0.885, 0.36),
    (100, "bab17_soal_edo.png", 0.145, 0.155, 0.77, 0.475),
    (102, "bab18_soal_tambang.png", 0.125, 0.15, 0.645, 0.33),
    (107, "bab18_soal_komik_sungai.png", 0.12, 0.085, 0.42, 0.285),
    (109, "bab19_cahaya_lurus.png", 0.18, 0.088, 0.72, 0.34),
    (109, "bab19_cahaya_bening.png", 0.18, 0.425, 0.83, 0.625),
    (110, "bab19_cahaya_pantul.png", 0.18, 0.085, 0.805, 0.335),
    (110, "bab19_cahaya_urai.png", 0.18, 0.44, 0.91, 0.655),
    (111, "bab19_pembiasan_pensil.png", 0.185, 0.085, 0.90, 0.365),
    (111, "bab19_soal_3gambar.png", 0.12, 0.445, 0.84, 0.56),
    (112, "bab19_soal_sedotan.png", 0.125, 0.22, 0.235, 0.345),
    (113, "bab20_botol_ditiup.png", 0.195, 0.085, 0.595, 0.245),
    (113, "bab20_botol_dipukul.png", 0.17, 0.418, 0.485, 0.54),
    (114, "bab20_kolintang.png", 0.18, 0.088, 0.715, 0.31),
    (114, "bab20_gong.png", 0.18, 0.535, 0.755, 0.745),
    (115, "bab20_soal_gelas.png", 0.125, 0.335, 0.495, 0.468),
    (116, "bab20_soal_gamelan.png", 0.125, 0.14, 0.40, 0.305),
    (117, "bab21_panel_surya.png", 0.18, 0.445, 0.49, 0.57),
    (118, "bab21_tenaga_air.png", 0.18, 0.665, 0.50, 0.84),
    (119, "bab21_biomassa_biogas.png", 0.18, 0.335, 0.83, 0.53),
    (120, "bab21_soal_pak_edo.png", 0.18, 0.145, 0.67, 0.425),
    (121, "bab21_soal_infografis.png", 0.18, 0.13, 0.805, 0.325),
    (122, "bab22_tata_surya.png", 0.15, 0.20, 0.87, 0.562),
    (123, "bab22_planet_dalam_luar.png", 0.21, 0.175, 0.91, 0.41),
    (128, "bab22_soal_orbit4.png", 0.14, 0.16, 0.69, 0.31),
    (128, "bab22_soal_urutan8.png", 0.135, 0.675, 0.655, 0.918),
    (129, "bab23_rotasi_bumi.png", 0.235, 0.44, 0.505, 0.602),
    (129, "bab23_revolusi_bumi.png", 0.235, 0.662, 0.535, 0.798),
    (131, "bab23_soal_rotasi.png", 0.175, 0.525, 0.49, 0.745),
    (132, "bab23_soal_poster3.png", 0.185, 0.455, 0.775, 0.72),
    (133, "bab24_gerhana_matahari.png", 0.195, 0.465, 0.96, 0.578),
    (133, "bab24_jenis_gerhana_matahari.png", 0.195, 0.665, 0.955, 0.778),
    (134, "bab24_gerhana_bulan.png", 0.20, 0.12, 0.955, 0.24),
    (134, "bab24_jenis_gerhana_bulan.png", 0.20, 0.325, 0.955, 0.445),
    (135, "bab24_soal_wxyz.png", 0.175, 0.165, 0.885, 0.435),
    (136, "bab24_soal_posisi14.png", 0.175, 0.14, 0.915, 0.398),
]

pages = sorted(set(c[0] for c in CROPS))
page_list = ",".join(str(p) for p in pages)
subprocess.run([
    "gs", "-dNOPAUSE", "-dBATCH", "-sDEVICE=png16m", "-r180",
    f"-sPageList={page_list}",
    "-sOutputFile=.playwright-cli/pdf_hi/seq_%03d.png",
    "public/assets/aistudio/Rangkuman_TKA_IPAS_Sembagi_e495bd03.pdf"
], check=True)

page_to_file = {p: f".playwright-cli/pdf_hi/seq_{i+1:03d}.png" for i, p in enumerate(pages)}

for p, fname, x0, y0, x1, y1 in CROPS:
    src = page_to_file[p]
    w_str, h_str = subprocess.check_output(["identify", "-format", "%w %h", src], text=True).split()
    W, H = int(w_str), int(h_str)
    px0 = int(round(x0 * W))
    py0 = int(round(y0 * H))
    cw = int(round((x1 - x0) * W))
    ch = int(round((y1 - y0) * H))
    out = os.path.join("public/assets/materi", fname)
    subprocess.run(["convert", src, "-crop", f"{cw}x{ch}+{px0}+{py0}", "+repage", out], check=True)

print(f"Extracted {len(CROPS)} diagrams cleanly!")
