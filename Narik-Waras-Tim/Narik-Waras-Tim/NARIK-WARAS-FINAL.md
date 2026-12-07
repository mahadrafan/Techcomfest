# NARIK WARAS — Dokumen Final Proyek (v2)

**TECHCOMFEST 2027 · Web Application · Sub-Tema 3: Smart Lifestyle & Digital Wellbeing (SDG 3)**
Versi final **v2 · 7 Desember 2026** (menggantikan v1, 6 Desember 2026). **Sumber kebenaran tunggal.** Dokumen lain (`NARIK-WARAS-PROJECT.md`, `narik-waras-lengkap.md`, `bedah-narik-waras.md`) adalah catatan kerja lama; jika berbeda, **dokumen ini yang berlaku**. `tugas-A-developer.md`, `narik-waras-arsitektur.md`, `narik-waras-privasi.md` ditulis untuk v1: ikuti dokumen ini jika berbeda.

> Untuk AI yang membaca: baca bagian 0, 15, dan 16 sebelum mengerjakan apa pun.

**Ringkasan perubahan v1 → v2**: poros dipertegas ke **stres & kesehatan mental**; input pengguna nyaris nol (Tutup Hari & Garis Waktu Ramai dibuang); tanpa kuisioner rutin (PSS-4 hanya untuk riset, PHQ-4 opsional terpicu); Indeks Waras dipecah jadi **Tenaga** + **Pikiran**; semua urusan pendapatan & input suara dibuang; fitur baru tanpa usaha: **Istirahat Beneran, Pulang Tenang, Kabari Rumah, respons pemicu instan, tombol Butuh Bantuan**; AI jadi tiga pilar: **Cek Mata (vision), Prediksi Pikiran (prediktif), Kawan Waras (chatbot)**; framing "menjaga modal", bukan "membatasi".

---

## Daftar isi
0. Ringkasan satu halaman
1. Konteks lomba
2. Latar belakang & data
3. Sasaran & persona
4. Solusi, framing, dan kesesuaian dengan Sub-Tema 3
5. Fitur MVP
6. Alur pengguna
7. Cara kerja tiap fitur (detail)
8. Peringatan Waras (notifikasi)
9. Data, privasi & kepatuhan hukum
10. Arsitektur teknis
11. Pembagian tugas & jadwal
12. Rencana validasi lapangan
13. Cerita ke juri & video
14. Pesaing & pertanyaan juri
15. Klaim yang boleh & tidak boleh
16. Instruksi untuk AI
17. Yang sengaja dibuang
18. Yang masih harus dicek
19. Glosarium
20. Sumber

---

## 0. Ringkasan satu halaman

| | |
|---|---|
| **Nama** | Narik Waras ("waras" = sehat badan dan pikiran) |
| **Judul karya (usulan, tunggu konfirmasi tim)** | *Narik Waras: Platform AI Pemeriksa Lelah dan Stres serta Penyusun Jadwal Narik Seimbang bagi Pengemudi Ojek Online* |
| **Tagline** | **"Know When to Stop."** |
| **Kalimat inti** | "Hidup pengemudi diatur aplikasi. Narik Waras membantu mereka menyeimbangkan jam online dengan tidur, istirahat, dan keluarga." |
| **Framing** | Badan adalah **modal kerja**. Narik Waras menjaga modal, bukan membatasi: tidak pernah memblokir, batas diatur sendiri, nada teman |
| **Pengguna utama** | Pengemudi ojek online (motor), termasuk yang mengantar makanan/barang di aplikasi yang sama |
| **Pengguna kedua** | Pengurus komunitas/paguyuban ojol (hanya melihat data gabungan anonim) |
| **Masalah** | Separuh pengemudi bekerja 9–12 jam/hari, 55,5% tanpa libur, 50,3% pernah kecelakaan kerja; penelitian lokal menemukan mayoritas mengalami stres kerja sedang. Algoritma menentukan kapan order datang, dan ketidakpastian itu menambah tekanan pikiran |
| **Fitur utama** | **Jadwal Waras**: menyusun kapan narik, istirahat, pulang, dan tidur berdasarkan **Pikiran** (suasana hati, pemicu, **Prediksi Pikiran**) dan **Tenaga** (kantuk, tidur, Tes Reaksi + **Cek Mata**), plus **Kawan Waras** (chatbot) dan **Lega** |
| **Prinsip** | Input nyaris nol · diam saat berkendara · notifikasi hanya memberi tahu · tidak pernah menyarankan menambah jam kerja · tanpa urusan pendapatan · tanpa tangkapan layar & data penumpang · tidak mendiagnosis |
| **AI** | Vision AI (Cek Mata, di HP) · Predictive AI (Prediksi Pikiran, per pengguna) · Generative AI (Kawan Waras, Gemini) |
| **Teknologi** | Next.js PWA + Supabase + MediaPipe (di perangkat) + Gemini API (paket gratis, function calling) + Web Push — semua gratis |

---

## 1. Konteks lomba
- **Sub-Tema 3 — Smart Lifestyle & Digital Wellbeing: "Web Solutions for Enhancing Productivity and Everyday Quality of Life."** Fokus: keseimbangan hidup digital; membantu pengguna mengelola stres, efisiensi kerja, dan kesehatan mental di tengah pesatnya adopsi teknologi. SDG 3.
- **Penilaian penyisihan**: Fungsionalitas & Kinerja **30%** · Kesesuaian Tema & Solusi 25% · UI/UX 25% · Video 20%.
- **Larangan**: template; unsur SARA, pornografi, promosi; melanggar hukum Indonesia. Website builder dilarang; aset (ikon, logo, font) disiapkan sendiri.
- **Wajib dikumpulkan**: link web yang di-hosting publik, repo GitHub (monorepo), video demo di Google Drive (akses viewer).
- **Tenggat**: **18 Desember 2026, 23.59 WIB**. Final luring 27 Januari 2027 (Polines Semarang); tim harus bisa menjelaskan kode.
- Catatan tim: menurut komentar panitia di Instagram, juri tahun ini lebih kompeten. Web app dengan **database & login sungguhan** dianggap standar minimum.

---

## 2. Latar belakang & data

### 2.1 Paragraf latar belakang (versi jujur, boleh dipakai)
> Diperkirakan 3–7 juta orang terdaftar sebagai mitra pengemudi ojek online; angkanya berbeda antar-sumber dan yang aktif lebih sedikit. Survei IDEAS terhadap 1.018 pengemudi (Desember 2025) menemukan **separuh pengemudi (51%) bekerja 9–12 jam sehari** dan **55,5% bekerja tujuh hari tanpa libur**; Litbang Kompas (2026) mencatat 32,2% bekerja lebih dari 12 jam. Risikonya besar: **50,3% pengemudi pernah mengalami kecelakaan kerja**, dan KNKT menyebut kelelahan sebagai kontributor faktor manusia terbesar dalam kecelakaan lalu lintas secara umum. Penelitian di Jabodetabek, Medan, dan Yogyakarta menemukan mayoritas pengemudi ojol mengalami **stres kerja sedang**, dan di Jabodetabek 14,8% mengalami stres berat; studi di Medan mengaitkan algoritma aplikasi dengan tekanan psikologis.
>
> Penyebab jam kerja panjang memang banyak — tarif, jumlah pengemudi yang terus bertambah, sulitnya pekerjaan formal — tetapi ada bagian yang bisa dikendalikan pengemudi sendiri: **hubungannya dengan aplikasi kerja**. Algoritma menentukan kapan order datang, dan ketidakpastian itu menambah tekanan pikiran. Perpres 27/2026 tentang Perlindungan Pekerja Transportasi Online, menurut pemberitaan, tidak mengatur jam kerja dan istirahat; fitur istirahat dari platform hanya bekerja di dalam satu aplikasi. Belum ada alat yang membantu pengemudi mengenali beban pikiran dan lelahnya sendiri, lalu memutuskan: **kapan sebaiknya berhenti hari ini?**

*(Catatan: angka pendapatan IDEAS tetap ada di tabel sebagai konteks, tetapi **tidak** dipakai sebagai pesan utama — poros kita bukan ekonomi.)*

### 2.2 Tabel data
Tanda: [resmi] dokumen pemerintah · [berita] media mengutip survei · [pihak-3] jurnal/skripsi · [asumsi] · [gap]

| Klaim | Data | Sumber | Kekuatan |
|---|---|---|---|
| Jam kerja 9–12 jam | 51% | IDEAS, 1.018 pengemudi, Des 2025 [berita] | A |
| Tanpa libur | 55,5% | IDEAS [berita] | A |
| >12 jam/hari | 32,2% | Litbang Kompas, Jan–Feb 2026 [berita] | A |
| Pernah kecelakaan kerja | 50,3% | IDEAS [berita] | A |
| Pekerja Indonesia >49 jam/minggu (umum, bukan khusus ojol) | ±37,3 juta (25,47%) | BPS Sakernas Agustus 2025 [resmi] | A (konteks) |
| Pendapatan kotor harian turun (konteks saja) | Rp168 rb → ±Rp126 rb | IDEAS [berita] | A |
| Perpres 27/2026 tanpa batas jam kerja | — | RRI, Bisnis, DPR [berita]; naskah resmi belum dicek | A–B |
| Stres kerja ojol (lokal) | Jabodetabek 42,1% stres kerja (14,8% berat) · Medan 51,4% sedang · Yogyakarta 62,5% sedang | Skripsi/jurnal lokal [pihak-3; cek teks lengkap] | B–C |
| Algoritma ↔ tekanan psikologis | — | Studi Medan [pihak-3] | B |
| Stres ↔ kecelakaan (Tembalang, Semarang) | — | Studi lokal [pihak-3] | B |
| Kelelahan kontributor faktor manusia terbesar | — | KNKT, umum [berita] | B |
| Garda minta fitur atur jam operasional | — | Bisnis, Apr 2026 [berita] | B |
| Prevalensi stres ojol nasional | — | Tidak ada | gap |
| Data jam ramai ojol per jam (publik) | — | Tidak ada | gap → jam sepi dari pengemudi sendiri |
| "32% kecelakaan melibatkan ojol" | — | Sumber primer tidak ditemukan | **jangan dipakai** |

