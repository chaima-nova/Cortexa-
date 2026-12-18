# Cortexa — Landing Page

Landing page for **Cortexa**, district-scale urban climate intelligence (TRL 3–4).
Built with React 19, Vite 7, Tailwind CSS 4 and TypeScript.

## Project structure

```
.
├── index.html                  # Fonts, meta, pre-paint scroll-motion detection
├── public/
│   └── screens/                # ← drop the REAL Cortexa UI captures here
│       ├── city-watch.png
│       ├── city-memory.png
│       ├── discovery-engine.png
│       └── early-warnings.png
├── src/
│   ├── App.tsx                 # Page composition + shared active-module state
│   ├── index.css               # Theme tokens, scroll-driven animations, IO fallback, 3D laptop
│   ├── data/modules.ts         # Module copy, guardrails, screenshot filenames
│   ├── hooks/useScrollReveal.ts
│   └── components/
│       ├── Navbar.tsx          # Pill navbar + Request Access
│       ├── Hero.tsx            # Lime editorial panel + gradient stage + 3D laptop
│       ├── Laptop.tsx          # perspective: 1400px frame showing the real screen
│       ├── ScreenImage.tsx     # Real <img>, brand mask, "asset pending" fallback
│       ├── Shift.tsx           # Static maps vs. Cortexa bento
│       ├── SystemSwitcher.tsx  # #system: real-screen tabs + epistemic guardrails
│       ├── Workflow.tsx        # #workflow: 01–04 steps
│       ├── Audience.tsx        # Who it's built for
│       ├── Access.tsx          # Pilot access & pricing (on request)
│       ├── Scenarios.tsx       # Illustrative usage scenarios (clearly labelled)
│       ├── HonestyStrip.tsx    # #evidence: Knows / Does not know
│       ├── Footer.tsx
│       └── RequestModal.tsx    # Accessible walkthrough request form
├── .github/workflows/deploy.yml  # GitHub Pages CI
└── netlify.toml
```

## Screenshots

Copy your four PNG captures into `public/screens/` using the filenames above (1344 × 756, or 2× that).
See `public/screens/README.md` for details. Missing files show a neutral "asset pending" frame.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview    # serve the production build locally
```

## Briefing request form

Copy `.env.example` to `.env` and set:

- `VITE_WEB3FORMS_KEY`: Web3Forms access key used to submit briefing requests
- `VITE_CONTACT_EMAIL`: optional `mailto:` fallback when Web3Forms is unavailable or submission fails

## Commit to GitHub

```bash
git init
git add .
git commit -m "feat: Cortexa landing page"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-cortexa-repo>.git
git push -u origin main
```

## Deploy

**GitHub Pages (included workflow):** in the repo, go to *Settings → Pages → Source: GitHub Actions*.
Each push to `main` builds with `--base=/<repo>/` and publishes to `https://<user>.github.io/<repo>/`.

**Vercel:**
```bash
npx vercel --prod          # framework: Vite · build: npm run build · output: dist
```

**Netlify:**
```bash
npx netlify-cli deploy --build --prod   # uses netlify.toml
```

All asset paths go through `import.meta.env.BASE_URL`, so the site works from a root domain or a sub-path.

## Motion & accessibility

- Scroll reveals use CSS `animation-timeline: view()` where supported, with an IntersectionObserver fallback elsewhere.
- The hero laptop tilts with scroll and pointer (`perspective: 1400px`, `rotateX` / `rotateY`), smoothed with rAF.
- `prefers-reduced-motion` is respected. Tabs support arrow keys, and the modal traps focus and closes on Esc.
