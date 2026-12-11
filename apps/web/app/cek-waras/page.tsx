import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { saveCheckIn } from "./actions";
import { readCheckInHistory, readTodayCheckIn } from "./data";
import {
  dateInJakarta, describeCheckIn, formatCheckInDate,
  legacyMoods, legacySleepinessOptions, moods, sleepinessOptions, triggers, type CheckIn, type Trigger,
} from "./fields";
import { CheckInIndicators } from "./indicators";

const card = "rounded-3xl border border-emerald-950/10 bg-white p-5 shadow-sm sm:p-7";
const field = "mt-2 min-h-12 w-full rounded-xl border border-slate-400 bg-white px-3 py-2 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800";
const button = "inline-flex min-h-12 items-center justify-center rounded-xl bg-[#164b3e] px-5 py-3 font-semibold text-white hover:bg-[#206451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800";

function CheckInDetails({ entry }: { entry: CheckIn }) {
  const values = describeCheckIn(entry);
  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {[
        ["Durasi tidur", values.sleep],
        ["Tingkat kantuk", values.sleepiness],
        ["Suasana hati", values.mood],
      ].map(([label, value]) => (
        <div key={label} className="rounded-xl bg-[#f2f5ed] px-4 py-3">
          <dt className="text-sm text-[#456258]">{label}</dt>
          <dd className="mt-1 font-semibold">{value}</dd>
        </div>
      ))}
      {entry.wake_time && (
        <div className="rounded-xl bg-[#f2f5ed] px-4 py-3">
          <dt className="text-sm text-[#456258]">Jam bangun</dt>
          <dd className="mt-1 font-semibold">{entry.wake_time.slice(0, 5)} WIB</dd>
        </div>
      )}
    </dl>
  );
}