### 2.3 Acuan resmi & ilmiah yang dipakai di desain
| Angka/alat | Sumber | Dipakai untuk |
|---|---|---|
| **4 jam → istirahat ≥30 menit** | UU 22/2009 LLAJ **Pasal 90 ayat (3)** [resmi] | Peringatan 3,5 & 4 jam, batas jadwal |
| **8 jam kerja/hari** (maks 12 jam termasuk istirahat 1 jam dalam hal tertentu) | UU LLAJ **Pasal 90 ayat (1)/(2) & (4)** [resmi] | Batas harian bawaan (bisa diubah/dimatikan) |
| *Catatan*: Pasal 90 mengatur pengemudi perusahaan angkutan umum; ojol berstatus mitra → **acuan pembanding, bukan kewajiban hukum** | | |
| **Tidur ≥7 jam** | Konsensus AASM & Sleep Research Society 2015 [pihak-3] | Jadwal tidur |
| Konsentrasi penuh saat mengemudi | UU LLAJ Pasal 106 ayat (1) & Pasal 283 [resmi; cek teks] | Notifikasi tanpa pertanyaan/tombol; aplikasi diam saat narik |
| KSS (skala kantuk 1–9) | Åkerstedt & Gillberg [pihak-3] | Cek Waras, indikator Tenaga |
| PVT-B (tes reaksi 3 menit, lapse ≥355 ms) | Basner dkk. 2011; versi smartphone Grant dkk. 2017 [pihak-3] | Tes Reaksi (kewaspadaan, **bukan** stres) |
| PERCLOS | Review 2023; laporan US DOT [pihak-3] | Cek Mata |
| Rasa kantuk yang dilaporkan sendiri bisa tidak mencerminkan penurunan kinerja | Van Dongen dkk. 2003 [pihak-3; *perlu dicek*] | Alasan butuh ukuran objektif (Tes Reaksi + Cek Mata) |
| Three-Process Model of Alertness | Åkerstedt & Folkard; parameter dari Åkerstedt dkk. 2004 [pihak-3] | Jam rawan ngantuk |
| PHQ-4 | Kroenke dkk. 2009; bebas dipakai menurut pemilik hak PHQ [pihak-3] | Skrining opsional terpicu |
| PSS-4 | Cohen, Perceived Stress Scale [pihak-3] | **Hanya riset** (validasi indikator Pikiran di uji coba) |
| Problem-solving therapy; latihan napas | Meta-analisis [pihak-3] | Atasi 2 Menit; Jeda Napas |
| *Psychological detachment* dari pekerjaan untuk pemulihan | Sonnentag dkk. [pihak-3; *perlu dicek*] | Pulang Tenang |

---

## 3. Sasaran & persona
- **Pak Budi** (ilustrasi): 38 tahun, Tembalang, Semarang; narik Gojek & Grab; HP Android kelas bawah; berangkat subuh, pulang larut, jarang libur; sering mengantuk di lampu merah; was-was saat order sepi dan takut akunnya "anyep"; sering masih kepikiran target setelah sampai rumah.
- **Mas Joko** (ilustrasi): pengurus paguyuban 150 anggota; ingin tahu kondisi jam kerja, lelah, dan beban pikiran anggota tanpa melihat data pribadi.
- **Ruang lingkup**: ojol motor. Kurir paket, taksi online, host live → slide pengembangan.

---

## 4. Solusi, framing, dan kesesuaian dengan Sub-Tema 3

### 4.1 Kalimat untuk juri
- "Hidup pengemudi diatur aplikasi. Narik Waras membantu mereka menyeimbangkan jam online dengan tidur, istirahat, dan keluarga."
- "Kami tidak mengubah algoritma. Kami membantu pengemudi supaya algoritma tidak mengendalikan badan dan pikirannya."

### 4.2 Framing "menjaga modal", bukan "membatasi"
| Aturan | Penerapan |
|---|---|
| Tidak pernah memblokir | Aplikasi hanya memberi tahu; keputusan tetap di pengemudi |
| Batas diatur sendiri | Bawaan 8 jam (acuan pembanding UU LLAJ), bisa diubah/dimatikan |
| Nada teman, bukan polisi | Tanpa kalimat menyalahkan; tanpa streak/poin/"gagal" |
| Manfaat langsung terasa | Tahu kondisi badan & pikiran sebelum berangkat · istirahat di jam rawan ngantuk dan kalau bisa di jam sepi, supaya tenaga tersisa untuk jam ramai · total jam kerja lintas aplikasi · alasan pulang (keluarga) |
| Tanpa klaim ekonomi | Tidak pernah mengklaim "pendapatan naik" |

Contoh teks: "Udah 8 jam narik. Badan perlu diisi ulang juga." · "Tenagamu lagi lowbat. Tidur 20 menit dulu, baru jalan." · "30 menit lagi waktunya pulang."

### 4.3 Bukan Sub-Tema 2 (ekonomi)
| Bukan urusan kami | Urusan kami |
|---|---|
| Tarif, pendapatan, menambah order, saran keuangan | Hubungan pengemudi dengan aplikasi kerjanya |
| Akses pasar | Beban pikiran, kantuk, jam kerja tanpa batas |
| — | Tidur, hari libur, pulang selamat, keluarga |

### 4.4 Peta 4 aspek digital wellbeing
Kerangka (sumber definisi belum jelas — pakai sebagai kerangka, **jangan dikutip sebagai definisi resmi**): digital wellbeing = keseimbangan sehat antara penggunaan teknologi dan kehidupan sehari-hari, mencakup aspek mental, fisik, sosial, dan keamanan digital.

| Unsur | Di Narik Waras |
|---|---|
| Penggunaan teknologi | Jam online/narik di aplikasi ojol, lintas aplikasi |
| Kehidupan sehari-hari | Tidur, istirahat, hari libur, keluarga |
| Keseimbangan keduanya | **Jadwal Waras** |
| Mental | Indikator Pikiran, Prediksi Pikiran, Lega, Pulang Tenang, Kawan Waras |
| Fisik | Cek Waras: kantuk, Tes Reaksi, Cek Mata, tidur |
| Sosial | Hari libur, Kabari Rumah, Komunitas |
| Keamanan digital | Wajah diproses di HP; tanpa tangkapan layar & data penumpang; riwayat chat tidak disimpan di server; persetujuan UU PDP |

### 4.5 Pemenuhan fokus Sub-Tema 3
| Fokus | Lewat fitur |
|---|---|
| **Kelola stres** (utama) | Indikator Pikiran, Prediksi Pikiran → Jadwal proaktif, respons pemicu instan, Atasi 2 Menit, Jeda Napas, Pulang Tenang |
| **Kesehatan mental** (utama) | PHQ-4 terpicu, tombol Butuh Bantuan, rujukan, Perjalanan Warasmu, wawasan tubuh–pikiran |
| Keseimbangan hidup digital | Diam saat berkendara, notifikasi hanya memberi tahu, Istirahat Beneran, tanpa notifikasi setelah Pulang Tenang, pemicu "cemas nunggu order" |
| Efisiensi kerja | Istirahat di jam rawan + jam sepi, tenaga tersisa untuk jam ramai, total jam lintas aplikasi, input data cepat lewat Kawan Waras |
| Productivity & everyday quality of life | Jadwal Waras (narik, istirahat, pulang, tidur), hari libur, Kabari Rumah |
| SDG 3 | 3.4 (kesehatan mental) + 3.6 (kecelakaan lalu lintas) |

---

## 5. Fitur MVP

