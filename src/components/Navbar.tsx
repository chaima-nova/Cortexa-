import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { Wordmark } from "./Brand";

const LINKS = [
  { href: "#system", label: "System" },
  { href: "#workflow", label: "How It Works" },
  { href: "#evidence", label: "Evidence" },
];

export function Navbar({ onRequest }: { onRequest: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="scroll-progress absolute inset-x-0 top-0 h-[2px] bg-lime" aria-hidden="true" />
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-[1120px] items-center justify-between rounded-full border py-2 pl-5 pr-2 transition-all duration-500",
          scrolled
            ? "border-white/10 bg-[#181B20]/85 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border-white/[0.07] bg-[#181B20]/60 backdrop-blur-md"
        )}
      >
        <a href="#top" className="text-[22px] text-white" aria-label="Cortexa home">
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRequest}
            className="group inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-sm font-semibold text-obsidian transition-transform hover:-translate-y-px active:translate-y-0 sm:px-5"
          >
            Book a Briefing
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span className={cn("absolute left-0 top-0 h-[1.5px] w-4 bg-white transition-transform", open && "translate-y-[5px] rotate-45")} />
              <span className={cn("absolute bottom-0 left-0 h-[1.5px] w-4 bg-white transition-transform", open && "-translate-y-[5px] -rotate-45")} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="fade-in mx-auto mt-2 max-w-[1120px] rounded-3xl border border-white/10 bg-[#181B20]/95 p-2 backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-medium text-white/80 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
