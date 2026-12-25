import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { STEP_ICON, type Step, type Layer } from "./recipes";
import { Item } from "./Food";
import { Button } from "@/components/ui/button";
import { sfx, sfx2, startSizzle, stopSizzle } from "./audio";
import { haptic } from "./haptics";

const MotionButton = motion.create(Button);

type P<K extends Step["kind"]> = { step: Extract<Step, { kind: K }>; onDone: () => void };
const W = 340, H = 420;
type Pt = { x: number; y: number };
const rel = (e: { clientX: number; clientY: number }, ref: RefObject<HTMLDivElement | null>): Pt => {
  const r = ref.current?.getBoundingClientRect(); const scale = r ? r.width / W : 1; return { x: (e.clientX - (r?.left ?? 0)) / scale, y: (e.clientY - (r?.top ?? 0)) / scale };
};
const inStage = (x: number, y: number, ref: RefObject<HTMLDivElement | null>) => {
  const r = ref.current?.getBoundingClientRect(); return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
};
const rnd = (seed: number) => { const x = Math.sin(seed * 999) * 10000; return x - Math.floor(x); };
const mix = (from: string, to: string, p: number) => `color-mix(in oklab, ${to} ${Math.round(p * 100)}%, ${from})`;

function useDoneOnce(cond: boolean, onDone: () => void, delay = 700) {
  const callback = useRef(onDone); const fired = useRef(false);
  useEffect(() => { callback.current = onDone; }, [onDone]);
  useEffect(() => { if (!cond || fired.current) return; const t = setTimeout(() => { fired.current = true; sfx.step(); callback.current(); }, delay); return () => clearTimeout(t); }, [cond, delay]);
}

function Stage({ stageRef, children, className = "", ...h }: { stageRef: RefObject<HTMLDivElement | null>; children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  const host = useRef<HTMLDivElement>(null); const [scale, setScale] = useState(1);
  useEffect(() => { const el = host.current; if (!el) return; const observer = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / W, el.clientHeight / H))); observer.observe(el); return () => observer.disconnect(); }, []);
  return <div ref={host} className="relative flex h-full min-h-0 w-full flex-1 items-center justify-center"><div data-stage ref={stageRef} {...h} className={`relative touch-none select-none ${className}`} style={{ position: "absolute", width: W, height: H, transform: `scale(${scale})`, transformOrigin: "center" }}>{children}</div></div>;
}
function Board({ className = "" }: { className?: string }) {
  return <div className={`absolute inset-x-2 top-16 bottom-16 rounded-[2rem] bg-wood shadow-[inset_0_-12px_0_var(--wood-dark),0_10px_20px_-8px_var(--ink)] ${className}`}>
    <div className="absolute inset-4 rounded-[1.5rem] opacity-30 [background-image:repeating-linear-gradient(8deg,transparent_0_18px,var(--wood-dark)_18px_20px)]" /></div>;
}
function Bar({ p, label }: { p: number; label?: string }) {
  return <div className="absolute bottom-1 left-1/2 w-60 -translate-x-1/2">
    {label && <p className="mb-1 text-center text-xs font-extrabold text-muted-foreground">{label}</p>}
    <div className="h-4 overflow-hidden rounded-full border-2 border-card bg-muted shadow-inner">
      <motion.div className="h-full rounded-full bg-success [background-image:repeating-linear-gradient(-45deg,transparent_0_8px,color-mix(in_oklab,var(--card)_35%,transparent)_8px_16px)]" animate={{ width: `${Math.min(1, p) * 100}%` }} transition={{ type: "spring", damping: 25 }} />
    </div></div>;
}
function Hint({ show, children, anim, x = W / 2, y = H / 2 }: { show: boolean; children?: ReactNode; anim: Record<string, number[]>; x?: number; y?: number }) {
  return <AnimatePresence>{show && <motion.div initial={{ opacity: 0 }} exit={{ opacity: 0 }} className="pointer-events-none absolute z-30" style={{ left: x - 24, top: y - 24 }}>
    <motion.div animate={{ opacity: 1, ...anim }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} className="text-5xl drop-shadow-lg">{children ?? <Item v="👆" />}</motion.div></motion.div>}</AnimatePresence>;
}
function DragChip({ children, onDrop, pulse, tag, className = "" }: { tag?: number; children: ReactNode; onDrop: (x: number, y: number) => boolean | void; pulse?: boolean; className?: string }) {
  return <motion.div data-drag-chip data-item-index={tag} drag dragSnapToOrigin dragMomentum={false} dragElastic={1} whileDrag={{ scale: 1.3, zIndex: 60, rotate: -8 }} whileTap={{ scale: 1.15 }}
    onDragStart={() => sfx.tap()}
    onDragEnd={(_, info) => { onDrop(info.point.x - window.scrollX, info.point.y - window.scrollY); }}
    animate={pulse ? { boxShadow: ["0 0 0 0 var(--primary)", "0 0 0 8px transparent"] } : {}} transition={pulse ? { repeat: Infinity, duration: 1.1 } : {}}
    className={`relative z-20 flex h-16 w-16 cursor-grab touch-none items-center justify-center rounded-2xl bg-card text-4xl shadow-[0_4px_0_var(--border)] ${className}`}>{children}</motion.div>;
}
function Shelf({ children }: { children: ReactNode }) {
  return <div className="absolute inset-x-0 bottom-0 z-20 flex min-h-[84px] flex-wrap items-center justify-center gap-2 rounded-3xl bg-secondary/90 p-2 shadow-inner">{children}</div>;
}
function TopVessel({ kind, fill, children, size = 270, y = 20, glow }: { kind: "bowl" | "pan" | "pot" | "fryer" | "grill"; fill?: string | undefined; children?: ReactNode; size?: number; y?: number; glow?: boolean }) {
  const rim = kind === "bowl" ? "var(--bowl-rim)" : kind === "pan" || kind === "grill" ? "var(--pan-rim)" : "var(--steel-dark)";
  const base = fill ?? (kind === "bowl" ? "var(--bowl)" : kind === "pan" || kind === "grill" ? "var(--pan)" : kind === "fryer" ? "var(--f-oil)" : "var(--steel)");
  const square = kind === "fryer" || kind === "grill";
  return <div className="absolute left-1/2 -translate-x-1/2" style={{ top: y, width: size, height: size }}>
    {kind !== "bowl" && <motion.div className="absolute -inset-5 rounded-full bg-stove-ring" style={{ borderRadius: square ? 28 : "50%" }} animate={glow ? { boxShadow: ["0 0 18px var(--flame)", "0 0 34px var(--flame)"] } : { boxShadow: "0 0 0 transparent" }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.8 }} />}
    {kind === "pan" && <div className="absolute left-[92%] top-1/2 h-7 w-24 -translate-y-1/2 rounded-full bg-pan-rim" />}
    {(kind === "pot" || kind === "fryer") && <><div className="absolute -left-6 top-1/2 h-12 w-8 -translate-y-1/2 rounded-l-xl bg-steel-dark" /><div className="absolute -right-6 top-1/2 h-12 w-8 -translate-y-1/2 rounded-r-xl bg-steel-dark" /></>}
    <div className="absolute inset-0 overflow-hidden shadow-xl" style={{ borderRadius: square ? 24 : "50%", border: `14px solid ${rim}`, background: base, transition: "background .4s" }}>
      {kind === "grill" && <div className="absolute inset-0 opacity-70 [background-image:repeating-linear-gradient(90deg,transparent_0_22px,var(--pan-rim)_22px_30px)]" />}
      {children}
    </div></div>;
}
function Bubbles({ n = 8, color = "var(--card)", area = 200, top = 40 }: { n?: number; color?: string; area?: number; top?: number }) {
  return <>{Array.from({ length: n }).map((_, i) => <motion.span key={i} className="pointer-events-none absolute rounded-full border-2"
    style={{ borderColor: color, width: 8 + (i % 3) * 5, height: 8 + (i % 3) * 5, left: W / 2 - area / 2 + rnd(i) * area, top: top + rnd(i + 7) * area }}
    animate={{ scale: [0, 1, 1.2], opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 1 + rnd(i + 3), delay: rnd(i + 5) }} />)}</>;
}
function Steam({ on }: { on: boolean }) {
  return <AnimatePresence>{on && [0, 1, 2].map((i) => <motion.span key={i} aria-hidden="true" exit={{ opacity: 0 }} className="pointer-events-none absolute z-30 h-12 w-3 rounded-full bg-card/70 blur-[2px]" style={{ left: 118 + i * 48, top: 45 }}
    animate={{ y: [35, -35], x: [0, i % 2 ? 10 : -10, 0], opacity: [0, 0.75, 0], scale: [0.65, 1.25] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.65, ease: "easeOut" }} />)}</AnimatePresence>;
}
function Burst({ k, x, y, color = "var(--card)" }: { k: number; x: number; y: number; color?: string | undefined }) {
  return <>{k > 0 && Array.from({ length: 6 }).map((_, i) => <motion.span key={`${k}-${i}`} className="pointer-events-none absolute z-30 h-2.5 w-2.5 rounded-full" style={{ left: x, top: y, background: color }}
    initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(i) * 50, y: Math.sin(i * 2) * 40 - 10, opacity: 0, scale: 0.4 }} transition={{ duration: 0.5 }} />)}</>;
}
function CutSparkles({ k, x, y }: { k: number; x: number; y: number }) {
  return <>{k > 0 && Array.from({ length: 4 }).map((_, i) => <motion.span key={`cut-${k}-${i}`} aria-hidden="true" className="pointer-events-none absolute z-40 text-xl"
    style={{ left: x, top: y }} initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
    animate={{ x: (i - 1.5) * 25, y: -25 - (i % 2) * 25, opacity: [0, 1, 0], scale: [0.3, 1, 0.5], rotate: i * 70 }}
    transition={{ duration: 0.65, delay: i * 0.04 }}>✨</motion.span>)}</>;
}