| Menu | Fitur | Usaha pengguna |
|---|---|---|
| **Beranda** | Indikator **Tenaga** & **Pikiran** (hijau/kuning/merah), jam rawan hari ini, satu tombol utama (Cek Waras → Mulai → Selesai), ringkasan pekan tiap Senin, akses Kawan Waras | 0 |
| **Cek Waras** (pagi) | Konfirmasi tidur · kantuk (KSS) · suasana hati · (opsional) kemarin berat/ringan + pemicu → **respons pemicu instan**. **Tes Reaksi + Cek Mata**: wajib 7 hari pertama (garis dasar), setelah itu hanya bila tidur pendek/kantuk tinggi atau dipilih sendiri | ±20 detik (hari biasa) |
| **Narik** | Mulai / Jeda / Lanjut / Selesai (diam saat berkendara). Saat Jeda: kantuk + rentang order (opsional) + tawaran **Istirahat Beneran**. Lupa tombol → ditanya saat dibuka lagi / Cek Waras besok | 2–3 ketukan saat istirahat |
| **Pulang Tenang** | Setelah Selesai: rekap hari ini (jam kerja, istirahat, Tenaga, Pikiran — tanpa uang), napas 30 detik, kalimat penutup, **Kabari Rumah** (opsional). Lalu aplikasi diam sampai jam tidur | 0–1 |
| **Jadwal** ⭐ | **Besok**: narik/istirahat (jam rawan + jam sepi)/pulang/tidur + alasan singkat. **Minggu**: ringkasan pekan, peta aktivitas, Perjalanan Warasmu, wawasan tubuh–pikiran, Jadwal minggu depan (bisa digeser) | 0 |
| **Lega** | **Butuh Bantuan** (selalu terlihat), **Atasi 2 Menit** (berbasis ketukan), **Jeda Napas**, **PHQ-4** opsional (terpicu otomatis), rujukan | Sesuai kebutuhan |
| **Kawan Waras** (chatbot) | Tanya aktivitas sendiri, tanya cara kerja web, **input/koreksi data lewat chat** (dengan kartu konfirmasi), arahkan ke fitur | Opsional |
| **Profil** | Aplikasi ojol yang dipakai, batas jam (bawaan 8 jam), jam berangkat, **jam sepi**, kontak Kabari Rumah (disimpan di perangkat), notifikasi, privasi, hapus akun, gabung komunitas | Sekali di awal |
| **Komunitas** (pengurus) | Data gabungan anonim (tampil hanya jika ≥10 anggota): rata-rata jam kerja, % tanpa libur, tren Tenaga & Pikiran | — |
| **Peringatan Waras** | Notifikasi pemberitahuan saja (bagian 8) | 0 |
| **Akun demo** | Tombol "Coba sebagai juri" (pengemudi & pengurus) dengan data berlabel "contoh" | — |

**Tidak boleh dipotong**: Cek Waras + Cek Mata · Narik + Pulang Tenang · Jadwal Besok · Peringatan 3,5/4 jam · indikator Pikiran (versi aturan) · Lega (Butuh Bantuan + Atasi 2 Menit + PHQ-4) · Kawan Waras tanya-jawab dasar.

**Dipotong berurutan jika waktu mepet**: Komunitas → geser Jadwal minggu depan → Kabari Rumah → wawasan tubuh–pikiran → input data lewat Kawan Waras (tanya-jawab tetap) → Prediksi Pikiran versi model (sisakan aturan).

**Setelah MVP**: Cek Detak (detak jantung via jari + flash), Peta Ramai Komunitas, Istirahat Waras (kamera memandu peregangan), tombol mikrofon di Kawan Waras, versi Android (bila perlu lokasi latar belakang), laporan PDF advokasi, integrasi jam pintar.

---

## 6. Alur pengguna

### 6.1 Hari pertama (±2 menit)
1. Buka web → **pasang sebagai aplikasi** (PWA) → izinkan notifikasi.
2. Daftar (Google/email).
3. **Persetujuan dicentang terpisah**: data kesehatan, kamera, notifikasi, Kawan Waras (data dikirim ke Gemini), komunitas.
4. Aplikasi ojol yang dipakai → batas jam harian (bawaan 8 jam) → jam berangkat biasa.
5. **Tandai jam yang biasanya sepi** di garis waktu.
6. Opsional: biasanya narik berapa jam sehari & libur berapa hari seminggu (2 ketukan), kontak Kabari Rumah, PHQ-4 garis dasar.
7. "7 hari pertama aku kenalan dulu sama kondisimu."

### 6.2 7 hari pertama (garis dasar pribadi)
Sama seperti hari biasa, tetapi **Tes Reaksi + Cek Mata wajib tiap pagi** (±3,5 menit). Indikator & jadwal sementara memakai kantuk, tidur, suasana hati.

### 6.3 Satu hari biasa (jam ilustrasi)
| Kapan | Yang terjadi | Pengguna |
|---|---|---|
| ±15 menit sebelum jam berangkat | 🔔 "Cek Waras dulu sebelum narik" | — |
| Pagi | **Cek Waras**: "Semalam tidur 22.30–05.30, benar?" → kantuk → suasana hati → (opsional) kemarin berat/ringan + pemicu → respons pemicu instan | 4 ketukan |
| | Hasil: **Tenaga** & **Pikiran** + **Jadwal hari ini** + alasan. Tenaga merah → "Tidur 20 menit dulu, baru jalan." Pikiran berat → jadwal lebih ringan + tawaran Lega | Baca |
| | **Mulai** → aplikasi **diam** | 1 ketukan |
| 3,5 jam narik | 🔔 "30 menit lagi waktunya istirahat. Mulai cari tempat berhenti." | — |
| 4 jam narik | 🔔 "Sudah 4 jam sejak mulai. Kalau belum istirahat, cari tempat berhenti ya. Kalau tadi sudah, catat pas buka aplikasi." | — |
| Berhenti | **Jeda** → kantuk + (opsional) rentang order → tawaran **Istirahat Beneran** → hitung mundur + Jeda Napas opsional → **Lanjut**. Alternatif: ketik ke Kawan Waras "tadi istirahat 12.00–12.45, order pagi 12" → kartu konfirmasi → Simpan | 2–3 ketukan |
| 30 menit sebelum batas | 🔔 "30 menit lagi waktunya pulang." | — |
| Selesai | **Selesai** → **Pulang Tenang** (rekap, napas, kalimat penutup, Kabari Rumah) → aplikasi diam | 1–2 ketukan |
| Jam tidur | 🔔 "Waktunya istirahat malam, besok mulai jam 06.00." | — |

### 6.4 Mingguan
- Senin pagi: ringkasan pekan di Beranda (tanpa notifikasi tambahan).
- Tab **Minggu**: jam kerja vs batas, hari libur, rata-rata tidur, Perjalanan Warasmu, wawasan, Jadwal minggu depan.
- 1 ketukan: "Jam sepimu masih 13.00–15.00?"

### 6.5 Kondisi khusus
| Kondisi | Respons aplikasi |
|---|---|
| Pikiran berat beberapa hari (termasuk saat beban kerja normal) | Lega muncul di Beranda + tawaran PHQ-4 1 menit |
| PHQ-4 sedang/berat | Rujukan: puskesmas/psikolog, Healing119, teman/paguyuban |
| Suasana hati paling buruk, atau kata krisis di Kawan Waras | Tombol **Butuh Bantuan** ditonjolkan / langsung tampil |
| Prediksi Pikiran besok tinggi | Jadwal besok lebih ringan + alasan |
| 7 hari tanpa libur | Saran ambil libur di Jadwal |
| Tidur pendek beberapa hari | Jadwal lebih ringan + Tes Reaksi ditawarkan |
| Lupa Mulai/Jeda/Selesai | Ditanya saat dibuka atau di Cek Waras besok; bisa juga dikoreksi lewat Kawan Waras |
| Berhenti memakai | Hapus akun = semua data terhapus |

---

## 7. Cara kerja tiap fitur (detail)

### 7.1 Cek Waras, Tenaga & Pikiran
| Sinyal | Cara | Masuk ke |
|---|---|---|
| **Kantuk (KSS)** | Pilih wajah 1–9 | Tenaga (≥7 jangan berkendara · 6 istirahat singkat) |
| **Tidur** | Diperkirakan dari jam Selesai semalam → jam membuka Cek Waras; "Semalam tidur sekitar 22.30–05.30 (7 jam), benar?" [Benar]/[Ubah]; cadangan: geser "tidur berapa jam" | Tenaga, Pikiran (konteks), Prediksi |
| **Suasana hati** | "Gimana perasaanmu pagi ini?" 1 tenang · 2 cukup tenang · 3 biasa · 4 agak tertekan · 5 sangat tertekan | **Pikiran**, label Prediksi |
| **Berat/ringan kemarin + pemicu** (opsional) | Pemicu: order sepi, akun anyep, **cemas nunggu order / cek aplikasi terus**, pelanggan marah, macet/hujan, target belum tercapai, utang, keluarga, badan sakit | Pikiran, Prediksi, Atasi 2 Menit |
| **Tes Reaksi (PVT-B)** | 3 menit; titik muncul acak; median waktu reaksi & lapse (≥355 ms); `performance.now()`; garis dasar **per jenis perangkat** | **Tenaga saja** (bukan stres) |
| **Cek Mata** | Kamera depan selama Tes Reaksi; MediaPipe Face Landmarker di web worker → PERCLOS + kedipan panjang; diproses di HP, **tidak ada gambar disimpan/dikirim**; kamera ditolak → tes tetap jalan | **Tenaga** |

**Kapan Tes Reaksi + Cek Mata dijalankan**: hari 1–7 wajib; setelahnya ditawarkan bila tidur <6 jam atau KSS ≥6, atau dipilih sendiri. Durasi tidak dipendekkan (3 menit = versi PVT-B yang ada dasar risetnya).

**Respons pemicu instan**: setiap pemicu punya satu kalimat penenang yang tidak menyalahkan (template ditulis C), contoh "order sepi" → "Sepi bukan berarti kamu kurang usaha. Pola order diatur sistem." + tautan Atasi 2 Menit.

**Aturan awal indikator** (dibandingkan garis dasar pribadi; disetel dari data uji) [asumsi]:
| | Merah | Kuning | Hijau |
|---|---|---|---|
| **Tenaga** | KSS ≥7, atau Tes Reaksi dan Cek Mata sama-sama jauh lebih buruk | KSS 6, tidur <6 jam, atau satu sinyal objektif jauh lebih buruk | Selain itu |
| **Pikiran** | Suasana hati 5, atau suasana hati 4 + Prediksi Pikiran tinggi | Suasana hati 4, atau beberapa pemicu sekaligus, atau Prediksi Pikiran tinggi | Selain itu |

