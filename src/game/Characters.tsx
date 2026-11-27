import { useId } from "react";
// Two simple blobs, same size and complexity; only hair and eye color differ.
const BODY = "M100 30 C160 30 175 90 172 130 C170 170 140 185 100 185 C60 185 30 170 28 130 C25 90 40 30 100 30Z";
function Blob({ size, hair, eye, love, accessory }: { size: number; hair: React.ReactNode; eye: string; love?: boolean | undefined; accessory: React.ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <ellipse cx="100" cy="186" rx="62" ry="9" fill="var(--ink)" opacity=".12" />
      <defs><clipPath id={`b${id}`}><path d={BODY} /></clipPath></defs>
      <path d={BODY} fill="var(--skin)" />
      <g clipPath={`url(#b${id})`}>{accessory}</g>
      {hair}
      {love ? (<>
        <path d="M62 102 c0-10 15-10 13 0 c-2-10 13-10 13 0 c0 10-13 17-13 17 s-13-7-13-17z" fill="var(--heart)" />
        <path d="M112 102 c0-10 15-10 13 0 c-2-10 13-10 13 0 c0 10-13 17-13 17 s-13-7-13-17z" fill="var(--heart)" />
      </>) : (<>
        <circle cx="75" cy="106" r="10" fill={eye} /><circle cx="125" cy="106" r="10" fill={eye} />
        <circle cx="78" cy="102" r="3.5" fill="var(--paper)" /><circle cx="128" cy="102" r="3.5" fill="var(--paper)" />
      </>)}
      <ellipse cx="58" cy="128" rx="10" ry="6" fill="var(--blush)" opacity=".8" /><ellipse cx="142" cy="128" rx="10" ry="6" fill="var(--blush)" opacity=".8" />
      <path d="M86 130 Q100 145 114 130" stroke="var(--ink)" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export function Chef({ size = 140, love }: { size?: number; love?: boolean | undefined }) {
  return <Blob size={size} eye="var(--eye-blue)" love={love}
    hair={<><path d="M100 24 C38 24 18 80 22 125 C24 148 30 160 40 162 C44 140 42 110 50 86 C70 76 130 76 150 86 C158 110 156 140 160 162 C170 160 176 148 178 125 C182 80 162 24 100 24Z" fill="var(--hair-red)" /><path d="M52 84 C70 60 90 70 100 78 C110 66 132 62 148 84 C130 74 112 80 100 86 C88 78 70 76 52 84Z" fill="var(--hair-red)" /></>}
    accessory={<><rect x="0" y="150" width="200" height="60" fill="var(--sweater)" /><path d="M64 146 h72 v8 q20 2 50 0 V200 H14 V154 q30 2 50 0z" fill="var(--apron)" /><path d="M72 146 L58 118 M128 146 L142 118" stroke="var(--apron)" strokeWidth="5" /><rect x="86" y="160" width="28" height="14" rx="4" fill="var(--paper)" opacity=".7" /></>} />;
}
export function Boyfriend({ size = 140, love }: { size?: number; love?: boolean | undefined }) {
  return <Blob size={size} eye="var(--eye-brown)" love={love}
    hair={<path d="M38 84 C38 40 70 24 100 24 C130 24 162 40 162 84 L150 72 L140 80 L128 66 L114 76 L100 62 L86 76 L72 66 L60 80 L50 72Z" fill="var(--hair-brown)" />}
    accessory={<><path d="M0 150 Q100 162 200 150 V200 H0Z" fill="var(--shirt)" /><path d="M84 153 L100 170 L116 153" stroke="var(--paper)" strokeWidth="5" fill="none" strokeLinejoin="round" /><circle cx="100" cy="180" r="3" fill="var(--paper)" /></>} />;
}