/* ---------- WASH ---------- */
function Wash({ step, onDone }: P<"wash">) {
  const ref = useRef<HTMLDivElement>(null); const [d, setD] = useState(0); const [pt, setPt] = useState<Pt | null>(null); const last = useRef<Pt | null>(null);
  const p = Math.min(1, d / 1800); useDoneOnce(p >= 1, onDone);
  return <Stage stageRef={ref} onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); last.current = rel(e, ref); setPt(last.current); }}
    onPointerMove={(e) => { if (!last.current || p >= 1) return; const q = rel(e, ref); setPt(q); const dd = Math.hypot(q.x - last.current.x, q.y - last.current.y); setD((v) => v + dd); last.current = q; if (Math.random() < 0.06) sfx.swish(); }}
    onPointerUp={() => { last.current = null; setPt(null); }}>
    <div className="absolute inset-x-3 top-14 bottom-14 rounded-[2.5rem] border-[16px] border-steel-dark bg-steel shadow-inner"><div className="absolute inset-0 rounded-[1.5rem] bg-water opacity-50" /></div>
    <div className="absolute left-1/2 top-0 h-16 w-10 -translate-x-1/2 rounded-b-xl bg-steel-dark" />
    <motion.div className="absolute left-1/2 top-14 w-3 -translate-x-1/2 rounded-full bg-water opacity-80" style={{ height: 150 }} animate={{ scaleX: [1, 1.4, 1] }} transition={{ repeat: Infinity, duration: 0.3 }} />
    <div className="absolute inset-x-0 top-36 flex justify-center gap-4">
      {step.items.map((it, i) => <motion.div key={i} className="relative text-7xl" animate={pt ? { rotate: [-6, 6, -6], y: [0, -3, 0] } : {}} transition={{ repeat: Infinity, duration: 0.35 }}>
        <Item v={it} />{[0, 1, 2, 3].map((k) => <span key={k} className="absolute h-3 w-3 rounded-full bg-wood-dark" style={{ left: 10 + rnd(i * 5 + k) * 50, top: 15 + rnd(i * 3 + k) * 45, opacity: 1 - p * 1.3 }} />)}
      </motion.div>)}
    </div>
    {Array.from({ length: Math.floor(p * 16) }).map((_, i) => <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="pointer-events-none absolute text-2xl" style={{ left: 40 + rnd(i) * 250, top: 100 + rnd(i + 9) * 200 }}><Item v="🫧" /></motion.span>)}
    {pt && <span className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 text-6xl" style={{ left: pt.x, top: pt.y }}><Item v="🧽" /></span>}
    <Hint show={d === 0} anim={{ x: [-60, 60, -60], y: [0, 20, 0] }} y={220} />
    <Bar p={p} label="Trljaj sunđerom" />
  </Stage>;
}

/* ---------- CUT ---------- */
function Cut({ step, onDone }: P<"cut">) {
  const ref = useRef<HTMLDivElement>(null);
  const items = step.items.length ? step.items : ["dough"];
  const [idx, setIdx] = useState(0); const [k, setK] = useState(0); const [pile, setPile] = useState<string[]>([]);
  const [pt, setPt] = useState<Pt | null>(null); const [flash, setFlash] = useState<{ x: number; n: number } | null>(null);
  const start = useRef<Pt | null>(null); const busy = useRef(false);
  const finished = idx >= items.length; useDoneOnce(finished, onDone, 500);
  const item = items[Math.min(idx, items.length - 1)] ?? "dough";
  const doCut = (x: number) => {
    if (busy.current || finished) return; sfx2.slice(); haptic("cut"); const n = k + 1; setK(n); setFlash({ x, n });
    if (n >= step.cuts) { busy.current = true; setTimeout(() => { setPile((p) => [...p, item]); setK(0); setIdx((i) => i + 1); busy.current = false; }, 700); }
  };
  const strips = step.pattern ? 1 : k + 1; const IW = 200; const pat = step.pattern;
  const visual = (item === "dough"
    ? <div className={`${pat === "grid" ? "rounded-2xl" : "rounded-full"} shadow-[inset_0_-8px_0_color-mix(in_oklab,var(--ink)_15%,transparent)]`} style={{ width: IW, height: IW, background: step.dough }} />
    : <div className="flex items-center justify-center text-[150px] leading-none" style={{ width: IW, height: IW }}><Item v={item} /></div>);
  return <Stage stageRef={ref}
    onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); start.current = rel(e, ref); setPt(start.current); }}
    onPointerMove={(e) => { const q = rel(e, ref); setPt(q); const s = start.current; if (!s) return;
      if (pat ? Math.hypot(q.x - s.x, q.y - s.y) > 110 : Math.abs(q.y - s.y) > 100 && q.x > 70 && q.x < 270) { doCut(q.x); start.current = q; } }}
    onPointerUp={() => { start.current = null; setPt(null); }}>
    <Board />
    <div className="absolute bottom-20 left-6 flex max-w-[290px] flex-wrap gap-0.5">
      {pile.map((it, i) => <motion.div key={i} initial={{ x: 120, y: -120, scale: 1.5 }} animate={{ x: 0, y: 0, scale: 1 }} className="flex">
        {Array.from({ length: 4 }).map((_, j) => it === "dough"
          ? <span key={j} className={`h-6 w-6 ${step.pattern === "grid" ? "rounded-md" : ""}`} style={{ background: step.dough, clipPath: step.pattern === "grid" ? undefined : "polygon(50% 0, 100% 100%, 0 100%)", transform: `rotate(${j * 25}deg)` }} />
          : <span key={j} className="text-xl" style={{ transform: `rotate(${j * 50}deg) scale(${0.7 + (j % 2) * 0.2})` }}><Item v={it} /></span>)}
      </motion.div>)}
    </div>
    {!finished && <motion.div key={idx} initial={{ x: 300, rotate: 30 }} animate={{ x: 0, rotate: 0 }} transition={{ type: "spring", damping: 14 }}
      className="absolute" style={{ left: W / 2 - IW / 2, top: 100, width: IW, height: IW }}>
      {Array.from({ length: strips }).map((_, i) => {
        const l = (i / strips) * 100, r = 100 - ((i + 1) / strips) * 100;
        return <motion.div key={`${strips}-${i}`} className="absolute inset-0" style={{ clipPath: `inset(0 ${r}% 0 ${l}%)` }}
          initial={{ x: (i - (strips - 1) / 2) * 4 }} animate={{ x: (i - (strips - 1) / 2) * 9, rotate: strips > 1 ? (i % 2 ? 3 : -3) : 0, y: strips > 1 ? (i % 2 ? 4 : -2) : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 14 }}>{visual}</motion.div>;
      })}
      {pat && <svg className="pointer-events-none absolute inset-0" viewBox="0 0 200 200">{Array.from({ length: k }).map((_, j) => {
        const d = pat === "wedge" ? (() => { const a = (j * Math.PI) / step.cuts; const dx = Math.cos(a) * 98, dy = Math.sin(a) * 98; return `M${100 - dx} ${100 - dy} L${100 + dx} ${100 + dy}`; })()
          : (() => { const half = Math.ceil(step.cuts / 2); const v = j < half; const n = v ? half : step.cuts - half; const p = (((v ? j : j - half) + 1) / (n + 1)) * 200; return v ? `M${p} 4 V196` : `M4 ${p} H196`; })();
        return <motion.path key={j} d={d} stroke="var(--ink)" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.2 }} />; })}</svg>}
    </motion.div>}
    {flash && <motion.div key={flash.n + "-" + idx} className="pointer-events-none absolute z-20 w-1 rounded-full bg-card" style={{ left: flash.x, top: 90, height: 220 }} initial={{ opacity: 1, scaleY: 0 }} animate={{ opacity: 0, scaleY: 1 }} transition={{ duration: 0.35 }} />}
    {flash && <Burst k={flash.n + idx * 20} x={flash.x} y={200} color={item === "dough" ? step.dough : "var(--f-tomato)"} />}
    {flash && <CutSparkles k={flash.n + idx * 20} x={flash.x} y={185} />}
    <motion.div className="pointer-events-none absolute z-30 text-7xl" animate={pt ? { left: pt.x - 20, top: pt.y - 70, rotate: -100 } : { left: 260, top: 40, rotate: -60 }} transition={{ type: "spring", stiffness: 600, damping: 30 }}>🔪</motion.div>
    <Hint show={k === 0 && idx === 0 && !pt} anim={{ y: [-70, 70], opacity: [1, 1, 0] }} y={200} />
    <Bar p={(idx + k / step.cuts) / items.length} label={finished ? "Iseckano!" : `Prevuci nožem odozgo nadole · ${step.cuts - k}`} />
  </Stage>;
}