### 7.2 Narik, Istirahat Beneran & Pulang Tenang (tanpa tangkapan layar, tanpa pendapatan)
| Data | Cara | Usaha |
|---|---|---|
| Jam mulai | Tombol Mulai (muncul setelah Cek Waras) | 1 |
| Istirahat | Tombol Jeda/Lanjut; lupa → "Dari tadi sempat istirahat? Kira-kira jam berapa?" (jam sudah terisi tebakan) | 1–2 |
| Jam selesai | Tombol Selesai; lupa → tebakan dari terakhir dibuka, dikonfirmasi di Cek Waras besok | 0–1 |
| Order | **Opsional**: rentang (sedikit/sedang/banyak) saat Jeda, atau angka lewat Kawan Waras | 0–1 |
| Kantuk saat istirahat | Skala KSS (≥30 menit istirahat menghitung ulang 4 jam) | 1 |

- **Istirahat Beneran**: saat Jeda, tawaran "Mau istirahat beneran 15 menit? Matikan status online di aplikasi ojol dulu biar nggak kepikiran order." Layar tenang, hitung mundur, Jeda Napas opsional, getar saat selesai. **Hanya saran.**
- **Pulang Tenang**: setelah Selesai, layar 30 detik tanpa pertanyaan: rekap, napas pelan, kalimat penutup ("Hari ini udah cukup. Besok mulai 06.00"), tombol **Kabari Rumah** (membuka WhatsApp via tautan wa.me dengan pesan siap kirim ke kontak pilihan; nomor disimpan di perangkat). Setelah itu **tidak ada notifikasi** sampai jam tidur.
- Semua boleh dilewati; bisa disusulkan besok pagi atau lewat Kawan Waras.
- **GPS tidak dipakai** (web tidak bisa melacak di latar belakang; diam ≠ istirahat; privasi).

### 7.3 Jadwal Waras (fitur utama)
| Lapisan | Isi |
|---|---|
| 1. Jam rawan ngantuk | Three-Process Model (parameter **dari paper Åkerstedt dkk. 2004**, jangan dikarang): proses S (lama melek — dari perkiraan tidur), C (jam biologis — jam saat itu), W (inersia setelah bangun). Dikalibrasi tiap pagi dengan Tenaga dan KSS saat istirahat. Cadangan bila parameter tak bisa dipastikan: aturan sederhana berbasis lama melek/kerja tanpa jeda (angka wajib bersumber) |
| 2. Jam sepi | **Utama: tandaan pengemudi** saat daftar + konfirmasi mingguan. Penyempurna: rentang order saat Jeda; bila data cukup, kuartil pribadi dipakai untuk **mengusulkan** perubahan ("3 kali terakhir jam 14.00 ordermu banyak. Ubah?") |
| 3. Penyesuaian Pikiran | Indikator Pikiran hari ini + **Prediksi Pikiran besok** tinggi → jadwal lebih ringan (istirahat lebih banyak, pulang lebih awal) |
| 4. Penyusun jadwal | Slot 30 menit dengan **batas keras**: ≤ batas harian · istirahat ≥30 menit tiap ≤4 jam · tidur ≥7 jam sebelum mulai besok · istirahat di jam rawan (wajib), digeser ke jam sepi bila bisa · usulan ≥1 hari libur/minggu · **tidak pernah menambah jam** |
| 5. Penjelasan | **Kode alasan** dari penyusun jadwal → kalimat template ("Istirahat 13.00–14.30: jam rawan ngantukmu dan biasanya sepi buatmu."). Penjelasan lebih panjang bisa ditanyakan ke Kawan Waras |

Kalimat manfaat: **"Istirahat di jam rawan ngantukmu, dan kalau bisa di jam yang biasanya sepi buatmu, supaya tenaga tersisa untuk jam ramai."** Jika jam rawan jatuh di jam ramai, keselamatan didahulukan dan alasannya dijelaskan.

Tab **Minggu**: ringkasan pekan (jam kerja vs batas, hari libur, rata-rata tidur, jumlah hari Tenaga/Pikiran hijau-kuning-merah), peta aktivitas (hari × jam: narik/istirahat/tidur/libur + arsiran jam rawan + jam sepi), wawasan tubuh–pikiran (pola dihitung sistem, kalimat template, mis. "di hari tidurmu <6 jam, pikiranmu lebih berat"), **Perjalanan Warasmu** (tren suasana hati + beban kerja + skor PHQ-4 bila pernah diisi), Jadwal minggu depan yang bisa digeser (dicek ulang terhadap batas keras).

### 7.4 Lega (stres & kesehatan mental)
| Komponen | Cara kerja |
|---|---|
| **Butuh Bantuan** | Selalu terlihat; 1 ketukan → Healing119 (119 ext 8, *cek nomor*), puskesmas, kontak teman/paguyuban. Ditonjolkan saat suasana hati paling buruk atau ada kata krisis |
| **Atasi 2 Menit** | Berbasis ketukan, **tanpa wajib mengetik**: pilih pemicu → 3 langkah kecil (pustaka template per pemicu, ditulis C & ditinjau) → pilih satu (bisa masuk jadwal) → besok ditanya "membantu?" (1 ketukan). Untuk pemicu uang (target/utang): langkah fokus ke **reaksi & batas diri** (napas, istirahat, cerita ke orang terdekat, tidak narik saat emosi), **bukan** saran keuangan |
| **Jeda Napas** | Napas lambat 1–2 menit, animasi + getar; juga ditawarkan saat Jeda & Pulang Tenang |
| **PHQ-4** (opsional, terpicu) | 4 butir (GAD-2 + PHQ-2), periode 2 minggu, jawaban 0–3, total 0–12: 0–2 normal · 3–5 ringan · 6–8 sedang · 9–12 berat; subskala cemas/depresi ≥3 → perlu pemeriksaan lanjut [pihak-3, Kroenke dkk. 2009; *cek naskah & versi Indonesia resmi*]. Ditawarkan bila Pikiran berat beberapa hari (termasuk saat beban normal), atau dibuka sendiri; maks sekali/2 minggu. Satu butir per layar, judul "Cek pikiran 1 menit", selalu bisa dilewati. **Tidak punya butir bunuh diri** → bukan alat deteksi krisis |
| **Hasil PHQ-4** | Normal → terima kasih + tips · Ringan → Jeda Napas/Atasi 2 Menit + jadwal lebih ringan · Sedang → saran bicara dengan orang dipercaya/puskesmas + Healing119 · Berat/subskala ≥3 → rujukan langsung |
| **Protokol krisis** | Prinsip: **memudahkan minta tolong**, bukan mengandalkan deteksi. Lapis 1: kata krisis di teks mana pun (dicek aturan lokal di perangkat sebelum dikirim ke server) → Butuh Bantuan langsung tampil. Lapis 2: suasana hati paling buruk berulang → Butuh Bantuan ditonjolkan |
| **Muncul otomatis** | Suasana hati ≥4 tiga hari [asumsi, dari v1; disetel dari data uji], Pikiran merah, atau Prediksi Pikiran tinggi berulang |

### 7.5 Prediksi Pikiran (Predictive AI)
| | |
|---|---|
| **Tujuan** | Mencegah stres menumpuk: Jadwal besok diringankan **sebelum** pikiran berat terjadi (proaktif) |
| **Model** | Model kecil **per pengguna** (mis. regresi logistik) di `packages/models/pikiran` + unit test |
| **Fitur** | Jam kerja beberapa hari terakhir, tidur, hari berturut-turut tanpa libur, pemicu, suasana hati hari sebelumnya, hari dalam minggu |
| **Label** | Suasana hati keesokan harinya ≥4 (agak/sangat tertekan) [asumsi] — dari 1 ketukan harian yang sudah ada, **tanpa input tambahan** |
| **Awal pemakaian** | Sebelum data cukup (beberapa minggu [asumsi]): aturan sederhana. Demo: akun juri dengan data 30 hari berlabel "contoh" |
| **Pelatihan** | Dilatih ulang berkala (mis. mingguan) di server |
| **Keluaran** | Risiko rendah/sedang/tinggi + faktor penyumbang utama → kode alasan → kalimat template di Jadwal ("Tiga hari terakhir kamu narik panjang dan tidurmu pendek. Biasanya setelah pola begini pikiranmu berat. Besok pulang lebih awal ya.") |
| **Validasi** | Dibandingkan dengan suasana hati aktual & PSS-4 pengemudi uji coba (awal & akhir); sampel kecil → diakui |
| **Klaim** | "Memperkirakan risiko pikiran berat" — **bukan** mendeteksi/mendiagnosis stres |

### 7.6 Kawan Waras (chatbot, Generative AI)
Ditampilkan sebagai **karakter pendamping** (desain C). Nama sementara.

