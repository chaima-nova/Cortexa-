import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import { MODULES, type ModuleId } from "@/data/modules";
import { Laptop } from "./Laptop";

interface Props {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
  onRequest: () => void;
}

const SQUARES = [
  { s: 64, top: "8%", left: "6%", dur: "19s", delay: "0s", dx: "18px", dy: "-22px", r0: "8deg", kind: "outline" },
  { s: 28, top: "18%", left: "78%", dur: "15s", delay: "-4s", dx: "-16px", dy: "20px", r0: "-12deg", kind: "solid" },
  { s: 92, top: "70%", left: "82%", dur: "24s", delay: "-8s", dx: "-20px", dy: "-16px", r0: "14deg", kind: "outline" },
  { s: 18, top: "82%", left: "14%", dur: "13s", delay: "-2s", dx: "14px", dy: "-14px", r0: "0deg", kind: "lime" },
  { s: 40, top: "56%", left: "4%", dur: "21s", delay: "-6s", dx: "20px", dy: "12px", r0: "-6deg", kind: "glass" },
  { s: 22, top: "6%", left: "52%", dur: "17s", delay: "-10s", dx: "-12px", dy: "16px", r0: "20deg", kind: "outline" },
  { s: 54, top: "30%", left: "90%", dur: "22s", delay: "-3s", dx: "-14px", dy: "-18px", r0: "-18deg", kind: "glass" },
  { s: 12, top: "44%", left: "46%", dur: "12s", delay: "-5s", dx: "10px", dy: "-10px", r0: "0deg", kind: "solid" },
] as const;

const TAGS = [
  { label: "city memory", top: "11%", left: "9%", tilt: "-4deg", dur: "7s", delay: "0s", style: "pill-light" },
  { label: "evidence-backed", top: "16%", left: "62%", tilt: "3deg", dur: "8s", delay: "-2s", style: "pill-lime" },
  { label: "human-validated", top: "82%", left: "58%", tilt: "-2deg", dur: "9s", delay: "-4s", style: "pill-dark" },
  { label: "LST · NDVI · NDWI", top: "78%", left: "8%", tilt: "2deg", dur: "7.5s", delay: "-1s", style: "square" },
] as const;

const squareClass: Record<string, string> = {
  outline: "border border-white/40",
  solid: "bg-white/80",
  lime: "bg-lime",
  glass: "border border-white/25 bg-white/10 backdrop-blur-sm",
};
const tagClass: Record<string, string> = {
  "pill-light": "rounded-full bg-white text-obsidian",
  "pill-lime": "rounded-full bg-lime text-obsidian",
  "pill-dark": "rounded-full bg-obsidian/80 text-white border border-white/15 backdrop-blur",
  square: "rounded-[6px] bg-white/15 text-white border border-white/30 backdrop-blur-md",
};