/* ---------- STIR ---------- */
function Stir({ step, onDone }: P<"stir">) {
  const ref = useRef<HTMLDivElement>(null); const [acc, setAcc] = useState(0); const [pt, setPt] = useState<Pt | null>(null); const lastA = useRef<number | null>(null);
  const C = { x: W / 2, y: 170 }; const need = step.rounds * Math.PI * 2; const p = Math.min(1, acc / need); useDoneOnce(p >= 1, onDone);
  const hot = step.vessel !== "bowl";
  useEffect(() => { if (hot) startSizzle(step.vessel === "pot" ? "boil" : "fry"); return () => stopSizzle(); }, [hot, step.vessel]);
  return <Stage stageRef={ref}
    onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); const q = rel(e, ref); setPt(q); lastA.current = Math.atan2(q.y - C.y, q.x - C.x); }}
    onPointerMove={(e) => { if (lastA.current === null || p >= 1) return; const q = rel(e, ref); setPt(q); const a = Math.atan2(q.y - C.y, q.x - C.x);
      let da = a - lastA.current; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; lastA.current = a;
      if (Math.hypot(q.x - C.x, q.y - C.y) > 25) setAcc((v) => v + Math.abs(da)); if (Math.random() < 0.05) sfx.swish(); }}
    onPointerUp={() => { lastA.current = null; setPt(null); }}>
    <TopVessel kind={step.vessel} fill={mix(step.from, step.to, p)} glow={hot} y={35}>
      <motion.div className="absolute inset-0" style={{ background: `conic-gradient(from 0deg, transparent, color-mix(in oklab, var(--card) 30%, transparent), transparent 40%)`, opacity: 0.2 + p * 0.3 }} animate={{ rotate: acc * 57 }} transition={{ type: "spring", damping: 30 }} />
      {step.items.map((it, i) => { const ang = (i / step.items.length) * Math.PI * 2 + acc * 0.7; const rr = (50 + (i % 2) * 30) * (1 - p * 0.5);
        return <span key={i} className="absolute text-5xl" style={{ left: "50%", top: "50%", transform: `translate(-50%,-50%) translate(${Math.cos(ang) * rr}px, ${Math.sin(ang) * rr}px) rotate(${ang}rad) scale(${1 - p * 0.55})`, opacity: 1 - p * 0.75 }}><Item v={it} /></span>; })}
    </TopVessel>
    {hot && <Bubbles n={6} area={160} top={90} />}<Steam on={hot && p > 0.3} />
    {pt && <span className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full text-6xl" style={{ left: pt.x, top: pt.y + 20, transform: `rotate(${acc * 30}deg)` }}><Item v={step.tool ?? "🥄"} /></span>}
    <Hint show={acc === 0} anim={{ x: [70, 0, -70, 0, 70], y: [0, 60, 0, -60, 0] }} x={W / 2} y={170} />
    <Bar p={p} label={`Meša se u krug · ${Math.min(step.rounds, Math.floor(acc / (Math.PI * 2)))}/${step.rounds} krugova`} />
  </Stage>;
}

/* ---------- POUR ---------- */
function PourContainer({ source }: { source: string }) {
  if (source !== "💧" && source !== "🥛") return <Item v={source} />;
  const water = source === "💧";
  return <svg role="img" aria-label={water ? "Flaša vode" : "Flaša mleka"} viewBox="0 0 64 64" width="1em" height="1em" className="inline-block align-middle">
    <rect x="25" y="3" width="14" height="8" rx="3" fill={water ? "var(--water)" : "var(--bowl-rim)"} />
    <path d="M27 11h10v8l10 11v25q0 5-5 5H22q-5 0-5-5V30l10-11Z" fill="var(--paper)" stroke={water ? "var(--water)" : "var(--steel-dark)"} strokeWidth="2" />
    <path d="M19 34h26v21q0 3-3 3H22q-3 0-3-3Z" fill={water ? "var(--f-water)" : "var(--f-milk)"} opacity={water ? ".65" : "1"} />
    <rect x="20" y="35" width="24" height="13" rx="4" fill={water ? "var(--paper)" : "var(--water)"} opacity=".9" />
    <path d={water ? "M32 37c-4 5-4 8 0 8s4-3 0-8Z" : "M26 41q6-7 12 0-6 7-12 0Z"} fill={water ? "var(--water)" : "var(--paper)"} />
    <path d="M22 27v24" stroke="var(--paper)" strokeWidth="3" strokeLinecap="round" opacity=".65" />
  </svg>;
}
function Pour({ step, onDone }: P<"pour">) {
  const ref = useRef<HTMLDivElement>(null); const [lvl, setLvl] = useState(0); const [hold, setHold] = useState(false); const [ok, setOk] = useState(false);
  const lo = 55, hi = 80; useDoneOnce(ok, onDone);
  useEffect(() => { if (!hold || ok) { stopSizzle(); return; } startSizzle("pour"); let t: ReturnType<typeof setInterval> | undefined;
    const delay = setTimeout(() => { t = setInterval(() => setLvl((v) => { const n = Math.min(hi, v + 0.5); if (n >= hi) { setOk(true); setHold(false); } return n; }), 16); }, 280);
    return () => { clearTimeout(delay); if (t) clearInterval(t); stopSizzle(); }; }, [hold, ok]);
  const dims = step.vessel === "mug" ? { w: 170, h: 150, r: "0 0 36px 36px" } : step.vessel === "pan" ? { w: 260, h: 70, r: "0 0 60px 60px" } : step.vessel === "pot" ? { w: 200, h: 170, r: "0 0 26px 26px" } : { w: 250, h: 130, r: "0 0 130px 130px" };
  const surfaceY = H - 60 - (dims.h * lvl) / 100;
  // Matches the tilted container's neck, so the stream starts at its opening rather than mid-air.
  const spout = step.source === "🫙" ? { x: 131, y: 50 } : { x: 125, y: 53 };
  return <Stage stageRef={ref}>
    {step.vessel === "mug" && <div className="absolute bottom-24 right-8 h-20 w-16 rounded-r-full border-[10px] border-bowl-rim" />}
    <div className="absolute bottom-14 left-1/2 -translate-x-1/2 overflow-hidden border-[10px] border-t-0 border-steel-dark bg-card/70" style={{ width: dims.w, height: dims.h, borderRadius: dims.r }}>
      <div className="absolute inset-x-0 bottom-0" style={{ background: step.liquid, height: `${lvl}%`, transition: "height 120ms linear" }}>
        <motion.div className="absolute -top-1 inset-x-0 h-2 rounded-full bg-card/50" animate={hold ? { scaleX: [0.92, 1, 0.92], y: [0, -1, 0] } : { scaleX: 1 }} transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }} />
      </div>
    </div>
    {step.vessel === "pan" && <div className="absolute bottom-[110px] right-0 h-5 w-14 rounded-full bg-pan-rim" />}
    <AnimatePresence>{hold && <motion.div data-pour-stream key="stream" initial={{ scaleY: 0, opacity: 0.6 }} animate={{ scaleY: 1, opacity: 1 }} exit={{ scaleY: 0, opacity: 0, originY: 1 }} transition={{ delay: 0.25, duration: 0.25, ease: "easeOut" }}
      className="absolute origin-top rounded-b-full" style={{ left: spout.x - 4, top: spout.y, width: 8, height: Math.max(10, surfaceY - spout.y), background: `linear-gradient(90deg, ${step.liquid}, color-mix(in oklab, ${step.liquid} 70%, var(--paper)), ${step.liquid})` }} />}</AnimatePresence>
    {hold && [0, 1, 2].map((k) => <motion.span key={k} className="pointer-events-none absolute h-3 w-8 rounded-full border-2" style={{ left: spout.x - 16, top: surfaceY - 6, borderColor: step.liquid }} animate={{ scale: [0.4, 1.8], opacity: [0.9, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: 0.3 + k * 0.3, ease: "easeOut" }} />)}
    <motion.div role="button" tabIndex={0} aria-label="Sipaj" data-pour-source={step.source} className="absolute z-20 cursor-pointer touch-none select-none bg-transparent p-0 text-[96px] leading-none" style={{ left: 156, top: 30, originX: 0.15, originY: 0.25 }}
      animate={{ rotate: hold ? -118 : 0, x: hold ? -14 : 0, y: hold ? 20 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 16 }}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); if (!ok) setHold(true); }} onPointerUp={() => { setHold(false); if (lvl >= lo) setOk(true); }} onPointerCancel={() => setHold(false)}
      onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat && !ok) { e.preventDefault(); setHold(true); } }}
      onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") { setHold(false); if (lvl >= lo) setOk(true); } }}><PourContainer source={step.source} /></motion.div>
    <Hint show={lvl === 0 && !hold} anim={{ scale: [1, 0.8, 1] }} x={210} y={100} />
    <p className="absolute inset-x-0 bottom-1 text-center text-xs font-extrabold text-muted-foreground">{ok ? "Taman koliko treba!" : lvl === 0 ? "Drži flašicu da sipaš" : lvl < lo ? "Još malo…" : "Dovoljno je, pusti!"}</p>
  </Stage>;
}

