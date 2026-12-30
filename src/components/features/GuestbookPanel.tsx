"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import type { GuestbookComment } from "@/types/portfolio";
import { createGuestbookAction } from "@/actions/guestbook";

interface GuestbookPanelProps {
  initialComments: GuestbookComment[];
  initialTotal: number;
  initialHasMore: boolean;
}

const LOCAL_STORAGE_KEY = "zaidan_portfolio_guestbook_v1";
const MAX_CHARS = 100;
const CAT_AVATAR_SRC = "/images/guestbook-cat-avatar.png";

function formatRelativeTime(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function CatAvatarFallback() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="h-10 w-10">
      <circle cx="20" cy="20" r="20" fill="#1A2C23" />
      {/* Cute minimalist animated-style cat ears & head */}
      <path d="M11 18 L12.5 10.5 L18 14.5 Z" fill="#F2F5F0" />
      <path d="M29 18 L27.5 10.5 L22 14.5 Z" fill="#F2F5F0" />
      <path d="M12.5 16.5 L13.4 12.2 L16.5 14.8 Z" fill="#A7D796" />
      <path d="M27.5 16.5 L26.6 12.2 L23.5 14.8 Z" fill="#A7D796" />
      <ellipse cx="20" cy="21.5" rx="9.5" ry="8" fill="#F2F5F0" />
      <circle cx="16.5" cy="20.5" r="1.4" fill="#111C16" />
      <circle cx="23.5" cy="20.5" r="1.4" fill="#111C16" />
      <path
        d="M18.6 23.2 Q20 24.4 21.4 23.2"
        stroke="#111C16"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CatProfileAvatar({ alt }: { alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
        <CatAvatarFallback />
      </div>
    );
  }

  return (
    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#1A2C23]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CAT_AVATAR_SRC}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function GuestbookPanel({ initialComments }: GuestbookPanelProps) {
  const [comments, setComments] = useState<GuestbookComment[]>(initialComments);
  const [authorName, setAuthorName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!saved) return;
      const localItems = JSON.parse(saved) as GuestbookComment[];
      if (Array.isArray(localItems) && localItems.length > 0) {
        setComments((prev) => {
          const existingIds = new Set(prev.map((c) => c.id));
          return [...localItems.filter((c) => !existingIds.has(c.id)), ...prev];
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) {
      toast.error("Please enter your name and a note.");
      return;
    }

    setSubmitting(true);
    const fd = new FormData();
    fd.set("author_name", authorName.trim().slice(0, MAX_CHARS));
    fd.set("message", message.trim().slice(0, MAX_CHARS));
    fd.set("website", website);

    const res = await createGuestbookAction(fd);
    setSubmitting(false);

    if (!res.ok) {
      toast.error(res.error || "Failed to post note.");
      return;
    }

    if (res.comment) {
      const created = res.comment;
      setComments((prev) => [created, ...prev]);
      if (created.id.startsWith("local-")) {
        try {
          const prevSaved = JSON.parse(
            localStorage.getItem(LOCAL_STORAGE_KEY) || "[]"
          ) as GuestbookComment[];
          localStorage.setItem(
            LOCAL_STORAGE_KEY,
            JSON.stringify([created, ...prevSaved].slice(0, 20))
          );
        } catch {
          // Ignore quota error
        }
      }
    }
    setAuthorName("");
    setMessage("");
    toast.success("Note added to the guestbook!");
  };

  return (
    <div className="flex flex-col">
      {/* Clean Header (No "Live" label) */}
      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F5F0] sm:text-[26px]">
        Guestbook
      </h3>

      {/* Two-Row Frameless Composer with 100-Character Counters */}
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {/* Row 1: Name + 100-char counter */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="gb-name"
              className="text-[13px] font-medium text-[#F2F5F0]/88"
            >
              Name
            </label>
            <span
              className={`font-mono text-[11px] ${
                authorName.length >= MAX_CHARS
                  ? "text-[#A7D796]"
                  : "text-[#F2F5F0]/40"
              }`}
            >
              {authorName.length}/{MAX_CHARS}
            </span>
          </div>
          <input
            id="gb-name"
            type="text"
            required
            maxLength={MAX_CHARS}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value.slice(0, MAX_CHARS))}
            placeholder="Your name"
            className="w-full border-b border-[#F2F5F0]/18 bg-transparent py-2 text-sm text-[#F2F5F0] placeholder:text-[#F2F5F0]/35 transition-colors focus:border-[#A7D796] focus:outline-none"
          />
        </div>

        {/* Row 2: Leave a note + 100-char counter */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="gb-note"
              className="text-[13px] font-medium text-[#F2F5F0]/88"
            >
              Leave a note
            </label>
            <span
              className={`font-mono text-[11px] ${
                message.length >= MAX_CHARS
                  ? "text-[#A7D796]"
                  : "text-[#F2F5F0]/40"
              }`}
            >
              {message.length}/{MAX_CHARS}
            </span>
          </div>
          <input
            id="gb-note"
            type="text"
            required
            maxLength={MAX_CHARS}
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, MAX_CHARS))}
            placeholder="Leave a note..."
            className="w-full border-b border-[#F2F5F0]/18 bg-transparent py-2 text-sm text-[#F2F5F0] placeholder:text-[#F2F5F0]/35 transition-colors focus:border-[#A7D796] focus:outline-none"
          />
        </div>

        {/* Right-Aligned Framed Evergreen Submit Button */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#A7D796]/35 bg-[#245A3D] px-5 py-2.5 text-sm font-semibold text-[#F2F5F0] transition-all duration-200 hover:border-[#A7D796]/70 hover:bg-[#2C6B49] hover:shadow-[0_0_24px_rgba(167,215,150,0.45),0_8px_24px_rgba(36,90,61,0.5)] active:scale-[0.98] active:shadow-[0_0_34px_rgba(167,215,150,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796] disabled:opacity-55"
          >
            <span>{submitting ? "Posting..." : "Post Note"}</span>
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#F2F5F0]" />
            ) : (
              <Send className="h-4 w-4 text-[#F2F5F0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </button>
        </div>
      </form>

      {/* Frameless Notes Feed — shows 2 notes in view, scrolls cleanly inside when > 2 notes */}
      <div
        data-lenis-prevent
        className="no-scrollbar mt-8 flex max-h-[188px] min-h-[104px] flex-col divide-y divide-[#F2F5F0]/8 overflow-y-auto border-t border-[#F2F5F0]/10"
      >
        {comments.length === 0 ? (
          <div className="flex flex-1 items-center gap-3.5 py-6 text-sm text-[#F2F5F0]/45">
            <CatProfileAvatar alt="Guestbook cat avatar" />
            <span>No notes yet — be the first to leave a note above.</span>
          </div>
        ) : (
          comments.map((c) => (
            <article key={c.id} className="flex items-start gap-3.5 py-4">
              <CatProfileAvatar alt={`${c.author_name} cat avatar`} />

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="truncate text-sm font-semibold text-[#F2F5F0]">
                    {c.author_name}
                  </span>
                  <span className="shrink-0 text-xs text-[#F2F5F0]/42">
                    · {formatRelativeTime(c.created_at)}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#F2F5F0]/78">
                  {c.message}
                </p>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