export function Hero({ active, onSelect, onRequest }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);

  // Scroll-linked + hover tilt, smoothed with a lerp in rAF (works in every browser).
  useEffect(() => {
    const stage = stageRef.current;
    const laptop = laptopRef.current;
    if (!stage || !laptop) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pointer = { x: 0, y: 0 };
    const cur = { rx: 12, ry: -18 };
    let raf = 0;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    const tick = () => {
      const r = stage.getBoundingClientRect();
      // 0 when the stage top is at its resting position, 1 once it has mostly scrolled away
      const p = Math.min(Math.max((96 - r.top) / (r.height * 0.9), -0.2), 1);
      const targetRx = reduce ? 6 : 12 - p * 18 - pointer.y * 7;
      const targetRy = reduce ? -10 : -18 + p * 26 + pointer.x * 11;
      cur.rx += (targetRx - cur.rx) * 0.08;
      cur.ry += (targetRy - cur.ry) * 0.08;
      laptop.style.setProperty("--rx", `${cur.rx.toFixed(2)}deg`);
      laptop.style.setProperty("--ry", `${cur.ry.toFixed(2)}deg`);
      laptop.style.setProperty("--glare", `${(cur.ry * 1.6).toFixed(1)}%`);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(stage);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const activeModule = MODULES.find((m) => m.id === active)!;

  return (
    <section id="top" className="px-3 pb-3 pt-[88px] sm:px-5 sm:pt-[100px]">
      <div className="mx-auto grid max-w-[1440px] gap-3 lg:min-h-[calc(100svh-120px)] lg:grid-cols-[1fr_1.08fr]">
        {/* ---------- Left: lime editorial panel ---------- */}
        <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-sage p-6 text-obsidian sm:rounded-[34px] sm:p-10 xl:p-12">
          <div className="rise flex flex-wrap gap-2" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span className="inline-flex items-center gap-2 rounded-full bg-obsidian px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-lime">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" /> Early Access · Live System Preview
            </span>
            {["Urban heat", "Greening", "Water resilience"].map((t) => (
              <span key={t} className="rounded-full border border-obsidian/15 bg-white/40 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-obsidian/75">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-10 flex items-end gap-4 sm:mt-14">
            <span className="rise font-mono text-xs text-obsidian/50" style={{ "--d": "80ms" } as React.CSSProperties}>
              (N°01)
            </span>
            <span className="rise serif-accent text-2xl leading-none text-obsidian/80 sm:text-3xl" style={{ "--d": "120ms" } as React.CSSProperties}>
              urban climate intelligence
            </span>
          </div>

          <h1
            className="rise mt-4 text-[clamp(2.35rem,5.2vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            style={{ "--d": "180ms" } as React.CSSProperties}
          >
            District-scale spatial intelligence for how cities{" "}
            <em className="serif-accent text-[1.12em] leading-[0.8] tracking-[-0.02em]">actually</em> change.
          </h1>

          <p
            className="rise mt-6 max-w-[620px] text-[15px] leading-relaxed text-obsidian/75 sm:text-base"
            style={{ "--d": "280ms" } as React.CSSProperties}
          >
            Cortexa connects satellite layers, municipal GIS, and multi-year City Memory to surface hidden
            cross-variable shifts, test Before / Projected After scenarios, and keep every signal traceable to
            evidence and human validation. It is built for urban heat, greening, and water resilience.
          </p>

          <div className="rise mb-10 mt-8 flex flex-wrap gap-3" style={{ "--d": "360ms" } as React.CSSProperties}>
            <a
              href="#workflow"
              className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              See How It Works
              <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-lime text-[11px] text-obsidian transition-transform group-hover:rotate-45">
                ↗
              </span>
            </a>
            <button
              type="button"
              onClick={onRequest}
              className="inline-flex items-center gap-2 rounded-full border border-obsidian/25 px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-obsidian hover:text-white"
            >
              Book a Briefing
            </button>
          </div>

          <dl
            className="rise grid grid-cols-3 gap-0 border-t border-obsidian/15 pt-6 lg:mt-auto"
            style={{ "--d": "440ms" } as React.CSSProperties}
          >
            {[
              { k: "04", v: "linked modules" },
              { k: "2018→24", v: "City Memory sample" },
              { k: "24–72h", v: "warning lead window" },
            ].map((s, i) => (
              <div key={s.v} className={cn("pr-3", i > 0 && "border-l border-obsidian/15 pl-3 sm:pl-5")}>
                <dt className="text-xl font-semibold tracking-tight sm:text-3xl">{s.k}</dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-wider text-obsidian/55 sm:text-[11px]">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- Right: gradient stage + 3D laptop ---------- */}
        <div
          ref={stageRef}
          className="stage-gradient relative flex min-h-[460px] flex-col overflow-hidden rounded-[28px] sm:min-h-[560px] sm:rounded-[34px]"
        >
          <div className="stage-grid pointer-events-none absolute inset-0" />
          <div className="grain pointer-events-none absolute inset-0" />

          {SQUARES.map((q, i) => (
            <span
              key={i}
              aria-hidden
              className={cn("drift pointer-events-none absolute rounded-[4px]", squareClass[q.kind])}
              style={
                {
                  width: q.s,
                  height: q.s,
                  top: q.top,
                  left: q.left,
                  "--dur": q.dur,
                  "--delay": q.delay,
                  "--dx": q.dx,
                  "--dy": q.dy,
                  "--r0": q.r0,
                } as React.CSSProperties
              }
            />
          ))}

          {TAGS.map((t) => (
            <span
              key={t.label}
              aria-hidden
              className={cn(
                "bob pointer-events-none absolute z-20 hidden px-3.5 py-2 font-mono text-[11px] font-medium shadow-[0_12px_30px_-10px_rgba(10,6,40,0.5)] sm:inline-block",
                tagClass[t.style]
              )}
              style={{ top: t.top, left: t.left, "--tilt": t.tilt, "--dur": t.dur, "--delay": t.delay } as React.CSSProperties}
            >
              {t.label}
            </span>
          ))}

          <div className="relative z-10 flex flex-1 items-center justify-center px-6 pb-4 pt-14 sm:px-12 sm:pt-20">
            <div className="w-full max-w-[680px]">
              <Laptop ref={laptopRef} active={active} />
            </div>
          </div>

          {/* Compact screen switcher synced with #system */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2.5 px-5 pb-5 sm:px-7 sm:pb-6">
            <div className="flex items-center gap-2 rounded-full bg-obsidian/75 px-3.5 py-2 font-mono text-[11px] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              <span className="text-white/60">Now showing</span>
              <span>
                {activeModule.index} · {activeModule.name}
              </span>
            </div>
            <div
              className="flex flex-wrap items-center gap-1 rounded-full bg-obsidian/55 p-1 backdrop-blur-md"
              role="group"
              aria-label="Switch laptop screen"
            >
              {MODULES.map((m) => {
                const selected = m.id === active;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelect(m.id)}
                    aria-label={`Show ${m.name}`}
                    aria-pressed={selected}
                    className={cn(
                      "rounded-full px-2.5 py-1 font-mono text-[10.5px] transition-all duration-300",
                      selected
                        ? "bg-white font-semibold text-obsidian shadow-sm"
                        : "text-white/80 hover:bg-white/15 hover:text-white"
                    )}
                  >
                    <span className="sm:hidden">{m.index}</span>
                    <span className="hidden sm:inline">{m.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
