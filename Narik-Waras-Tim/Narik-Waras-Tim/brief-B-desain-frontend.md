# Brief B — Desain + Frontend (seluruh)

## Tanggung jawabmu
Design system, logo, ikon, **karakter pendamping (= wajah chatbot Kawan Waras)**, desain + frontend **semua layar** (HP & laptop), animasi, PWA (manifest, ikon, pasang ke layar utama), deploy Vercel. Ditambah: rekaman layar & animasi untuk video, ikut uji kegunaan.

## Wajib dibaca di `NARIK-WARAS-FINAL.md`
| Bagian | Kenapa |
|---|---|
| 5 | Daftar fitur & usaha pengguna per menu |
| 6 | Alur lengkap (hari pertama, 7 hari pertama, satu hari, mingguan, kondisi khusus) |
| 7.1–7.4, 7.6 | Perilaku tiap layar (Cek Waras, Narik/Istirahat Beneran/Pulang Tenang, Jadwal, Lega, Kawan Waras) |
| 8 | Teks notifikasi |
| 4.2 | Nada bahasa & contoh teks ("menjaga modal", bukan "membatasi") |
| 13 | Gaya desain: karakter berekspresi (segar–mengantuk–kepikiran–minta pulang), kartu besar, biru tenang untuk Lega, **tanpa streak/poin** |

Referensi pola juara: `referensi-desain-juara-2026.md`, `bedah-juara-techcomfest-2026.md`.

## Urutan prioritas layar
Kalau waktu habis, yang bawah disederhanakan/dipotong dulu.
1. **Cek Waras** (kantuk, suasana hati, konfirmasi tidur, pemicu + respons instan; Tes Reaksi + meter Cek Mata)
2. **Beranda** (indikator Tenaga & Pikiran, jam rawan, satu tombol utama)
3. **Narik** + **Istirahat Beneran** (hitung mundur tenang) + **Pulang Tenang** (rekap, napas 30 detik, tombol Kabari Rumah)
4. **Jadwal Besok**
5. **Lega** (tombol Butuh Bantuan selalu terlihat, Atasi 2 Menit berbasis ketukan, Jeda Napas, PHQ-4 satu butir per layar)
6. **Kawan Waras** (UI chat + **kartu konfirmasi** Simpan/Ubah/Batal + banner "pakai saat berhenti" saat narik aktif)
7. Onboarding & Profil (termasuk menandai jam sepi di garis waktu)
8. Jadwal Minggu (ringkasan, peta aktivitas, Perjalanan Warasmu)
9. Landing & Privasi
10. Komunitas (dasbor pengurus)

Layar 8–10 boleh pakai tata letak sederhana dari komponen yang sama.

## Aturan desain yang tidak boleh dilanggar
- Pengguna capek & di bawah terik: **tombol besar, teks singkat, kontras tinggi**, bisa dipakai satu tangan.
- Tidak ada layar yang menuntut mengetik (mengetik selalu opsional).
- Tidak ada streak, poin, atau kata "gagal"; tidak ada kalimat menyalahkan.
- Hindari istilah klinis di layar ("depresi", "gangguan").
- Angka di demo diberi label "contoh".
- Logo aplikasi ojol tidak ditampilkan.
- Tanpa template/UI kit jadi; aset (ikon, ilustrasi, font yang dipilih) disiapkan sendiri.

## Yang akan kamu terima
| Dari | Apa | Kapan |
|---|---|---|
| C | Login & API jalan, tipe data bersama | 9 Des |
| A | Hook logika tanpa tampilan: `useReactionTest`, `useEyeCheck` | 9 Des |
| A | Konten teks (respons pemicu, langkah Atasi 2 Menit, FAQ) siap tempel | 11 Des |
| A | Hook `useChat`, `usePlan` | ±12–13 Des |

## Tenggatmu
| Tanggal | Apa |
|---|---|
| 8 Des | Design system, wireframe semua layar |
| **10 Des** | Logo, karakter, komponen dasar |
| **12 Des** | Layar prioritas 1–4 |
| 13 Des | Lega, Kawan Waras |
| 15 Des | Layar 7–10, versi laptop, PWA, deploy |
| 17 Des | Polesan akhir, rekaman layar untuk video |

## Akses yang perlu
Repo GitHub, proyek Vercel.
