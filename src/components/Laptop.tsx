import { forwardRef } from "react";
import { MODULES, type ModuleId } from "@/data/modules";
import { ScreenImage } from "./ScreenImage";

interface Props {
  active: ModuleId;
}

/**
 * 3D laptop frame. Rotation is driven by CSS vars (--rx / --ry / --glare),
 * which the parent stage updates from scroll position + pointer tilt.
 */
export const Laptop = forwardRef<HTMLDivElement, Props>(function Laptop({ active }, ref) {
  const activeModule = MODULES.find((m) => m.id === active)!;
  return (
    <div className="laptop-scene w-full">
      <div ref={ref} className="laptop relative mx-auto w-full">
        {/* Lid */}
        <div className="laptop-lid relative rounded-[14px] bg-[#0B0C0F] p-[1.6%] pb-[2.4%] sm:rounded-[20px]">
          <div className="absolute left-1/2 top-[0.55%] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#2a2d33] ring-1 ring-white/10" />
          <div
            className="relative aspect-[1344/756] overflow-hidden rounded-[6px] bg-[#181B20] sm:rounded-[8px]"
            role="img"
            aria-label={activeModule.alt}
          >
            {MODULES.map((m) => (
              <ScreenImage key={m.id} module={m} eager={m.id === "city-watch"} visible={m.id === active} />
            ))}
            <div className="laptop-glare pointer-events-none absolute inset-0" />
          </div>
        </div>
        {/* Hinge + base */}
        <div className="relative mx-auto h-[10px] w-[112%] -translate-x-[5.35%] rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#E6E8EC] via-[#B9BCC4] to-[#7D8089] shadow-[0_18px_30px_-12px_rgba(10,6,40,0.6)] sm:h-[14px] sm:rounded-b-[18px]">
          <div className="absolute left-1/2 top-0 h-[45%] w-[16%] -translate-x-1/2 rounded-b-[8px] bg-[#9A9DA5]" />
        </div>
        {/* Contact shadow */}
        <div className="pointer-events-none absolute -bottom-10 left-1/2 h-10 w-[90%] -translate-x-1/2 rounded-[50%] bg-[#0b0630]/40 blur-2xl" />
      </div>
    </div>
  );
});
