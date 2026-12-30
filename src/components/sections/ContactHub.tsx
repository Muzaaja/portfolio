"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ABOUT_DATA } from "@/data/about";
import { submitContactAction } from "@/actions/contact";
import { cn } from "@/lib/cn";

function SocialIcon({ id }: { id: "github" | "linkedin" | "instagram" }) {
  if (id === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactHub() {
  const { profile } = PORTFOLIO_DATA;
  const socialLinks = ABOUT_DATA.socials.filter(
    (s): s is { id: "github" | "linkedin" | "instagram"; label: string; href: string } =>
      s.id === "github" || s.id === "linkedin" || s.id === "instagram"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [shaking, setShaking] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [emailMenuOpen, setEmailMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const emailMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!emailMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (emailMenuRef.current && !emailMenuRef.current.contains(e.target as Node)) {
        setEmailMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEmailMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [emailMenuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success(`Email copied: ${profile.email}`);
      setTimeout(() => {
        setCopied(false);
        setEmailMenuOpen(false);
      }, 650);
    } catch {
      toast.error("Failed to copy email.");
    }
  };

  const triggerShake = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 380);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFieldErrors({});

    const res = await submitContactAction({ name, email, message, website });

    if (!res.ok) {
      setStatus("idle");
      if (res.fieldErrors) setFieldErrors(res.fieldErrors);
      triggerShake();
      toast.error(res.error || "Please complete all required fields.");
      return;
    }

    setStatus("sent");
    toast.success("Message sent! Expect a reply within 24 hours.");
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setStatus("idle"), 2600);
  };

  return (
    <div className={cn("flex flex-col", shaking && "animate-gentle-shake")}>
      <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#F2F5F0] sm:text-[44px]">
        Get in Touch
      </h2>

      {/* Unified Single-Row Social & E-mail Strip */}
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5">
        {socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F5F0]/75 transition-colors hover:text-[#F2F5F0]"
          >
            <span className="text-[#F2F5F0]/70 transition-colors group-hover:text-[#A7D796]">
              <SocialIcon id={social.id} />
            </span>
            <span>{social.label}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#F2F5F0]/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A7D796]"
            />
          </a>
        ))}

        {/* E-mail right beside Instagram, matching exact style + dropdown (Copy / Send Email) */}
        <div ref={emailMenuRef} className="relative inline-flex">
          <button
            type="button"
            onClick={() => setEmailMenuOpen((v) => !v)}
            aria-expanded={emailMenuOpen}
            aria-haspopup="menu"
            className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#F2F5F0]/75 transition-colors hover:text-[#F2F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]"
          >
            <Mail
              aria-hidden="true"
              className={cn(
                "h-4 w-4 text-[#F2F5F0]/70 transition-colors group-hover:text-[#A7D796]",
                emailMenuOpen && "text-[#A7D796]"
              )}
            />
            <span>E-mail</span>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "h-3.5 w-3.5 text-[#F2F5F0]/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A7D796]",
                emailMenuOpen && "translate-x-0.5 -translate-y-0.5 text-[#A7D796]"
              )}
            />
          </button>

          {emailMenuOpen && (
            <div
              role="menu"
              className="absolute top-full left-0 z-30 mt-2 w-44 rounded-xl border border-[#F2F5F0]/12 bg-[#14211A]/95 p-1.5 shadow-2xl backdrop-blur-xl"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleCopyEmail}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#F2F5F0]/85 transition-colors hover:bg-[#1E3127] hover:text-[#A7D796]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#A7D796]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#F2F5F0]/60" />
                )}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>

              <a
                role="menuitem"
                href={`mailto:${profile.email}`}
                onClick={() => setEmailMenuOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#F2F5F0]/85 transition-colors hover:bg-[#1E3127] hover:text-[#A7D796]"
              >
                <Send className="h-3.5 w-3.5 text-[#F2F5F0]/60" />
                <span>Send Email</span>
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="my-7 h-px w-full bg-[#F2F5F0]/10" />

      {/* Minimalist Frameless Bottom-Border Contact Form */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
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

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-[13px] font-medium text-[#F2F5F0]/88"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full border-b border-[#F2F5F0]/18 bg-transparent py-2 text-sm text-[#F2F5F0] placeholder:text-[#F2F5F0]/35 transition-colors focus:border-[#A7D796] focus:outline-none"
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-xs text-[#FB7185]">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-[13px] font-medium text-[#F2F5F0]/88"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full border-b border-[#F2F5F0]/18 bg-transparent py-2 text-sm text-[#F2F5F0] placeholder:text-[#F2F5F0]/35 transition-colors focus:border-[#A7D796] focus:outline-none"
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs text-[#FB7185]">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-[13px] font-medium text-[#F2F5F0]/88"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={2}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Briefly describe your project or inquiry..."
            className="w-full resize-none border-b border-[#F2F5F0]/18 bg-transparent py-2 text-sm text-[#F2F5F0] placeholder:text-[#F2F5F0]/35 transition-colors focus:border-[#A7D796] focus:outline-none"
          />
          {fieldErrors.message && (
            <p className="mt-1.5 text-xs text-[#FB7185]">{fieldErrors.message}</p>
          )}
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#A7D796]/35 bg-[#245A3D] px-5 py-2.5 text-sm font-semibold text-[#F2F5F0] transition-all duration-200 hover:border-[#A7D796]/70 hover:bg-[#2C6B49] hover:shadow-[0_0_24px_rgba(167,215,150,0.45),0_8px_24px_rgba(36,90,61,0.5)] active:scale-[0.98] active:shadow-[0_0_34px_rgba(167,215,150,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796] disabled:opacity-55"
          >
            <span>
              {status === "submitting"
                ? "Sending..."
                : status === "sent"
                  ? "Message Sent"
                  : "Send Message"}
            </span>
            {status === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#F2F5F0]" />
            ) : status === "sent" ? (
              <Check className="h-4 w-4 text-[#F2F5F0]" />
            ) : (
              <Send className="h-4 w-4 text-[#F2F5F0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