/* ---------- ROLL ---------- */
function Roll({ step, onDone }: P<"roll">) {
  const ref = useRef<HTMLDivElement>(null); const [w, setW] = useState(110); const [h, setH] = useState(100); const [pt, setPt] = useState<Pt | null>(null); const [horiz, setHoriz] = useState(true); const last = useRef<Pt | null>(null); const travel = useRef(0);
  const tw = step.shape === "rect" ? 290 : 250, th = step.shape === "rect" ? 220 : 250; const doneW = w >= tw, doneH = h >= th; useDoneOnce(doneW && doneH, onDone);
  return <Stage stageRef={ref} onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); last.current = rel(e, ref); travel.current = 0; setPt(last.current); }}
    onPointerMove={(e) => { const l = last.current; if (!l) return; const q = rel(e, ref); setPt(q); const dx = Math.abs(q.x - l.x), dy = Math.abs(q.y - l.y); last.current = q;
      travel.current += dx + dy; if (travel.current >= 80) { haptic("roll"); travel.current = 0; }
      if (dx > dy) { setHoriz(true); setW((v) => Math.min(tw, v + dx * 0.12)); } else { setHoriz(false); setH((v) => Math.min(th, v + dy * 0.12)); } if (Math.random() < 0.05) sfx.swish(); }}
    onPointerUp={() => { last.current = null; setPt(null); }}>
    <Board />
    {[0, 1, 2, 3, 4].map((i) => <span key={i} className="absolute h-2 w-2 rounded-full bg-f-flour opacity-80" style={{ left: 50 + rnd(i) * 240, top: 90 + rnd(i + 4) * 230 }} />)}
    <motion.div className="absolute left-1/2 top-[205px] -translate-x-1/2 -translate-y-1/2 shadow-[inset_0_-6px_0_color-mix(in_oklab,var(--ink)_12%,transparent),0_6px_10px_-6px_var(--ink)]"
      animate={{ width: w, height: h, borderRadius: step.shape === "rect" ? 22 : "50%" }} transition={{ type: "spring", damping: 20 }}
      style={{ background: mix(step.dough, "var(--card)", Math.min(0.25, ((w - 110) / tw + (h - 100) / th) * 0.12)) }} />
    <motion.div className="pointer-events-none absolute z-30 h-10 w-52 rounded-full bg-wood-dark shadow-lg [background-image:linear-gradient(90deg,var(--wood-dark)_0_14%,var(--wood)_14%_86%,var(--wood-dark)_86%)]"
      animate={pt ? { left: pt.x - 104, top: pt.y - 20, rotate: horiz ? 90 : 0 } : { left: W / 2 - 104, top: 330, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
    <div className="absolute inset-x-0 top-2 flex justify-center gap-3 text-sm font-extrabold">
      <span className={`rounded-full px-3 py-1 ${doneW ? "bg-success text-primary-foreground" : "bg-card"}`}>levo-desno {doneW && "✓"}</span>
      <span className={`rounded-full px-3 py-1 ${doneH ? "bg-success text-primary-foreground" : "bg-card"}`}>gore-dole {doneH && "✓"}</span>
    </div>
    <Hint show={w === 110 && h === 100} anim={{ x: [-80, 80, -80] }} y={210} />
    <Bar p={((w - 110) / (tw - 110) + (h - 100) / (th - 100)) / 2} label="Valjaj oklagijom" />
  </Stage>;
}

/* ---------- KNEAD ---------- */
function Knead({ step, onDone }: P<"knead">) {
  const ref = useRef<HTMLDivElement>(null); const [n, setN] = useState(0); const [hit, setHit] = useState<Pt | null>(null);
  const p = n / step.presses; useDoneOnce(n >= step.presses, onDone);
  const shapes = ["42% 58% 63% 37% / 41% 44% 56% 59%", "55% 45% 40% 60% / 60% 50% 50% 40%", "48% 52% 55% 45% / 50% 48% 52% 50%", "50%"];
  return <Stage stageRef={ref} onPointerDown={(e) => { if (n >= step.presses) return; sfx2.thud(); setHit(rel(e, ref)); setN((v) => v + 1); }}>
    <Board />
    <motion.div key={n} className="absolute left-1/2 top-[210px] h-44 w-48 -translate-x-1/2 -translate-y-1/2 shadow-[inset_0_-10px_0_color-mix(in_oklab,var(--ink)_15%,transparent)]"
      initial={{ scaleY: 0.65, scaleX: 1.25 }} animate={{ scaleY: 1, scaleX: 1 }} transition={{ type: "spring", stiffness: 300, damping: 8 }}
      style={{ background: step.dough, borderRadius: shapes[Math.min(3, Math.floor(p * 4))] }}>
      {p < 0.7 && [0, 1, 2].map((i) => <span key={i} className="absolute h-4 w-6 rounded-full bg-f-flour opacity-70" style={{ left: 30 + i * 45, top: 40 + (i % 2) * 50 }} />)}
    </motion.div>
    {hit && <motion.span key={"h" + n} className="pointer-events-none absolute z-30 text-6xl" style={{ left: hit.x - 30, top: hit.y - 40 }} initial={{ y: -40, scale: 1.2 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.12 }}><Item v="✋" /></motion.span>}
    {hit && <Burst k={n} x={hit.x} y={hit.y + 20} color="var(--f-flour)" />}
    <Hint show={n === 0} anim={{ scale: [1, 0.75, 1] }} y={210} />
    <Bar p={p} label={`Pritiskaj testo · ${step.presses - n}`} />
  </Stage>;
}

/* ---------- SEASON ---------- */
function Season({ step, onDone }: P<"season">) {
  const ref = useRef<HTMLDivElement>(null); const [pt, setPt] = useState<Pt | null>(null); const [n, setN] = useState(0); const [tilt, setTilt] = useState(0);
  const [grains, setGrains] = useState<{ id: number; x0: number; y0: number; x: number; y: number }[]>([]);
  const dir = useRef(0); const ext = useRef(0); const id = useRef(0); useDoneOnce(n >= step.count, onDone);
  const shake = (q: Pt) => { sfx2.shake(); setTilt((t) => -t || 20); setN((v) => v + 1);
    setGrains((g) => [...g, ...Array.from({ length: 4 }).map(() => { const i = id.current++; return { id: i, x0: q.x, y0: q.y + 40, x: Math.max(50, Math.min(290, q.x + (rnd(i) - 0.5) * 90)), y: 220 + rnd(i + 3) * 110 }; })].slice(-140)); };
  return <Stage stageRef={ref} onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); const q = rel(e, ref); setPt(q); ext.current = q.y; }}
    onPointerMove={(e) => { if (!pt || n >= step.count) return; const q = rel(e, ref); const delta = q.y - ext.current; setPt(q);
      if (Math.abs(delta) >= 20) { const d = Math.sign(delta); if (d !== dir.current) shake(q); dir.current = d; ext.current = q.y; } }}
    onPointerUp={() => setPt(null)}>
    <div className="absolute inset-x-4 top-[190px] bottom-14 rounded-[2rem] bg-wood shadow-[inset_0_-10px_0_var(--wood-dark)]" />
    {step.base.length === 0 && <div className="absolute left-1/2 top-[195px] h-40 w-64 -translate-x-1/2 rounded-b-[8rem] border-[12px] border-t-0 border-bowl-rim bg-bowl" />}
    <div className="absolute inset-x-0 top-[225px] flex justify-center gap-2 text-7xl">{step.base.map((b, i) => <span key={i}><Item v={b} /></span>)}</div>
    {grains.map((g) => <motion.span key={g.id} className="pointer-events-none absolute h-1.5 w-1.5 rounded-full shadow-sm" style={{ background: step.grain, boxShadow: "0 0 0 1px color-mix(in oklab, var(--ink) 25%, transparent)" }}
      initial={{ left: g.x0, top: g.y0 }} animate={{ left: g.x, top: g.y }} transition={{ duration: 0.4, ease: "easeIn" }} />)}
    <motion.div className="pointer-events-none absolute z-30 text-7xl" animate={pt ? { left: pt.x - 36, top: pt.y - 50, rotate: 180 + tilt } : { left: W / 2 - 36, top: 60, rotate: 0 }} transition={{ type: "spring", stiffness: 700, damping: 25 }}><Item v={step.shaker} /></motion.div>
    <Hint show={n === 0 && !pt} anim={{ y: [-30, 30, -30] }} x={W / 2 + 60} y={100} />
    <Bar p={n / step.count} label="Uhvati i protresi gore-dole" />
  </Stage>;
}

