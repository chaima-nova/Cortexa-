import { cn } from "@/utils/cn";

const TIERS = [
  {
    name: "Research Preview",
    price: "By application",
    note: "No cost · limited seats",
    desc: "Explore Cortexa on a sample district and give structured feedback on signals and guardrails.",
    items: ["Sample-city workspace", "All four modules, read-only", "Evidence labels & gap view", "Feedback sessions"],
    cta: "Apply for preview",
    featured: false,
  },
  {
    name: "Municipal Pilot",
    price: "Scoped pilot",
    note: "Pricing on request",
    desc: "A co-designed pilot on your own districts, data sources and climate priorities.",
    items: [
      "Your GIS + satellite layers ingested",
      "City Memory from 2018 onward",
      "Discovery & Early Warnings with human review",
      "Before / Projected After scenarios",
      "Joint validation protocol",
    ],
    cta: "Request pilot scoping",
    featured: true,
  },
  {
    name: "Consultancy Partner",
    price: "Per-project",
    note: "Pricing on request",
    desc: "For architecture and engineering firms that need traceable evidence for site and district studies.",
    items: ["Project-scoped workspaces", "Scenario comparison exports", "Source & provenance reports", "Method briefings"],
    cta: "Talk partnerships",
    featured: false,
  },
];

export function Access({ onRequest }: { onRequest: () => void }) {
  return (
    <section id="access" className="px-3 py-24 sm:px-5 sm:py-32" aria-labelledby="access-title">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">(06) · Access &amp; pricing</p>
            <h2 id="access-title" className="mt-4 max-w-[720px] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Scoped Deployments. <span className="serif-accent">Verifiable</span> Evidence.
            </h2>
          </div>
          <p data-reveal className="max-w-[440px] text-base leading-relaxed text-white/60">
            Cortexa is at TRL 3–4. Every engagement is scoped together with you, with explicit validation criteria and
            no performance guarantees beyond what the evidence supports.
          </p>
        </div>

        <div className="mt-12 grid gap-3 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <article
              key={t.name}
              data-reveal
              style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
              className={cn(
                "relative flex flex-col rounded-[28px] p-7 sm:p-8",
                t.featured ? "bg-lime text-obsidian" : "border border-white/10 bg-[#181B20] text-white"
              )}
            >
              {t.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-obsidian px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-lime">
                  Most requested
                </span>
              )}
              <div className={cn("font-mono text-[11px] uppercase tracking-wider", t.featured ? "text-obsidian/60" : "text-white/40")}>
                0{i + 1}
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{t.name}</h3>
              <div className="mt-6 text-[2.4rem] font-semibold leading-none tracking-[-0.04em]">{t.price}</div>
              <div className={cn("mt-2 font-mono text-[11px] uppercase tracking-wider", t.featured ? "text-obsidian/60" : "text-white/45")}>
                {t.note}
              </div>
              <p className={cn("mt-5 text-[15px] leading-relaxed", t.featured ? "text-obsidian/70" : "text-white/60")}>{t.desc}</p>
              <ul className={cn("mt-6 space-y-3 border-t pt-6", t.featured ? "border-obsidian/15" : "border-white/10")}>
                {t.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[14.5px]">
                    <span
                      aria-hidden
                      className={cn(
                        "mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px]",
                        t.featured ? "bg-obsidian text-lime" : "bg-lime text-obsidian"
                      )}
                    >
                      ✓
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onRequest}
                className={cn(
                  "mt-8 w-full rounded-full px-5 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5",
                  t.featured ? "bg-obsidian text-white" : "bg-white/[0.06] text-white ring-1 ring-white/15 hover:bg-white/10"
                )}
              >
                {t.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
