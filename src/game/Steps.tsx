import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Step } from "./recipes";
import { VesselBox } from "./Vessel";
import { sfx, startSizzle, stopSizzle } from "./audio";

type P<K extends Step["kind"]> = { step: Extract<Step, { kind: K }>; onDone: () => void };
const E = ({ c, s = "text-5xl" }: { c: string; s?: string }) => <span className={`${s} select-none drop-shadow`}>{c}</span>;

function TapStep({ step, onDone }: P<"tap">) {
  const [n, setN] = useState(0); const [hit, setHit] = useState(0);
  const tap = () => { if (n >= step.taps) return; sfx.chop(); setHit((h) => h + 1); const v = n + 1; setN(v); if (v >= step.taps) setTimeout(onDone, 700); };
  return (
    <button onPointerDown={tap} className="relative touch-none" aria-label={step.text}>
      <VesselBox vessel={step.vessel}>
        {n < step.taps && <motion.span animate={{ scale: 1 - n / step.taps * 0.6 }} className="text-8xl select-none">{step.item}</motion.span>}
        {Array.from({ length: n }).map((_, i) => (
          <motion.span key={i} initial={{ scale: 0, y: -20 }} animate={{ scale: 1, y: 0, rotate: i * 37 }} className="text-3xl select-none">{step.piece}</motion.span>
        ))}
      </VesselBox>
      <motion.span key={hit} initial={{ y: -40, rotate: -30 }} animate={{ y: [-40, 10, -40], rotate: [-30, 0, -30] }} transition={{ duration: 0.25 }}
        className="pointer-events-none absolute -right-2 top-0 text-6xl">{step.tool ?? "🔪"}</motion.span>
      <p className="mt-4 text-sm font-bold text-muted-foreground">Kucni {step.taps - n}×</p>
    </button>
  );
}

function DragStep({ step, onDone }: P<"drag">) {
  const target = useRef<HTMLDivElement>(null);
  const [added, setAdded] = useState<number[]>([]);
  const add = (i: number) => { if (added.includes(i)) return; sfx.pop(); const a = [...added, i]; setAdded(a); if (a.length === step.items.length) setTimeout(onDone, 800); };
  const inside = (x: number, y: number) => { const r = target.current?.getBoundingClientRect(); return !!r && x > r.left - 30 && x < r.right + 30 && y > r.top - 30 && y < r.bottom + 30; };
  return (
    <div className="flex flex-col items-center gap-8">
      <div ref={target}>
        <VesselBox vessel={step.vessel}>
          {step.base && <E c={step.base} s="text-8xl absolute" />}
          {added.map((i) => <motion.span key={i} initial={{ scale: 1.6, y: -40 }} animate={{ scale: 1, y: 0 }} className="relative text-5xl">{step.items[i]}</motion.span>)}
        </VesselBox>
      </div>
      <div className="flex min-h-20 flex-wrap justify-center gap-3 rounded-3xl bg-card/80 p-3 shadow-md">
        {step.items.map((it, i) => added.includes(i) ? <div key={i} className="h-16 w-16" /> : (
          <motion.div key={i} drag dragSnapToOrigin dragMomentum={false} whileDrag={{ scale: 1.3, zIndex: 50 }} whileTap={{ scale: 1.15 }}
            onDragEnd={(e) => { const pe = e as PointerEvent; if (inside(pe.clientX, pe.clientY)) add(i); }}
            onTap={() => add(i)}
            className="flex h-16 w-16 cursor-grab touch-none items-center justify-center rounded-2xl bg-secondary text-4xl shadow">{it}</motion.div>
        ))}
      </div>
      <p className="text-sm font-bold text-muted-foreground">Prevuci (ili kucni) sastojke</p>
    </div>
  );
}