/* ---------- ADD ---------- */
function Add({ step, onDone }: P<"add">) {
  const ref = useRef<HTMLDivElement>(null); const [placed, setPlaced] = useState<{ i: number; x: number; y: number }[]>([]); const [splash, setSplash] = useState({ k: 0, x: 0, y: 0 });
  useDoneOnce(placed.length === step.items.length, onDone, 900);
  const C = { x: W / 2, y: 160 };
  const drop = (i: number, cx: number, cy: number) => { const q = rel({ clientX: cx, clientY: cy }, ref); const dx = q.x - C.x, dy = q.y - C.y, d = Math.hypot(dx, dy);
    if (d > 160) return false; const k = d > 85 ? 85 / d : 1; const pos = { x: dx * k, y: dy * k }; sfx2.splat(); setSplash({ k: splash.k + 1, x: C.x + pos.x, y: C.y + pos.y }); setPlaced((p) => p.some((entry) => entry.i === i) ? p : [...p, { i, ...pos }]); return true; };
  return <Stage stageRef={ref}>
    <TopVessel kind={step.vessel} fill={step.fill} y={25} glow={step.vessel !== "bowl"}>
      {placed.map((p) => <motion.span key={p.i} className="absolute text-5xl" style={{ left: "50%", top: "50%" }} initial={{ x: p.x - 24, y: p.y - 120, scale: 1.6 }}
        animate={{ x: p.x - 24, y: p.y - 28, scale: 1, rotate: step.vessel === "bowl" ? 0 : [0, 4, -4, 0] }} transition={{ y: { type: "spring", damping: 9 }, rotate: { repeat: Infinity, duration: 0.6 } }}><Item v={step.items[p.i] ?? ""} /></motion.span>)}
    </TopVessel>
    <Burst k={splash.k} x={splash.x} y={splash.y} color={step.fill ?? "var(--card)"} />
    <Shelf>{step.items.map((it, i) => placed.some((p) => p.i === i) ? <div key={i} className="h-16 w-16 rounded-2xl border-2 border-dashed border-border" /> :
      <DragChip key={i} tag={i} pulse={placed.length === 0 && i === 0} onDrop={(x, y) => drop(i, x, y)}><Item v={it} /></DragChip>)}</Shelf>
    <Hint show={placed.length === 0} anim={{ y: [0, -200], opacity: [1, 1, 0] }} x={W / 2} y={360} />
  </Stage>;
}

/* ---------- FRY ---------- */
type Piece = { i: number; x: number; y: number; a: number; b: number; side: 0 | 1 };
function Fry({ step, onDone }: P<"fry">) {
  const ref = useRef<HTMLDivElement>(null); const [pieces, setPieces] = useState<Piece[]>([]);
  const allIn = pieces.length === step.count; const isDone = (p: Piece) => step.flip ? p.a >= 100 && p.b >= 100 : p.a >= 100;
  const finished = allIn && pieces.every(isDone); useDoneOnce(finished, onDone, 900);
  const cooking = pieces.some((p) => !isDone(p) && !(step.flip && p.side === 0 && p.a >= 100));
  const heat = step.vessel === "fryer" ? "deep" : step.vessel === "pot" ? "boil" : "fry";
  useEffect(() => { if (pieces.length) startSizzle(heat); else stopSizzle(); return () => stopSizzle(); }, [pieces.length > 0, heat]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (finished) stopSizzle(); }, [finished]);
  useEffect(() => { const t = setInterval(() => setPieces((ps) => ps.map((p) => p.side === 0 ? { ...p, a: Math.min(100, p.a + 1.6) } : { ...p, b: Math.min(100, p.b + 1.6) })), 100); return () => clearInterval(t); }, []);
  const C = { x: W / 2, y: 165 };
  const drop = (i: number, cx: number, cy: number) => { const q = rel({ clientX: cx, clientY: cy }, ref); const dx = q.x - C.x, dy = q.y - C.y, d = Math.hypot(dx, dy); if (d > 170) return; const k = d > 80 ? 80 / d : 1; sfx2.splat(); setPieces((p) => p.some((entry) => entry.i === i) || p.length >= step.count ? p : [...p, { i, x: dx * k, y: dy * k, a: 0, b: 0, side: 0 }]); };
  const flip = (i: number) => { const p = pieces[i]; if (!p || !step.flip || p.side === 1 || p.a < 100) return; sfx2.flip(); haptic("flip"); setPieces((ps) => ps.map((piece, j) => j === i ? { ...piece, side: 1 } : piece)); };
  const kind = step.vessel;
  return <Stage stageRef={ref}>
    <TopVessel kind={kind} y={30} glow={pieces.length > 0} fill={kind === "pot" ? "var(--f-water)" : kind === "pan" ? "color-mix(in oklab, var(--f-oil) 40%, var(--pan))" : undefined}>
      {pieces.map((p, i) => { const f = step.flip ? (p.a + p.b) / 200 : p.a / 100; const ready = step.flip && p.side === 0 && p.a >= 100; const ok = isDone(p);
        return <MotionButton variant="ghost" size="game" data-fry-piece={i} key={i} onPointerDown={() => flip(i)} className="absolute touch-none" style={{ left: "50%", top: "50%" }}
          initial={{ x: p.x - 32, y: p.y - 140, scale: 1.5 }} animate={{ x: p.x - 32, y: p.y - 32, scale: 1, rotateY: p.side * 180, rotate: ok ? 0 : [0, 3, -3, 0] }}
          transition={{ y: { type: "spring", damping: 10 }, rotateY: { duration: 0.45 }, rotate: { repeat: Infinity, duration: 0.3 } }}>
          <span className="block text-6xl leading-none" style={{ filter: `sepia(${f * 0.8}) saturate(${1 + f * 0.8}) brightness(${1 - f * 0.18}) hue-rotate(${-f * 10}deg)` }}><Item v={step.item} /></span>
          <svg className="absolute -inset-2" viewBox="0 0 80 80" width="80" height="80" style={{ transform: `rotateY(${p.side * 180}deg)` }}><circle cx="40" cy="40" r="36" fill="none" stroke={ok ? "var(--success)" : "var(--card)"} strokeWidth="4" strokeDasharray={`${(p.side ? p.b : p.a) * 2.26} 300`} transform="rotate(-90 40 40)" opacity=".85" /></svg>
          {ready && <motion.span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2 py-0.5 text-xs font-extrabold text-primary-foreground" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.5 }}>Okreni!</motion.span>}
          {ok && <span className="absolute -right-2 -top-2 text-xl"><Item v="✅" /></span>}
        </MotionButton>; })}
    </TopVessel>
    {cooking && <Bubbles n={kind === "grill" ? 4 : 10} area={190} top={80} color={kind === "pot" ? "var(--card)" : "var(--f-oil)"} />}<Steam on={cooking} />
    <Shelf>{Array.from({ length: step.count }).map((_, i) => pieces.some((p) => p.i === i) ? null : <DragChip key={i} tag={i} pulse={pieces.length === 0 && i === 0} onDrop={(x, y) => drop(i, x, y)}><Item v={step.item} /></DragChip>)}
      {allIn && <p className="font-extrabold text-muted-foreground">{finished ? "Savršeno pečeno!" : step.flip ? "Kucni komad kad piše „Okreni!“" : "Sačekaj da porumeni…"}</p>}</Shelf>
    <Hint show={pieces.length === 0} anim={{ y: [0, -200], opacity: [1, 1, 0] }} x={W / 2} y={360} />
  </Stage>;
}

