"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    redirect("/masuk?error=input");
  }

  const supabase = await createSupabaseServerClient(true);
  if (!supabase) {
    redirect("/masuk");
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    if (error.code === "invalid_credentials" || error.code === "email_not_confirmed") {
      redirect("/masuk?error=credentials");
    }
    redirect("/masuk?error=unavailable");
  }

  redirect("/beranda");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient(true);
  if (supabase) {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) {
      redirect("/beranda?error=keluar");
    }
  }

  redirect("/masuk");
}
