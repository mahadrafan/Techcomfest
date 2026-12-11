import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function recordPhq4Scores(gad2: number, phq2: number) {
  if (![gad2, phq2].every((score) => Number.isInteger(score) && score >= 0 && score <= 6)) {
    return "invalid_score";
  }
  const supabase = await createSupabaseServerClient(true);
  if (!supabase || !(await supabase.auth.getClaims()).data?.claims.sub) return "unauthenticated";
  const { data, error } = await supabase.rpc("record_phq4", { p_gad2_score: gad2, p_phq2_score: phq2 });
  if (error) return "unavailable";
  if (data === "saved" || data === "consent_required" || data === "too_soon") return data;
  return "unavailable";
}
