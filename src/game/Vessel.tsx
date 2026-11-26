import type { ReactNode } from "react";
import type { Vessel } from "./recipes";
const styles: Record<Vessel, string> = {
  board: "w-72 h-52 rounded-3xl bg-wood shadow-[inset_0_-10px_0_var(--wood-dark)]",
  sink: "w-72 h-52 rounded-[2.5rem] bg-steel border-[14px] border-steel-dark shadow-inner",
  pot: "w-64 h-64 rounded-full bg-steel-dark border-[12px] border-steel shadow-xl",
  pan: "w-64 h-64 rounded-full bg-pan border-[12px] border-pan-rim shadow-xl",
  grill: "w-72 h-56 rounded-3xl bg-pan border-[10px] border-pan-rim [background-image:repeating-linear-gradient(90deg,transparent_0_22px,var(--pan-rim)_22px_28px)]",
  bowl: "w-64 h-64 rounded-full bg-bowl border-[14px] border-bowl-rim shadow-xl",
  tray: "w-72 h-52 rounded-2xl bg-steel border-8 border-steel-dark",
  plate: "w-64 h-64 rounded-full bg-paper border-[14px] border-plate-rim shadow-xl",
  fryer: "w-72 h-56 rounded-2xl bg-oil border-[14px] border-steel-dark shadow-xl",
  oven: "w-72 h-56 rounded-3xl bg-oven border-[14px] border-steel-dark shadow-xl",
};
export function VesselBox({ vessel, children, active, heat }: { vessel: Vessel; children?: ReactNode; active?: boolean; heat?: number }) {
  return (
    <div className="relative flex items-center justify-center">
      {(vessel === "pan" || vessel === "pot" || vessel === "grill") && (
        <div className="absolute -inset-6 rounded-full bg-stove-ring transition-shadow" style={{ boxShadow: active ? `0 0 ${20 + (heat ?? 0) / 2}px var(--flame)` : "none" }} />
      )}
      {vessel === "pan" && <div className="absolute left-[85%] top-1/2 h-6 w-28 -translate-y-1/2 rounded-full bg-pan-rim" />}
      <div className={`relative flex flex-wrap items-center justify-center overflow-hidden ${styles[vessel]}`}>
        {vessel === "oven" && <div className="absolute inset-3 rounded-xl" style={{ background: active ? "var(--oven-glow)" : "transparent", transition: "background .3s" }} />}
        {vessel === "sink" && <div className="absolute inset-0 bg-water opacity-60" />}
        <div className="relative flex flex-wrap items-center justify-center gap-1 p-4">{children}</div>
      </div>
    </div>
  );
}