| Kemampuan | Contoh | Cara kerja |
|---|---|---|
| **Tanya aktivitas sendiri** | "Minggu ini aku narik berapa jam?" · "Kapan terakhir libur?" · "Kenapa besok disuruh pulang jam 15?" · "Pola tidurku gimana?" | Gemini memanggil **fungsi baca data** (ringkasan, jadwal + kode alasan, tren) lewat server dengan RLS. **Angka selalu dari fungsi, tidak dikarang model**; bila data tidak ada, bilang tidak ada |
| **Tanya cara kerja web** | "Cek Mata nyimpen foto nggak?" · "Tenaga dihitung dari apa?" · "Cara ubah batas jam?" | Basis pengetahuan aplikasi (FAQ + kebijakan privasi + penjelasan fitur, ditulis tim) dimasukkan ke konteks |
| **Input/koreksi data manual** | "Tadi istirahat 12.00–12.45" · "Pagi dapet 12 order" · "Kemarin selesai jam 5 sore" · "Jam 2–3 siang biasanya sepi" · "Hari ini libur" · "Lagi kepikiran akun anyep" | Gemini **function calling** → aksi terstruktur → **kartu konfirmasi** [Simpan]/[Ubah]/[Batal] → baru disimpan. Data yang bisa: jam mulai/selesai, jeda, jumlah/rentang order, jam sepi, hari libur, suasana hati, pemicu, kantuk |
| **Arahkan ke fitur** | "Pengen tenang" · "Butuh bantuan" | Membuka Jeda Napas / Atasi 2 Menit / Butuh Bantuan |

**Batasan (wajib)**:
- **Cek kata krisis secara lokal sebelum pesan dikirim** → Butuh Bantuan langsung tampil.
- Bukan psikolog/konselor; curhat berat → tawarkan Atasi 2 Menit/rujukan.
- Menolak sopan & mengarahkan untuk: saran keuangan/tarif, medis/diagnosis, topik di luar aktivitas & aplikasi.
- **Tidak pernah** menyarankan menambah jam, melewati batas, atau berkendara saat Tenaga merah.
- **Tidak mencatat pendapatan** maupun data penumpang ("Pendapatan nggak aku catat ya, aku fokus ke badan dan pikiranmu").
- Saat timer narik aktif tanpa Jeda: banner "Pakai saat berhenti ya".
- Data ke Gemini: pertanyaan + ringkasan data relevan **tanpa identitas**; nama/nomor/tempat disamarkan sebelum dikirim; pengguna diberi tahu di layar persetujuan.
- **Riwayat chat tidak disimpan di server** (hanya di perangkat, bisa dihapus); yang disimpan hanya data yang dikonfirmasi.
- Kuota gratis habis/gangguan → pesan jelas; semua tombol manual tetap berfungsi. Batas pesan per pengguna per hari [asumsi; cek kuota Gemini].

### 7.7 Komunitas
Pengurus membuat kelompok + kode undangan; hanya melihat agregat (≥10 pengemudi per sel); butuh persetujuan "komunitas" dari tiap anggota.

---

## 8. Peringatan Waras (notifikasi)

**Aturan keselamatan**: notifikasi **hanya memberi tahu** — teks sependek mungkin, **tanpa pertanyaan, tanpa tombol aksi** (UU LLAJ: konsentrasi penuh saat mengemudi). Pertanyaan baru muncul di dalam aplikasi setelah pengemudi berhenti. Tiap jenis dikirim **sekali**.

| Kapan | Notifikasi | Saluran |
|---|---|---|
| ±15 menit sebelum jam berangkat biasa | 🔔 "Cek Waras dulu sebelum narik" | Push |
| 3,5 jam narik tanpa jeda | 🔔 "30 menit lagi waktunya istirahat. Mulai cari tempat berhenti." | Push |
| 4 jam narik tanpa jeda | 🔔 "Sudah 4 jam sejak mulai. Kalau belum istirahat, cari tempat berhenti ya. Kalau tadi sudah, catat pas buka aplikasi." | Push |
| 30 menit sebelum batas harian | 🔔 "30 menit lagi waktunya pulang." | Push |
| Jam tidur yang disarankan | 🔔 "Waktunya istirahat malam, besok mulai jam …" | Push |
| Setelah Pulang Tenang | **Tidak ada notifikasi** sampai jam tidur | — |
| Saat dibuka setelah berhenti | "Tadi sempat istirahat berapa menit?" + KSS (≥7 jangan lanjut · 6 istirahat singkat · lainnya lanjut setelah 30 menit) + opsional Tes Reaksi | Di aplikasi |
| Tenaga merah/kuning | "Tidur 20 menit dulu, baru jalan" / "Istirahat 20 menit dulu" | Di aplikasi |
| Pikiran berat · Prediksi Pikiran tinggi | Jadwal lebih ringan + tawaran Lega | Beranda |
| Tidur <6 jam · kantuk tinggi berhari-hari · 7 hari tanpa libur | Jadwal lebih ringan / saran ambil libur | Beranda |
| PHQ-4 tinggi / tanda krisis | Rujukan & Butuh Bantuan | Di aplikasi |

Batas: selama narik maks 3 push; total maks 5 push/hari; semua bisa diatur/dimatikan. Teknis: **Web Push** via service worker (Chrome Android; iPhone hanya jika dipasang sebagai PWA).

---

## 9. Data, privasi & kepatuhan hukum

| Hal | Rancangan |
|---|---|
| Data disimpan (server) | Akun, pengaturan (aplikasi, batas jam, jam berangkat, jam sepi), jam kerja & jeda, order (opsional, rentang/angka), kantuk, suasana hati, tidur, pemicu, hasil Tes Reaksi (angka), PERCLOS (angka), indikator Tenaga/Pikiran, Prediksi Pikiran, PHQ-4 (skor), tindakan Atasi 2 Menit, jadwal |
| Disimpan di perangkat saja | Riwayat chat Kawan Waras, kontak Kabari Rumah |
| Tidak disimpan | Gambar/video wajah, tangkapan layar, data penumpang, GPS, rekaman/transkrip suara, **pendapatan**, akun aplikasi ojol |
| UU PDP 27/2022 | Data kesehatan = data spesifik → persetujuan eksplisit & terpisah, kebijakan privasi, tujuan terbatas, hapus akun, pemberitahuan kebocoran ≤3×24 jam (Pasal 46), penilaian dampak sederhana (Pasal 34) |
| Gemini paket gratis | Data yang dikirim dapat dipakai Google → hanya untuk Kawan Waras; kirim seminimal mungkin, tanpa identitas, penyamaran nama/nomor/tempat; kata krisis dicek lokal dulu; diungkap di layar persetujuan & kebijakan privasi |
| Template | Framework boleh; dilarang template/UI kit jadi; aset buatan sendiri |
| Promosi | Logo aplikasi ojol tidak ditampilkan; disamarkan di video |
| Klaim medis | Alat kesejahteraan, bukan alat diagnosis/pengobatan; Kawan Waras bukan psikolog |
| Keselamatan berkendara | Diam saat berkendara; notifikasi tanpa interaksi; banner Kawan Waras saat narik aktif |
| Lisensi | MediaPipe Apache 2.0; PHQ bebas pakai; PSS-4 & KSS dicek ketentuannya |

Draf kebijakan privasi & persetujuan: `narik-waras-privasi.md` (ditulis untuk v1 — perlu ditambah bagian Kawan Waras/Gemini, penghapusan pendapatan & suara; abaikan Foto Narik/Samarkan).

---

## 10. Arsitektur teknis

| Lapisan | Pilihan |
|---|---|
| Frontend | **Next.js (App Router) + TypeScript + Tailwind**, PWA, responsif HP & laptop |
| AI di perangkat | **MediaPipe Face Landmarker** (web worker) untuk Cek Mata; cek kata krisis lokal |
| Backend | Next.js Route Handlers di Vercel (memegang kunci rahasia) |
| Database & login | **Supabase**: Postgres, Auth (Google/email), Row Level Security |
| AI server | **Gemini API paket gratis** (model Flash terbaru di paket gratis) dengan **function calling**, khusus **Kawan Waras** (`/api/chat`) |
| Model & jadwal | TypeScript di `packages/models`: `alertness` (Three-Process), `quiet-hours` (jam sepi + kuartil usulan), `pikiran` (indikator + Prediksi Pikiran), `scheduler` (batas keras + kode alasan), `phq4` + unit test |
| Notifikasi | Web Push (service worker) + penjadwal (Vercel Cron) |
| Hosting | Vercel (Hobby) + Supabase (gratis) + **ping harian** agar Supabase tidak dijeda |

**Monorepo**: `apps/web` · `packages/models` · `packages/ui` · `supabase/` (migrasi, RLS, seed) · `docs/`.

**Tabel utama**: `profiles` · `driver_settings` (aplikasi, batas jam, jam berangkat) · `quiet_hours` · `consents` · `shifts` · `breaks` · `block_logs` (blok, order opsional: rentang/angka) · `daily_summaries` (berat/ringan, rekap — **tanpa pendapatan**) · `checkins` (KSS, suasana hati, tidur, perangkat) · `pvt_results` · `eye_metrics` · `tenaga_pikiran` (indikator harian) · `stress_logs` (pemicu) · `pikiran_predictions` · `screenings` (PHQ-4) · `coping_actions` · `plans` (harian/mingguan + kode alasan) · `push_subscriptions` · `communities` · `community_members`.
Dihapus dari v1: `busy_hours`, `pss4`, kolom pendapatan & BBM.

**Fungsi Kawan Waras (function calling)**: baca — `get_summary(range)`, `get_plan(date)`, `get_plan_reasons(date)`, `get_trends(range)`, `get_app_faq(topic)`; tulis (selalu lewat kartu konfirmasi) — `log_break`, `set_shift_time`, `log_orders`, `set_quiet_hours`, `set_day_off`, `log_mood`, `log_trigger`; navigasi — `open_feature`.

