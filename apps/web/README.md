# Narik Waras

Narik Waras adalah aplikasi web yang sedang dikembangkan untuk membantu pengemudi ojek online motor mengenali rasa lelah dan beban pikiran, menentukan waktu istirahat, dan menutup hari kerja dengan lebih tenang. Proyek ini disiapkan untuk **TECHCOMFEST 2027** pada subtema *Smart Lifestyle & Digital Wellbeing* (SDG 3).

## Status aplikasi

Versi ini menyediakan halaman awal, login email dan kata sandi melalui Supabase Auth, serta beranda yang memerlukan sesi aktif. Pengguna bisa keluar dari beranda. Akun untuk uji coba dibuat dari dashboard Supabase.

| Fitur dalam pengembangan | Tujuan |
| --- | --- |
| Cek Waras | Membantu pengemudi mencatat tidur, kantuk, dan suasana hati sebelum mulai narik. |
| Narik dan Pulang Tenang | Mencatat sesi narik dan jeda, lalu menampilkan rekap singkat saat selesai. |
| Jadwal Waras | Memberi saran kapan memulai, beristirahat, dan pulang berdasarkan kondisi serta kebiasaan pengemudi. |
| Lega | Menyediakan latihan singkat dan akses bantuan saat pengemudi merasa terbebani. |
| Kawan Waras | Membantu pengemudi memahami fitur dan menanyakan ringkasan aktivitasnya. |
| Peringatan Waras | Mengingatkan pengemudi tentang waktu istirahat atau pulang melalui pemberitahuan singkat. |

Alur penggunaan fitur dirancang untuk dipakai sebelum berangkat, saat berhenti, atau setelah selesai narik. Versi saat ini berfokus pada autentikasi.

## Struktur aplikasi

Aplikasi memakai Next.js App Router, TypeScript, Tailwind CSS, dan Supabase Auth. Supabase menangani identitas pengguna. Next.js memeriksa sesi di server sebelum menampilkan beranda.

| Lokasi | Fungsi |
| --- | --- |
| `app/page.tsx` | Halaman awal (`/`). |
| `app/masuk/` dan `app/beranda/` | Form masuk (`/masuk`) dan halaman setelah login (`/beranda`). |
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

```powershell
npm.cmd run dev -- --hostname 127.0.0.1
```

Buka [Narik Waras di localhost](http://127.0.0.1:3000/). Di macOS atau Linux, gunakan `npm` sebagai pengganti `npm.cmd` dan `cp .env.example .env.local` untuk membuat konfigurasi pertama kali.

Repositori menyertakan `.env.example` dengan nama variabel dan nilai kosong. Git mengabaikan `.env.local`. Supabase menyediakan publishable key untuk aplikasi klien. Simpan kata sandi, kunci admin Supabase, dan token akses di luar Git serta di luar variabel berawalan `NEXT_PUBLIC_`. [Panduan API key Supabase](https://supabase.com/docs/guides/getting-started/api-keys)

## Menguji login

1. Di dashboard Supabase, buka **Authentication → Users** dan buat akun uji email dengan kata sandi tersendiri. Konfirmasi akun uji dari dashboard.
2. Masuk di [halaman login lokal](http://127.0.0.1:3000/masuk) dan pastikan aplikasi membuka `/beranda`.
3. Muat ulang beranda untuk memeriksa sesi, lalu pilih **Keluar**. Saat sesi sudah berakhir, membuka `/beranda` langsung akan mengarahkanmu ke `/masuk`.

Jalankan `npm.cmd run lint` dan `npm.cmd run build` dari folder aplikasi untuk memeriksa kode dan build produksi.

## Deploy ke Vercel

Saat mengimpor repo, pilih framework **Next.js** dan atur **Root Directory** ke `apps/web`. Tambahkan dua variabel Supabase dari tabel di atas ke pengaturan environment proyek Vercel sebelum deploy. Ulangi uji login dan keluar pada URL hasil deploy. [Panduan deployment Vercel](https://vercel.com/docs/git)
