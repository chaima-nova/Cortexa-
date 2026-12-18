# Cortexa UI screenshots

Save the 4 real Cortexa UI captures in this folder using these exact filenames.
Every hero laptop view and `#system` spotlight frame renders them as real `<img>` tags inside an `aspect-[1344/756]` dark slate container (`object-contain object-top`).

| Attached file       | Save as                          | Module                                                                                  |
| ------------------- | -------------------------------- | --------------------------------------------------------------------------------------- |
| `1000034633.jpg`    | `public/screens/city-watch.png`  | City Watch (hero default 3D laptop + module tab: Zone A/B, LST/NDVI/NDWI, Before/Projected After) |
| `1000034632.jpg`    | `public/screens/city-memory.png` | City Memory (2018–2024 spatial drift & land-cover timelines)                            |
| `1000034634.jpg`    | `public/screens/discovery-engine.png` | Discovery Engine (candidate cross-variable flow, correlation, +3h lag, historical match) |
| `1000034635.jpg`    | `public/screens/early-warnings.png`   | Early Warnings (24–72h lead time, Knows vs. Does Not Know, human validation)       |

- These captures already show the native `CORTEXA` header, so `brandMask` is set to `false` in `src/data/modules.ts`.
- If a file is not present in `public/screens/`, `ScreenImage.tsx` renders an `onError` fallback (`asset pending · public/screens/<file>`).