function CheckInForm({ today, entry, lastEntry, basicSchema }: {
  today: string; entry?: CheckIn; lastEntry?: CheckIn; basicSchema: boolean;
}) {
  const scaleVersion = basicSchema ? 1 : 2;
  const currentScale = entry?.scale_version === scaleVersion;
  const moodOptions = basicSchema ? legacyMoods : moods;
  const kantukOptions = basicSchema ? legacySleepinessOptions : sleepinessOptions;
  return (
    <form action={saveCheckIn} className={`${card} grid gap-5`}>
      <h2 className="text-xl font-semibold">{entry ? "Ubah isian hari ini" : "Catat kondisi hari ini"}</h2>
      <input type="hidden" name="checkin_date" value={today} />
      <input type="hidden" name="scale_version" value={scaleVersion} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-medium">
          Durasi tidur (jam)
          <input className={field} name="sleep_hours" type="number" inputMode="decimal" min="0" max="24" step="0.5"
            placeholder="Contoh 6,5" defaultValue={entry?.sleep_hours} required />
          {!entry && lastEntry && (
            <span className="mt-1 block text-sm font-normal text-[#456258]">
              Catatan terakhir {describeCheckIn(lastEntry).sleep}. Masukkan durasi tidur semalam.
            </span>
          )}
        </label>
        {!basicSchema && <label className="block font-medium">
          Jam bangun (opsional)
          <input className={field} name="wake_time" type="time" defaultValue={entry?.wake_time?.slice(0, 5)} />
        </label>}
      </div>
      <label className="block font-medium">
        Seberapa mengantuk kamu sekarang?
        <select className={field} name="sleepiness" defaultValue={currentScale ? entry.sleepiness : ""} required>
          <option value="" disabled>Pilih tingkat kantuk</option>
          {kantukOptions.map(([value, label]) => <option key={value} value={value}>{value} · {label}</option>)}
        </select>
      </label>
      <label className="block font-medium">
        Gimana suasana hatimu?
        <select className={field} name="mood" defaultValue={currentScale ? entry.mood : ""} required>
          <option value="" disabled>Pilih suasana hati</option>
          {Object.entries(moodOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      {entry && !currentScale && (
        <p className="text-sm text-[#456258]">Skala kantuk dan suasana hati sudah diperbarui. Pilih keduanya lagi saat mengubah catatan.</p>
      )}
      {!basicSchema && <details open={Boolean(entry?.previous_day_load || entry?.triggers.length)} className="rounded-xl border border-emerald-950/10 px-4 py-3">
        <summary className="cursor-pointer py-1 font-semibold">Ceritakan tentang kemarin (opsional)</summary>
        <label className="mt-3 block font-medium">
          Gimana rasanya narik kemarin?
          <select className={field} name="previous_day_load" defaultValue={entry?.previous_day_load ?? ""}>
            <option value="">Lewati</option>
            <option value="ringan">Terasa ringan</option>
            <option value="berat">Terasa berat</option>
          </select>
        </label>
        <fieldset className="mt-4 grid gap-2">
          <legend className="mb-2 font-medium">Ada yang kepikiran?</legend>
          {Object.entries(triggers).map(([value, [label, tip]]) => (
            <label key={value} className="rounded-lg border border-emerald-950/10 px-3 py-2 text-sm">
              <input type="checkbox" className="peer mr-2 size-4 accent-teal-800" name="triggers" value={value}
                defaultChecked={entry?.triggers.includes(value as Trigger)} />
              {label}
              <span className="mt-2 hidden text-teal-900 peer-checked:block">{tip}</span>
            </label>
          ))}
        </fieldset>
      </details>}
      <label className="flex min-h-11 items-start gap-3 text-sm leading-6">
        <input className="mt-1 size-5 shrink-0 accent-teal-800" type="checkbox" name="health_consent" value="yes" required />
        Saya setuju isian ini disimpan di akun saya untuk Cek Waras.
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button className={button}>{entry ? "Simpan perubahan" : "Simpan Cek Waras"}</button>
        {entry && <Link href="/cek-waras" className="py-2 font-medium underline">Batal</Link>}
      </div>
    </form>
  );
}

async function CheckInContent({ searchParams }: Pick<PageProps<"/cek-waras">, "searchParams">) {
  const supabase = await createSupabaseServerClient();
  const session = await supabase?.auth.getClaims();
  const userId = session?.data?.claims.sub;
  if (!supabase || !userId) redirect("/masuk");

  const today = dateInJakarta(new Date());
  const { status, ubah, sebelum } = await searchParams;
  const historyCursor = typeof sebelum === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sebelum)
    && sebelum < today && !Number.isNaN(Date.parse(sebelum))
    && new Date(sebelum).toISOString().slice(0, 10) === sebelum ? sebelum : today;
  const { data: entry, error, basicSchema } = await readTodayCheckIn(supabase, userId, today);

  if (error) {
    console.error("Gagal membaca Cek Waras hari ini", error.code);
    return <p role="alert" className={card}>Catatan Cek Waras belum bisa dimuat. Coba muat ulang halaman.</p>;
  }

  const previous = await readCheckInHistory(supabase, userId, historyCursor, basicSchema);
  const history = previous.data?.slice(0, 14) ?? [];
  const olderCursor = previous.data?.[14] ? history.at(-1)?.checkin_date : undefined;
  const editing = !entry || ubah === "1";

  return (
    <>
      {status === "tersimpan" && entry && <p role="status" className="rounded-xl bg-teal-50 p-3 text-teal-950">Cek Waras hari ini tersimpan.</p>}
      {status === "isian" && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-amber-950">Periksa isian dan centang persetujuan untuk menyimpan.</p>}
      {status === "gagal" && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-amber-950">Isian belum tersimpan. Coba lagi.</p>}
      {status === "persetujuan" && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-amber-950">Aktifkan kembali persetujuan data kesehatan di <Link className="underline" href="/profil">Profil</Link> agar isian bisa disimpan.</p>}
      {status === "skala-berubah" && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-amber-950">Pilihan Cek Waras baru saja berubah. Isi ulang formulir ini untuk menyimpan.</p>}
      {status === "hari-berganti" && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-amber-950">Tanggal sudah berganti. Isi Cek Waras untuk hari ini.</p>}
      {entry && (
        <section aria-labelledby="today-checkin" className={`${card} grid gap-4`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-[#456258]">{formatCheckInDate(today)}</p>
              <h2 id="today-checkin" className="mt-1 text-xl font-semibold">Catatan hari ini</h2>
            </div>
            {!editing && <Link href="/cek-waras?ubah=1" className="rounded-xl border border-teal-800 px-4 py-2 font-semibold text-teal-900 hover:bg-teal-50">Ubah isian</Link>}
          </div>
          <CheckInDetails entry={entry} />
        </section>
      )}
      {editing && <CheckInForm today={today} entry={entry ?? undefined} lastEntry={historyCursor === today ? history[0] : undefined} basicSchema={basicSchema} />}
      {entry && !editing && (
        <section aria-labelledby="checkin-result" className={`${card} grid gap-4`}>
          <h2 id="checkin-result" className="text-xl font-semibold">Hasil Cek Waras</h2>
          <div className="sm:[&>ul]:grid-cols-2"><CheckInIndicators entry={entry} /></div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/beranda" className={`${button} w-fit`}>Lanjut ke Beranda</Link>
            <Link href="/cek-waras/tes-reaksi" className="py-2 font-semibold text-teal-900 underline">Buka Tes Reaksi</Link>
          </div>
        </section>
      )}
      <section aria-labelledby="checkin-history" className={`${card} grid gap-4`}>
        <h2 id="checkin-history" className="text-xl font-semibold">Catatan sebelumnya</h2>
        {previous.error ? <p role="status" className="text-sm">Riwayat belum bisa dimuat. Coba muat ulang.</p> : history.length ? (
          <ul className="divide-y divide-emerald-950/10">
            {history.map((item) => (
              <li key={item.checkin_date}>
                <details className="py-3">
                  <summary className="cursor-pointer py-1 font-medium">
                    <time dateTime={item.checkin_date}>{formatCheckInDate(item.checkin_date)}</time>
                  </summary>
                  <div className="mt-3"><CheckInDetails entry={item} /></div>
                </details>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-[#456258]">Belum ada catatan sebelum tanggal ini.</p>}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-teal-900">
          {historyCursor !== today && <Link href="/cek-waras#checkin-history" className="py-2 underline">Catatan terbaru</Link>}
          {olderCursor && <Link href={`/cek-waras?sebelum=${olderCursor}#checkin-history`} className="py-2 underline">Catatan lebih lama</Link>}
        </div>
      </section>
    </>
  );
}

export default function CheckInPage({ searchParams }: PageProps<"/cek-waras">) {
  return (
    <main className="min-h-screen bg-[#f3f5ed] text-[#152f26]">
      <div className="mx-auto grid max-w-3xl gap-5 px-4 py-6 sm:px-6 sm:py-10">
        <Link href="/beranda" className="w-fit py-2 text-sm font-semibold text-teal-900 hover:underline">← Kembali ke Beranda</Link>
        <header className="rounded-3xl bg-[#143e36] px-6 py-8 text-white sm:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Cek Waras</h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-emerald-50 sm:text-base">
            Catat tidur, kantuk, dan suasana hati sebelum mulai narik.
          </p>
        </header>
        <Suspense fallback={<p role="status" className={card}>Memuat catatan Cek Waras…</p>}>
          <CheckInContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
