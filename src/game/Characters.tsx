// Two simple blobs, same size and complexity; only hair and eye color differ.
function Blob({ size, hair, eye, love, accessory }: { size: number; hair: React.ReactNode; eye: string; love?: boolean | undefined; accessory: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <ellipse cx="100" cy="186" rx="62" ry="9" fill="var(--ink)" opacity=".12" />
      <path d="M100 30 C160 30 175 90 172 130 C170 170 140 185 100 185 C60 185 30 170 28 130 C25 90 40 30 100 30Z" fill="var(--skin)" />
      {accessory}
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
    hair={<path d="M100 26 C40 26 22 80 24 120 L26 150 C34 150 40 140 42 120 C46 85 60 66 100 62 C140 66 154 85 158 120 C160 140 166 150 174 150 L176 120 C178 80 160 26 100 26Z" fill="var(--hair-red)" />}
    accessory={<path d="M62 160 h76 v12 q-38 18 -76 0z" fill="var(--apron)" />} />;
}
export function Boyfriend({ size = 140, love }: { size?: number; love?: boolean | undefined }) {
  return <Blob size={size} eye="var(--eye-brown)" love={love}
    hair={<><path d="M42 78 C50 36 150 36 158 78 C140 62 60 62 42 78Z" fill="var(--hair-brown)" /><path d="M40 80 C38 90 38 98 40 104 L46 82Z M160 80 C162 90 162 98 160 104 L154 82Z" fill="var(--hair-brown)" opacity=".45" /></>}
    accessory={<path d="M70 165 l30 10 l30 -10 v8 l-30 10 l-30 -10z" fill="var(--shirt)" />} />;
}
