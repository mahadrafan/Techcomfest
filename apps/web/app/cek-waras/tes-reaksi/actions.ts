"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { dateInJakarta } from "../fields";

export async function saveReaction(date: string, device: string, median: number, lapses: number, attempts: number, falseStarts: number) {
  const supabase = await createSupabaseServerClient(true);
  const session = await supabase?.auth.getClaims();
  const userId = session?.data?.claims.sub;
  if (!supabase || !userId || date !== dateInJakarta(new Date())) return false;

  if (
    !["touch", "pointer"].includes(device) || ![median, lapses, attempts, falseStarts].every(Number.isInteger) ||
    median < 1 || median > 3000 || attempts < 1 || attempts > 180 ||
    lapses < 0 || lapses > attempts || falseStarts < 0 || falseStarts > 1000
  ) return false;

  const { error } = await supabase.from("pvt_results").upsert({
    user_id: userId, checkin_date: date, device_type: device,
    median_ms: median, lapse_count: lapses, attempt_count: attempts, false_starts: falseStarts,
  }, { onConflict: "user_id,checkin_date,device_type" });
  return !error;
}
