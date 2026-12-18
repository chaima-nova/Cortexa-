import { useRef } from "react";
import { cn } from "@/utils/cn";
import { EPISTEMIC_TONE, MODULES, type ModuleId } from "@/data/modules";
import { ScreenImage } from "./ScreenImage";

interface Props {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
}

export function SystemSwitcher({ active, onSelect }: Props) {
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const current = MODULES.find((m) => m.id === active)!;
  const currentIdx = MODULES.indexOf(current);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % MODULES.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + MODULES.length) % MODULES.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = MODULES.length - 1;
    if (next >= 0) {
      e.preventDefault();
      onSelect(MODULES[next].id);
      tabsRef.current[next]?.focus();
    }
  };

  return (
    <section id="system" className="px-3 py-24 sm:px-5 sm:py-32" aria-labelledby="system-title">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">(03) · The system</p>
            <h2 id="system-title" className="mt-4 max-w-[760px] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Four modules, <span className="serif-accent">one</span> memory of the city.
            </h2>
          </div>
          <p data-reveal className="max-w-[420px] text-base leading-relaxed text-white/60">
            These are real Cortexa interface captures. Choose a module to bring it up here and in the hero laptop.
          </p>
        </div>

        <div className="mt-12 grid gap-3 lg:grid-cols-[360px_1fr]">
          {/* Tabs */}
          <div
            data-reveal="left"
            role="tablist"
            aria-label="Cortexa modules"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {MODULES.map((m, i) => {
              const selected = m.id === active;
              return (
                <button
                  key={m.id}
                  ref={(el) => {
                    tabsRef.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${m.id}`}
                  aria-selected={selected}
                  aria-controls="system-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onSelect(m.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "group relative min-w-[220px] shrink-0 overflow-hidden rounded-[22px] border p-5 text-left transition-all duration-500 lg:min-w-0",
                    selected
                      ? "border-transparent bg-sage text-obsidian"
                      : "border-white/10 bg-[#181B20] text-white hover:border-white/25"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn("font-mono text-[11px]", selected ? "text-obsidian/60" : "text-white/40")}>{m.index}</span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        selected ? "bg-obsidian" : "bg-white/15 group-hover:bg-white/40"
                      )}
                    />
                  </div>
                  <div className="mt-3 text-lg font-semibold tracking-tight">{m.name}</div>
                  <div className={cn("mt-1 text-sm", selected ? "text-obsidian/65" : "text-white/50")}>{m.kicker}</div>
                  {selected && (
                    <span key={m.id} className="absolute bottom-0 left-0 h-[3px] w-full tab-progress bg-obsidian/80" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Spotlight frame */}
          <div
            data-reveal="scale"
            id="system-panel"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="overflow-hidden rounded-[26px] border border-white/10 bg-[#181B20]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <div className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <div className="flex-1 truncate rounded-full bg-white/[0.05] px-3 py-1 text-center font-mono text-[11px] text-white/45">
                cortexa / {current.id.replace("-", " ")}
              </div>
              <span className="hidden font-mono text-[11px] text-white/40 sm:block">
                {String(currentIdx + 1).padStart(2, "0")}/{String(MODULES.length).padStart(2, "0")}
              </span>
            </div>

            <div className="p-2 sm:p-3">
              <div className="relative aspect-[1344/756] overflow-hidden rounded-[16px] bg-[#111315] ring-1 ring-white/10">
                {MODULES.map((m) => (
                  <ScreenImage key={m.id} module={m} eager={m.id === "city-watch"} visible={m.id === active} />
                ))}
              </div>
            </div>

            <div key={current.id} className="modal-in grid gap-5 border-t border-white/10 p-5 sm:p-7 md:grid-cols-[1.1fr_1fr]">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{current.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{current.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {current.chips.map((c) => (
                    <span key={c} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-white/70">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-[18px] bg-lime/[0.08] p-5 ring-1 ring-lime/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Epistemic guardrail
                  </div>
                  <span className="rounded-full border border-dashed border-white/25 px-2.5 py-0.5 font-mono text-[10px] text-white/75">
                    {current.gapStatus}
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">{current.guardrail}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {current.epistemic.map((tag) => (
                    <span key={tag} className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium", EPISTEMIC_TONE[tag])}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
