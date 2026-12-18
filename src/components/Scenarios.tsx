const SCENARIOS = [
  {
    quote:
      "We had three heat-mitigation proposals and one budget. Cortexa let us compare the Before / Projected After for each zone, and it showed us where our canopy data stopped.",
    role: "Municipal climate lead",
    context: "Urban heat · district prioritisation",
    tone: "bg-paper text-obsidian",
  },
  {
    quote:
      "The impervious-surface drift in City Memory explained a runoff pattern we had been treating as noise. It was labelled 'Discovered', so we validated it ourselves before using it.",
    role: "Water resilience engineer",
    context: "Stormwater · retrofit study",
    tone: "bg-sage text-obsidian",
  },
  {
    quote:
      "For a client ESG review, every microclimate claim in our report could be traced back to a layer, a year and a confidence label. That traceability was what we needed.",
    role: "Sustainability architect",
    context: "Site study · ESG narrative",
    tone: "bg-[#181B20] text-white border border-white/10",
  },
];

export function Scenarios() {
  return (
    <section className="overflow-hidden px-3 py-24 sm:px-5 sm:py-32" aria-labelledby="scenarios-title">
      <div className="mx-auto max-w-[1280px]">
        <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">(07) · In practice</p>
            <h2 id="scenarios-title" className="mt-4 max-w-[760px] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              What it should <span className="serif-accent">feel</span> like to use.
            </h2>
          </div>
          <span className="self-start rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-white/55 sm:self-auto">
            Illustrative scenarios · not customer quotes
          </span>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {SCENARIOS.map((s, i) => (
            <figure
              key={s.role}
              data-reveal
              style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
              className={`flex flex-col rounded-[28px] p-7 sm:p-8 ${s.tone}`}
            >
              <span aria-hidden className="serif-accent text-6xl leading-none opacity-40">“</span>
              <blockquote className="mt-2 text-[17px] leading-relaxed">{s.quote}</blockquote>
              <figcaption className="mt-auto flex items-center justify-between gap-3 pt-8">
                <div>
                  <div className="text-sm font-semibold">{s.role}</div>
                  <div className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider opacity-55">{s.context}</div>
                </div>
                <span className="rounded-full border border-current/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider opacity-60">
                  illustrative
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
