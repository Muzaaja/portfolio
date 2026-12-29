import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  email: z
    .string()
    .trim()
    .email("Format alamat email tidak valid.")
    .max(120, "Email maksimal 120 karakter."),
  message: z
    .string()
    .trim()
    .min(5, "Pesan minimal 5 karakter.")
    .max(2000, "Pesan maksimal 2000 karakter."),
  website: z.string().optional().default(""),
});

export const guestbookSchema = z.object({
  author_name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama maksimal 100 karakter."),
  message: z
    .string()
    .trim()
    .min(2, "Catatan minimal 2 karakter.")
    .max(100, "Catatan maksimal 100 karakter."),
  website: z.string().optional().default(""),
});

export const ALLOWED_AVATAR_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_AVATAR_BYTES = 2 * 1024 * 1024; // 2 MB
