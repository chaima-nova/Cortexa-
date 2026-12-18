const AUDIENCES = [
  {
    tag: "Public sector",
    title: "Urban Planners & Municipal Climate Teams",
    lede: "For heat action plans, greening programmes and stormwater priorities that have to hold up in council and over several budget cycles.",
    uses: [
      "Rank districts for cooling and greening using multi-year evidence",
      "Track whether past interventions actually shifted LST and runoff",
      "Hand stakeholders signals labelled with their sources and gaps",
    ],
    tone: "bg-sage text-obsidian",
    sub: "text-obsidian/65",
    chip: "bg-obsidian text-lime",
  },
  {
    tag: "Private sector",
    title: "Architects & Environmental Engineering Consultancies",
    lede: "For site and district studies where microclimate, permeability and water behaviour have to be shown, not just asserted.",
    uses: [
      "Compare design options as Before / Projected After scenarios",
      "Ground ESG and climate-risk narratives in traceable layers",
      "Check context drift around a site from 2018 onward",
    ],
    tone: "bg-paper text-obsidian",
    sub: "text-obsidian/65",
    chip: "bg-obsidian text-white",
  },
];

export function Audience() {
  return (
    <section className="px-3 py-24 sm:px-5 sm:py-32" aria-labelledby="audience-title">
      <div className="mx-auto max-w-[1280px]">
        <div data-reveal className="max-w-[760px]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">(05) · Who it's built for</p>
          <h2 id="audience-title" className="mt-4 text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            For the people who <span className="serif-accent">answer</span> for the outcome.
          </h2>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {AUDIENCES.map((a, i) => (
            <article
              key={a.title}
              data-reveal
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
              className={`flex flex-col rounded-[28px] p-7 sm:p-10 ${a.tone}`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${a.chip}`}>{a.tag}</span>
                <span className="font-mono text-[11px] text-obsidian/40">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{a.title}</h3>
              <p className={`mt-4 text-[15px] leading-relaxed ${a.sub}`}>{a.lede}</p>
              <ul className="mt-8 space-y-0 border-t border-obsidian/10">
                {a.uses.map((u) => (
                  <li key={u} className="flex gap-3 border-b border-obsidian/10 py-4 text-[15px] leading-snug">
                    <span aria-hidden className="mt-0.5 font-mono text-xs text-obsidian/40">→</span>
                    {u}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