**Login**: Google/email + akun demo pengemudi & pengurus (tombol "Coba sebagai juri"); sesi panjang + opsi PIN 4 digit. Setelah lomba: OTP nomor HP.

Detail SQL/RLS/deploy: `narik-waras-arsitektur.md` (ditulis untuk v1 — sesuaikan tabel di atas; abaikan Foto Narik/`orders`/`/api/extract`).

---

## 11. Pembagian tugas & jadwal

**Keputusan 7 Des**: **A = AI & Logika**, **B = seluruh desain + frontend**, **C = Backend & Database**. Riset, konten, video, dan deck **dibagi bertiga**.
**Cek dulu**: C sebelumnya berperan riset — pastikan C nyaman dengan Next.js + Supabase + TypeScript. Kalau belum, waktu belajar bisa 2–3 hari; A membantu di awal. Ingat: di final, tim harus bisa menjelaskan kodenya.

| Orang | Peran | Jobdesk |
|---|---|---|
| **A** | **AI & Logika** | `packages/models`: model kewaspadaan (Three-Process), jam sepi + kuartil usulan, indikator Tenaga/Pikiran, **Prediksi Pikiran** (latih + prediksi), penyusun jadwal + kode alasan + unit test, skor PHQ-4, cek kata krisis lokal · **Cek Mata** (MediaPipe di web worker → PERCLOS) + mesin **Tes Reaksi** (PVT-B) · **Kawan Waras**: `/api/chat`, Gemini function calling (membungkus fungsi data dari C jadi tool), system prompt, batasan, penyamaran data, batas kuota, pengujian · **hook untuk B** (tanpa tampilan): `useReactionTest`, `useEyeCheck`, `useChat`, `usePlan` · README bagian AI |
| **B** | **Desain + Frontend (seluruh)** | Design system, logo, ikon, **karakter pendamping = wajah Kawan Waras**; desain + frontend **semua layar** HP & laptop (urutan prioritas di bawah); animasi (Tes Reaksi, meter mata, Jeda Napas); PWA (manifest, ikon, pasang ke layar utama); deploy Vercel |
| **C** | **Backend & Database** | Supabase: skema/migrasi (tabel bagian 10), **RLS**, Auth (Google/email, PIN), `consents`, hapus akun · API simpan/ambil data (shift, jeda, Cek Waras, pengaturan, jam sepi, order, PHQ-4, rencana) · **fungsi data dengan RLS untuk Kawan Waras** (`get_summary`, `get_plan`, `log_break`, `set_shift_time`, `log_orders`, `set_quiet_hours`, `set_day_off`, `log_mood`, `log_trigger`, dll.) · **Web Push + Vercel Cron** (kapan notifikasi pagi/3,5 jam/4 jam/30 menit sebelum batas/jam tidur dikirim; batas 3 push saat narik, 5/hari) · job malam: memanggil fungsi A (Prediksi Pikiran, jadwal besok) dan menyimpan hasilnya · agregat Komunitas (view SQL, tampil hanya ≥10 anggota) · akun demo + **seed data contoh 30 hari** · ping harian Supabase, env & deploy backend, README bagian backend |

**Kontrak A ↔ C** (disepakati 8–9 Des, supaya tidak saling tunggu):
| Hal | Pemilik |
|---|---|
| Tipe data bersama (`packages/shared`: tipe TypeScript + skema validasi) | Disepakati berdua, ditulis C |
| Tabel, query, RLS | C |
| Rumus/model sebagai **fungsi murni** (masukan → keluaran, tidak menyentuh database) | A |
| Menjalankan model terjadwal (cron) & menyimpan hasil | C memanggil fungsi A |
| Tool Kawan Waras | C menyediakan fungsi data ber-RLS; A membungkusnya jadi tool Gemini + kartu konfirmasi |
| Data contoh 30 hari | C membuat; A memastikan polanya cukup untuk demo Prediksi Pikiran & Jadwal |

**Riset, konten, video, deck (dibagi bertiga)**:
| Tugas | Siapa |
|---|---|
| Wawancara (`panduan-wawancara-ojol.md`) | Dibagi rata, masing-masing 3–4 pengemudi, terutama 8–9 Des sebelum ngoding padat; rekap & titik keputusan dibahas bertiga 9 Des malam |
| Uji coba (+PSS-4 awal/akhir) & uji kegunaan 5 orang | A + C mengatur peserta; B ikut uji kegunaan |
| Konten respons pemicu, pustaka Atasi 2 Menit, FAQ, kepribadian Kawan Waras | **A** (terkait chatbot) |
| Konten privasi, kebijakan, teks persetujuan; cek nomor rujukan | **C** |
| Teks UI | **B**, dibantu A |
| Storyboard (11–12 Des) · syuting (14–15 Des, adegan pengemudi bisa sekalian saat wawancara) · edit (16–17 Des) | **Lead A**; B rekaman layar & animasi; C bantu syuting |
| Deck | **C** (slide teknis, arsitektur, data) + **A** (cerita, AI) |

**Urutan prioritas layar B** (kalau waktu habis, yang bawah dipotong/disederhanakan dulu): 1) Cek Waras · 2) Beranda · 3) Narik + Istirahat Beneran + Pulang Tenang · 4) Jadwal Besok · 5) Lega · 6) Kawan Waras (UI chat + kartu konfirmasi) · 7) Onboarding & Profil · 8) Jadwal Minggu · 9) Landing & Privasi · 10) Komunitas.

**Risiko**: (1) beban B sangat besar (±13 layar dalam ±9 hari) → A menyerahkan logika sebagai hook siap pakai, konten diserahkan siap tempel, layar 8–10 pakai tata letak sederhana; (2) semua orang ngoding → video & deck bisa terdesak ke 16–17 Des → storyboard dibuat lebih awal, syuting adegan pengemudi sekalian saat wawancara.

**Tenggat antar orang**: C→A & B skema + tipe bersama + login jalan 9 Des · A→B hook pertama (`useReactionTest`, `useEyeCheck`) 9 Des · bertiga: titik keputusan wawancara 9 Des malam · B logo, karakter & komponen dasar 10 Des · A→B konten (pemicu, Atasi, FAQ) 11 Des · C→A fungsi data Kawan Waras 11 Des · B layar prioritas 1–4 12 Des.

| Tanggal | A (AI & Logika) | B (Desain + Frontend) | C (Backend & Database) |
|---|---|---|---|
| 7–8 Des | Sepakati tipe bersama dengan C; mulai mesin Tes Reaksi + Cek Mata; **wawancara 3–4 pengemudi** | Design system, wireframe semua layar; wawancara bila sempat | Repo monorepo, Supabase, skema + RLS, login, deploy awal (**telat 1 hari dari v1**); **wawancara 3–4 pengemudi** |
| 9–10 Des | Hook Tes Reaksi & Cek Mata ke B; Tenaga/Pikiran; perkiraan tidur; **titik keputusan (9 Des malam)** | Logo & karakter; komponen dasar; Cek Waras, Beranda | API Cek Waras, shift/jeda, pengaturan, jam sepi; seed awal; **titik keputusan (9 Des malam)** |
| 11–13 Des | Model kewaspadaan, jam sepi, penyusun jadwal + tes; Prediksi Pikiran (aturan → model); Kawan Waras (`/api/chat`, tool, batasan); konten ke B; storyboard | Narik + Istirahat Beneran + Pulang Tenang, Jadwal Besok, Lega, Kawan Waras | Fungsi data Kawan Waras (11 Des); Web Push + Cron notifikasi; job malam (Prediksi & jadwal); PHQ-4 & screenings; konten privasi |
| 14–15 Des | Sambung model & chatbot ke data asli; uji & "bobol" Kawan Waras; syuting | Onboarding, Profil, Jadwal Minggu, Landing, Privasi, Komunitas; versi laptop; PWA; deploy | Agregat Komunitas; seed data contoh 30 hari; akun demo juri; uji di HP Android nyata; syuting |
| 16–17 Des | Bug AI; edit video; deck (cerita & AI) | Polesan akhir; rekaman layar untuk video | Bug backend; README; deck (teknis & data) |
| 18 Des | **Kumpulkan bersama** | | |

---

## 12. Rencana validasi lapangan
| Uji | Cara | Jumlah | Gagal kalau |
|---|---|---|---|
| **Wawancara (uji pull + mendalam)** | `panduan-wawancara-ojol.md`; pertanyaan inti sama untuk semua; titik keputusan setelah 5 orang | 5 → lanjut 10–12 (saturasi wawancara kualitatif umumnya 9–17; Hennink & Kaiser 2022 [pihak-3, *cek*]) | Setelah 5 orang: <3 menyebut **beban pikiran** tanpa dipancing (lihat tabel keputusan di panduan) |
| Uji coba aplikasi | Sebanyak mungkin peserta wawancara memakai aplikasi beberapa hari; PSS-4 di awal & akhir untuk validasi indikator Pikiran | Target 10 | — (deskriptif, diakui sampel kecil) |
| Cek Mata + Tes Reaksi | Anggota tim: pagi setelah tidur cukup vs setelah tidur larut (jangan paksakan kurang tidur berbahaya) | Tim | Hasil tidak berbeda → Cek Mata hanya pendukung visual |
| Uji kegunaan | Prototipe: Cek Waras, Jeda, Selesai, tanya Kawan Waras | 5 (Nielsen & Landauer [pihak-3, *cek*]) | Tidak bisa menyelesaikan Cek Waras / Jeda tanpa bantuan |

