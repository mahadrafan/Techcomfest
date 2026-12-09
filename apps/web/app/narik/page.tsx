import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { changeShift } from "./actions";
import { ShiftButton, ShiftTimers } from "./controls";

const localTime = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
});

async function ShiftPanel({ searchParams }: Pick<PageProps<"/narik">, "searchParams">) {
  const supabase = await createSupabaseServerClient();
  const session = await supabase?.auth.getClaims();
  const userId = session?.data?.claims.sub;

  if (!supabase || !userId) {
    redirect("/masuk");
  }

  const [{ data: shift, error }, { status }] = await Promise.all([
    supabase.from("shifts").select("id,started_at,ended_at,revision,breaks(started_at,ended_at)")
      .eq("user_id", userId).order("started_at", { ascending: false })
      .order("id", { ascending: false }).limit(1).maybeSingle(),
    searchParams,
  ]);
  if (error) {
    return <p role="alert">Sesi narik belum bisa dimuat. Coba muat ulang halaman.</p>;
  }

  const active = Boolean(shift && !shift.ended_at);
  const paused = active && Boolean(shift?.breaks.some((entry) => !entry.ended_at));
  const asOf = shift?.ended_at ? Date.parse(shift.ended_at) : new Date().getTime();
  const breakMs = shift?.breaks.reduce((total, entry) => total + Math.max(0,
    (entry.ended_at ? Date.parse(entry.ended_at) : asOf) - Date.parse(entry.started_at),
  ), 0) ?? 0;
  const workMs = shift ? Math.max(0, asOf - Date.parse(shift.started_at) - breakMs) : 0;
  const action = changeShift.bind(null, shift?.id ?? null, shift?.revision ?? null);
  const heading = active ? (paused ? "Sedang jeda" : "Sedang narik") : shift ? "Sesi terakhir selesai" : "Siap mulai narik?";

  return (
    <section className="grid gap-5 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="shift-heading">
      <div className="grid gap-1">
        <h2 id="shift-heading" className="text-xl font-semibold">{heading}</h2>
        {shift && <p className="text-sm text-slate-700">Mulai {localTime.format(new Date(shift.started_at))} WIB</p>}
      </div>
      {status === "gagal" && <p role="alert" className="text-sm text-red-700">Perubahan belum tersimpan. Coba lagi.</p>}
      {status === "berubah" && <p role="status" className="text-sm text-slate-700">Sesi sudah berubah. Status terbaru ditampilkan.</p>}
      {shift && <ShiftTimers key={`${shift.id}:${shift.revision}`} workMs={workMs} breakMs={breakMs} counting={active ? (paused ? "break" : "work") : null} />}
      {active && !paused && <p className="text-sm text-slate-700">Gunakan tombol saat kamu sudah berhenti.</p>}
      <form action={action} className={`grid gap-3 ${active ? "grid-cols-2" : ""}`}>
        {active ? (
          <>
            {paused ? <ShiftButton action="resume">Lanjut</ShiftButton> : <ShiftButton action="pause">Jeda</ShiftButton>}
            <ShiftButton action="finish" secondary>Selesai</ShiftButton>
          </>
        ) : <ShiftButton action="start">{shift ? "Mulai sesi baru" : "Mulai narik"}</ShiftButton>}
      </form>
    </section>
  );
}

export default function NarikPage({ searchParams }: PageProps<"/narik">) {
  return (
    <main className="min-h-screen bg-[#fafbf7] text-slate-950">
      <div className="mx-auto grid max-w-lg gap-5 px-4 py-6 sm:px-6">
        <Link href="/beranda" className="w-fit py-2 font-medium text-emerald-900 underline">Kembali ke beranda</Link>
        <h1 className="text-3xl font-semibold">Narik</h1>
        <Suspense fallback={<p>Memuat sesi narik…</p>}>
          <ShiftPanel searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
