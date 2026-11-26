const KEY = "kuhinjica-medalje";
export function loadMedals(): string[] { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } }
export function saveMedal(id: string): string[] { const m = loadMedals(); if (!m.includes(id)) m.push(id); localStorage.setItem(KEY, JSON.stringify(m)); return m; }