Etika: persetujuan, identitas disamarkan (P1, P2…), wawancara saat mangkal (bukan di jalan), **tidak meminta memakai HP saat berkendara**, protokol bila muncul tanda krisis, tanda terima kasih bila memungkinkan. **Jangan** klaim survei kecil sebagai gambaran nasional.

---

## 13. Cerita ke juri & video
| Selalu katakan | Jangan katakan |
|---|---|
| Beban pikiran, kantuk, hari libur yang hilang | "Meningkatkan pendapatan ojol" |
| Badan & pikiran adalah modal kerja | "Membatasi jam kerja ojol" |
| Bagian yang bisa dikendalikan pengemudi: hubungannya dengan aplikasi | "Akar masalahnya aplikasi" |
| Aplikasi tahu kapan mengingatkan dan kapan diam | Fitur yang dipakai sambil berkendara |
| "Data wawancara/uji coba pengemudi Semarang (n = …) menunjukkan…" | Angka yang belum diuji |

**Storyboard ±3 menit**: kait (Pak Budi subuh sampai larut, masih kepikiran target di rumah; kutipan asli wawancara) → 3 angka (51% · 55,5% · 50,3%) + stres lokal → masalah inti (algoritma mengatur order, tidak ada yang membantu pengemudi tahu kapan berhenti) → **Cek Waras** (20 detik; Tes Reaksi + Cek Mata saat perlu; Tenaga kuning, Pikiran berat) → **Jadwal Waras** lebih ringan karena **Prediksi Pikiran** → diam di jalan + notifikasi 4 jam yang hanya memberi tahu → **Istirahat Beneran** (status online dimatikan, napas) → **Kawan Waras** ("kenapa aku disuruh pulang jam 3?" + "pagi dapet 12 order" → kartu konfirmasi) → **Pulang Tenang** + Kabari Rumah → **Lega** (Atasi 2 Menit, Butuh Bantuan) → tab Minggu (Perjalanan Warasmu) → bukti uji → Pak Budi pulang bertemu keluarga + "Know When to Stop."

**Desain** (dari pola juara ReLife, Scope, Sejiwa): karakter pendamping (= Kawan Waras) yang ekspresinya mengikuti Tenaga & Pikiran (segar–mengantuk–kepikiran–minta pulang), warna konsisten, kartu besar, biru tenang untuk Lega; **tanpa streak/poin**. Detail: `referensi-desain-juara-2026.md`.

---

## 14. Pesaing & pertanyaan juri
| Pertanyaan | Jawaban |
|---|---|
| "Gojek sudah punya pengingat istirahat." | Pengingat hanya tahu lama online di satu aplikasi. Narik Waras memeriksa tenaga dan pikiran sebelum berangkat, menghitung jam kerja dari semua aplikasi, memperkirakan kapan pikiran akan berat, dan menyusun kapan istirahat dan pulang. Walau pengingat ada, 51% tetap kerja 9–12 jam |
| "Grab punya AI/heatmap." | AI platform membantu platform memenuhi permintaan; Narik Waras membantu pengemudi tahu kapan berhenti |
| "Ini topik ekonomi?" | Kami tidak menyentuh tarif, order, atau pendapatan — bahkan tidak mencatat pendapatan. Yang kami tangani beban pikiran, kelelahan, dan batas kerja |
| "AI-nya buat apa?" | Prediksi Pikiran mencegah stres sebelum terjadi · Cek Mata melihat kantuk yang tidak disadari · Kawan Waras menjawab pertanyaan dan mencatat data tanpa harus mencari menu |
| "Tanpa kuisioner, stres diukur dari mana? Akurasinya?" | Dari suasana hati harian, pemicu, dan pola kerja/tidur; dikalibrasi dengan skala baku PSS-4 pada pengemudi uji coba. Kami akui ini perkiraan, bukan diagnosis |
| "Chatbot bisa salah atau berbahaya?" | Angka selalu diambil dari database, bukan dikarang model; data hanya disimpan setelah dikonfirmasi; kata krisis dicek di HP sebelum dikirim; Kawan Waras menolak saran keuangan/medis dan tidak pernah menyarankan menambah jam |
| "Bagaimana tahu pengemudi stres? Bisa bohong." | Pengemudi tak punya alasan berbohong (data untuk dirinya, tidak dibagikan). Kami sengaja tidak menebak dari wajah atau suara |
| "Main HP saat berkendara melanggar aturan." | Aplikasi diam saat berkendara; notifikasi hanya memberi tahu, tanpa tombol; pertanyaan muncul setelah berhenti |
| "Kenapa nggak pakai GPS untuk deteksi istirahat?" | Web tidak bisa melacak lokasi di latar belakang, diam belum tentu istirahat (mangkal, macet), dan kami tidak menyimpan lokasi demi privasi |
| "Angka 4 jam/8 jam/7 jam dari mana?" | UU LLAJ Pasal 90 (acuan pembanding) dan konsensus AASM/SRS |
| "Privasi kamera & chat?" | Wajah diproses di HP, tidak ada gambar disimpan/dikirim; riwayat chat hanya di HP; data ke Gemini tanpa identitas |
| "Bedanya dengan Excel/ChatGPT?" | Mengukur kondisi tubuh (tes reaksi, mata), memprediksi beban pikiran dari pola pribadi, menyusun jadwal dengan batas aman, dan memberi peringatan tepat waktu — chatbot kami terhubung ke data pengemudi sendiri |

---

## 15. Klaim yang boleh & tidak boleh
| Boleh | Tidak boleh |
|---|---|
| "Separuh pengemudi (51%) bekerja 9–12 jam" | "Sebagian besar bekerja 9–12 jam tanpa libur" (menggabungkan dua angka) |
| "50,3% pernah mengalami kecelakaan kerja" | "Risikonya terus naik"; "kelelahan penyebab terbesar kecelakaan ojol" |
| "Penelitian lokal menemukan mayoritas ojol mengalami stres kerja sedang" | Satu angka stres nasional |
| "Salah satu bagian yang bisa dikendalikan pengemudi" | "Akar masalahnya aplikasi" |
| "Menurut pemberitaan, Perpres 27/2026 tidak mengatur jam kerja" | Klaim pasti sebelum naskah dicek |
| "UU LLAJ Pasal 90 sebagai acuan pembanding" | "Ojol wajib maksimal 8 jam menurut UU" |
| "Membantu mengenali dan mengelola beban pikiran & lelah" | "Mendeteksi/mendiagnosis/mengobati stres atau depresi" |
| "Prediksi Pikiran memperkirakan risiko pikiran berat" | "AI tahu pasti pengemudi stres" |
| "Tes kewaspadaan yang dipakai dalam riset kurang tidur" | "Alat medis"; "pasti mendeteksi kantuk"; "Tes Reaksi mengukur stres" |
| "Kawan Waras menjawab dari data pengemudi sendiri" | "Kawan Waras pengganti psikolog/konselor" |
| "Istirahat di jam rawan ngantuk dan jam sepi supaya tenaga tersisa untuk jam ramai" | "Pendapatan naik"; "lebih untung" |
| Angka hasil uji sendiri + ukuran sampel | Angka ilustrasi seolah data nyata; survei kecil sebagai gambaran nasional; "32% kecelakaan melibatkan ojol" |

---

## 16. Instruksi untuk AI
1. **Jangan mengarang data atau angka.** Setiap angka harus dari bagian 2 atau 20; angka baru wajib bersumber dan diberi tanda.
2. **Patuhi bagian 15.**
3. **Jaga poros Sub-Tema 3**: stres & kesehatan mental (utama), lelah, batas kerja, digital wellbeing — **bukan** pendapatan/order/tarif.
4. **Prinsip produk tidak boleh dilanggar**: input nyaris nol; diam saat berkendara; notifikasi tanpa pertanyaan/tombol; tidak menambah jam; tidak memblokir; tanpa pendapatan, tangkapan layar & data penumpang; tidak menyimpan gambar wajah; agregat ≥10; tidak mendiagnosis; Kawan Waras mengikuti batasan 7.6.
5. **Parameter ilmiah** (Three-Process Model, PVT-B, PERCLOS, PHQ-4) diambil dari sumbernya; jika tidak yakin tulis "perlu dicek".
6. **Aturan lomba**: tanpa template; aset sendiri; tim harus paham kode yang dibantu AI; monorepo.
7. Angka contoh di UI/demo diberi label "contoh".
8. Bahasa UI: Indonesia santai, singkat, ramah; nada teman; hindari istilah klinis ("depresi", "gangguan") di layar pengguna.
9. Jangan menambah fitur yang sudah dibuang (bagian 17) kecuali diminta.

---

