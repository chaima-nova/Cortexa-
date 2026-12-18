import { cn } from "@/utils/cn";

/** Cortexa node-mark glyph. */
export function CortexaGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 3 27.3 9.5v13L16 29 4.7 22.5v-13L16 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16 3v8.5M27.3 9.5 20 13.8M27.3 22.5 20 18.2M16 29v-8.5M4.7 22.5l7.3-4.3M4.7 9.5l7.3 4.3" stroke="currentColor" strokeWidth="1.2" opacity=".7" />
      <circle cx="16" cy="16" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="3" r="1.8" fill="currentColor" />
      <circle cx="27.3" cy="9.5" r="1.8" fill="currentColor" />
      <circle cx="27.3" cy="22.5" r="1.8" fill="currentColor" />
      <circle cx="16" cy="29" r="1.8" fill="currentColor" />
      <circle cx="4.7" cy="22.5" r="1.8" fill="currentColor" />
      <circle cx="4.7" cy="9.5" r="1.8" fill="currentColor" />
    </svg>
  );
}

/** Text wordmark: "Cortexa." */
export function Wordmark({ className, dotClass = "text-lime" }: { className?: string; dotClass?: string }) {
  return (
    <span className={cn("font-sans font-extrabold tracking-[-0.04em]", className)}>
      Cortexa<span className={dotClass}>.</span>
    </span>
  );
}
