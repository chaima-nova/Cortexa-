import { useEffect, useRef, useState } from "react";
import { Wordmark } from "./Brand";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "sending" | "sent" | "error";

const ROLES = [
  "Urban planner",
  "Municipal climate team",
  "Architect",
  "Environmental engineering consultancy",
  "Research / academia",
  "Other",
];

const FIELD =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/30 outline-none transition focus:border-lime/60 focus:bg-white/[0.06]";

export function RequestModal({ open, onClose }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstFieldRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    setStatus("sending");
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, source: "cortexa-landing" }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else if (import.meta.env.VITE_CONTACT_EMAIL) {
        const to = import.meta.env.VITE_CONTACT_EMAIL;
        const body = encodeURIComponent(
          `Name: ${data.name}\nOrganisation: ${data.org}\nRole: ${data.role}\nEmail: ${data.email}\n\n${data.message ?? ""}`
        );
        window.location.href = `mailto:${to}?subject=${encodeURIComponent("Cortexa walkthrough request")}&body=${body}`;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6" role="presentation">
      <div className="fade-in absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-title"
        className="modal-in relative max-h-[92svh] w-full max-w-[560px] overflow-y-auto rounded-[28px] border border-white/10 bg-[#181B20] p-6 text-white shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xl text-white">
              <Wordmark />
            </div>
            <h2 id="request-title" className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Request a <span className="serif-accent text-lime">private</span> walkthrough
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              A 30-minute session on a sample district, covering evidence labels, data gaps and human validation.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/70 transition hover:bg-white/5 hover:text-white"
          >
            ✕
          </button>
        </div>

        {status === "sent" ? (
          <div className="mt-8 rounded-[22px] bg-lime p-6 text-obsidian">
            <div className="font-mono text-[11px] uppercase tracking-wider text-obsidian/60">Request received</div>
            <p className="mt-2 text-lg font-semibold">Thank you. We'll be in touch to schedule your walkthrough.</p>
            <button type="button" onClick={onClose} className="mt-5 rounded-full bg-obsidian px-5 py-2.5 text-sm font-semibold text-white">
              Back to the page
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-7 grid gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">Name</span>
                <input ref={firstFieldRef} name="name" required autoComplete="name" className={FIELD} placeholder="Full name" />
              </label>
              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">Organisation</span>
                <input name="org" required autoComplete="organization" className={FIELD} placeholder="City / firm" />
              </label>
            </div>
            <label className="grid gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">Work email</span>
              <input name="email" type="email" required autoComplete="email" className={FIELD} placeholder="you@organisation.org" />
            </label>
            <label className="grid gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">Role</span>
              <select name="role" required defaultValue="" className={`${FIELD} appearance-none`}>
                <option value="" disabled className="bg-[#181B20]">Select your role</option>
                {ROLES.map((r) => (
                  <option key={r} value={r} className="bg-[#181B20]">{r}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">Focus (optional)</span>
              <textarea name="message" rows={3} className={`${FIELD} resize-none`} placeholder="Heat, greening, stormwater… which districts?" />
            </label>
            {status === "error" && (
              <p className="text-sm text-[#FF8C73]">The request didn't go through. Please try again in a moment.</p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Request Walkthrough →"}
            </button>
            <p className="text-center font-mono text-[10.5px] text-white/35">We only use your details to arrange the walkthrough.</p>
          </form>
        )}
      </div>
    </div>
  );
}
