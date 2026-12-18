import { cn } from "@/utils/cn";
import { EPISTEMIC_LABELS } from "@/data/modules";

const STATIC_LIMITS = [
  "One snapshot, with no memory of earlier years",
  "Layers sit side by side and are never compared",
  "No record of source, confidence or gaps",
  "Effects of interventions are guessed, not tested",
];

export function Shift() {
  return (
    <section className="px-3 py-24 sm:px-5 sm:py-32" aria-labelledby="shift-title">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">(02) · The shift</p>
            <h2 id="shift-title" className="mt-4 text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Static maps show a moment. <span className="serif-accent text-lime">Cortexa</span> remembers the city.
            </h2>
          </div>
          <p data-reveal className="max-w-[520px] text-base leading-relaxed text-white/60 lg:justify-self-end">
            Most climate maps for cities are exported once and never revisited. Cortexa keeps watching, keeps
            remembering, and shows how confident it is in each signal and where the data runs out.
          </p>
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-12">
          {/* Static maps — the "before" card */}
          <article data-reveal className="rounded-[26px] border border-white/10 bg-[#181B20] p-7 lg:col-span-4 lg:row-span-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/40">Status quo</span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/40">static GIS</span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white/90">Static maps</h3>
            <ul className="mt-6 space-y-3.5">
              {STATIC_LIMITS.map((l) => (
                <li key={l} className="flex gap-3 text-[15px] leading-snug text-white/55">
                  <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-[2px] border border-white/30" />
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-dashed border-white/15 p-4 font-mono text-[11px] leading-relaxed text-white/40">
              export_final_v3.pdf
              <br />
              last updated: unknown · source: unknown
            </div>
          </article>

          <ShiftCard
            className="bg-sage text-obsidian lg:col-span-4"
            index="01"
            title="City Watch"
            body="A live spatial view of the district, with LST, NDVI and NDWI on the same base, zone boundaries, and Before / Projected After comparisons."
            meta="spatial · now"
          />
          <ShiftCard
            className="bg-paper text-obsidian lg:col-span-4"
            index="02"
            title="City Memory"
            body="Spatial drift and land-cover change from 2018 to 2024, so today's anomaly is read against years of the district's history."
            meta="temporal · 2018→2024"
          />
          <ShiftCard
            className="border border-white/10 bg-[#181B20] text-white lg:col-span-3"
            index="03"
            title="Discovery Engine"
            body="Surfaces candidate cross-variable relationships with correlation, lag and historical match scores, including ones nobody thought to ask about."
            meta="candidate · not causal"
            dark
          />

          {/* Evidence & Epistemic Honesty */}
          <article data-reveal className="rounded-[26px] bg-lime p-7 text-obsidian md:col-span-2 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-obsidian/60">04</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-obsidian/60">provenance · always on</span>
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">
              Evidence &amp; <span className="serif-accent text-[1.15em]">epistemic honesty</span>
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {EPISTEMIC_LABELS.map((l) => (
                <span key={l.label} title={l.note} className={cn("rounded-full border px-3 py-1 font-mono text-[11px] font-medium", l.tone)}>
                  {l.label}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-obsidian/60">
                <span>Source coverage · sample</span>
                <span>gaps shown, not hidden</span>
              </div>
              <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-obsidian/10">
                <span className="w-[46%] bg-obsidian" />
                <span className="gap-stripes w-[12%]" title="Data gap" />
                <span className="w-[30%] bg-obsidian/70" />
                <span className="gap-stripes w-[12%]" title="Data gap" />
              </div>
              <div className="mt-2 flex gap-4 font-mono text-[10px] text-obsidian/60">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-obsidian" /> covered</span>
                <span className="flex items-center gap-1.5"><span className="gap-stripes h-2 w-2 rounded-sm border border-obsidian/30" /> data gap</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ShiftCard({
  className,
  index,
  title,
  body,
  meta,
  dark,
}: {
  className: string;
  index: string;
  title: string;
  body: string;
  meta: string;
  dark?: boolean;
}) {
  return (
    <article
      data-reveal
      className={cn("group flex flex-col rounded-[26px] p-7 transition-transform duration-500 hover:-translate-y-1", className)}
    >
      <div className="flex items-center justify-between">
        <span className={cn("font-mono text-[11px] uppercase tracking-wider", dark ? "text-white/40" : "text-obsidian/50")}>{index}</span>
        <span
          className={cn(
            "grid h-8 w-8 place-items-center rounded-full text-sm transition-transform duration-500 group-hover:rotate-45",
            dark ? "bg-lime text-obsidian" : "bg-obsidian text-lime"
          )}
          aria-hidden
        >
          ↗
        </span>
      </div>
      <h3 className="mt-8 text-2xl font-semibold tracking-tight">{title}</h3>
      <p className={cn("mt-3 text-[15px] leading-relaxed", dark ? "text-white/60" : "text-obsidian/65")}>{body}</p>
      <span className={cn("mt-auto pt-6 font-mono text-[10px] uppercase tracking-wider", dark ? "text-lime/80" : "text-obsidian/50")}>
        {meta}
      </span>
    </article>
  );
}
