import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { screenSrc, type CortexaModule } from "@/data/modules";
import { CortexaGlyph } from "./Brand";

type Status = "loading" | "ok" | "error";

interface Props {
  module: CortexaModule;
  eager?: boolean;
  className?: string;
  /** Visible state (for stacked crossfades). */
  visible?: boolean;
}

/**
 * Renders a REAL Cortexa screenshot from /public/screens/.
 * - Fixed 1344:756 aspect via parent; object-fit: cover, anchored top-left.
 * - Optional brand mask keeps the product name "Cortexa" even on legacy captures.
 * - If the file is missing, shows a neutral "asset pending" frame (never a fake map).
 */
export function ScreenImage({ module, eager, className, visible = true }: Props) {
  const [status, setStatus] = useState<Status>("loading");
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) setStatus(img.naturalWidth > 0 ? "ok" : "error");
  }, []);

  return (
    <div
      className={cn(
        "screen absolute inset-0 bg-[#181B20] transition-all duration-500 ease-out",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        className
      )}
      aria-hidden={!visible}
    >
      {status !== "error" && (
        <img
          ref={imgRef}
          src={screenSrc(module.file)}
          alt={module.alt}
          width={1344}
          height={756}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onLoad={() => setStatus("ok")}
          onError={() => setStatus("error")}
          className="absolute inset-0 h-full w-full select-none object-contain object-top"
        />
      )}

      {status === "ok" && module.brandMask && (
        <div className="absolute left-0 top-0 flex h-[6.9%] w-[15.3%] items-center gap-[0.7cqw] bg-white pl-[1.3cqw]">
          <CortexaGlyph className="brand-mask-logo shrink-0 text-[#3BAA6E]" />
          <div className="min-w-0">
            <div className="brand-mask-title font-sans font-bold tracking-wide text-[#14171A]">CORTEXA</div>
            <div className="brand-mask-sub truncate font-sans text-[#5B6168]">City Intelligence &amp; Discovery</div>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="dot-grid absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F4F5F7] p-4 text-center text-[#14171A]">
          <CortexaGlyph className="h-7 w-7 text-[#3BAA6E] sm:h-9 sm:w-9" />
          <div className="text-sm font-semibold sm:text-base">Cortexa · {module.name}</div>
          <div className="rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-[10px] text-[#5B6168] sm:text-[11px]">
            asset pending · public/screens/{module.file}
          </div>
        </div>
      )}
    </div>
  );
}
