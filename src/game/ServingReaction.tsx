import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Boyfriend, Chef } from "./Characters";
import { sfx2 } from "./audio";

const SWEETS = new Set(["kiflice", "kolacici", "brookie", "pops", "palacinke"]);

export function ServingReaction({ recipeId, forChef = false }: { recipeId: string; forChef?: boolean }) {
  const [tasted, setTasted] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const bite = setTimeout(() => sfx2.crunch(), 650);
    const reaction = setTimeout(() => setTasted(true), 1600);
    return () => { clearTimeout(bite); clearTimeout(reaction); };
  }, []);
  const quote = forChef ? "Sad je moj red da uživam. Hvala ti, ljubavi! ❤️" : recipeId === "palacinke" ? "Za ove palačinke uvek ima mesta! ❤️"
    : SWEETS.has(recipeId) ? "Slatko kao ti! ❤️" : "Najlepši zalogaj je onaj koji ti napraviš! ❤️";
  return <div className="relative flex min-h-56 w-full flex-col items-center justify-end pt-16">
    {tasted && <motion.p role="status" initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
      className="absolute top-0 max-w-64 rounded-2xl bg-card px-4 py-3 font-display text-lg font-bold leading-tight text-foreground shadow">
      {quote}<span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-card" />
    </motion.p>}
    <motion.div animate={reduced ? {} : tasted ? { y: [0, -9, 0], rotate: [0, -4, 4, 0] } : { scaleX: [1, 1.04, 1], scaleY: [1, 0.97, 1] }}
      transition={{ duration: tasted ? 0.8 : 0.35, repeat: tasted ? 0 : 3 }}>
      {forChef ? <Chef size={150} love={tasted} /> : <Boyfriend size={150} love={tasted} />}
    </motion.div>
  </div>;
}