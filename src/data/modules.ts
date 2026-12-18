/**
 * Real Cortexa UI screenshots live in /public/screens/.
 * Every laptop view, spotlight frame and module showcase renders them as real <img> tags.
 */
export type ModuleId = "city-watch" | "city-memory" | "discovery-engine" | "early-warnings";

export type EpistemicTag = "Observed" | "Discovered" | "Inferred" | "Hypothesized";

export interface CortexaModule {
  id: ModuleId;
  index: string;
  shortName: string;
  name: string;
  kicker: string;
  file: string;
  /** Covers the top-left logo area only if using legacy non-Cortexa captures. */
  brandMask: boolean;
  summary: string;
  guardrail: string;
  epistemic: EpistemicTag[];
  gapStatus: string;
  chips: string[];
  alt: string;
}

export const MODULES: CortexaModule[] = [
  {
    id: "city-watch",
    index: "01",
    shortName: "Watch",
    name: "City Watch",
    kicker: "Spatial view of the district, now",
    file: "city-watch.png",
    brandMask: false,
    summary:
      "Light-mode 3D aerial district map with Zone A / Zone B boundaries, 10m Sentinel-2 LST, NDVI, NDWI, Mobility and Infrastructure layers, plus Before / Projected After scenario controls.",
    guardrail:
      "Every overlay names its source layer, scale (1:5,000) and completeness (e.g. 70% data completeness). Projected After states are scenario comparisons awaiting Apply / Reject review—not predictions.",
    epistemic: ["Observed", "Discovered", "Inferred"],
    gapStatus: "70% completeness · gaps shown",
    chips: ["LST · NDVI · NDWI", "Zone A / B", "Before / Projected After", "10m Sentinel-2"],
    alt: "Cortexa City Watch: aerial 3D district map with Zone A and Zone B, LST / NDVI / NDWI / Mobility / Infrastructure toggles and a Before / Projected After scenario bar.",
  },
  {
    id: "city-memory",
    index: "02",
    shortName: "Memory",
    name: "City Memory",
    kicker: "How the district changed, 2018–2024",
    file: "city-memory.png",
    brandMask: false,
    summary:
      "Multi-year spatial drift and land-cover timelines tracking surface temperature, canopy moisture, impervious surface and runoff coefficient shifts across Zone A and Zone B.",
    guardrail:
      "Every historical snapshot (2018 Base Map, 2021 Urban Expansion, 2024 footprint) stays tied to its capture year and confidence band. Temporal log entries separate Observed, Discovered and Validated states.",
    epistemic: ["Observed", "Discovered"],
    gapStatus: "98.4% temporal coverage · 6 cycles",
    chips: ["2018 → 2024", "Spatial drift", "Impervious surface", "Temporal change log"],
    alt: "Cortexa City Memory: 2018–2024 timeline with spatial drift and land-cover shift charts, historical snapshots and a temporal change log.",
  },
  {
    id: "discovery-engine",
    index: "03",
    shortName: "Discovery",
    name: "Discovery Engine",
    kicker: "Relationships nobody asked about yet",
    file: "discovery-engine.png",
    brandMask: false,
    summary:
      "Candidate cross-variable flow connecting Land Surface Temp (LST, 31.4°C max), Impervious Surface % and Traffic / Mobility Density, scored by 84% spatial correlation, +3 Hour Lag and 92% historical pattern match.",
    guardrail:
      "Surfaced patterns stay explicitly tagged as Discovered, Inferred or Hypothesized candidates—never automated causal claims—and queue directly for human review.",
    epistemic: ["Observed", "Discovered", "Inferred", "Hypothesized"],
    gapStatus: "Candidate only · queued for review",
    chips: ["84% Correlation", "+3 Hour Lag", "92% Pattern Match", "Send for Human Review"],
    alt: "Cortexa Discovery Engine: candidate discovery node flow across LST, impervious surface and mobility density with spatial correlation, +3 hour lag and 92% historical similarity panels.",
  },
  {
    id: "early-warnings",
    index: "04",
    shortName: "Warnings",
    name: "Early Warnings",
    kicker: "24–72h lead time, with stated limits",
    file: "early-warnings.png",
    brandMask: false,
    summary:
      "Emerging-stress briefing for D-04 Corridor (3.4 km²) over a 24–72h lead window with 78% historical similarity across 8 analogues and explicit Knowledge Boundaries.",
    guardrail:
      "Surfaces emerging signals without pretending to know the future: pairs 'What Cortexa Knows' against 'What Cortexa Does Not Know' (including 85% completeness · 3 gaps) before Human Validation.",
    epistemic: ["Observed", "Inferred"],
    gapStatus: "85% completeness · 3 data gaps",
    chips: ["24–72h lead", "D-04 Corridor", "Knows vs. Does Not Know", "Human Validation"],
    alt: "Cortexa Early Warnings: 24–72 hour lead-time briefing for D-04 Corridor showing Knowledge Boundaries (What Cortexa Knows vs. Does Not Know), 85% data completeness with 3 gaps, and Human Validation.",
  },
];

/** Resolves a public screenshot path that works under any deploy base (root domain or /repo/ on GitHub Pages). */
export const screenSrc = (file: string) => `${import.meta.env.BASE_URL}screens/${file}`;

export const EPISTEMIC_LABELS = [
  { label: "Observed", tone: "bg-[#E3F1FF] text-[#1F5FA8] border-[#BBD9F7]", note: "Measured directly from a named source layer." },
  { label: "Discovered", tone: "bg-[#FDEBDD] text-[#A4501C] border-[#F6CDAE]", note: "Pattern surfaced by the engine. Still a candidate." },
  { label: "Inferred", tone: "bg-[#E7F7EE] text-[#1E7A4C] border-[#BFE6CF]", note: "Derived from observed data through a stated model." },
  { label: "Hypothesized", tone: "bg-[#EFE7FF] text-[#6338C2] border-[#D6C6FA]", note: "Plausible explanation that needs testing." },
] as const;

export const EPISTEMIC_TONE: Record<EpistemicTag, string> = {
  Observed: "bg-[#E3F1FF] text-[#1F5FA8] border-[#BBD9F7]",
  Discovered: "bg-[#FDEBDD] text-[#A4501C] border-[#F6CDAE]",
  Inferred: "bg-[#E7F7EE] text-[#1E7A4C] border-[#BFE6CF]",
  Hypothesized: "bg-[#EFE7FF] text-[#6338C2] border-[#D6C6FA]",
};