/* ---------- BAKE ---------- */
function Bake({ step, onDone }: P<"bake">) {
  const ref = useRef<HTMLDivElement>(null); const knobRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0); const [knob, setKnob] = useState(0); const [p, setP] = useState(0); const lastA = useRef<number | null>(null);
  const KN = 220;
  useEffect(() => { if (phase !== 2) return; startSizzle("bake"); const t = setInterval(() => setP((v) => Math.min(100, v + 1.4)), 100); return () => { clearInterval(t); stopSizzle(); }; }, [phase]);
  useEffect(() => { if (phase === 2 && p >= 100) setPhase(3); }, [phase, p]);
  useEffect(() => { if (phase === 3) sfx2.ding(); }, [phase]);
  useDoneOnce(phase === 4, onDone, 900);
  const f = p / 100;
  const tray = (scale = 1) => <div className="flex flex-wrap items-center justify-center gap-1 rounded-xl border-4 border-steel-dark bg-steel p-2" style={{ width: 170 * scale }}>
    {step.items.map((it, i) => step.rise ? <motion.div key={i} className="rounded-full" style={{ width: 70, height: 60, background: "var(--f-dough)" }} animate={{ scale: 1 + f * 0.6 }} /> :
      <span key={i} className="text-4xl" style={{ filter: `sepia(${f * 0.7}) saturate(${1 + f}) brightness(${1 - f * 0.12})`, transform: `scale(${1 + f * 0.15})` }}><Item v={it} /></span>)}</div>;
  return <Stage stageRef={ref}>
    <div className="absolute inset-x-6 top-6 h-[270px] rounded-[2rem] border-[12px] border-steel-dark bg-oven shadow-xl">
      <div className="absolute -top-1 left-4 right-4 flex h-10 items-center justify-between">
        <span className="text-xs font-extrabold text-primary-foreground">{step.rise ? "TOPLO" : "180°C"}</span>
        <motion.span className="h-3 w-3 rounded-full" animate={{ background: phase >= 2 ? "var(--flame)" : "var(--steel-dark)" }} />
      </div>
      <motion.div className="absolute inset-x-4 top-10 bottom-4 flex items-center justify-center overflow-hidden rounded-2xl border-4 border-steel-dark"
        animate={{ background: phase >= 2 && phase < 4 ? "var(--oven-glow)" : "color-mix(in oklab, var(--ink) 70%, transparent)" }}>
        {phase >= 1 && phase < 4 && <motion.div initial={{ y: 200 }} animate={{ y: 0 }}>{tray(0.9)}</motion.div>}
        {phase === 2 && <div className="absolute inset-x-6 bottom-2 h-2 rounded-full bg-flame opacity-80 blur-[2px]" />}
      </motion.div>
      <AnimatePresence>{phase === 4 && <motion.div initial={{ rotateX: 0 }} animate={{ rotateX: 80 }} className="absolute inset-x-4 bottom-4 top-10 origin-bottom rounded-2xl bg-steel-dark" />}</AnimatePresence>
    </div>
    {phase === 1 && <div className="absolute left-1/2 top-[300px] flex -translate-x-1/2 flex-col items-center">
      <div data-oven-knob ref={knobRef} className="relative h-24 w-24 touch-none rounded-full border-8 border-steel-dark bg-steel shadow-lg"
        onPointerDown={(e) => { const el = knobRef.current; if (!el) return; el.setPointerCapture(e.pointerId); const r = el.getBoundingClientRect(); lastA.current = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); }}
        onPointerMove={(e) => { const el = knobRef.current; if (lastA.current === null || !el) return; const r = el.getBoundingClientRect(); const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
          let d = a - lastA.current; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; lastA.current = a;
          setKnob((v) => { const n = Math.max(0, Math.min(KN, v + (d * 180) / Math.PI)); if (Math.floor(n / 20) !== Math.floor(v / 20)) sfx2.click(); if (n >= KN) { lastA.current = null; setPhase(2); } return n; }); }}
        onPointerUp={() => { lastA.current = null; }} style={{ transform: `rotate(${knob}deg)` }}>
        <div className="absolute left-1/2 top-1 h-8 w-2.5 -translate-x-1/2 rounded-full bg-primary" />
      </div>
      <p className="mt-2 text-sm font-extrabold text-muted-foreground">Okreni dugme u krug ({Math.round((knob / KN) * 100)}%)</p>
    </div>}
    {phase === 0 && <div className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-2">
      <motion.div data-oven-tray drag dragSnapToOrigin dragMomentum={false} whileDrag={{ scale: 1.08 }} className="touch-none cursor-grab"
        onDragEnd={(_, info) => { const r = ref.current?.getBoundingClientRect(); if (r && info.point.y - window.scrollY < r.top + r.height * 290 / H) { sfx2.thud(); setPhase(1); } }}>{tray()}</motion.div>
      <p className="text-sm font-extrabold text-muted-foreground">Prevuci pleh u rernu</p></div>}
    {phase === 2 && <Bar p={f} label={step.rise ? "Testo raste…" : "Peče se…"} />}
    {phase === 3 && <MotionButton variant="ghost" size="game" initial={{ scale: 0 }} animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} onClick={() => { sfx.pop(); setPhase(4); }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full bg-primary px-6 py-3 font-display text-lg font-extrabold text-primary-foreground shadow-[0_5px_0_var(--primary-dark)]">Otvori rernu</MotionButton>}
    {phase === 4 && <motion.div className="absolute left-1/2 top-[290px] -translate-x-1/2" initial={{ y: -150, scale: 0.8 }} animate={{ y: 0, scale: 1 }}>{tray()}</motion.div>}
    <Steam on={phase >= 2} />
  </Stage>;
}

/* ---------- ASSEMBLE ---------- */
function LayerView({ l }: { l: Layer }) {
  const br = { bunBottom: "12px 12px 40px 40px", bunTop: "120px 120px 16px 16px", patty: "20px", leaf: "40px", flat: "14px", slice: "4px", sauce: "10px" }[l.shape];
  const w = l.shape === "leaf" ? 230 : l.shape === "slice" ? 215 : l.shape === "sauce" ? 190 : 205;
  return <div className="relative mx-auto shadow-[inset_0_-5px_0_color-mix(in_oklab,var(--ink)_18%,transparent)]" style={{ width: w, height: l.h, background: l.color, borderRadius: br }}>
    {l.shape === "bunTop" && [0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="absolute h-1.5 w-3 rounded-full bg-f-sesame" style={{ left: 40 + i * 24, top: 10 + (i % 2) * 12 }} />)}
    {l.shape === "leaf" && <div className="absolute inset-x-0 -bottom-1 h-3 [background:radial-gradient(circle_at_8px_0,var(--f-lettuce)_7px,transparent_8px)_0_0/16px_12px_repeat-x]" />}
  </div>;
}
function Assemble({ step, onDone }: P<"assemble">) {
  const ref = useRef<HTMLDivElement>(null); const [n, setN] = useState(0); const [wrong, setWrong] = useState(0);
  const order = useMemo(() => step.layers.map((_, i) => i).sort((a, b) => rnd(a + 11) - rnd(b + 11)), [step.layers]);
  useDoneOnce(n === step.layers.length, onDone, 1000);
  const drop = (i: number, x: number, y: number) => { const r = ref.current?.getBoundingClientRect(); if (!r || !inStage(x, y, ref)) return; if (y > r.top + r.height * (H - 90) / H) return;
    if (i === n) { sfx2.splat(); setN(n + 1); } else { sfx2.wrong(); setWrong((w) => w + 1); } };
  return <Stage stageRef={ref}>
    <div className="absolute left-1/2 top-[250px] h-10 w-64 -translate-x-1/2 rounded-full border-[8px] border-plate-rim bg-paper shadow-lg" />
    <motion.div key={wrong} animate={wrong ? { x: [0, -10, 10, -6, 0] } : {}} className="absolute inset-x-0 flex flex-col-reverse items-center" style={{ bottom: H - 268 }}>
      {step.layers.slice(0, n).map((l, i) => <motion.div key={i} initial={{ y: -220, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", damping: 11 }} style={{ marginBottom: i ? -4 : 0 }}><LayerView l={l} /></motion.div>)}
    </motion.div>
    {n === step.layers.length && <motion.div className="absolute inset-0 flex items-start justify-center pt-4 text-4xl" initial={{ scale: 0 }} animate={{ scale: 1 }}><Item v="✨" /><Item v={step.icon ?? "🍔"} /><Item v="✨" /></motion.div>}
    {n < step.layers.length && <div className="absolute inset-x-0 top-1 text-center text-sm font-extrabold text-muted-foreground">Sledeće: <span className="text-2xl"><Item v={step.layers[n]?.name ?? ""} /></span></div>}
    <Shelf>{order.filter((i) => i >= n).map((i) => <DragChip key={i} tag={i} pulse={i === n} onDrop={(x, y) => drop(i, x, y)}><Item v={step.layers[i]?.name ?? ""} /></DragChip>)}</Shelf>
  </Stage>;
}

/* ---------- CUTTER ---------- */
function Cutter({ step, onDone }: P<"cutter">) {
  const ref = useRef<HTMLDivElement>(null); const [cuts, setCuts] = useState<{ x: number; y: number; s: string }[]>([]); const [hit, setHit] = useState<Pt | null>(null);
  useDoneOnce(cuts.length >= step.count, onDone, 900);
  const D = { l: 30, t: 95, w: 280, h: 230 };
  return <Stage stageRef={ref} onPointerDown={(e) => { if (cuts.length >= step.count) return; const q = rel(e, ref);
    if (q.x < D.l + 25 || q.x > D.l + D.w - 25 || q.y < D.t + 25 || q.y > D.t + D.h - 25) return;
    if (cuts.some((c) => Math.hypot(c.x - q.x, c.y - q.y) < 52)) { sfx2.wrong(); return; }
    sfx2.thud(); setHit(q); setCuts((c) => [...c, { ...q, s: step.shapes[c.length % step.shapes.length] ?? "⭐" }]); }}>
    <Board />
    <div className="absolute rounded-3xl shadow-[inset_0_-6px_0_color-mix(in_oklab,var(--ink)_15%,transparent)]" style={{ left: D.l, top: D.t, width: D.w, height: D.h, background: step.dough }} />
    {cuts.map((c, i) => <motion.span key={i} className="absolute text-5xl" style={{ left: c.x - 24, top: c.y - 28 }} initial={{ scale: 1.4, y: 0 }} animate={{ scale: 1, y: -6 }} transition={{ type: "spring", damping: 8 }}><Item v={c.s} /></motion.span>)}
    {hit && <motion.div key={cuts.length} className="pointer-events-none absolute z-30 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-steel-dark text-3xl" style={{ left: hit.x - 32, top: hit.y - 32 }} initial={{ scale: 1.6, opacity: 1 }} animate={{ scale: 1, opacity: 0 }} transition={{ duration: 0.4 }}><Item v={step.shapes[(cuts.length - 1) % step.shapes.length] ?? "⭐"} /></motion.div>}
    <div className="absolute inset-x-0 top-3 text-center text-sm font-extrabold text-muted-foreground">Sledeći kalup: <span className="text-2xl"><Item v={step.shapes[cuts.length % step.shapes.length] ?? "⭐"} /></span></div>
    <Hint show={cuts.length === 0} anim={{ scale: [1, 0.75, 1] }} x={100} y={160} />
    <Bar p={cuts.length / step.count} label={`Kucni po testu da utisneš kalup · ${Math.max(0, step.count - cuts.length)}`} />
  </Stage>;
}

/* ---------- SPREAD ---------- */
function Spread({ step, onDone }: P<"spread">) {
  const ref = useRef<HTMLDivElement>(null); const [dots, setDots] = useState<Pt[]>([]); const [pt, setPt] = useState<Pt | null>(null);
  const C = { x: W / 2, y: 200 }, R = 120; const inBase = (q: Pt) => step.square ? Math.abs(q.x - C.x) < R && Math.abs(q.y - C.y) < R * 0.8 : Math.hypot(q.x - C.x, q.y - C.y) < R;
  const cells = useMemo(() => { const a: Pt[] = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const q = { x: C.x - R + 12 + i * 24, y: C.y - R + 12 + j * 24 }; if (inBase(q) && (step.square || Math.hypot(q.x - C.x, q.y - C.y) < R - 16)) a.push(q); } return a; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const cov = cells.filter((c) => dots.some((d) => Math.hypot(d.x - c.x, d.y - c.y) < 22)).length / cells.length;
  useDoneOnce(cov >= 0.85, onDone);
  const paint = (q: Pt) => { if (!inBase(q) || cov >= 0.85) return; const l = dots[dots.length - 1]; if (l && Math.hypot(l.x - q.x, l.y - q.y) < 9) return; if (Math.random() < 0.1) sfx.swish(); setDots((d) => [...d, q]); };
  return <Stage stageRef={ref} onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); const q = rel(e, ref); setPt(q); paint(q); }} onPointerMove={(e) => { if (!pt) return; const q = rel(e, ref); setPt(q); paint(q); }} onPointerUp={() => setPt(null)}>
    <Board />
    <div className="absolute overflow-hidden shadow-[inset_0_-8px_0_color-mix(in_oklab,var(--ink)_15%,transparent)]" style={{ left: C.x - R, top: step.square ? C.y - R * 0.8 : C.y - R, width: R * 2, height: step.square ? R * 1.6 : R * 2, borderRadius: step.square ? 20 : "50%", background: step.base, border: step.square ? "8px solid var(--steel-dark)" : undefined }}>
      {dots.map((d, i) => <motion.span key={i} className="absolute h-11 w-11 rounded-full" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ left: d.x - (C.x - R) - 22, top: d.y - (step.square ? C.y - R * 0.8 : C.y - R) - 22, background: step.sauce }} />)}
    </div>
    {pt && <span className="pointer-events-none absolute z-30 -translate-x-1/3 -translate-y-full text-6xl" style={{ left: pt.x, top: pt.y + 10 }}><Item v="🥄" /></span>}
    <Hint show={dots.length === 0} anim={{ x: [-60, 60, -60], y: [-30, 30, -30] }} y={200} />
    <Bar p={cov / 0.85} label={`Razmazuj prstom · ${Math.round(Math.min(1, cov / 0.85) * 100)}%`} />
  </Stage>;
}

