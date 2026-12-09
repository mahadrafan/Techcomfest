import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { signOut } from "@/app/auth/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function SignedInContent({ searchParams }: Pick<PageProps<"/beranda">, "searchParams">) {
  const supabase = await createSupabaseServerClient();
  const result = await supabase?.auth.getClaims();

  if (!result?.data?.claims.sub) {
    redirect("/masuk");
  }

  const { error } = await searchParams;

  return (
    <>
      <h1 className="text-2xl font-semibold">Beranda Narik Waras</h1>
      <p>Kamu sudah masuk.</p>
      <Link href="/cek-waras" className="w-fit rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white">
        Isi Cek Waras
      </Link>
      {error === "keluar" && <p role="alert">Gagal keluar. Coba lagi.</p>}
      <form action={signOut}>
        <button className="rounded-lg border border-slate-500 px-4 py-2.5 font-semibold">
          Keluar
        </button>
      </form>
    </>
  );
}

export default function DashboardPage({ searchParams }: PageProps<"/beranda">) {
  return (
    <main className="mx-auto grid max-w-lg gap-4 p-6">
      <Suspense fallback={<p>Memeriksa sesi…</p>}>
        <SignedInContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
