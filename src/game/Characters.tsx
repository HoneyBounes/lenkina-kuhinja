export function Chef({ size = 140, happy = true }: { size?: number; happy?: boolean }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 200 250" aria-label="Kuvarica">
      <path d="M40 120 Q30 40 100 30 Q170 40 160 120 L165 160 Q150 150 145 125 L55 125 Q50 150 35 160 Z" fill="var(--hair-red)" />
      <rect x="55" y="185" width="90" height="70" rx="30" fill="var(--sweater)" />
      <path d="M72 190 h56 v60 h-56 z" fill="var(--apron)" />
      <circle cx="100" cy="200" r="5" fill="var(--blush)" />
      <ellipse cx="100" cy="115" rx="52" ry="58" fill="var(--skin)" />
      <path d="M48 100 Q60 45 110 50 Q150 55 152 100 Q130 70 100 75 Q70 72 48 100" fill="var(--hair-red)" />
      <ellipse cx="80" cy="118" rx="9" ry="11" fill="var(--paper)" /><ellipse cx="120" cy="118" rx="9" ry="11" fill="var(--paper)" />
      <circle cx="81" cy="120" r="7" fill="var(--eye-blue)" /><circle cx="121" cy="120" r="7" fill="var(--eye-blue)" />
      <circle cx="82" cy="121" r="3" fill="var(--ink)" /><circle cx="122" cy="121" r="3" fill="var(--ink)" />
      <circle cx="84" cy="117" r="2" fill="var(--paper)" /><circle cx="124" cy="117" r="2" fill="var(--paper)" />
      <ellipse cx="68" cy="138" rx="8" ry="5" fill="var(--blush)" opacity=".7" /><ellipse cx="132" cy="138" rx="8" ry="5" fill="var(--blush)" opacity=".7" />
      <path d={happy ? "M88 143 Q100 156 112 143" : "M90 147 h20"} stroke="var(--ink)" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export function Boyfriend({ size = 140, love = false }: { size?: number; love?: boolean }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 200 250" aria-label="Momak">
      <rect x="52" y="180" width="96" height="75" rx="30" fill="var(--shirt)" />
      <ellipse cx="100" cy="115" rx="50" ry="58" fill="var(--skin-m)" />
      <path d="M52 105 Q50 55 100 52 Q150 55 148 105 Q146 85 140 80 Q100 62 60 80 Q54 88 52 105" fill="var(--hair-brown)" />
      <path d="M52 105 Q52 90 56 86 L58 112 Z M148 105 Q148 90 144 86 L142 112 Z" fill="var(--hair-brown)" opacity=".45" />
      <ellipse cx="50" cy="120" rx="7" ry="11" fill="var(--skin-m)" /><ellipse cx="150" cy="120" rx="7" ry="11" fill="var(--skin-m)" />
      {love ? (<>
        <path d="M72 112 c0-8 12-8 10 0 c-2-8 10-8 10 0 c0 8-10 14-10 14 s-10-6-10-14z" fill="var(--heart)" />
        <path d="M110 112 c0-8 12-8 10 0 c-2-8 10-8 10 0 c0 8-10 14-10 14 s-10-6-10-14z" fill="var(--heart)" />
      </>) : (<>
        <circle cx="81" cy="118" r="7" fill="var(--eye-brown)" /><circle cx="119" cy="118" r="7" fill="var(--eye-brown)" />
        <circle cx="83" cy="115" r="2" fill="var(--paper)" /><circle cx="121" cy="115" r="2" fill="var(--paper)" />
      </>)}
      <path d="M72 102 h18 M110 102 h18" stroke="var(--hair-brown)" strokeWidth="4" strokeLinecap="round" />
      <path d="M86 142 Q100 156 114 142" stroke="var(--ink)" strokeWidth="4" fill={love ? "var(--blush)" : "none"} strokeLinecap="round" />
    </svg>
  );
}