/* ---------- DECORATE ---------- */
function Decorate({ step, onDone }: P<"decorate">) {
  const ref = useRef<HTMLDivElement>(null); const [sel, setSel] = useState(0); const [marks, setMarks] = useState<{ x: number; y: number; t: number; r: number }[]>([]); const [down, setDown] = useState(false); const [fin, setFin] = useState(false);
  useDoneOnce(fin, onDone, 600);
  const cs = step.cookies.map((_, i) => ({ x: 70 + i * 100, y: 130 + (i % 2) * 90 }));
  const place = (q: Pt) => { if (!cs.some((c) => Math.hypot(c.x - q.x, c.y - q.y) < 50)) return; const l = marks[marks.length - 1]; if (l && Math.hypot(l.x - q.x, l.y - q.y) < 14) return; sfx.tap(); setMarks((m) => [...m, { ...q, t: sel, r: Math.random() * 360 }]); };
  const t = step.toppings;
  return <Stage stageRef={ref}>
    <div className="absolute inset-0" onPointerDown={(e) => { ref.current?.setPointerCapture(e.pointerId); setDown(true); place(rel(e, ref)); }} onPointerMove={(e) => down && place(rel(e, ref))} onPointerUp={() => setDown(false)}>
      <div className="absolute inset-x-2 top-12 h-[280px] rounded-2xl border-8 border-steel-dark bg-steel" />
      {cs.map((c, i) => <span key={i} className="absolute text-[100px] leading-none" style={{ left: c.x - 55, top: c.y - 55, filter: "sepia(.6) saturate(1.4) brightness(.95)" }}><Item v={step.cookies[i] ?? ""} /></span>)}
      {marks.map((m, i) => { const tp = t[m.t]; if (!tp) return null; return <motion.span key={i} className="pointer-events-none absolute" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ left: m.x - 9, top: m.y - 9, rotate: m.r }}>
        {tp.e ? <span className="text-lg">{tp.e}</span> : <span className="block h-[18px] w-[18px] rounded-full shadow-sm" style={{ background: tp.color }} />}</motion.span>; })}
    </div>
    <div className="absolute inset-x-0 bottom-10 flex justify-center gap-2">
      {t.map((tp, i) => <Button variant="ghost" size="game" key={i} onClick={() => { sfx.tap(); setSel(i); }} className={`flex h-12 w-12 items-center justify-center rounded-xl bg-card shadow transition ${sel === i ? "-translate-y-1 ring-4 ring-primary" : ""}`}>
        {tp.e ? <span className="text-2xl">{tp.e}</span> : <span className="h-7 w-7 rounded-full" style={{ background: tp.color }} />}</Button>)}
    </div>
    <Hint show={marks.length === 0} anim={{ x: [-20, 20, -20] }} x={70} y={130} />
    {marks.length >= step.count ? <MotionButton variant="ghost" size="game" initial={{ scale: 0 }} animate={{ scale: 1 }} onClick={() => setFin(true)} className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-primary px-5 py-1.5 font-extrabold text-primary-foreground shadow-[0_4px_0_var(--primary-dark)]">Gotovo ✓</MotionButton>
      : <p className="absolute inset-x-0 bottom-1 text-center text-xs font-extrabold text-muted-foreground">Izaberi ukras i crtaj po kolačićima · {step.count - marks.length}</p>}
  </Stage>;
}

