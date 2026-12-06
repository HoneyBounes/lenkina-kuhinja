let ctx: AudioContext | null = null;
let muted = false;
export function setMuted(m: boolean) { muted = m; if (typeof window !== "undefined") localStorage.setItem("kuhinjica-muted", m ? "1" : "0"); if (m) stopSizzle(); }
export function loadMuted() { muted = localStorage.getItem("kuhinjica-muted") === "1"; return muted; }
function ac() { if (!ctx) ctx = new AudioContext(); if (ctx.state === "suspended") void ctx.resume(); return ctx; }
function tone(freq: number, dur: number, type: OscillatorType = "sine", vol = 0.15, delay = 0) {
  if (muted) return; const a = ac(); const o = a.createOscillator(); const g = a.createGain();
  o.type = type; o.frequency.value = freq; const t = a.currentTime + delay;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur: number, freq: number, vol = 0.2) {
  if (muted) return null; const a = ac(); const len = Math.floor(a.sampleRate * dur);
  const b = a.createBuffer(1, len, a.sampleRate); const d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq;
  const g = a.createGain(); g.gain.setValueAtTime(vol, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
  s.connect(f).connect(g).connect(a.destination); s.start(); return s;
}
export const sfx = {
  chop: () => { noise(0.08, 2500, 0.4); tone(180, 0.08, "triangle", 0.2); },
  pop: () => { tone(500, 0.08, "sine", 0.2); tone(800, 0.1, "sine", 0.15, 0.05); },
  swish: () => noise(0.12, 900, 0.08),
  tap: () => tone(660, 0.06, "triangle", 0.1),
  step: () => { tone(660, 0.12, "sine", 0.15); tone(880, 0.18, "sine", 0.15, 0.1); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, "triangle", 0.18, i * 0.12)),
};
let sizzle: { s: AudioBufferSourceNode; g: GainNode } | null = null;
export function startSizzle(kind: "fry" | "boil" | "bake" | "deep" | "pour") {
  if (muted || sizzle) return; const a = ac(); const len = a.sampleRate * 2;
  const b = a.createBuffer(1, len, a.sampleRate); const d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < (kind === "boil" ? 0.02 : kind === "pour" ? 0.6 : 0.3) ? 1 : 0.15);
  if (kind === "boil") {
    // Rounded, irregular bubble pops over a quiet watery bed.
    for (let bubble = 0; bubble < 18; bubble++) {
      const start = Math.floor(Math.random() * (len - a.sampleRate * 0.12));
      const duration = Math.floor(a.sampleRate * (0.035 + Math.random() * 0.07));
      for (let j = 0; j < duration; j++) {
        const envelope = Math.sin(Math.PI * j / duration) ** 2;
        d[start + j] = (d[start + j] ?? 0) * 0.2 + Math.sin(j / a.sampleRate * Math.PI * 2 * (260 + 180 * j / duration)) * envelope * 0.65;
      }
    }
  }
  const s = a.createBufferSource(); s.buffer = b; s.loop = true; const f = a.createBiquadFilter();
  f.type = kind === "boil" || kind === "bake" || kind === "pour" ? "lowpass" : "highpass"; f.frequency.value = kind === "pour" ? 1200 : kind === "boil" ? 600 : kind === "bake" ? 300 : 3000;
  const g = a.createGain(); g.gain.value = kind === "deep" ? 0.25 : 0.15; s.connect(f).connect(g).connect(a.destination); s.start(); sizzle = { s, g };
}
export function stopSizzle() { if (sizzle) { try { sizzle.s.stop(); } catch { /* noop */ } sizzle = null; } }
export const sfx2 = {
  slice: () => { noise(0.15, 4000, 0.35); tone(220, 0.06, "square", 0.08, 0.05); },
  thud: () => { tone(110, 0.15, "sine", 0.35); noise(0.06, 400, 0.2); },
  shake: () => noise(0.07, 6000, 0.12),
  flip: () => { tone(400, 0.08, "triangle", 0.15); tone(700, 0.1, "triangle", 0.12, 0.06); },
  ding: () => { tone(1320, 0.6, "sine", 0.2); tone(1760, 0.6, "sine", 0.12, 0.05); },
  crunch: () => { noise(0.11, 3400, 0.09); tone(140, 0.07, "triangle", 0.04); },
  click: () => tone(1200, 0.03, "square", 0.06),
  splat: () => { noise(0.1, 700, 0.25); tone(160, 0.1, "sine", 0.15); },
  wrong: () => tone(200, 0.15, "sawtooth", 0.08),
};
// Nežna lo-fi muzika generisana u pregledaču, bez spoljnih fajlova.
let musicTimer: ReturnType<typeof setInterval> | null = null;
let musicStep = 0;
const CHORDS = [[262, 330, 392, 494], [220, 262, 330, 392], [175, 220, 262, 330], [196, 247, 294, 349]];
const MELODY = [659, 0, 587, 523, 0, 494, 523, 0, 440, 0, 494, 523, 587, 0, 523, 0];
function musicTick() {
  const c = CHORDS[Math.floor(musicStep / 8) % CHORDS.length] ?? [262, 330, 392, 494];
  if (musicStep % 8 === 0) c.forEach((f, i) => tone(f, 2.6, "sine", 0.035, i * 0.04));
  if (musicStep % 4 === 0) tone((c[0] ?? 262) / 2, 0.9, "triangle", 0.06);
  const m = MELODY[musicStep % MELODY.length] ?? 0;
  if (m && musicStep % 2 === 0) tone(m, 0.45, "triangle", 0.03);
  musicStep++;
}
export function loadMusic() { return localStorage.getItem("kuhinjica-music") !== "0"; }
export function setMusic(on: boolean) {
  localStorage.setItem("kuhinjica-music", on ? "1" : "0");
  if (on && !musicTimer) { musicStep = 0; musicTick(); musicTimer = setInterval(musicTick, 340); }
  if (!on && musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}
