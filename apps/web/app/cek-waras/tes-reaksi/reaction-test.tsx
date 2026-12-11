"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { saveReaction } from "./actions";

type Device = "touch" | "pointer";
type Result = { median: number; lapses: number; attempts: number; falseStarts: number };
type Progress = Record<Device, { days: number; doneToday: boolean }>;

const duration = 180_000;
const responseWindow = 3000;
const button = "min-h-12 rounded-xl bg-teal-900 px-5 py-3 font-semibold text-white hover:bg-teal-800 disabled:opacity-60";

export function ReactionTest({ date, progress }: { date: string; progress: Progress | null }) {
  const [phase, setPhase] = useState<"idle" | "waiting" | "target" | "finished" | "interrupted">("idle");
  const [seconds, setSeconds] = useState(180);
  const [result, setResult] = useState<Result>();
  const [device, setDevice] = useState<Device>("pointer");
  const [status, setStatus] = useState<"saving" | "saved" | "error">();
  const run = useRef({ end: 0, stimulus: 0, reactions: [] as number[], misses: 0, falseStarts: 0 });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const clock = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  function stopTimers() {
    clearTimeout(timer.current);
    clearInterval(clock.current);
    run.current.end = 0;
  }

  useEffect(() => {
    const interrupt = () => {
      if (document.hidden && run.current.end) {
        stopTimers();
        setPhase("interrupted");
      }
    };
    document.addEventListener("visibilitychange", interrupt);
    return () => {
      document.removeEventListener("visibilitychange", interrupt);
      stopTimers();
    };
  }, []);

  function scheduleTarget() {
    setPhase("waiting");
    timer.current = setTimeout(() => {
      if (performance.now() >= run.current.end) return;
      requestAnimationFrame(() => {
        if (performance.now() >= run.current.end) return;
        run.current.stimulus = performance.now();
        setPhase("target");
        timer.current = setTimeout(() => {
          run.current.misses++;
          run.current.stimulus = 0;
          scheduleTarget();
        }, responseWindow);
      });
    }, 1000 + Math.random() * 3000);
  }

  function start() {
    setDevice(window.matchMedia("(pointer: coarse)").matches ? "touch" : "pointer");
    run.current = { end: performance.now() + duration, stimulus: 0, reactions: [], misses: 0, falseStarts: 0 };
    setSeconds(180);
    setResult(undefined);
    setStatus(undefined);
    scheduleTarget();
    clock.current = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((run.current.end - performance.now()) / 1000));
      setSeconds(remaining);
      if (remaining) return;

      stopTimers();
      const { reactions, misses, falseStarts } = run.current;
      const sorted = reactions.toSorted((a, b) => a - b);
      if (sorted.length) {
        const middle = Math.floor(sorted.length / 2);
        const median = (sorted[middle] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2;
        setResult({
          median: Math.max(1, Math.round(median)),
          lapses: misses + sorted.filter((ms) => ms >= 355).length,
          attempts: sorted.length + misses,
          falseStarts,
        });
      }
      setPhase("finished");
    }, 100);
  }

  function respond() {
    const now = performance.now();
    if (now >= run.current.end) return;
    if (!run.current.stimulus) {
      run.current.falseStarts++;
      return;
    }

    run.current.reactions.push(Math.min(responseWindow, now - run.current.stimulus));
    run.current.stimulus = 0;
    clearTimeout(timer.current);
    scheduleTarget();
  }

  async function save() {
    if (!result || !progress) return;
    setStatus("saving");
    try {
      const saved = await saveReaction(date, device, result.median, result.lapses, result.attempts, result.falseStarts);
      setStatus(saved ? "saved" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (phase === "waiting" || phase === "target") {
    return (
      <div className="grid gap-4">
        <p className="tabular-nums">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} tersisa</p>
        <button onClick={respond} className="grid min-h-64 touch-manipulation place-items-center rounded-3xl bg-[#143e36] text-white" aria-label="Area respons tes">
          {phase === "target" ? <span className="size-16 rounded-full bg-amber-300" /> : "Tunggu titik muncul"}
        </button>
        <button className="w-fit py-2 underline" onClick={() => {
          stopTimers();
          setPhase("interrupted");
        }}>Batalkan tes</button>
      </div>
    );
  }

  if (phase === "finished" && result) {
    const days = progress && Math.min(7, progress[device].days + Number(!progress[device].doneToday));
    return (
      <div className="grid gap-4">
        <dl className="grid grid-cols-2 gap-3">
          <div><dt>Median waktu reaksi</dt><dd className="font-semibold">{result.median} ms</dd></div>
          <div><dt>Respons lambat atau terlewat</dt><dd className="font-semibold">{result.lapses} dari {result.attempts}</dd></div>
        </dl>
        {!progress ? (
          <>
            <p role="status">Hasil hanya tersedia di layar ini. Penyimpanan Tes Reaksi belum aktif.</p>
            <Link href="/cek-waras" className="w-fit py-2 font-semibold underline">Kembali ke Cek Waras</Link>
          </>
        ) : status === "saved" ? (
          <>
            <p role="status">Hasil tersimpan. Catatan dasar perangkat ini {days}/7 hari.</p>
            <Link href="/cek-waras" className="w-fit py-2 font-semibold underline">Kembali ke Cek Waras</Link>
          </>
        ) : (
          <>
            <p className="text-sm">Simpan ringkasan ini ke akunmu untuk catatan dasar Tes Reaksi.</p>
            {status === "error" && <p role="alert">Hasil belum tersimpan. Coba lagi selama tanggal Cek Waras masih sama.</p>}
            <button className={button} onClick={save} disabled={status === "saving"}>{status === "saving" ? "Menyimpan…" : "Simpan hasil tes"}</button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <p>Ketuk area tes secepatnya saat titik muncul. Tes berlangsung 3 menit. Mulai saat kamu sudah berhenti dan bisa fokus.</p>
      {progress ? (
        <p className="text-sm">Catatan dasar · layar sentuh {progress.touch.days}/7 hari · mouse {progress.pointer.days}/7 hari</p>
      ) : (
        <p className="text-sm">Penyimpanan Tes Reaksi belum aktif. Kamu bisa mencoba tes dan melihat hasilnya di layar ini.</p>
      )}
      {phase === "interrupted" && <p role="status">Tes terputus. Mulai lagi saat siap.</p>}
      {phase === "finished" && <p role="status">Belum ada respons yang tercatat. Kamu bisa mengulang tes.</p>}
      <button className={button} onClick={start}>Mulai Tes Reaksi</button>
    </div>
  );
}
