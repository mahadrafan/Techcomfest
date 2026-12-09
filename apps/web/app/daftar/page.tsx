import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { signUp } from "@/app/auth/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const errors = new Map([
  ["isian", "Isi email yang valid dan kata sandi minimal 8 karakter."],
  ["sandi", "Kedua kata sandi belum sama."],
  ["sandi-lemah", "Kata sandi terlalu lemah. Coba kata sandi yang lebih panjang dan unik."],
  ["konfigurasi", "Pendaftaran belum tersedia di alamat aplikasi ini."],
  ["email", "Layanan email proyek ini belum bisa mengirim konfirmasi ke alamatmu."],
  ["batas", "Pengiriman email sedang dibatasi. Coba lagi nanti."],
  ["gagal", "Pendaftaran belum berhasil. Coba lagi."],
]);

const inputClass = "min-h-12 rounded-lg border border-slate-500 bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800";

async function SignUpForm({ searchParams }: Pick<PageProps<"/daftar">, "searchParams">) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return <p role="status">Pendaftaran belum tersedia. Hubungkan proyek Supabase dulu.</p>;
  }

  const { data } = await supabase.auth.getClaims();
  if (data?.claims.sub) {
    redirect("/beranda");
  }

  const { status } = await searchParams;
  if (status === "konfirmasi") {
    return (
      <p role="status" className="rounded-lg bg-emerald-50 p-4 text-emerald-950">
        Cek email untuk tautan konfirmasi. Buka tautannya di browser yang kamu pakai untuk daftar.
        Kalau sudah punya akun, kamu bisa langsung masuk.
      </p>
    );
  }

  const message = typeof status === "string" ? errors.get(status) : undefined;
  return (
    <form action={signUp} className="grid gap-4">
      {message && <p role="alert" className="text-red-700">{message}</p>}
      <label className="grid gap-1 font-medium">
        Email
        <input name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} />
      </label>
      <label className="grid gap-1 font-medium">
        Kata sandi
        <input name="password" type="password" autoComplete="new-password" minLength={8}
          aria-describedby="password-hint" required className={inputClass} />
        <span id="password-hint" className="text-sm font-normal text-slate-600">Minimal 8 karakter.</span>
      </label>
      <label className="grid gap-1 font-medium">
        Ulangi kata sandi
        <input name="password_confirmation" type="password" autoComplete="new-password"
          minLength={8} required className={inputClass} />
      </label>
      <button type="submit" className="min-h-12 rounded-lg bg-emerald-900 px-4 py-2.5 font-semibold text-white hover:bg-emerald-800">
        Buat akun
      </button>
    </form>
  );
}

export default function SignUpPage({ searchParams }: PageProps<"/daftar">) {
  return (
    <main className="mx-auto grid max-w-sm gap-5 p-6">
      <Link href="/" className="w-fit underline">Narik Waras</Link>
      <h1 className="text-2xl font-semibold">Daftar</h1>
      <Suspense fallback={<p>Menyiapkan formulir daftar…</p>}>
        <SignUpForm searchParams={searchParams} />
      </Suspense>
      <p className="text-sm text-slate-700">Sudah punya akun? <Link href="/masuk" className="font-semibold text-emerald-900 underline">Masuk</Link></p>
    </main>
  );
}
