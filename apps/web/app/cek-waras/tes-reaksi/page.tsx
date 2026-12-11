import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { dateInJakarta } from "../fields";
import { ReactionTest } from "./reaction-test";

async function TestContent() {
  const supabase = await createSupabaseServerClient();
  const session = await supabase?.auth.getClaims();
  const userId = session?.data?.claims.sub;
  if (!supabase || !userId) redirect("/masuk");

  const today = dateInJakarta(new Date());
  const recentResults = (device: string) => supabase.from("pvt_results").select("checkin_date")
    .eq("user_id", userId).eq("device_type", device).lte("checkin_date", today)
    .order("checkin_date", { ascending: false }).limit(7);

  const [checkIn, touch, pointer] = await Promise.all([
    supabase.from("checkins").select("checkin_date").eq("user_id", userId).eq("checkin_date", today).maybeSingle(),
    recentResults("touch"),
    recentResults("pointer"),
  ]);

  if (checkIn.error) return <p role="alert">Data Cek Waras belum bisa dimuat. Coba muat ulang.</p>;
  if (!checkIn.data) redirect("/cek-waras");

  if (touch.error || pointer.error) {
    const errors = [touch.error, pointer.error].filter((error) => error !== null);
    if (errors.every(({ code }) => code === "PGRST205" || code === "42P01")) {
      return <ReactionTest date={today} progress={null} />;
    }
    return <p role="alert">Data Tes Reaksi belum bisa dimuat. Coba muat ulang.</p>;
  }

  return <ReactionTest date={today} progress={{
    touch: { days: touch.data.length, doneToday: touch.data[0]?.checkin_date === today },
    pointer: { days: pointer.data.length, doneToday: pointer.data[0]?.checkin_date === today },
  }} />;
}

export default function ReactionTestPage() {
  return (
    <main className="min-h-screen bg-[#f3f5ed] px-4 py-8 text-[#152f26]">
      <div className="mx-auto grid max-w-xl gap-5">
        <Link href="/cek-waras" className="w-fit py-2 text-sm font-semibold hover:underline">← Kembali ke Cek Waras</Link>
        <article className="grid gap-5 rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-3xl font-semibold">Tes Reaksi</h1>
          <Suspense fallback={<p role="status">Memuat Tes Reaksi…</p>}><TestContent /></Suspense>
        </article>
      </div>
    </main>
  );
}