## 17. Yang sengaja dibuang
| Fitur | Alasan |
|---|---|
| Foto Narik (tangkapan layar) & Samarkan | Susah dikumpulkan, risiko data penumpang, merepotkan |
| Jam per order, tombol "+1 Order", membaca notifikasi ojol | Tidak diperlukan; menambah interaksi saat bekerja; tidak bisa di web |
| **Tutup Hari wajib** (v2) | Membebani pengemudi yang capek di akhir hari → diganti Pulang Tenang tanpa pertanyaan; sisa pertanyaan pindah ke pagi |
| **Garis Waktu Ramai** (v2) | Input tambahan → jam sepi dari tandaan pengemudi |
| **Pendapatan (ketik/rentang/suara), pendapatan per jam, BBM** (v2) | Urusan ekonomi (Sub-Tema 2); stres soal uang sudah tertangkap lewat pemicu |
| **Input suara (Web Speech API)** (v2) | Tidak ada tugas lagi setelah pendapatan dibuang; isu privasi; tombol mikrofon di Kawan Waras → setelah MVP |
| **PSS-4 mingguan untuk pengguna** (v2) | Kuisioner rutin membebani → PSS-4 hanya untuk riset/validasi |
| **PHQ-4 bulanan wajib** (v2) | → opsional, terpicu otomatis |
| **Tes Reaksi wajib setiap hari** (v2) | ±3 menit tiap pagi terlalu berat → wajib 7 hari pertama, lalu saat perlu |
| **Tes Reaksi sebagai sinyal stres** (v2) | PVT mengukur kewaspadaan, bukan stres |
| **Indeks Waras gabungan** (v2) | → dipecah jadi Tenaga + Pikiran |
| **Gemini sebagai penulis penjelasan jadwal & Atasi 2 Menit terstruktur** (v2) | → penjelasan & Atasi pakai template berbasis kode alasan; Generative AI dipusatkan di Kawan Waras |
| **GPS untuk deteksi Jeda otomatis** (v2) | Web tidak bisa melacak di latar belakang; diam ≠ istirahat; privasi; baterai → slide pengembangan (versi Android) |
| Pendapatan per jam presisi, kalimat "rugi Rp…" | Data tidak ada; bukan fokus |
| Ambang 1,25 / 0,75 | Angka karangan → kuartil pribadi (kini hanya untuk usulan jam sepi) |
| Notifikasi bertanya / bertombol | Melanggar konsentrasi berkendara |
| Deteksi emosi wajah & nada suara | Validitas rendah / bukti belum ada |
| Catatan suara di Lega | Diganti ketukan pemicu |
| Cuaca sebagai faktor perkiraan | Kerumitan; tidak penting |
| Cek Detak, Peta Ramai Komunitas, Istirahat Waras, ringkasan suara Jawa, PDF | Dipindah ke setelah MVP |
| Claude API | Diganti Gemini paket gratis |

---

## 18. Yang masih harus dicek
- Naskah resmi **Perpres 27/2026** dan **UU 22/2009** (Pasal 90, 106, 283).
- **Parameter Three-Process Model** dari paper Åkerstedt dkk. 2004 (tugas A) — jika tak bisa dipastikan, siapkan aturan cadangan bersumber.
- **PHQ-4 versi bahasa Indonesia resmi** + ambang skor dari naskah Kroenke 2009.
- Versi PSS-4 Indonesia tervalidasi (untuk uji coba); ketentuan **KSS**.
- **Nomor & jam layanan Healing119** (119 ext 8) dan rujukan lain.
- Ketentuan & kuota **Gemini API paket gratis** (termasuk function calling, pemakaian data, batas pesan); batas paket Vercel & Supabase.
- Apakah Web Push & PWA berjalan baik di HP Android kelas bawah.
- Sumber: Van Dongen dkk. 2003, Sonnentag (*psychological detachment*), Hennink & Kaiser 2022, Nielsen & Landauer — cari tautan primer sebelum dikutip di deck.
- Cara kerja **pengingat istirahat Gojek/Grab** (ditanya saat wawancara).
- Teks lengkap studi stres lokal sebelum dikutip.
- Judul final (konfirmasi tim).
- Perbarui `narik-waras-arsitektur.md`, `narik-waras-privasi.md`, `tugas-A-developer.md` agar sesuai v2.

---

## 19. Glosarium
| Istilah | Arti |
|---|---|
| Narik | Bekerja mengambil order |
| **Tenaga** | Indikator lelah/fisik: kantuk, tidur, Tes Reaksi, Cek Mata |
| **Pikiran** | Indikator beban pikiran/stres: suasana hati, pemicu, pola, Prediksi Pikiran |
| **Prediksi Pikiran** | Model AI per pengguna yang memperkirakan risiko pikiran berat besok |
| **Kawan Waras** | Chatbot pendamping (Gemini): tanya aktivitas, tanya cara kerja web, input data lewat chat |
| KSS | Karolinska Sleepiness Scale, skala kantuk 1–9 |
| PVT-B / Tes Reaksi | Tes kewaspadaan 3 menit; lapse = reaksi ≥355 ms |
| PERCLOS / Cek Mata | Persentase waktu mata tertutup >80% |
| Garis dasar pribadi | Nilai normal pengemudi dari 7 hari pertama |
| Jam rawan | Jam dengan perkiraan kewaspadaan rendah (model kewaspadaan) |
| Jam sepi | Jam yang ditandai pengemudi sebagai biasanya sepi (+ usulan dari rentang order) |
| Istirahat Beneran | Mode istirahat tenang dengan saran mematikan status online |
| Pulang Tenang | Layar 30 detik setelah Selesai: rekap, napas, kalimat penutup |
| Kabari Rumah | 1 ketukan kirim pesan WhatsApp siap pakai ke keluarga |
| Butuh Bantuan | Tombol rujukan & kontak darurat yang selalu terlihat |
| PHQ-4 | Skrining singkat cemas & depresi (opsional, terpicu) |
| PSS-4 | Skala stres 4 pertanyaan (hanya untuk riset/validasi) |
| Atasi 2 Menit | Pemecahan masalah berbasis ketukan |
| Peringatan Waras | Notifikasi & peringatan keselamatan |
| PWA | Web yang bisa dipasang seperti aplikasi |
| RLS | Row Level Security (akses data per pengguna) |
| Function calling | Kemampuan model AI memanggil fungsi aplikasi (baca/tulis data) secara terstruktur |

---

## 20. Sumber
**Kondisi pengemudi**: IDEAS — https://rri.co.id/nasional/2451124/ideas-pendapatan-bersih-ojol-turun-drastis-pengeluaran-harian-naik · https://www.babelinsight.id/kondisi-kerja-pengemudi-ojek-online · https://ekonomi.republika.co.id/berita/tm6fwv423/survei-ideas-91-persen-pengemudi-ojol-terjerat-utang · Litbang Kompas — https://oto.detik.com/berita/d-8690868/survei-73-8-pengemudi-jadi-ojol-usai-tak-dapat-pekerjaan-formal · Garda — https://teknologi.bisnis.com/read/20260409/84/1965300/mitra-ojol-minta-gojek-grab-cs-bikin-fitur-yang-lebih-ramah-bagi-driver · BPS jam kerja berlebih — https://www.bps.go.id/id/publication/2025/12/23/5fe58c9723acafc73fb95bff/keadaan-pekerja-di-indonesia-agustus-2025.html · https://www.cna.id/indonesia/bps-statistik-37-juta-pekerja-indonesia-overwork-43486

**Stres ojol (lokal)**: https://journal.untar.ac.id/index.php/jmistki/article/view/10100 · https://journal.universitaspahlawan.ac.id/index.php/prepotif/article/download/47874/30130 · https://publikasi.dinus.ac.id/johhs/article/download/11390/5219/45002 · https://eprints2.undip.ac.id/id/eprint/49617/1/REPO%20ELZA.pdf

**Regulasi**: Perpres 27/2026 — https://rri.co.id/nasional/2382633/presiden-prabowo-teken-perpres-ojol-aplikator-8-persen-pengemudi-92-persen · https://teknologi.bisnis.com/read/20261109/84/2019784/bedah-isi-perpres-ojol-aturan-tarif-nasib-driver-dan-kewajiban-grab-gojek-cs · UU LLAJ Pasal 90 — https://pasal.id/peraturan/uu/uu-no-22-tahun-2009/pasal-90 · UU PDP — https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang+nomor+27+tahun+2022

**Kelelahan & alat ukur**: KNKT — https://www.cnbcindonesia.com/news/20260129103626-4-706283/knkt-bongkar-borok-kecelakaan-lalin-di-ri-tak-terduga-ternyata-ini · KSS — https://pmc.ncbi.nlm.nih.gov/articles/PMC10636256/ · PVT-B — https://pmc.ncbi.nlm.nih.gov/articles/PMC3197786 · PERCLOS — https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10108649/ · Three-Process Model — https://cdn.craft.cloud/ca2895c5-8327-4824-8f06-e3438db1d6b7/assets/1.-Three-Process-Model-of-Alertness-Akerstedt-Folkard-Portin-2004.pdf · Tidur ≥7 jam — https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/

**Stres & intervensi**: Problem-solving therapy — https://pubmed.ncbi.nlm.nih.gov/19299058/ · Latihan napas — https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9828383/ · PPG & stres (alasan Cek Detak ditunda) — https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9695300/ · Lisensi PHQ — https://cdn.jsdelivr.net/npm/psytools@0.6.3/SOURCES.md

**Teknologi**: MediaPipe Face Landmarker — https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js

**Belum bertautan (cari sumber primer, bagian 18)**: Van Dongen dkk. 2003 · Sonnentag (*psychological detachment*) · Kroenke dkk. 2009 (PHQ-4) · Hennink & Kaiser 2022 · Guest dkk. 2006 · Nielsen & Landauer.

**File pendukung di folder**: `panduan-wawancara-ojol.md` (wawancara & titik keputusan) · `narik-waras-arsitektur.md` (SQL/endpoint/deploy, v1) · `narik-waras-privasi.md` (kebijakan privasi & persetujuan, v1) · `tugas-A-developer.md` (v1) · `referensi-desain-juara-2026.md` · `bedah-juara-techcomfest-2026.md` · `RULEBOOK.md`