function RubStep({ step, onDone }: P<"rub">) {
  const [dist, setDist] = useState(0); const last = useRef<{ x: number; y: number } | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null); const done = useRef(false); const ref = useRef<HTMLDivElement>(null);
  const p = Math.min(1, dist / step.amount);
  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
    if (!last.current || done.current) { last.current = { x: e.clientX, y: e.clientY }; return; }
    const d = Math.hypot(e.clientX - last.current.x, e.clientY - last.current.y); last.current = { x: e.clientX, y: e.clientY };
    if (Math.random() < 0.08) sfx.swish();
    setDist((v) => { const n = v + d; if (n >= step.amount && !done.current) { done.current = true; sfx.step(); setTimeout(onDone, 600); } return n; });
  };
  return (
    <div className="flex flex-col items-center gap-5">
      <div ref={ref} className="relative touch-none" onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); last.current = null; }} onPointerMove={(e) => e.buttons && move(e)} onPointerUp={() => setPos(null)}>
        <VesselBox vessel={step.vessel}>
          <motion.div animate={{ rotate: dist / 3 }} transition={{ type: "spring", damping: 30 }} className="flex flex-wrap justify-center gap-1">
            {step.contents.map((c, i) => <span key={i} className="text-6xl select-none" style={{ filter: `blur(${p * 1.5}px) saturate(${1 - p * 0.3})` }}>{c}</span>)}
          </motion.div>
          {step.vessel === "sink" && Array.from({ length: Math.floor(p * 10) }).map((_, i) => <span key={i} className="absolute text-2xl" style={{ left: `${(i * 37) % 90}%`, top: `${(i * 53) % 80}%` }}>🫧</span>)}
        </VesselBox>
        {pos && <span className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-6xl" style={{ left: pos.x, top: pos.y }}>{step.tool}</span>}
      </div>
      <Bar p={p} />
      <p className="text-sm font-bold text-muted-foreground">Prevlači prstom u krug 🌀</p>
    </div>
  );
}

function HoldStep({ step, onDone }: P<"hold">) {
  const [p, setP] = useState(0); const [hold, setHold] = useState(false); const done = useRef(false);
  useEffect(() => {
    if (!hold) { stopSizzle(); return; } startSizzle(step.heat);
    const t = setInterval(() => setP((v) => { const n = Math.min(100, v + 1.6); if (n >= 100 && !done.current) { done.current = true; setHold(false); sfx.step(); setTimeout(onDone, 700); } return n; }), 50);
    return () => { clearInterval(t); stopSizzle(); };
  }, [hold, step.heat, onDone]);
  const cooked = p / 100;
  const label = step.heat === "bake" ? "Drži da peče 🔥" : step.heat === "boil" ? "Drži da kuva ♨️" : "Drži da prži 🔥";
  return (
    <div className="flex flex-col items-center gap-5">
      <VesselBox vessel={step.vessel} active={hold} heat={p}>
        <motion.span animate={hold ? { y: [0, -4, 0], rotate: [0, 3, -3, 0] } : {}} transition={{ repeat: Infinity, duration: 0.4 }} className="text-8xl select-none"
          style={{ filter: `sepia(${cooked * 0.6}) brightness(${1 - cooked * 0.15}) saturate(${1 + cooked * 0.5})` }}>{p >= 100 ? step.done : step.item}</motion.span>
        <AnimatePresence>{hold && [0, 1, 2, 3].map((i) => (
          <motion.span key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0, 1, 0], y: -60 }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.3 }}
            className="absolute text-2xl" style={{ left: `${20 + i * 18}%` }}>{step.heat === "boil" || step.heat === "deep" ? "🫧" : "💨"}</motion.span>
        ))}</AnimatePresence>
      </VesselBox>
      <Bar p={cooked} />
      <button onPointerDown={() => !done.current && setHold(true)} onPointerUp={() => setHold(false)} onPointerLeave={() => setHold(false)}
        className="touch-none select-none rounded-full bg-primary px-8 py-4 text-lg font-extrabold text-primary-foreground shadow-[0_6px_0_var(--primary-dark)] active:translate-y-1 active:shadow-[0_2px_0_var(--primary-dark)]">{label}</button>
    </div>
  );
}

function Bar({ p }: { p: number }) {
  return <div className="h-4 w-64 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-success transition-[width]" style={{ width: `${p * 100}%` }} /></div>;
}

export function StepView({ step, onDone }: { step: Step; onDone: () => void }) {
  switch (step.kind) {
    case "tap": return <TapStep step={step} onDone={onDone} />;
    case "drag": return <DragStep step={step} onDone={onDone} />;
    case "rub": return <RubStep step={step} onDone={onDone} />;
    case "hold": return <HoldStep step={step} onDone={onDone} />;
  }
}
