"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuthOrigin } from "@/lib/supabase/auth-origin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signUp(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmation = formData.get("password_confirmation");

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email.trim()) ||
      email.trim().length > 254 || typeof password !== "string" || password.length < 8) {
    redirect("/daftar?status=isian");
  }
  if (password !== confirmation) {
    redirect("/daftar?status=sandi");
  }

  const supabase = await createSupabaseServerClient(true);
  const origin = getAuthOrigin((await headers()).get("origin"));
  if (!supabase || !origin) {
    redirect("/daftar?status=konfigurasi");
  }

  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { emailRedirectTo: new URL("/auth/callback", origin).toString() },
  });

  if (error) {
    switch (error.code) {
      case "user_already_exists":
      case "email_exists":
        redirect("/daftar?status=konfirmasi");
      case "email_address_not_authorized":
        redirect("/daftar?status=email");
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        redirect("/daftar?status=batas");
      case "weak_password":
        redirect("/daftar?status=sandi-lemah");
      case "email_address_invalid":
      case "validation_failed":
        redirect("/daftar?status=isian");
      default:
        redirect("/daftar?status=gagal");
    }
  }

  redirect(data.session ? "/beranda" : "/daftar?status=konfirmasi");
}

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
