# Narik Waras

Narik Waras adalah aplikasi web yang sedang dikembangkan untuk membantu pengemudi ojek online motor mengenali rasa lelah dan beban pikiran, menentukan waktu istirahat, dan menutup hari kerja dengan lebih tenang. Proyek ini disiapkan untuk **TECHCOMFEST 2027** pada subtema *Smart Lifestyle & Digital Wellbeing* (SDG 3).

[Demo Narik Waras](https://timstj.vercel.app/beranda)

## Fitur aplikasi

| Fitur | Alur penggunaan |
| --- | --- |
| Akun dan Profil | Daftar dan masuk dengan email melalui Supabase Auth. Dari Profil, atur aplikasi ojol, jam berangkat, batas jam kerja harian, jam sepi, dan persetujuan penggunaan data. |
| Beranda dan Cek Waras | Isi atau perbarui catatan tidur, kantuk, suasana hati, serta jam bangun dan pemicu jika ada. Satu catatan tersimpan per akun per tanggal WIB. Beranda merangkum indikator Tenaga dan Pikiran, hasil tes hari ini, serta jadwal yang tersedia. |
| Tes Reaksi dan Cek Mata | Pilih **30 detik** untuk hasil sementara di Beranda selama sesi browser atau **3 menit** untuk mencatat hasil ke akun. Tes 3 menit memerlukan Cek Waras hari itu dan menyimpan hasil secara otomatis jika ada respons yang tercatat. Catatan dasar dihitung terpisah per jenis perangkat. Cek Mata opsional memakai kamera dan memproses video di perangkat. Ringkasan metrik dari tes 3 menit dapat disimpan bersama hasil tes saat tersedia. |
| Jadwal Waras dan Prediksi Pikiran | Pilih jadwal hari ini atau besok. Aktifkan persetujuan data kesehatan dan isi jam berangkat di Profil. **Buat jadwal** menyimpan hasil perhitungan awal dan **Perbarui jadwal** menghitung ulang jadwal otomatis. Opsi **Simpan pergeseran** menerapkan perubahan jam yang lolos validasi. Prediksi Pikiran tampil ketika riwayat yang diperlukan tersedia. |
| Narik, Istirahat, dan Pulang Tenang | Catat sesi melalui **Mulai → Jeda → Lanjut → Selesai**. Lihat durasi narik di luar jeda dan waktu istirahat. Pulang Tenang menampilkan rekap dan latihan napas singkat. |
| Lega | Akses latihan napas, saran berdasarkan pemicu, dan informasi bantuan. |
| Kawan Waras | Kirim pertanyaan langsung melalui halaman Kawan. Asisten dapat menjawab tentang jadwal, Prediksi Pikiran, ringkasan narik, tidur, dan penggunaan aplikasi. |

Fitur dirancang untuk dipakai sebelum berangkat, saat berhenti, atau setelah selesai narik. Modul Komunitas telah dihapus dari aplikasi. Pengingat lewat Web Push masih sebatas pendaftaran perangkat dari Profil.

## Struktur repositori

Aplikasi menggunakan Next.js App Router, TypeScript, Tailwind CSS, dan Supabase. Halaman utama setelah masuk memakai UI Sam di `apps/web`. Supabase Auth menangani akun dan sesi. Data pengguna dibaca melalui sesi masing-masing dengan kebijakan Row Level Security (RLS).

| Lokasi | Isi |
| --- | --- |
| [`apps/web`](apps/web) | Aplikasi web yang dijalankan dan dideploy. Halaman setelah login ada di `app/(app)`. |
| [`model`](model) | Paket model lokal yang dipakai aplikasi, termasuk Jadwal Waras dan Prediksi Pikiran. |
| [`supabase`](supabase) | Konfigurasi, migrasi database, dan pengujian SQL. |
| [`versi-sam`](versi-sam) | Folder sumber UI Sam yang masih tersedia di repositori. |

## Menjalankan aplikasi secara lokal

Gunakan Node.js 24 dan npm. Jalankan dari root repositori di PowerShell.

```powershell
Set-Location apps/web
npm.cmd ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Isi `apps/web/.env.local` memakai [`.env.example`](apps/web/.env.example) sebagai acuan.

| Variabel | Kegunaan |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key Supabase. |
| `APP_URL` | URL HTTPS aplikasi yang dihosting. Biarkan kosong saat menjalankan aplikasi lokal. |
| `SUPABASE_SERVICE_ROLE_KEY` | Kunci server untuk menyimpan jadwal, menjalankan penjadwalan malam, dan menghapus akun. |
| `CRON_SECRET` | Token server untuk endpoint penjadwalan malam. |
| `GEMINI_API_KEY` dan `GEMINI_MODEL` | Konfigurasi Gemini untuk Kawan Waras. Kode memakai `gemini-3.5-flash-lite` jika model dikosongkan. |
| `OPENAI_API_KEY` dan `OPENAI_MODEL_CLASSIFIER` | Konfigurasi OpenAI jika `GEMINI_API_KEY` kosong. |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Kunci publik opsional untuk mendaftarkan perangkat Web Push. |

Simpan kunci server di environment server. Git mengabaikan `.env.local`.

Untuk Supabase lokal, hidupkan Docker lalu jalankan `npx.cmd --yes supabase start` dari root repositori. CLI menerapkan migrasi lokal. Gunakan **Project URL** dan **Publishable key** dari output CLI. Jika tim memakai proyek Supabase bersama, terapkan migrasi yang belum tercatat dari [`supabase/migrations`](supabase/migrations) sesuai urutan nama file. Lihat [kontrak data Supabase](supabase/model-data-contract.md) untuk cara menguji skema.

Dari `apps/web`, mulai server.

```powershell
npm.cmd run dev -- --hostname 127.0.0.1
```

Buka [aplikasi lokal](http://127.0.0.1:3000/). Di macOS atau Linux, gunakan `npm` dan `npx` serta `cp .env.example .env.local` untuk menyalin konfigurasi awal.

### Pengujian

1. Daftar dengan email uji dan kata sandi minimal 8 karakter. Supabase lokal menonaktifkan konfirmasi email. Pada proyek bersama yang memakai konfirmasi, buka tautan email sebelum masuk.
2. Masuk dan pastikan aplikasi membuka Beranda. Isi Cek Waras dan coba kedua durasi Tes Reaksi. Gunakan izin kamera untuk mencoba Cek Mata. Periksa ringkasan hasil di Beranda.
3. Di Profil, isi jam berangkat dan aktifkan persetujuan data kesehatan. Buat jadwal, perbarui, lalu lihat hasil di Jadwal dan Beranda.
4. Coba Kawan Waras dengan pertanyaan seperti “Jadwal besok?” dan “Berapa lama narik minggu ini?”. Pilih **Keluar**, lalu buka Beranda lagi untuk memastikan aplikasi mengarahkan ke halaman masuk.

Jalankan `npm.cmd run lint` dan `npm.cmd run build` dari `apps/web`. Jalankan [uji SQL Jadwal Waras](supabase/tests/jadwal_waras.sql) di database uji. Tes memeriksa izin akun dan penyimpanan ulang, termasuk perlindungan jadwal yang sudah diedit.

## Catatan backend

- **Profil dan persetujuan.** Pengguna dapat mencabut persetujuan data kesehatan dari Profil. Akun yang belum mengatur persetujuan di Profil dapat memberi persetujuan saat mengisi Cek Waras. Penghapusan akun menggunakan kunci server Supabase, kata sandi akun email, dan konfirmasi pengguna. Pencabutan persetujuan notifikasi menghapus langganan push dari server.
- **Kawan Waras.** Gemini menerima pertanyaan yang lolos filter kosakata aplikasi. Server mengambil jawaban berbasis akun dari Supabase. [`getSummary` dan `getTrends`](apps/web/lib/kawan-waras/read-tools.ts) memakai rentang inklusif sampai hari ini dalam WIB, maksimal 31 hari. Server menangani pesan yang terdeteksi sebagai krisis dengan alur bantuan lokal.
- **Job Jadwal Waras.** Endpoint `/api/jobs/jadwal-waras` membuat jadwal dan Prediksi Pikiran untuk besok. [`vercel.json`](apps/web/vercel.json) menjadwalkannya pukul 22.00 WIB (15.00 UTC). Untuk menguji job secara manual di deployment uji, gunakan header `Authorization: Bearer <CRON_SECRET>`.
- **PHQ-4.** Fungsi server [`recordPhq4Scores`](apps/web/lib/profile/screenings.ts) menyimpan skor GAD-2, PHQ-2, dan hasil model jika tersedia. Database memeriksa persetujuan kesehatan dan membatasi satu catatan per 14 hari.

## Deploy ke Vercel

1. Pilih framework **Next.js** dan atur **Root Directory** ke `apps/web`. Sertakan file sumber di luar Root Directory agar dependensi lokal dari `model/packages/models` tersedia saat build.
2. Isi variabel environment yang diperlukan di pengaturan proyek Vercel. Untuk job malam, isi `SUPABASE_SERVICE_ROLE_KEY` dan `CRON_SECRET` pada environment Production.
3. Jika Supabase memakai konfirmasi email, atur **Site URL** dan tambahkan URL redirect `<APP_URL>/auth/callback` di **Authentication → URL Configuration**. Tambahkan `http://127.0.0.1:3000/auth/callback` jika tim juga memakai proyek itu dari localhost. Untuk mengirim konfirmasi ke alamat di luar tim proyek Supabase, konfigurasi custom SMTP.
4. Ulangi uji pendaftaran, login, Cek Waras, dan Jadwal Waras pada URL hasil deploy.

[Panduan Supabase lokal](https://supabase.com/docs/guides/local-development) · [Pengaturan redirect](https://supabase.com/docs/guides/auth/redirect-urls) · [Pengaturan SMTP](https://supabase.com/docs/guides/auth/auth-smtp) · [Panduan deployment Vercel](https://vercel.com/docs/git)
