# Narik Waras

Narik Waras adalah aplikasi web yang sedang dikembangkan untuk membantu pengemudi ojek online motor mengenali rasa lelah dan beban pikiran, menentukan waktu istirahat, dan menutup hari kerja dengan lebih tenang. Proyek ini disiapkan untuk **TECHCOMFEST 2027** pada subtema *Smart Lifestyle & Digital Wellbeing* (SDG 3).

## Status aplikasi

Versi ini menyediakan halaman awal, pendaftaran dan login email melalui Supabase Auth, serta beranda yang memerlukan sesi aktif. Dari beranda, pengemudi dapat mengisi atau memperbarui Cek Waras hari ini.

Cek Waras versi awal menyimpan durasi tidur, tingkat kantuk, dan suasana hati setelah pengguna menyetujui penyimpanan. Isian tersimpan satu kali per akun per tanggal WIB dan hanya dapat dibaca oleh pemilik akun.

Narik mencatat sesi melalui **Mulai → Jeda → Lanjut → Selesai**. Halaman menampilkan waktu narik di luar jeda, waktu istirahat, dan rekap sesi terakhir.

| Fitur dalam pengembangan | Tujuan |
| --- | --- |
| Pulang Tenang | Membantu pengemudi menutup hari dengan jeda napas setelah melihat rekap sesi narik. |
| Jadwal Waras | Memberi saran kapan memulai, beristirahat, dan pulang berdasarkan kondisi serta kebiasaan pengemudi. |
| Lega | Menyediakan latihan singkat dan akses bantuan saat pengemudi merasa terbebani. |
| Kawan Waras | Membantu pengemudi memahami fitur dan menanyakan ringkasan aktivitasnya. |
| Peringatan Waras | Mengingatkan pengemudi tentang waktu istirahat atau pulang melalui pemberitahuan singkat. |

Alur penggunaan fitur dirancang untuk dipakai sebelum berangkat, saat berhenti, atau setelah selesai narik.

## Struktur aplikasi

Aplikasi memakai Next.js App Router, TypeScript, Tailwind CSS, dan Supabase Auth. Supabase menangani identitas pengguna. Next.js memeriksa sesi di server sebelum menampilkan beranda.

| Lokasi | Fungsi |
| --- | --- |
| `app/page.tsx` | Halaman awal (`/`). |
| `app/masuk/` dan `app/beranda/` | Form masuk (`/masuk`) dan halaman setelah login (`/beranda`). |
| `app/daftar/` dan `app/auth/callback/` | Form pendaftaran dan pemrosesan konfirmasi email. |
| `app/cek-waras/` | Form cek harian dan penyimpanan isian di server. |
| `app/narik/` | Penghitung waktu narik, kontrol sesi, dan rekap sesi terakhir. |
| `app/auth/` | Proses masuk dan keluar di server. |
| `lib/supabase/` dan `proxy.ts` | Konfigurasi klien Supabase di server dan pembaruan sesi. |

## Menjalankan aplikasi secara lokal

Gunakan Node.js dan npm. Pengujian lokal dilakukan dengan Node.js 24. Dari root repo, jalankan di PowerShell:

```powershell
Set-Location apps/web
npm.cmd ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Isi `.env.local` dengan konfigurasi Supabase, lalu mulai server.

| Variabel | Nilai yang digunakan |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL dari dashboard Supabase. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key dari dashboard Supabase. |
| `APP_URL` | URL HTTPS aplikasi jika sudah di-hosting. Biarkan kosong untuk localhost. |

```powershell
npm.cmd run dev -- --hostname 127.0.0.1
```

Buka [Narik Waras di localhost](http://127.0.0.1:3000/). Di macOS atau Linux, gunakan `npm` sebagai pengganti `npm.cmd` dan `cp .env.example .env.local` untuk membuat konfigurasi pertama kali.

Jika menyiapkan proyek Supabase baru, terapkan [migrasi Cek Waras](../../supabase/migrations/20261209000000_create_checkins.sql) dan [migrasi Narik](../../supabase/migrations/20261209010000_create_shifts_and_breaks.sql) sesuai urutan nama file.

Repositori menyertakan `.env.example` dengan nama variabel dan nilai kosong. Git mengabaikan `.env.local`. Supabase menyediakan publishable key untuk aplikasi klien. Simpan kata sandi, kunci admin Supabase, dan token akses di luar Git serta di luar variabel berawalan `NEXT_PUBLIC_`. [Panduan API key Supabase](https://supabase.com/docs/guides/getting-started/api-keys)

## Mencoba pendaftaran setelah clone

Untuk uji coba mandiri, jalankan Supabase lokal dari root repo setelah Docker berjalan.

```powershell
npx.cmd --yes supabase start
```

CLI menerapkan migrasi di folder `supabase/migrations`. Salin **Project URL** dan kunci **Publishable** dari output perintah tadi ke `apps/web/.env.local`, lalu jalankan web. Buka [halaman daftar](http://127.0.0.1:3000/daftar), isi email uji dan kata sandi minimal 8 karakter, lalu klik **Buat akun**. Pada stack lokal, akun langsung bisa masuk. [Panduan Supabase lokal](https://supabase.com/docs/guides/local-development)

Untuk proyek Supabase bersama yang memakai konfirmasi email, aktifkan pendaftaran email dan tambah URL callback di **Authentication → URL Configuration**. Gunakan `http://127.0.0.1:3000/auth/callback` untuk uji lokal atau URL yang sama dengan `APP_URL` ditambah `/auth/callback` untuk hosting. Supabase perlu **custom SMTP** untuk mengirim konfirmasi ke alamat di luar tim Supabase. [Pengaturan redirect](https://supabase.com/docs/guides/auth/redirect-urls) · [Pengaturan SMTP](https://supabase.com/docs/guides/auth/auth-smtp)

## Menguji login

1. Buat akun uji dari halaman **Daftar**. Jika proyek memakai konfirmasi email, buka tautannya di browser yang sama.
2. Masuk di [halaman login lokal](http://127.0.0.1:3000/masuk) dan pastikan aplikasi membuka `/beranda`.
3. Muat ulang beranda untuk memeriksa sesi, lalu pilih **Keluar**. Saat sesi sudah berakhir, membuka `/beranda` langsung akan mengarahkanmu ke `/masuk`.

Jalankan `npm.cmd run lint` dan `npm.cmd run build` dari folder aplikasi untuk memeriksa kode dan build produksi.

## Deploy ke Vercel

Saat mengimpor repo, pilih framework **Next.js** dan atur **Root Directory** ke `apps/web`. Tambahkan variabel Supabase dan `APP_URL` ke pengaturan environment proyek Vercel sebelum deploy. Ulangi uji daftar, login, dan keluar pada URL hasil deploy. [Panduan deployment Vercel](https://vercel.com/docs/git)
