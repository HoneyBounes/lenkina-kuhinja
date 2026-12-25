import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RECIPES, STEP_ICON, isRecipeUnlocked, type Recipe } from "./recipes";
import { Chef, Boyfriend } from "./Characters";
import { Item } from "./Food";
import { Button } from "@/components/ui/button";
import { StepView } from "./Steps";
import { ServingReaction } from "./ServingReaction";
import { loadMedals, saveMedal } from "./progress";
import { loadMuted, setMuted, sfx, stopSizzle, loadMusic, setMusic } from "./audio";

type Screen = { s: "menu" } | { s: "book" } | { s: "cook"; r: Recipe } | { s: "final" };
const FINAL = "Nije važno koliko je sve savršeno ispalo. Najlepše je to što si sve ovo pravila sa ljubavlju. Hvala ti za svaki zalogaj, svaki trud i svaki trenutak.";
const Btn = ({ children, onClick, alt }: { children: React.ReactNode; onClick: () => void; alt?: boolean }) => (
  <Button variant="ghost" size="game" onClick={() => { sfx.tap(); onClick(); }} className={`w-full rounded-full px-6 py-4 font-display text-xl font-extrabold transition active:translate-y-1 ${alt ? "bg-card text-foreground shadow-[0_6px_0_var(--border)]" : "bg-primary text-primary-foreground shadow-[0_6px_0_var(--primary-dark)]"}`}>{children}</Button>
);