/* ---------- FOLD ---------- */
function Fold({ step, onDone }: P<"fold">) {
  const ref = useRef<HTMLDivElement>(null); const [f, setF] = useState(0); const start = useRef<Pt | null>(null); useDoneOnce(f >= step.folds, onDone, 900);
  const widths = [240, 175, 120, 90]; const w = widths[Math.min(3, f)] ?? 90; const rolled = f >= step.folds;
  return <Stage stageRef={ref} onPointerDown={(e) => { start.current = rel(e, ref); }} onPointerMove={(e) => { const s = start.current; if (!s || rolled) return; const q = rel(e, ref); if (Math.hypot(q.x - s.x, q.y - s.y) > 90) { sfx2.flip(); setF((v) => v + 1); start.current = null; } }} onPointerUp={() => { start.current = null; }}>
    <Board />
    <motion.div className="absolute left-1/2 top-[205px] -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_8px_12px_-6px_var(--ink)]"
      animate={{ width: rolled ? 230 : w, height: rolled ? 80 : 240, borderRadius: rolled ? 40 : f === 0 ? 120 : 60, rotate: rolled ? -20 : 0 }} transition={{ type: "spring", damping: 13 }} style={{ background: step.base }}>
      {!rolled && <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-1 p-6 text-3xl" style={{ opacity: 1 - f * 0.3 }}>{step.fill.concat(step.fill).map((x, i) => <span key={i}><Item v={x} /></span>)}</div>}
      {f > 0 && !rolled && <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="absolute inset-y-0 left-0 w-1/2 origin-left rounded-r-[60px] shadow-[4px_0_8px_-2px_var(--ink)]" style={{ background: step.base }} />}
      {rolled && <div className="absolute inset-0 [background:repeating-linear-gradient(90deg,transparent_0_36px,color-mix(in_oklab,var(--ink)_15%,transparent)_36px_40px)]" />}
    </motion.div>
    <Hint show={f === 0} anim={{ x: [-70, 70], opacity: [1, 1, 0] }} y={200} />
    <Bar p={f / step.folds} label={rolled ? "Zarolano!" : `Prevuci prstom da preklopiš · ${step.folds - f}`} />
  </Stage>;
}

/* ---------- PLATE ---------- */
function Plate({ step, onDone }: P<"plate">) {
  const ref = useRef<HTMLDivElement>(null); const [placed, setPlaced] = useState<{ i: number; x: number; y: number }[]>([]); const [fin, setFin] = useState(false);
  useDoneOnce(fin, onDone, 500); const all = placed.length === step.items.length;
  const C = { x: W / 2, y: 170 }; const R = step.base === "tray" || step.base === "box" ? 125 : 115;
  const drop = (i: number, cx: number, cy: number) => { const q = rel({ clientX: cx, clientY: cy }, ref); if (Math.abs(q.x - C.x) > R + 20 || Math.abs(q.y - C.y) > R + 20) return; sfx.pop(); setPlaced((p) => p.some((entry) => entry.i === i) ? p : [...p, { i, x: Math.max(-R + 25, Math.min(R - 25, q.x - C.x)), y: Math.max(-R + 25, Math.min(R - 25, q.y - C.y)) }]); };
  const b = step.base;
  return <Stage stageRef={ref}>
    <div className="absolute inset-x-2 top-4 h-[310px] rounded-[2rem] bg-wood/60" />
    <motion.div className="absolute" animate={all ? { scale: [1, 1.05, 1] } : {}} style={{ left: C.x - R - 10, top: C.y - R - 10, width: (R + 10) * 2, height: (R + 10) * 2 }}>
      {!b && <div className="absolute inset-0 rounded-full border-[16px] border-plate-rim bg-paper shadow-xl" />}
      {b === "tortilla" && <div className="absolute inset-2 rounded-full shadow-lg" style={{ background: step.baseColor }}><div className="absolute inset-6 rounded-full bg-f-cream opacity-90" /></div>}
      {b === "pizza" && <div className="absolute inset-0 rounded-full bg-f-dough shadow-xl"><div className="absolute inset-5 rounded-full" style={{ background: step.baseColor }} /></div>}
      {b === "tray" && <div className="absolute inset-0 rounded-2xl border-8 border-steel-dark" style={{ background: step.baseColor }} />}
      {b === "box" && <div className="absolute inset-0 rounded-2xl border-8 border-wood-dark bg-wood shadow-xl" />}
      {placed.map((p, k) => { const n = placed.length; const sq = b === "tray" || b === "box";
        const t = !all ? { x: p.x, y: p.y, s: 1 } : sq ? { x: ((k % 3) - 1) * 70, y: (Math.floor(k / 3) - (Math.ceil(n / 3) - 1) / 2) * 75, s: 1.1 }
          : k === 0 ? { x: 0, y: 0, s: 1.45 } : { x: Math.cos(((k - 1) / (n - 1)) * Math.PI * 2 - Math.PI / 2) * R * 0.62, y: Math.sin(((k - 1) / (n - 1)) * Math.PI * 2 - Math.PI / 2) * R * 0.62, s: 0.95 };
        return <motion.span key={p.i} className="absolute text-5xl drop-shadow-md" initial={{ scale: 1.8, x: p.x, y: p.y - 40 }} animate={{ scale: t.s, x: t.x, y: t.y }} transition={{ type: "spring", damping: 12, delay: all ? k * 0.06 : 0 }} style={{ left: R + 10 - 24, top: R + 10 - 28 }}><Item v={step.items[p.i] ?? ""} /></motion.span>; })}
      {all && [0, 1, 2, 3, 4].map((k) => <motion.span key={`s${k}`} className="pointer-events-none absolute text-xl" style={{ left: `${15 + k * 17}%`, top: `${k % 2 ? 6 : 82}%` }} animate={{ scale: [0, 1.2, 0.8], rotate: [0, 90] }} transition={{ repeat: Infinity, duration: 1.6, delay: k * 0.3 }}><Item v="✨" /></motion.span>)}
    </motion.div>
    {all && <Burst k={1} x={C.x} y={C.y} color="var(--primary)" />}
    <Shelf>{all ? <MotionButton variant="ghost" size="game" initial={{ scale: 0 }} animate={{ scale: 1 }} onClick={() => setFin(true)} className="rounded-full bg-primary px-6 py-3 font-display text-lg font-extrabold text-primary-foreground shadow-[0_5px_0_var(--primary-dark)]">Gotovo ✓</MotionButton>
      : step.items.map((it, i) => placed.some((p) => p.i === i) ? null : <DragChip key={i} tag={i} pulse={placed.length === 0 && i === 0} onDrop={(x, y) => drop(i, x, y)}><Item v={it} /></DragChip>)}</Shelf>
    <Hint show={placed.length === 0} anim={{ y: [0, -200], opacity: [1, 1, 0] }} x={W / 2} y={360} />
  </Stage>;
}

function Multi({ step, onDone }: P<"multi">) {
  const ref = useRef<HTMLDivElement>(null); const [done, setDone] = useState<number[]>([]); const [cur, setCur] = useState<number | null>(null);
  useDoneOnce(done.length === step.tasks.length, onDone, 300);
  const sub = useCallback(() => { if (cur !== null) setDone((d) => [...d, cur]); setCur(null); }, [cur]);
  if (cur !== null) { const t = step.tasks[cur]; if (!t) return null;
    return <div className="flex h-full min-h-0 w-full flex-col items-center"><motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-1 shrink-0 rounded-full bg-secondary px-4 py-1 text-sm font-extrabold"><Item v={STEP_ICON[t.kind]} /> {t.text}</motion.div><StepView step={t} onDone={sub} /></div>; }
  return <Stage stageRef={ref}>
    <div className="absolute inset-x-0 top-4 text-center font-display text-2xl font-extrabold text-primary">Ti biraš šta prvo!</div>
    <div className="absolute inset-x-3 top-20 flex flex-col gap-4">
      {step.tasks.map((t, i) => { const ok = done.includes(i);
        return <MotionButton variant="ghost" size="game" key={i} data-task-index={i} disabled={ok} onClick={() => { sfx.tap(); setCur(i); }} initial={{ x: i % 2 ? 60 : -60, opacity: 0 }} animate={{ x: 0, opacity: 1, scale: ok ? 0.95 : 1 }} transition={{ delay: i * 0.1 }}
          className={`flex w-full items-center justify-start gap-4 rounded-3xl p-4 text-left shadow-[0_6px_0_var(--border)] transition active:translate-y-1 ${ok ? "bg-success/25" : "bg-card"}`}>
          <motion.span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-4xl" animate={ok ? {} : { rotate: [0, -8, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.4 }}><Item v={ok ? "✅" : STEP_ICON[t.kind]} /></motion.span>
          <span><span className="block font-display text-lg font-extrabold leading-tight">{t.text}</span><span className="text-sm font-bold text-muted-foreground">{ok ? "Urađeno!" : "Kucni da počneš"}</span></span>
        </MotionButton>; })}
    </div>
    <p className="absolute inset-x-0 bottom-3 text-center text-sm font-extrabold text-muted-foreground">{done.length}/{step.tasks.length} urađeno</p>
  </Stage>;
}

function StepBody({ step, onDone }: { step: Step; onDone: () => void }) {
  switch (step.kind) {
    case "wash": return <Wash step={step} onDone={onDone} />;
    case "cut": return <Cut step={step} onDone={onDone} />;
    case "stir": return <Stir step={step} onDone={onDone} />;
    case "pour": return <Pour step={step} onDone={onDone} />;
    case "roll": return <Roll step={step} onDone={onDone} />;
    case "knead": return <Knead step={step} onDone={onDone} />;
    case "season": return <Season step={step} onDone={onDone} />;
    case "add": return <Add step={step} onDone={onDone} />;
    case "fry": return <Fry step={step} onDone={onDone} />;
    case "bake": return <Bake step={step} onDone={onDone} />;
    case "assemble": return <Assemble step={step} onDone={onDone} />;
    case "cutter": return <Cutter step={step} onDone={onDone} />;
    case "spread": return <Spread step={step} onDone={onDone} />;
    case "decorate": return <Decorate step={step} onDone={onDone} />;
    case "fold": return <Fold step={step} onDone={onDone} />;
    case "plate": return <Plate step={step} onDone={onDone} />;
    case "multi": return <Multi step={step} onDone={onDone} />;
  }
}

export function StepView({ step, onDone }: { step: Step; onDone: () => void }) {
  return <div data-step-kind={step.kind} className="flex h-full min-h-0 w-full min-w-0 flex-1 flex-col items-center"><StepBody step={step} onDone={onDone} /></div>;
}
