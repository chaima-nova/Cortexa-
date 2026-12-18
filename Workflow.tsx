import { cn } from "@/utils/cn";

const STEPS = [
  {
    n: "01",
    title: "Ingest & Audit Sources",
    body: "Satellite layers (LST, NDVI, NDWI), municipal GIS, sensors and planning records come in through one pipeline. Each source is checked for resolution, date and coverage before it can affect any signal.",
    tags: ["Sentinel / Landsat", "Municipal GIS", "Coverage audit", "Gap flags"],
    out: "Source register with visible data gaps",
  },
  {
    n: "02",
    title: "Remember Over Time (City Memory)",
    body: "Layers are aligned on a common district grid and stacked by year. The result is a spatial memory of land-cover drift, impervious growth, canopy loss and runoff shifts from 2018 onward.",
    tags: ["2018 → 2024", "Land-cover drift", "Change log"],
    out: "District timeline you can query",
  },
  {
    n: "03",
    title: "Surface Candidate Signals (Discovery & Early Warnings)",
    body: "The Discovery Engine looks for cross-variable shifts, scored by correlation, lag and historical match. Early Warnings raises emerging stress with a 24–72h lead window, along with what it knows and what it does not.",
    tags: ["Correlation · lag", "Historical match", "24–72h lead", "Knows / doesn't know"],
    out: "Candidates queued for human review",
  },
  {
    n: "04",
    title: "Simulate Before Spending & Verify After",
    body: "Compare greening, cool-surface or water interventions as Before / Projected After scenarios for a zone. After delivery, City Memory checks the real outcome against the projection.",
    tags: ["Before / Projected After", "Zone A vs B", "Post-delivery check"],
    out: "Decisions with an audit trail",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="px-3 py-24 sm:px-5 sm:py-32" aria-labelledby="workflow-title">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">(04) · How it works in real life</p>
            <h2 id="workflow-title" className="mt-4 text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              From raw layers to <span className="serif-accent text-lime">verified</span> decisions.
            </h2>
            <p className="mt-6 max-w-[440px] text-base leading-relaxed text-white/60">
              The same four-step loop applies to urban heat, greening and water resilience work. People make the
              decisions at every stage, and every step leaves a record.
            </p>
          </div>
          <div data-reveal className="mt-10 hidden rounded-[22px] border border-white/10 bg-[#181B20] p-5 lg:block">
            <div className="font-mono text-[11px] uppercase tracking-wider text-white/40">Loop</div>
            <div className="mt-3 flex items-center gap-2 font-mono text-[12px] text-white/80">
              {["ingest", "remember", "surface", "simulate", "verify"].map((s, i, a) => (
                <span key={s} className="flex items-center gap-2">
                  <span className={cn("rounded-md px-2 py-1", i === a.length - 1 ? "bg-lime text-obsidian" : "bg-white/[0.06]")}>{s}</span>
                  {i < a.length - 1 && <span className="text-white/30">→</span>}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ol className="relative">
          <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10 sm:left-[23px]" />
          <span aria-hidden className="wf-line absolute bottom-0 left-[19px] top-0 w-px bg-lime sm:left-[23px]" />
          {STEPS.map((s, i) => (
            <li key={s.n} data-reveal className="relative pb-6 pl-14 last:pb-0 sm:pl-20">
              <span
                className={cn(
                  "absolute left-0 top-6 grid h-10 w-10 place-items-center rounded-full font-mono text-xs font-semibold sm:h-12 sm:w-12",
                  i === STEPS.length - 1 ? "bg-lime text-obsidian" : "border border-white/15 bg-obsidian text-white"
                )}
              >
                {s.n}
              </span>
              <article
                className={cn(
                  "rounded-[24px] p-6 sm:p-8",
                  i % 2 === 0 ? "border border-white/10 bg-[#181B20]" : "bg-paper text-obsidian"
                )}
              >
                <div className={cn("font-mono text-[11px] uppercase tracking-wider", i % 2 === 0 ? "text-white/40" : "text-obsidian/50")}>
                  {s.n} · step
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{s.title}</h3>
                <p className={cn("mt-3 text-[15px] leading-relaxed", i % 2 === 0 ? "text-white/60" : "text-obsidian/65")}>{s.body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded-full px-2.5 py-1 font-mono text-[10.5px]",
                        i % 2 === 0 ? "border border-white/10 bg-white/[0.04] text-white/70" : "border border-obsidian/10 bg-white text-obsidian/70"
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div
                  className={cn(
                    "mt-6 flex items-center gap-2 border-t pt-4 text-sm font-medium",
                    i % 2 === 0 ? "border-white/10 text-lime" : "border-obsidian/10 text-obsidian"
                  )}
                >
                  <span aria-hidden>↳</span> {s.out}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
