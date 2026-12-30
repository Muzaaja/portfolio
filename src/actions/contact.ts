"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validators";
import { checkRateLimit } from "@/lib/rate-limit";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export interface ContactActionResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  mode?: "supabase" | "demo";
}

export async function submitContactAction(input: {
  name: string;
  email: string;
  message: string;
  website?: string;
}): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      ok: false,
      error: "Mohon periksa kembali isian formulir Anda.",
      fieldErrors,
    };
  }

  // Honeypot silent drop
  if (parsed.data.website && parsed.data.website.length > 0) {
    return { ok: true };
  }

  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = await checkRateLimit(`contact:${ip}`, 3, 10 * 60 * 1000);
  if (!rl.allowed) {
    return {
      ok: false,
      error: "Terlalu banyak percobaan. Silakan coba lagi dalam beberapa menit atau salin email langsung.",
    };
  }

  const { name, email, message } = parsed.data;
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const { error } = await supabase.from("contact_messages").insert({
      sender_name: name,
      sender_email: email,
      message,
      status: "unread",
    });
    if (error) {
      console.error("[contact] Supabase insert failed:", error.message);
      return {
        ok: false,
        error: "Gagal menyimpan pesan saat ini. Silakan hubungi langsung via email atau WhatsApp.",
      };
    }
  }

  // Optional Resend email notification (non-fatal if key is not configured yet)
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL || "muhm.zaidan.rahman@gmail.com",
        replyTo: email,
        subject: `[Portfolio] Pesan Baru dari ${name}`,
        text: `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`,
      });
    } catch (err) {
      console.error("[contact] Resend notification error:", err);
    }
  }

  return { ok: true, mode: supabase ? "supabase" : "demo" };
}
