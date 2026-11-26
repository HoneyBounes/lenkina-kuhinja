import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RECIPES, type Recipe } from "./recipes";
import { Chef, Boyfriend } from "./Characters";
import { StepView } from "./Steps";
import { loadMedals, saveMedal } from "./progress";
import { loadMuted, setMuted, sfx, stopSizzle } from "./audio";

type Screen = { s: "menu" } | { s: "book" } | { s: "cook"; r: Recipe } | { s: "final" };
const FINAL = "Nije važno koliko je sve savršeno ispalo. Najlepše je to što si sve ovo pravila sa ljubavlju. Hvala ti za svaki zalogaj, svaki trud i svaki trenutak. ❤️";
const Btn = ({ children, onClick, alt }: { children: React.ReactNode; onClick: () => void; alt?: boolean }) => (
  <button onClick={() => { sfx.tap(); onClick(); }} className={`w-full rounded-full px-6 py-4 font-display text-xl font-extrabold transition active:translate-y-1 ${alt ? "bg-card text-foreground shadow-[0_6px_0_var(--border)]" : "bg-primary text-primary-foreground shadow-[0_6px_0_var(--primary-dark)]"}`}>{children}</button>
);

export function Game() {
  const [screen, setScreen] = useState<Screen>({ s: "menu" });
  const [medals, setMedals] = useState<string[]>([]);
  const [muted, setM] = useState(false);
  useEffect(() => { setMedals(loadMedals()); setM(loadMuted()); }, []);
  const all = medals.length >= RECIPES.length;
  return (
    <main className="kitchen-bg relative mx-auto flex min-h-screen max-w-md flex-col overflow-hidden">
      <button aria-label={muted ? "Uključi zvuk" : "Isključi zvuk"} onClick={() => { setMuted(!muted); setM(!muted); }}
        className="absolute right-3 top-3 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-card text-xl shadow">{muted ? "🔇" : "🔊"}</button>
      <AnimatePresence mode="wait">
        <motion.div key={screen.s + (screen.s === "cook" ? screen.r.id : "")} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-1 flex-col">
          {screen.s === "menu" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 py-10">
              <h1 className="text-center font-display text-5xl font-extrabold text-primary drop-shadow-[0_3px_0_var(--card)]">Naša kuhinjica</h1>
              <div className="flex items-end"><motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2 }}><Chef size={150} /></motion.div><span className="mb-16 text-4xl">💕</span><Boyfriend size={110} /></div>
              <div className="rounded-full bg-card px-5 py-2 font-bold shadow">🏅 {medals.length}/{RECIPES.length} medalja</div>
              <div className="flex w-full flex-col gap-4">
                <Btn onClick={() => { const next = RECIPES.find((r) => !medals.includes(r.id)) ?? RECIPES[0]!; setScreen({ s: "cook", r: next }); }}>Igraj</Btn>
                <Btn alt onClick={() => setScreen({ s: "book" })}>Knjiga recepata</Btn>
                {all && <Btn alt onClick={() => setScreen({ s: "final" })}>💌 Posebna poruka</Btn>}
              </div>
            </div>
          )}
          {screen.s === "book" && (
            <div className="px-5 py-6">
              <button onClick={() => setScreen({ s: "menu" })} className="mb-3 font-bold text-muted-foreground">← Nazad</button>
              <h2 className="mb-1 font-display text-3xl font-extrabold">Knjiga recepata</h2>
              <p className="mb-4 text-muted-foreground">🏅 {medals.length}/{RECIPES.length} medalja</p>
              <div className="grid grid-cols-2 gap-3">
                {RECIPES.map((r, i) => (
                  <button key={r.id} onClick={() => { sfx.tap(); setScreen({ s: "cook", r }); }} className="relative rounded-3xl bg-card p-4 text-left shadow-[0_5px_0_var(--border)] active:translate-y-1">
                    {medals.includes(r.id) && <span className="absolute right-2 top-2 text-2xl">🏅</span>}
                    <div className="text-5xl">{r.emoji}</div>
                    <div className="mt-2 text-xs font-bold text-muted-foreground">Recept {i + 1}</div>
                    <div className="font-display font-extrabold leading-tight">{r.name}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{r.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {screen.s === "cook" && <Cook recipe={screen.r} onExit={() => { stopSizzle(); setScreen({ s: "menu" }); }}
            onWin={(id) => setMedals(saveMedal(id))} hasMedal={medals.includes(screen.r.id)} medalsCount={medals.length}
            onNext={(m) => { const ms = m; if (ms.length >= RECIPES.length) return setScreen({ s: "final" }); const n = RECIPES.find((r) => !ms.includes(r.id)); setScreen(n ? { s: "cook", r: n } : { s: "book" }); }} medals={medals} />}
          {screen.s === "final" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
              {Array.from({ length: 14 }).map((_, i) => <motion.span key={i} className="pointer-events-none absolute text-2xl" style={{ left: `${(i * 41) % 95}%` }} initial={{ y: 900 }} animate={{ y: -100 }} transition={{ repeat: Infinity, duration: 5 + (i % 4), delay: i * 0.4 }}>❤️</motion.span>)}
              <h2 className="font-display text-4xl font-extrabold text-primary">Sve medalje! 🏅</h2>
              <div className="flex items-end"><Chef size={140} /><motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="mb-20 text-5xl">❤️</motion.span><Boyfriend size={140} love /></div>
              <div className="flex flex-wrap justify-center gap-2 text-4xl">{RECIPES.map((r) => <span key={r.id}>{r.emoji}</span>)}</div>
              <p className="rounded-3xl bg-card p-6 font-display text-xl font-bold leading-relaxed shadow-lg">{FINAL}</p>
              <Btn alt onClick={() => setScreen({ s: "menu" })}>Glavni meni</Btn>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

function Cook({ recipe, onExit, onWin, onNext, medals }: { recipe: Recipe; onExit: () => void; onWin: (id: string) => void; onNext: (m: string[]) => void; hasMedal: boolean; medalsCount: number; medals: string[] }) {
  const [i, setI] = useState(0); const total = recipe.steps.length; const finished = i >= total;
  const next = useCallback(() => setI((v) => v + 1), []);
  useEffect(() => { if (finished) { sfx.win(); onWin(recipe.id); } }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps
  const step = recipe.steps[i];
  return (
    <div className="flex flex-1 flex-col px-4 pb-8 pt-4">
      <div className="flex items-center gap-2 pr-12">
        <button onClick={onExit} aria-label="Nazad" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-xl shadow">←</button>
        <div className="flex flex-1 gap-1">{recipe.steps.map((_, k) => <div key={k} className={`h-3 flex-1 rounded-full transition-colors ${k < i ? "bg-success" : k === i ? "bg-primary" : "bg-card"}`} />)}</div>
      </div>
      <p className="mt-2 text-center font-display font-extrabold text-muted-foreground">{recipe.emoji} {recipe.name}</p>
      {!finished && step ? (
        <div className="flex flex-1 flex-col items-center">
          <motion.div key={i} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="my-4 flex items-center gap-2 rounded-3xl bg-card px-4 py-3 shadow">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-secondary"><div className="-mt-1"><Chef size={56} /></div></div>
            <div><div className="text-xs font-bold text-muted-foreground">Korak {i + 1} od {total}</div><div className="font-display text-lg font-extrabold leading-tight">{step.text}</div></div>
          </motion.div>
          <div className="flex flex-1 items-center justify-center"><StepView key={i} step={step} onDone={next} /></div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-end"><Boyfriend size={150} love /></div>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex h-44 w-44 items-center justify-center gap-1 rounded-full border-[12px] border-plate-rim bg-paper text-5xl shadow-xl">{recipe.dish.map((d, k) => <span key={k}>{d}</span>)}</motion.div>
          <p className="font-display text-xl font-extrabold">„Mmm, savršeno! Volim te!“ 😍👍</p>
          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.5, type: "spring" }} className="text-7xl">🏅</motion.div>
          <p className="font-bold">Osvojila si medalju!</p>
          <div className="flex w-full flex-col gap-3">
            <button onClick={() => onNext(medals)} className="rounded-full bg-primary px-6 py-4 font-display text-xl font-extrabold text-primary-foreground shadow-[0_6px_0_var(--primary-dark)]">Dalje</button>
            <button onClick={onExit} className="rounded-full bg-card px-6 py-3 font-bold shadow">Glavni meni</button>
          </div>
        </div>
      )}
    </div>
  );
}
