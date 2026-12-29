"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  ALLOWED_AVATAR_MIME,
  MAX_AVATAR_BYTES,
  guestbookSchema,
} from "@/lib/validators";
import { checkRateLimit } from "@/lib/rate-limit";
import { getSupabaseServerClient } from "@/lib/supabase-server";
import type { GuestbookComment } from "@/types/portfolio";

const SEED_COMMENTS: GuestbookComment[] = [
  {
    id: "seed-1",
    author_name: "Raka Pratama",
    message:
      "Atmosfer dark mode alamnya adem banget di mata! Transisi huruf PORTOFOLIO dan 3D Glass Folder-nya super halus.",
    avatar_url: null,
    is_pinned: true,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "seed-2",
    author_name: "Nadia Putri",
    message:
      "Suka banget kombinasi hijau pinus matte, foto alam, dan maskot navbar-nya. Proyek RUCA sama Zenith juga keren!",
    avatar_url: null,
    is_pinned: false,
    created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "seed-3",
    author_name: "Dimas Arya",
    message:
      "Portofolio mahasiswa RPL yang niat banget. Easter egg fotonya bikin senyum, plus link GitHub & detail studi kasusnya jelas.",
    avatar_url: null,
    is_pinned: false,
    created_at: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
  },
];

export async function fetchGuestbookPage(offset = 0, limit = 10): Promise<{
  items: GuestbookComment[];
  totalCount: number;
  hasMore: boolean;
  source: "supabase" | "local";
}> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    const slice = SEED_COMMENTS.slice(offset, offset + limit);
    return {
      items: slice,
      totalCount: SEED_COMMENTS.length,
      hasMore: offset + limit < SEED_COMMENTS.length,
      source: "local",
    };
  }

  try {
    const { data, count, error } = await supabase
      .from("guestbook_comments")
      .select("id, author_name, message, avatar_url, is_pinned, created_at", {
        count: "exact",
      })
      .order("is_pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error || !data) {
      throw error ?? new Error("Empty response");
    }

    const totalCount = count ?? data.length;
    return {
      items: data as GuestbookComment[],
      totalCount,
      hasMore: offset + data.length < totalCount,
      source: "supabase",
    };
  } catch (err) {
    console.error("[guestbook] Fetch fallback to seed:", err);
    return {
      items: SEED_COMMENTS,
      totalCount: SEED_COMMENTS.length,
      hasMore: false,
      source: "local",
    };
  }
}

export async function createGuestbookAction(formData: FormData): Promise<{
  ok: boolean;
  comment?: GuestbookComment;
  error?: string;
}> {
  const raw = {
    author_name: String(formData.get("author_name") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  const parsed = guestbookSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Isian komentar tidak valid.",
    };
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return { ok: true };
  }

  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = await checkRateLimit(`guestbook:${ip}`, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    return {
      ok: false,
      error: "Terlalu banyak komentar dalam waktu singkat. Coba lagi beberapa menit lagi.",
    };
  }

  const avatar = formData.get("avatar");
  let avatarUrl: string | null = null;

  if (avatar instanceof File && avatar.size > 0) {
    if (!ALLOWED_AVATAR_MIME.has(avatar.type)) {
      return { ok: false, error: "Format foto harus JPG, PNG, atau WebP." };
    }
    if (avatar.size > MAX_AVATAR_BYTES) {
      return { ok: false, error: "Ukuran foto maksimal 2MB." };
    }
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    const localComment: GuestbookComment = {
      id: `local-${Date.now()}`,
      author_name: parsed.data.author_name,
      message: parsed.data.message,
      avatar_url: null,
      is_pinned: false,
      created_at: new Date().toISOString(),
    };
    return { ok: true, comment: localComment };
  }

  // Upload avatar if provided
  if (avatar instanceof File && avatar.size > 0) {
    const ext = avatar.type.split("/")[1] || "webp";
    const filePath = `${crypto.randomUUID()}.${ext}`;
    const bytes = new Uint8Array(await avatar.arrayBuffer());
    const { error: uploadErr } = await supabase.storage
      .from("guestbook-avatars")
      .upload(filePath, bytes, { contentType: avatar.type, upsert: false });

    if (!uploadErr) {
      const { data: pub } = supabase.storage
        .from("guestbook-avatars")
        .getPublicUrl(filePath);
      avatarUrl = pub.publicUrl;
    }
  }

  const { data, error } = await supabase
    .from("guestbook_comments")
    .insert({
      author_name: parsed.data.author_name,
      message: parsed.data.message,
      avatar_url: avatarUrl,
    })
    .select("id, author_name, message, avatar_url, is_pinned, created_at")
    .single();

  if (error || !data) {
    console.error("[guestbook] Insert error:", error?.message);
    return { ok: false, error: "Gagal mengirim komentar. Silakan coba lagi." };
  }

  revalidatePath("/");
  return { ok: true, comment: data as GuestbookComment };
}
