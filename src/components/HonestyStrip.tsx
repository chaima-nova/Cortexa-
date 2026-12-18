import { cn } from "@/utils/cn";
import { EPISTEMIC_LABELS } from "@/data/modules";

const MARQUEE = ["Observed", "Discovered", "Inferred", "Hypothesized", "Data gap", "Human-validated", "Source-traceable", "Pending review"];

export function HonestyStrip({ onRequest }: { onRequest: () => void }) {
  return (
    <section id="evidence" className="px-3 pb-3 pt-10 sm:px-5" aria-labelledby="evidence-title">
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[30px] bg-lime text-obsidian sm:rounded-[36px]">
        {/* marquee */}
        <div className="overflow-hidden border-b border-obsidian/15 py-3" aria-hidden>
          <div className="marquee flex w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-obsidian/70">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="flex items-center gap-8">
                {m}
                <span className="h-1.5 w-1.5 rounded-[1px] bg-obsidian/50" />
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:p-16">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-obsidian/60">(08) · Epistemic honesty</p>
            <h2 id="evidence-title" className="mt-5 text-[clamp(2.2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Every claim shows what Cortexa <em className="serif-accent text-[1.1em]">knows</em> and what it doesn&rsquo;t.
            </h2>
            <p className="mt-6 max-w-[560px] text-base leading-relaxed text-obsidian/70">
              Signals are not predictions. Each one carries a provenance label, a confidence boundary and a visible
              data gap, and stays pending until a person validates it.
            </p>
            <button
              type="button"
              onClick={onRequest}
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-obsidian px-6 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Request Private Walkthrough
              <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-lime text-xs text-obsidian transition-transform group-hover:rotate-45">
                ↗
              </span>
            </button>
          </div>

          {/* Know / Does not know card */}
          <div data-reveal="scale" className="self-end rounded-[26px] bg-obsidian p-6 text-white sm:p-7">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-white/45">
              <span>Signal · sample</span>
              <span className="rounded-full bg-[#FFB547]/15 px-2.5 py-1 text-[#FFB547]">pending validation</span>
            </div>
            <div className="mt-4 text-lg font-semibold leading-snug">Emerging heat retention, East Sector</div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-lime">Knows</div>
                <ul className="mt-2 space-y-1.5 text-[13.5px] text-white/75">
                  <li>LST rise across 3 summers</li>
                  <li>Impervious surface +14%</li>
                  <li>Source layers & dates</li>
                </ul>
              </div>
              <div className="rounded-2xl p-4 ring-1 ring-dashed ring-white/20 [background:repeating-linear-gradient(-45deg,rgba(255,255,255,0.04)_0_4px,transparent_4px_9px)]">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#FF8C73]">Does not know</div>
                <ul className="mt-2 space-y-1.5 text-[13.5px] text-white/60">
                  <li>Cause vs. correlation</li>
                  <li>Sensor gap: Jul 2022</li>
                  <li>Mobility data recency</li>
                </ul>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {EPISTEMIC_LABELS.map((l) => (
                <span key={l.label} className={cn("rounded-full border px-2.5 py-1 font-mono text-[10.5px]", l.tone)}>
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
