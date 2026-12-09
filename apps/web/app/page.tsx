import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto grid max-w-lg gap-4 p-6">
      <h1 className="text-2xl font-semibold">Narik Waras</h1>
      <Link href="/masuk" className="w-fit rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white">
        Masuk
      </Link>
    </main>
  );
}