export function Game() {
  const [bookPage, setBookPage] = useState(0);
  const [screen, setScreen] = useState<Screen>({ s: "menu" });
  const [medals, setMedals] = useState<string[]>([]);
  const [muted, setM] = useState(false);
  const [music, setMu] = useState(false);
  const [wantMusic, setWant] = useState(true);
  useEffect(() => { setMedals(loadMedals()); setM(loadMuted()); setWant(loadMusic()); }, []);
  useEffect(() => {
    if (!wantMusic || music) return;
    const start = () => { setMusic(true); setMu(true); };
    window.addEventListener("pointerdown", start, { once: true });
    return () => window.removeEventListener("pointerdown", start);
  }, [wantMusic, music]);
  const toggleMusic = () => { const on = !music; setMusic(on); setMu(on); setWant(on); };
  const all = medals.length >= RECIPES.length;
  return (
    <main className="game-shell kitchen-bg relative mx-auto flex max-w-md flex-col overflow-hidden">
      <Button variant="ghost" size="game" aria-label={muted ? "Uključi zvuk" : "Isključi zvuk"} onClick={() => { setMuted(!muted); setM(!muted); }}
        className="absolute right-3 top-3 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-card text-xl shadow"><Item v={muted ? "🔇" : "🔊"} /></Button>
      <Button variant="ghost" size="game" aria-label={music ? "Isključi muziku" : "Uključi muziku"} onClick={(e) => { e.stopPropagation(); toggleMusic(); }} onPointerDown={(e) => e.stopPropagation()}
        className={`absolute right-3 top-16 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-card text-xl shadow ${music ? "" : "opacity-50"}`}><Item v="🎵" /></Button>
      <AnimatePresence mode="wait">
        <motion.div key={screen.s + (screen.s === "cook" ? screen.r.id : "")} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex min-h-0 flex-1 flex-col">
          {screen.s === "menu" && (() => { const next = RECIPES.find((r) => !medals.includes(r.id) && isRecipeUnlocked(r, medals)) ?? RECIPES[0]; if (!next) return null; return (
            <div className="game-menu flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-7 py-10">
              <motion.h1 initial={{ scale: 0.6, rotate: -4 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }} className="text-center font-display text-5xl font-extrabold leading-none text-primary drop-shadow-[0_4px_0_var(--card)]">Lenkina<br />kuhinja</motion.h1>
              <div className="relative flex items-end gap-1 rounded-[3rem] bg-card/70 px-6 pb-3 pt-6 shadow-inner">
                <motion.div animate={{ y: [0, -8, 0], rotate: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}><Chef size={120} /></motion.div>
                <motion.span animate={{ scale: [1, 1.35, 1], y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} className="mb-20 text-3xl"><Item v="💕" /></motion.span>
                <motion.div animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 2.2, delay: 0.5 }}><Boyfriend size={120} /></motion.div>
              </div>
              <div className="w-full rounded-3xl bg-card p-4 shadow-[0_5px_0_var(--border)]">
                <div className="mb-2 flex justify-between text-sm font-bold"><span className="flex items-center gap-1"><Item v="🏅" /> Medalje</span><span>{medals.length}/{RECIPES.length}</span></div>
                <div className="grid grid-cols-7 gap-1">{RECIPES.map((r) => <div key={r.id} className={`flex h-9 items-center justify-center rounded-xl text-lg transition ${medals.includes(r.id) ? "bg-success/30" : "bg-muted grayscale opacity-50"}`}><Item v={isRecipeUnlocked(r, medals) ? r.emoji : "🔒"} /></div>)}</div>
                {!all && <p className="mt-3 text-center text-sm text-muted-foreground">Sledeće: <b className="text-foreground"><Item v={next.emoji} /> {next.name}</b> · {next.steps.length} koraka</p>}
              </div>
              <div className="flex w-full flex-col gap-3">
                <Btn onClick={() => setScreen({ s: "cook", r: next })}>Igraj</Btn>
                <Btn alt onClick={() => setScreen({ s: "book" })}><Item v="📖" /> Knjiga recepata</Btn>
                {all && <Btn alt onClick={() => setScreen({ s: "final" })}><Item v="💌" /> Posebna poruka</Btn>}
              </div>
            </div>
          ); })()}
          {screen.s === "book" && (
            <div className="game-book flex min-h-0 flex-1 flex-col px-5 py-4">
              <Button variant="ghost" size="game" onClick={() => setScreen({ s: "menu" })} className="mb-3 font-bold text-muted-foreground">← Nazad</Button>
              <h2 className="mb-1 font-display text-3xl font-extrabold">Knjiga recepata</h2>
              <p className="mb-4 text-muted-foreground"><Item v="🏅" /> {medals.length}/{RECIPES.length} medalja</p>
              <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3 pb-2">
                {RECIPES.slice(bookPage * 4, bookPage * 4 + 4).map((r, i) => (
                  <Button variant="ghost" size="game" key={r.id} disabled={!isRecipeUnlocked(r, medals)} onClick={() => { if (!isRecipeUnlocked(r, medals)) return; sfx.tap(); setScreen({ s: "cook", r }); }} className="recipe-card relative min-h-0 rounded-3xl bg-card p-3 block text-left [&_svg]:size-[1em] shadow-[0_5px_0_var(--border)] active:translate-y-1">
                    {medals.includes(r.id) && <span className="absolute right-2 top-2 text-2xl"><Item v="🏅" /></span>}
                    <div className="text-5xl"><Item v={isRecipeUnlocked(r, medals) ? r.emoji : "🔒"} /></div>
                    <div className="mt-2 text-xs font-bold text-muted-foreground">Recept {bookPage * 4 + i + 1}</div>
                    <div className="font-display font-extrabold leading-tight">{isRecipeUnlocked(r, medals) ? r.name : "Tajni recept"}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{isRecipeUnlocked(r, medals) ? r.desc : "Iznenađenje posle 12 medalja"}</div>
                    {isRecipeUnlocked(r, medals) && <div className="mt-2 flex flex-wrap gap-0.5 text-xs">{[...new Set(r.steps.map((st) => STEP_ICON[st.kind]))].map((ic) => <span key={ic}><Item v={ic} /></span>)}</div>}
                  </Button>
                ))}
              </div>
              <div className="mt-2 flex shrink-0 items-center justify-between gap-2">
                <Button variant="ghost" size="game" aria-label="Prethodna stranica recepata" disabled={bookPage === 0} onClick={() => setBookPage((p) => p - 1)} className="h-11 w-11 rounded-full bg-card">←</Button>
                <span className="text-sm font-bold" aria-live="polite">{bookPage + 1}/{Math.ceil(RECIPES.length / 4)}</span>
                <Button variant="ghost" size="game" aria-label="Sledeća stranica recepata" disabled={bookPage >= Math.ceil(RECIPES.length / 4) - 1} onClick={() => setBookPage((p) => p + 1)} className="h-11 w-11 rounded-full bg-card">→</Button>
              </div>
            </div>
          )}
          {screen.s === "cook" && <Cook recipe={screen.r} onExit={() => { stopSizzle(); setScreen({ s: "menu" }); }}
            onWin={(id) => setMedals(saveMedal(id))} hasMedal={medals.includes(screen.r.id)} medalsCount={medals.length}
            onNext={(m) => { const ms = m; if (ms.length >= RECIPES.length) return setScreen({ s: "final" }); const n = RECIPES.find((r) => !ms.includes(r.id) && isRecipeUnlocked(r, ms)); setScreen(n ? { s: "cook", r: n } : { s: "book" }); }} medals={medals} />}
          {screen.s === "final" && (
            <div className="game-ending flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
              {Array.from({ length: 14 }).map((_, i) => <motion.span key={i} className="pointer-events-none absolute text-2xl" style={{ left: `${(i * 41) % 95}%` }} initial={{ y: 900 }} animate={{ y: -100 }} transition={{ repeat: Infinity, duration: 5 + (i % 4), delay: i * 0.4 }}><Item v="❤" /></motion.span>)}
              <h2 className="font-display text-4xl font-extrabold text-primary">Sve medalje! <Item v="🏅" /></h2>
              <div className="flex items-end"><Chef size={140} /><motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="mb-20 text-5xl"><Item v="❤" /></motion.span><Boyfriend size={140} love /></div>
              <div className="flex flex-wrap justify-center gap-2 text-4xl">{RECIPES.map((r) => <span key={r.id}><Item v={r.emoji} /></span>)}</div>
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
    <div className="game-cook flex min-h-0 flex-1 flex-col px-4 pb-3 pt-3">
      <div className="flex items-center gap-2 pr-12">
        <Button variant="ghost" size="game" onClick={onExit} aria-label="Nazad" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-xl shadow">←</Button>
        <div className="relative flex-1 rounded-full bg-card p-1 shadow-inner">
          <motion.div className="absolute inset-y-1 left-1 rounded-full bg-success/40" animate={{ width: `calc(${Math.min(i, total) / total} * (100% - 0.5rem))` }} transition={{ type: "spring", bounce: 0.3 }} />
          <div className="relative flex justify-between gap-0.5">{recipe.steps.map((st, k) => <motion.div key={k} animate={k === i ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ repeat: k === i ? Infinity : 0, duration: 1.2 }}
            className={`flex aspect-square min-w-0 max-w-6 flex-1 items-center justify-center rounded-full text-[9px] ${k < i ? "bg-success" : k === i ? "bg-primary ring-2 ring-card" : "bg-muted opacity-60"}`}>{k < i ? "✓" : <Item v={STEP_ICON[st.kind]} />}</motion.div>)}</div>
        </div>
      </div>
      <p className="mt-2 text-center font-display font-extrabold text-muted-foreground"><Item v={recipe.emoji} /> {recipe.name}</p>
      {!finished && step ? (
        <div className="flex min-h-0 flex-1 flex-col items-center">
          <motion.div key={i} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="game-instruction my-3 flex shrink-0 items-center gap-2 rounded-3xl bg-card px-4 py-3 shadow">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-secondary"><div className="-mt-1">{recipe.chef === "boyfriend" ? <Boyfriend size={56} /> : <Chef size={56} />}</div></div>
            <div><div className="text-xs font-bold text-muted-foreground">Korak {i + 1} od {total}</div><div className="font-display text-lg font-extrabold leading-tight">{step.text}</div></div>
          </motion.div>
          <div className="flex w-full min-h-0 min-w-0 flex-1 items-center justify-center"><StepView key={i} step={step} onDone={next} /></div>
        </div>
      ) : (
        <div className="game-serving flex min-h-0 flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="relative flex w-full max-w-xs items-end">
            <ServingReaction recipeId={recipe.id} forChef={recipe.chef === "boyfriend"} />
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, k) => <motion.span key={k} className="absolute text-2xl" style={{ left: `${8 + k * 17}%`, top: `${12 + (k % 3) * 18}%` }}
                initial={{ opacity: 0, y: 25, scale: 0.4 }} animate={{ opacity: [0, 1, 0], y: -65, scale: [0.4, 1.15, 0.8], rotate: k % 2 ? 12 : -12 }}
                transition={{ repeat: Infinity, duration: 2.1, delay: k * 0.28, ease: "easeOut" }}><Item v={k % 3 === 0 ? "✨" : "❤"} /></motion.span>)}
            </div>
          </div>
          <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.4 }} className="relative rounded-[2.5rem] bg-card p-4 shadow-xl [background-image:repeating-linear-gradient(45deg,color-mix(in_oklab,var(--primary)_12%,transparent)_0_14px,transparent_14px_28px)]">
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-[14px] border-plate-rim bg-paper shadow-[inset_0_6px_14px_-6px_var(--ink),0_10px_20px_-8px_var(--ink)]">
              <span className={`${recipe.id === "taljatele" ? "text-[128px]" : "text-[88px]"} leading-none drop-shadow-lg`}><Item v={recipe.id === "brookie" ? "brookie" : recipe.id === "taljatele" ? "pasta" : recipe.dish[0] ?? ""} /></span>
              {recipe.dish.slice(1).map((d, k) => <motion.span key={k} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + k * 0.15 }} className="absolute text-4xl drop-shadow" style={k === 0 ? { left: 6, bottom: 14 } : { right: 6, bottom: 14 }}><Item v={d} /></motion.span>)}
              {[0, 1, 2].map((k) => <motion.span key={`st${k}`} className="pointer-events-none absolute -top-6 h-10 w-2 rounded-full bg-card/80 blur-[2px]" style={{ left: 70 + k * 22 }} animate={{ y: [0, -24], opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 1.8, delay: k * 0.5 }} />)}
            </div>
            <span className="absolute -left-2 top-1/2 -translate-y-1/2 text-3xl"><Item v="🍴" /></span>
          </motion.div>
          <p className="font-display text-3xl font-extrabold text-primary">Savršeno!</p>
          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.5, type: "spring" }} className="text-7xl"><Item v="🏅" /></motion.div>
          
          <div className="flex w-full flex-col gap-3">
            <Button variant="ghost" size="game" onClick={() => onNext(medals)} className="rounded-full bg-primary px-6 py-4 font-display text-xl font-extrabold text-primary-foreground shadow-[0_6px_0_var(--primary-dark)]">Dalje</Button>
            <Button variant="ghost" size="game" onClick={onExit} className="rounded-full bg-card px-6 py-3 font-bold shadow">Glavni meni</Button>
          </div>
        </div>
      )}
    </div>
  );
}
