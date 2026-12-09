export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey || !URL.canParse(url)) {
    return null;
  }

  const { protocol } = new URL(url);
  if (protocol !== "https:" && protocol !== "http:") {
    return null;
  }

  return { url, publishableKey };
}
