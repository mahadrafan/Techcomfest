"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { dateInJakarta, moods, sleepinessOptions } from "./fields";

export async function saveCheckIn(formData: FormData) {
  const supabase = await createSupabaseServerClient(true);
  const session = await supabase?.auth.getClaims();
  const userId = session?.data?.claims.sub;

  if (!supabase || !userId) {
    redirect("/masuk");
  }

  const sleepInput = formData.get("sleep_hours");
  const sleepHours = typeof sleepInput === "string" && sleepInput.trim() !== ""
    ? Number(sleepInput)
    : NaN;
  const sleepiness = formData.get("sleepiness");
  const mood = formData.get("mood");

  if (
    !Number.isInteger(sleepHours * 2) ||
    sleepHours < 0 ||
    sleepHours > 24 ||
    !sleepinessOptions.some(([value]) => String(value) === sleepiness) ||
    typeof mood !== "string" ||
    !Object.hasOwn(moods, mood) ||
    formData.get("health_consent") !== "yes"
  ) {
    redirect("/cek-waras?status=isian");
  }

  const now = new Date();
  const { error } = await supabase.from("checkins").upsert({
    user_id: userId,
    checkin_date: dateInJakarta(now),
    sleep_hours: sleepHours,
    sleepiness: Number(sleepiness),
    mood,
    health_consent_at: now.toISOString(),
  }, { onConflict: "user_id,checkin_date" });

  if (error) {
    redirect("/cek-waras?status=gagal");
  }

  redirect("/cek-waras?status=tersimpan");
}
