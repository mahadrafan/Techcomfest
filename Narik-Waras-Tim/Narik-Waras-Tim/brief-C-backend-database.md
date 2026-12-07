# Brief C — Backend & Database

## Tanggung jawabmu
- **Supabase**: skema/migrasi, **Row Level Security**, Auth (Google/email, opsi PIN 4 digit), tabel `consents` (persetujuan terpisah), hapus akun = semua data terhapus.
- **API** simpan/ambil data: shift & jeda, Cek Waras, pengaturan, jam sepi, order (opsional), PHQ-4, rencana/jadwal.
- **Fungsi data ber-RLS untuk chatbot Kawan Waras** (A yang membungkusnya jadi tool Gemini): `get_summary`, `get_plan`, `get_plan_reasons`, `get_trends`, `log_break`, `set_shift_time`, `log_orders`, `set_quiet_hours`, `set_day_off`, `log_mood`, `log_trigger`.
- **Web Push + Vercel Cron**: kapan notifikasi dikirim (pagi, 3,5 jam, 4 jam, 30 menit sebelum batas, jam tidur); maks 3 push saat narik, 5 per hari; tidak ada notifikasi setelah Pulang Tenang sampai jam tidur.
- **Job malam**: memanggil fungsi A (Prediksi Pikiran, jadwal besok) dan menyimpan hasilnya.
- **Komunitas**: view SQL agregat, tampil hanya jika ≥10 anggota.
- **Akun demo** (pengemudi & pengurus, tombol "Coba sebagai juri") + **seed data contoh 30 hari**.
- Ping harian Supabase (supaya tidak dijeda), variabel lingkungan & deploy backend, README bagian backend.
- Ditambah: konten privasi/kebijakan/teks persetujuan, cek nomor rujukan (Healing119 dll.), deck bagian teknis & data, bantu syuting.

## Wajib dibaca di `NARIK-WARAS-FINAL.md`
| Bagian | Kenapa |
|---|---|
| 9 | Apa yang disimpan, apa yang **tidak** (tanpa pendapatan, GPS, gambar wajah, riwayat chat di server) |
| 10 | Stack, daftar tabel v2, fungsi Kawan Waras |
| 11 | Peran & **kontrak A ↔ C** |
| 8 | Aturan & batas notifikasi |
| 7.7 | Komunitas (≥10) |
| 7.5–7.6 | Prediksi Pikiran & Kawan Waras (supaya paham data apa yang mereka butuhkan) |

`referensi-v1/narik-waras-arsitektur.md` boleh dipakai untuk contoh SQL/RLS/deploy, **tapi daftar tabelnya ikuti v2**. Dihapus dari v1: `busy_hours`, `pss4`, kolom pendapatan & BBM, `orders`, `/api/extract`.

## Kontrak dengan A (sepakati 8–9 Des)
| Hal | Pemilik |
|---|---|
| Tipe data bersama (`packages/shared`: tipe TypeScript + skema validasi) | Disepakati berdua, **kamu yang menulis** |
| Tabel, query, RLS | Kamu |
| Rumus/model (fungsi murni, tidak menyentuh database) | A |
| Menjalankan model terjadwal & menyimpan hasil | Kamu memanggil fungsi A |
| Tool Kawan Waras | Kamu menyediakan fungsi data; A membungkusnya |
| Data contoh 30 hari | Kamu membuat; A memastikan polanya cukup untuk demo |

## Tenggatmu
| Tanggal | Apa |
|---|---|
| **9 Des** | Repo monorepo (`apps/web`, `packages/models`, `packages/ui`, `packages/shared`, `supabase/`, `docs/`), Supabase, skema + RLS, login jalan, deploy awal, tipe data bersama |
| 10 Des | API Cek Waras, shift/jeda, pengaturan, jam sepi; seed awal |
| **11 Des** | Fungsi data Kawan Waras |
| 13 Des | Web Push + Cron notifikasi; job malam; PHQ-4 & screenings |
| **15 Des** | Agregat Komunitas; seed 30 hari; akun demo juri; uji di HP Android nyata |
| 17 Des | Bug backend, README |

## Keamanan
- Kunci rahasia (Supabase service role, Gemini API) **hanya** di variabel lingkungan Vercel. Tidak pernah di repo, tidak pernah di chat grup.
- Semua tabel berisi data pengguna wajib RLS; uji bahwa pengguna A tidak bisa membaca data pengguna B.
- Data kesehatan = data spesifik (UU PDP 27/2022): persetujuan terpisah, tujuan terbatas, bisa dihapus.

## Akses yang perlu
Repo GitHub, Supabase (pemilik/admin), Vercel (mengatur variabel lingkungan).

## Kalau belum pernah pakai Next.js + Supabase + TypeScript
Bilang sejak awal — A bantu setup hari pertama supaya fondasi tidak telat.
