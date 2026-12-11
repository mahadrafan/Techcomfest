import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { signIn } from "@/app/auth/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const messages = {
  input: "Isi email dan kata sandi.",
  credentials: "Tidak bisa masuk. Periksa email dan kata sandimu.",
  confirmation: "Tautan konfirmasi belum bisa digunakan. Buka tautannya di browser yang kamu pakai untuk daftar.",
  unavailable: "Layanan masuk sedang bermasalah. Coba lagi sebentar.",
};

async function LoginForm({ searchParams }: Pick<PageProps<"/masuk">, "searchParams">) {
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return <p role="status">Login belum tersedia. Hubungkan proyek Supabase dulu.</p>;
  }

  const { data } = await supabase.auth.getClaims();
  if (data?.claims.sub) {
    redirect("/beranda");
  }

  const { error, status } = await searchParams;
  const message = error === "input" || error === "credentials" || error === "unavailable" || error === "confirmation"
    ? messages[error]
    : null;

  return (
    <form action={signIn} className="grid gap-4">
      {status === "akun-dihapus" && <p role="status">Akun Narik Waras sudah dihapus.</p>}
      {message && <p role="alert" className="text-red-700">{message}</p>}
      <label className="grid gap-1">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="rounded-lg border border-slate-500 px-3 py-2"
        />
      </label>
      <label className="grid gap-1">
        Kata sandi
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="rounded-lg border border-slate-500 px-3 py-2"
        />
      </label>
      <button className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white">
        Masuk
      </button>
    </form>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/masuk">) {
  return (
    <main className="mx-auto grid max-w-sm gap-6 p-6">
      <Link href="/" className="underline">Narik Waras</Link>
      <h1 className="text-2xl font-semibold">Masuk</h1>
      <Suspense fallback={<p>Menyiapkan halaman masuk…</p>}>
        <LoginForm searchParams={searchParams} />
      </Suspense>
      <p className="text-sm text-slate-700">Belum punya akun? <Link href="/daftar" className="font-semibold text-emerald-900 underline">Daftar</Link></p>
    </main>
  );
}
