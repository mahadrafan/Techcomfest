import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { saveCheckIn } from "./actions";
import { dateInJakarta, moods, sleepinessOptions } from "./fields";

const fieldClassName =
  "min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800";

async function CheckInForm({ searchParams }: Pick<PageProps<"/cek-waras">, "searchParams">) {
  const supabase = await createSupabaseServerClient();
  const session = await supabase?.auth.getClaims();
  const userId = session?.data?.claims.sub;

  if (!supabase || !userId) {
    redirect("/masuk");
  }

  const { data, error } = await supabase
    .from("checkins")
    .select("sleep_hours,sleepiness,mood")
    .eq("user_id", userId)
    .eq("checkin_date", dateInJakarta(new Date()))
    .maybeSingle();
  const { status } = await searchParams;

  if (error) {
    return <p role="alert">Isian Cek Waras belum bisa dimuat. Coba muat ulang halaman.</p>;
  }

  return (
    <form action={saveCheckIn} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {status === "tersimpan" && data && (
        <p role="status" className="rounded-lg bg-teal-50 px-3 py-2 text-teal-900">Cek Waras hari ini tersimpan.</p>
      )}
      {status === "isian" && <p role="alert" className="text-red-700">Lengkapi isian dan centang persetujuan untuk menyimpan.</p>}
      {status === "gagal" && <p role="alert" className="text-red-700">Isian gagal disimpan. Coba lagi.</p>}
      <label className="grid gap-2 font-medium">
        Berapa jam kamu tidur?
        <input
          className={fieldClassName}
          name="sleep_hours"
          type="number"
          inputMode="decimal"
          min="0"
          max="24"
          step="0.5"
          placeholder="Contoh 6,5"
          defaultValue={data?.sleep_hours}
          required
        />
      </label>
      <label className="grid gap-2 font-medium">
        Seberapa mengantuk kamu sekarang?
        <select className={fieldClassName} name="sleepiness" defaultValue={data?.sleepiness ?? ""} required>
          <option value="" disabled>Pilih tingkat kantuk</option>
          {sleepinessOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="grid gap-2 font-medium">
        Gimana suasana hatimu?
        <select className={fieldClassName} name="mood" defaultValue={data?.mood ?? ""} required>
          <option value="" disabled>Pilih suasana hati</option>
          {Object.entries(moods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="flex min-h-11 items-start gap-3 text-sm leading-6 text-slate-700">
        <input className="mt-1 size-5 shrink-0 accent-teal-800" type="checkbox" name="health_consent" value="yes" required />
        <span>Saya setuju isian ini disimpan di akun saya untuk Cek Waras.</span>
      </label>
      <button className="min-h-12 rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">
        {data ? "Perbarui isian hari ini" : "Simpan Cek Waras"}
      </button>
    </form>
  );
}

export default function CheckInPage({ searchParams }: PageProps<"/cek-waras">) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto grid max-w-lg gap-5 px-4 py-6 sm:px-6">
        <Link href="/beranda" className="w-fit py-2 font-medium text-teal-800 underline">Kembali ke beranda</Link>
        <header className="grid gap-2">
          <h1 className="text-3xl font-semibold">Cek Waras</h1>
          <p className="text-slate-700">Isi sebelum mulai narik untuk mencatat kondisi hari ini.</p>
        </header>
        <Suspense fallback={<p>Memuat isian hari ini…</p>}>
          <CheckInForm searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
