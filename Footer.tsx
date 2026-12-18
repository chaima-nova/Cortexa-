import { Wordmark } from "./Brand";

export function Footer({ onRequest }: { onRequest: () => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="px-3 pb-6 pt-3 sm:px-5">
      <div className="mx-auto max-w-[1440px] rounded-[30px] border border-white/10 bg-[#181B20] px-7 py-10 sm:rounded-[36px] sm:px-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="text-4xl text-white sm:text-5xl" aria-label="Back to top">
              <Wordmark />
            </a>
            <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-white/50">
              District-scale urban climate intelligence for heat, greening and water resilience.
            </p>
          </div>
          <nav aria-label="Footer">
            <div className="font-mono text-[11px] uppercase tracking-wider text-white/35">Explore</div>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a className="hover:text-lime" href="#system">System</a></li>
              <li><a className="hover:text-lime" href="#workflow">How It Works</a></li>
              <li><a className="hover:text-lime" href="#evidence">Evidence</a></li>
              <li><a className="hover:text-lime" href="#access">Access</a></li>
            </ul>
          </nav>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-white/35">Contact</div>
            <button type="button" onClick={onRequest} className="mt-4 text-sm text-white/70 underline-offset-4 hover:text-lime hover:underline">
              Request Private Walkthrough →
            </button>
            <p className="mt-6 rounded-2xl border border-white/10 p-4 font-mono text-[11px] leading-relaxed text-white/45">
              Experimental research system (TRL 3–4). Signals are not predictions and require human validation.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-white/35 sm:flex-row">
          <span>© {year} Cortexa. All rights reserved.</span>
          <span>UI captures shown are from the Cortexa research build.</span>
        </div>
      </div>
    </footer>
  );
}
