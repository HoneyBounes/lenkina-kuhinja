import type { ReactNode } from "react";

const labels: Record<string, string> = {
  noodles: "Taljatele", pasta: "Taljatele bolonjeze", mozzarella: "Mocarela", "🍝": "Taljatele bolonjeze", "🫙": "Tegla", "🫒": "Ulje",
  "🫑": "Paprika", "🫓": "Tortilja", "🫧": "Mehurići", brookie: "Brookie",
};


const S = "var(--ink)";
/** Simple original drawings that replace emoji glyphs everywhere in the game. */
const ART: Record<string, ReactNode> = {
  "🍅": <><circle cx="32" cy="36" r="22" fill="var(--f-tomato)" /><path d="M22 16 l10 6 l10 -6 l-4 9 h-12z" fill="var(--f-lettuce)" /><ellipse cx="22" cy="30" rx="5" ry="3" fill="var(--paper)" opacity=".5" /></>,
  "🥕": <><path d="M40 16 L14 54 Q12 58 16 56 L50 28 Q50 18 40 16z" fill="var(--f-veg)" /><path d="M42 18 l6 -12 M46 22 l12 -6 M44 20 l10 -10" stroke="var(--f-lettuce)" strokeWidth="5" strokeLinecap="round" /><path d="M26 36 l5 3 M20 45 l4 3" stroke={S} strokeWidth="2" opacity=".3" /></>,
  "🧅": <><path d="M32 8 Q30 18 22 22 Q8 30 12 46 Q18 58 32 58 Q46 58 52 46 Q56 30 42 22 Q34 18 32 8z" fill="var(--f-onion)" /><path d="M32 14 Q22 32 26 56 M32 14 Q42 32 38 56" stroke={S} strokeWidth="1.5" fill="none" opacity=".25" /></>,
  "🧄": <><path d="M32 10 Q28 22 18 28 Q8 40 18 52 Q32 60 46 52 Q56 40 46 28 Q36 22 32 10z" fill="var(--paper)" stroke="var(--f-onion)" strokeWidth="2" /><path d="M32 22 v34 M24 30 Q20 44 26 54 M40 30 Q44 44 38 54" stroke="var(--f-onion)" strokeWidth="2" fill="none" /></>,
  "🥬": <><path d="M32 58 C10 56 6 30 16 18 C24 8 40 8 48 18 C58 30 54 56 32 58z" fill="var(--f-lettuce)" /><path d="M32 58 V20 M32 34 l-10 -8 M32 44 l12 -10" stroke="var(--paper)" strokeWidth="2.5" fill="none" opacity=".7" /></>,
  "🌿": <><path d="M32 60 V14" stroke="var(--f-lettuce)" strokeWidth="3" /><path d="M32 22 Q18 16 16 26 Q26 30 32 26 M32 34 Q46 26 50 36 Q40 42 32 38 M32 46 Q18 40 16 50 Q26 54 32 50 M32 16 Q36 6 42 10 Q38 18 32 18" fill="var(--f-lettuce)" /></>,
  "🥔": <><ellipse cx="32" cy="34" rx="25" ry="18" fill="var(--f-golden)" transform="rotate(-15 32 34)" />{[[22,30],[38,26],[42,40],[28,42]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="1.8" fill="var(--f-dough-dark)" />)}</>,
  "🥑": <><path d="M32 6 C46 6 54 30 54 42 C54 54 44 60 32 60 C20 60 10 54 10 42 C10 30 18 6 32 6z" fill="var(--f-lettuce)" /><path d="M32 12 C42 12 48 32 48 42 C48 50 40 55 32 55 C24 55 16 50 16 42 C16 32 22 12 32 12z" fill="var(--f-cheese)" opacity=".7" /><circle cx="32" cy="42" r="9" fill="var(--f-dough-dark)" /></>,
  "🌶": <><path d="M46 14 Q52 10 54 4" stroke="var(--f-lettuce)" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M44 14 Q54 20 48 34 Q38 54 10 58 Q30 44 34 22 Q36 12 44 14z" fill="var(--f-tomato)" /><path d="M40 22 Q38 34 30 42" stroke="var(--paper)" strokeWidth="2" opacity=".5" fill="none" /></>,
  "🍗": <><path d="M14 50 l-6 4 q-4 4 0 6 q2 4 6 0 l4 -6z" fill="var(--paper)" stroke="var(--f-dough-dark)" strokeWidth="1.5" /><ellipse cx="36" cy="28" rx="20" ry="18" fill="var(--f-golden)" /><path d="M24 40 L16 50" stroke="var(--paper)" strokeWidth="7" strokeLinecap="round" /><ellipse cx="30" cy="22" rx="6" ry="3" fill="var(--paper)" opacity=".35" /></>,
  "🍖": <><path d="M12 52 L24 40" stroke="var(--paper)" strokeWidth="7" strokeLinecap="round" /><circle cx="10" cy="54" r="5" fill="var(--paper)" /><ellipse cx="38" cy="26" rx="20" ry="16" fill="var(--f-meat)" /><ellipse cx="38" cy="26" rx="12" ry="9" fill="var(--f-meat-raw)" opacity=".6" /></>,
  "🥩": <><path d="M10 34 C8 16 30 8 44 14 C58 20 58 40 48 50 C36 60 12 54 10 34z" fill="var(--f-meat-raw)" /><path d="M16 32 C18 22 34 16 44 22" stroke="var(--paper)" strokeWidth="3" fill="none" opacity=".7" /><circle cx="38" cy="38" r="4" fill="var(--paper)" opacity=".6" /></>,
  "🧀": <><path d="M6 44 L52 18 L58 30 V50 H6z" fill="var(--f-cheese)" /><path d="M6 44 L52 18 L58 30 L6 44" fill="var(--f-golden)" opacity=".5" />{[[20,46,3],[38,42,4],[50,46,2.5]].map(([x,y,r],i)=><circle key={i} cx={x} cy={y} r={r} fill="var(--f-golden)" />)}</>,
  "🧈": <><path d="M8 38 L28 26 L56 32 L36 46z" fill="var(--paper)" /><path d="M14 36 L30 28 L50 32 L34 40z" fill="var(--f-cheese)" /><path d="M14 36 V42 L34 46 L50 38 V32 L34 40z" fill="var(--f-golden)" /></>,
  "🥚": <><ellipse cx="32" cy="36" rx="18" ry="23" fill="var(--paper)" stroke="var(--f-dough)" strokeWidth="2" /><ellipse cx="25" cy="27" rx="4" ry="7" fill="var(--card)" opacity=".8" /></>,
  "🥛": <><path d="M20 4 h24 v8 l6 10 v34 q0 4 -4 4 H18 q-4 0 -4 -4 V22 l6 -10z" fill="var(--paper)" stroke="var(--steel-dark)" strokeWidth="2" /><rect x="20" y="2" width="24" height="6" rx="2" fill="var(--shirt)" /><rect x="14" y="30" width="36" height="16" fill="var(--shirt)" /><path d="M22 38 q4 -4 8 0 t8 0" stroke="var(--paper)" strokeWidth="2.5" fill="none" /></>,
  "💧": <><rect x="25" y="2" width="14" height="7" rx="2" fill="var(--shirt)" /><path d="M26 9 h12 v6 q12 4 12 14 v26 q0 5 -5 5 H19 q-5 0 -5 -5 V29 q0 -10 12 -14z" fill="var(--water)" fillOpacity=".55" stroke="var(--shirt)" strokeWidth="2" /><path d="M14 36 h36 M14 46 h36" stroke="var(--paper)" strokeWidth="2" opacity=".6" /><path d="M20 30 v20" stroke="var(--paper)" strokeWidth="3" opacity=".7" /></>,
  "🌾": <><path d="M14 22 h36 l-4 34 q-1 4 -5 4 H23 q-4 0 -5 -4z" fill="var(--paper)" stroke="var(--f-dough)" strokeWidth="2" /><path d="M14 22 q18 -12 36 0" fill="var(--f-flour)" /><path d="M32 30 v20 M26 34 l6 4 l6 -4 M26 42 l6 4 l6 -4" stroke="var(--f-golden)" strokeWidth="2.5" fill="none" /></>,
  "🧂": <><rect x="20" y="6" width="24" height="12" rx="6" fill="var(--steel)" />{[26,32,38].map((x)=><circle key={x} cx={x} cy="11" r="1.5" fill={S} />)}<path d="M18 18 h28 l4 38 q0 4 -4 4 H18 q-4 0 -4 -4z" fill="var(--paper)" stroke="var(--steel-dark)" strokeWidth="2" /><rect x="18" y="32" width="28" height="14" fill="var(--f-flour)" /></>,
  "🍫": <><rect x="12" y="8" width="40" height="50" rx="4" fill="var(--f-choc)" />{[0,1,2].map((r)=>[0,1].map((c)=><rect key={`${r}${c}`} x={16+c*18} y={12+r*15} width="14" height="11" rx="2" fill="var(--f-dough-dark)" opacity=".5" />))}<path d="M12 40 L52 30 V58 H12z" fill="var(--primary)" /></>,
  "🍯": <><rect x="16" y="10" width="32" height="8" rx="3" fill="var(--f-dough-dark)" /><path d="M14 18 h36 v32 q0 10 -18 10 q-18 0 -18 -10z" fill="var(--f-golden)" /><rect x="20" y="30" width="24" height="12" rx="3" fill="var(--paper)" opacity=".8" /></>,
  "🍬": <><circle cx="32" cy="32" r="14" fill="var(--f-icing-pink)" /><path d="M18 32 L6 22 V42z M46 32 L58 22 V42z" fill="var(--f-icing-pink)" /><path d="M26 22 Q34 32 26 42 M36 20 Q44 32 36 44" stroke="var(--paper)" strokeWidth="3" fill="none" /></>,
  "⚪": <><ellipse cx="32" cy="38" rx="24" ry="18" fill="var(--f-dough)" /><ellipse cx="26" cy="30" rx="8" ry="4" fill="var(--paper)" opacity=".5" /></>,
  "🍞": <><path d="M10 30 Q10 12 32 12 Q54 12 54 30 V52 H10z" fill="var(--f-bun)" /><path d="M16 30 Q16 18 32 18 Q48 18 48 30 V46 H16z" fill="var(--f-dough)" /></>,
  "🥫": <><ellipse cx="32" cy="12" rx="18" ry="5" fill="var(--steel)" /><path d="M14 12 V54 Q32 60 50 54 V12" fill="var(--f-sauce)" /><rect x="14" y="24" width="36" height="18" fill="var(--paper)" /><circle cx="32" cy="33" r="6" fill="var(--f-tomato)" /></>,
  "🥐": <><path d="M6 44 Q10 22 32 18 Q54 22 58 44 Q50 34 32 32 Q14 34 6 44z" fill="var(--f-golden)" /><path d="M20 24 Q24 32 22 36 M32 20 V32 M44 24 Q40 32 42 36" stroke="var(--f-dough-dark)" strokeWidth="2.5" fill="none" /></>,
  "🍪": <><circle cx="32" cy="32" r="24" fill="var(--f-golden)" stroke="var(--f-dough-dark)" strokeWidth="2" />{[[22,24],[38,20],[42,38],[26,40],[34,30]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3.5" fill="var(--f-choc)" />)}</>,
  "🍟": <><path d="M18 20 l-2 -14 M26 18 l0 -16 M34 18 l2 -14 M42 20 l4 -12 M22 20 l-6 -10 M38 20 l0 -16" stroke="var(--f-golden)" strokeWidth="5" strokeLinecap="round" /><path d="M12 22 h40 l-6 36 H18z" fill="var(--f-tomato)" /><path d="M24 34 q8 8 16 0" stroke="var(--paper)" strokeWidth="3" fill="none" /></>,
  "🍔": <><path d="M8 30 Q8 10 32 10 Q56 10 56 30z" fill="var(--f-bun)" /><path d="M6 32 q6 6 13 0 t13 0 t13 0 t13 0" fill="var(--f-lettuce)" /><rect x="8" y="36" width="48" height="8" rx="4" fill="var(--f-meat)" /><path d="M6 36 h52 l-6 4 h-40z" fill="var(--f-cheese)" /><path d="M8 46 h48 q0 10 -10 10 H18 q-10 0 -10 -10z" fill="var(--f-bun)" />{[22,32,42].map((x)=><ellipse key={x} cx={x} cy="18" rx="2" ry="1.2" fill="var(--paper)" />)}</>,
  "🌯": <><path d="M14 12 L46 8 Q56 10 54 20 L30 58 Q22 62 16 56 Q8 48 14 12z" fill="var(--f-tortilla)" stroke="var(--f-dough-dark)" strokeWidth="2" /><path d="M14 12 L46 8 Q40 18 30 18 Q20 18 14 12z" fill="var(--f-lettuce)" /><path d="M20 14 l4 4 m8 -4 l4 3" stroke="var(--f-tomato)" strokeWidth="3" /></>,
  "🍕": <><path d="M10 14 Q32 4 54 14 L32 60z" fill="var(--f-cheese)" /><path d="M10 14 Q32 4 54 14 L52 20 Q32 10 12 20z" fill="var(--f-golden)" />{[[30,24],[38,34],[26,38]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill="var(--f-tomato)" />)}<circle cx="36" cy="22" r="2" fill="var(--f-lettuce)" /></>,
  "🥤": <><path d="M16 16 h32 l-4 42 H20z" fill="var(--f-tomato)" /><rect x="14" y="12" width="36" height="6" rx="2" fill="var(--paper)" /><path d="M36 12 l6 -10" stroke="var(--paper)" strokeWidth="3" /></>,
  "🫐": <circle cx="32" cy="32" r="16" fill="var(--shirt)" />,
  "⭐": <path d="M32 6 L39 24 L58 24 L43 36 L49 56 L32 44 L15 56 L21 36 L6 24 L25 24z" fill="var(--f-cheese)" stroke="var(--f-golden)" strokeWidth="2" strokeLinejoin="round" />,
  "🎄": <><path d="M32 4 L50 26 H40 L54 44 H10 L24 26 H14z" fill="var(--f-lettuce)" /><rect x="28" y="44" width="8" height="12" fill="var(--f-dough-dark)" />{[[26,22],[38,34],[22,38]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2.5" fill="var(--f-tomato)" />)}</>,
  "❄": <g stroke="var(--water)" strokeWidth="4" strokeLinecap="round">{[0,60,120].map((a)=><g key={a} transform={`rotate(${a} 32 32)`}><path d="M32 6 V58" /><path d="M26 12 l6 6 l6 -6 M26 52 l6 -6 l6 6" fill="none" /></g>)}</g>,
  "❤": <path d="M32 54 C10 40 6 26 14 18 C20 12 28 14 32 22 C36 14 44 12 50 18 C58 26 54 40 32 54z" fill="var(--heart)" />,
  "💕": <><path d="M24 46 C8 36 6 26 12 20 C16 16 22 18 24 22 C26 18 32 16 36 20 C42 26 40 36 24 46z" fill="var(--heart)" /><path d="M46 30 C38 24 38 18 41 16 C43 14 46 15 47 17 C48 15 51 14 53 16 C56 18 55 24 46 30z" fill="var(--blush)" /></>,
  "✨": <><path d="M26 10 Q28 26 42 28 Q28 30 26 46 Q24 30 10 28 Q24 26 26 10z" fill="var(--f-cheese)" /><path d="M46 36 Q47 44 54 45 Q47 46 46 54 Q45 46 38 45 Q45 44 46 36z" fill="var(--f-golden)" /></>,
  "🏅": <><path d="M20 4 L30 28 M44 4 L34 28" stroke="var(--primary)" strokeWidth="8" /><circle cx="32" cy="42" r="17" fill="var(--f-golden)" stroke="var(--f-dough-dark)" strokeWidth="2" /><path d="M32 32 L35 39 H42 L36 43 L38 50 L32 46 L26 50 L28 43 L22 39 H29z" fill="var(--f-cheese)" /></>,
  "🔪": <><path d="M6 46 L40 12 Q46 8 50 12 L22 50z" fill="var(--steel)" stroke="var(--steel-dark)" strokeWidth="1.5" /><path d="M22 50 L32 40 L46 54 Q50 60 44 60 L36 58z" fill="var(--f-dough-dark)" /><circle cx="38" cy="50" r="1.5" fill="var(--paper)" /></>,
  "🥄": <><ellipse cx="22" cy="20" rx="12" ry="15" fill="var(--steel)" transform="rotate(-40 22 20)" stroke="var(--steel-dark)" strokeWidth="1.5" /><path d="M30 28 L54 56" stroke="var(--steel-dark)" strokeWidth="5" strokeLinecap="round" /></>,
  "🥢": <path d="M14 58 L44 6 M24 58 L52 8" stroke="var(--wood-dark)" strokeWidth="4" strokeLinecap="round" />,
  "🧽": <><rect x="8" y="24" width="48" height="24" rx="6" fill="var(--f-cheese)" /><rect x="8" y="16" width="48" height="12" rx="5" fill="var(--f-lettuce)" />{[[18,36],[30,40],[44,36],[24,44]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2" fill="var(--f-golden)" />)}</>,
  "✋": <path d="M18 58 Q8 44 10 34 Q12 30 16 32 L20 38 V14 Q20 10 24 10 Q28 10 28 14 V28 V10 Q28 6 32 6 Q36 6 36 10 V28 V12 Q36 8 40 8 Q44 8 44 12 V30 V18 Q44 14 48 14 Q52 14 52 18 V40 Q52 54 42 58z" fill="var(--skin)" stroke="var(--skin-m)" strokeWidth="2" />,
  "👆": <path d="M24 60 Q14 50 14 40 Q14 34 20 34 L22 36 V10 Q22 4 27 4 Q32 4 32 10 V28 Q40 26 44 30 Q52 30 52 38 V46 Q50 58 40 60z" fill="var(--skin)" stroke="var(--skin-m)" strokeWidth="2" />,
  "👇": <path d="M24 4 Q14 14 14 24 Q14 30 20 30 L22 28 V54 Q22 60 27 60 Q32 60 32 54 V36 Q40 38 44 34 Q52 34 52 26 V18 Q50 6 40 4z" fill="var(--skin)" stroke="var(--skin-m)" strokeWidth="2" />,
  "🔥": <><path d="M32 4 Q40 18 46 22 Q56 32 52 46 Q46 60 32 60 Q18 60 12 46 Q8 34 20 24 Q20 34 26 34 Q22 18 32 4z" fill="var(--flame)" /><path d="M32 30 Q40 40 40 48 Q38 56 32 56 Q24 56 24 48 Q24 40 32 30z" fill="var(--f-cheese)" /></>,
  "🍳": <><circle cx="28" cy="32" r="22" fill="var(--pan)" /><path d="M46 44 L60 58" stroke="var(--pan-rim)" strokeWidth="6" strokeLinecap="round" /><path d="M16 30 Q14 18 28 18 Q40 18 38 30 Q42 42 28 42 Q14 42 16 30z" fill="var(--paper)" /><circle cx="28" cy="30" r="6" fill="var(--f-cheese)" /></>,
  "🍽": <><circle cx="32" cy="34" r="22" fill="var(--paper)" stroke="var(--plate-rim)" strokeWidth="4" /><circle cx="32" cy="34" r="12" fill="none" stroke="var(--plate-rim)" strokeWidth="2" /><path d="M4 14 V30 M8 14 V30 M6 30 V56 M60 14 Q52 24 58 34 V56" stroke="var(--steel-dark)" strokeWidth="2.5" strokeLinecap="round" fill="none" /></>,
  "🍴": <path d="M18 6 V24 Q18 30 24 30 V58 M24 6 V22 M30 6 V24 Q30 30 24 30 M44 6 Q36 18 42 32 V58" stroke="var(--steel-dark)" strokeWidth="4" strokeLinecap="round" fill="none" />,
  "⭕": <><ellipse cx="32" cy="36" rx="26" ry="20" fill="var(--f-dough)" /><rect x="4" y="22" width="56" height="9" rx="4.5" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="1.5" /></>,
  "🖌": <><path d="M50 6 L28 34" stroke="var(--wood-dark)" strokeWidth="6" strokeLinecap="round" /><path d="M28 32 L20 40 Q8 48 10 58 Q22 58 30 46 L36 38z" fill="var(--f-golden)" /></>,
  "🔀": <path d="M8 20 H22 L40 44 H54 M8 44 H22 L40 20 H54 M48 14 L56 20 L48 26 M48 38 L56 44 L48 50" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  "✅": <><circle cx="32" cy="32" r="26" fill="var(--success)" /><path d="M20 33 L29 42 L45 24" stroke="var(--paper)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></>,
  "💨": <path d="M8 24 H38 Q48 24 48 16 Q48 8 40 10 M8 34 H50 Q58 34 58 42 Q58 50 50 48 M14 44 H34" stroke="var(--steel)" strokeWidth="5" strokeLinecap="round" fill="none" />,
  "☁": <path d="M16 46 Q4 46 6 36 Q8 28 18 30 Q18 16 32 16 Q44 16 46 28 Q58 26 58 38 Q58 46 48 46z" fill="var(--paper)" stroke="var(--steel)" strokeWidth="2" />,
  "🔔": <><path d="M32 8 Q48 10 48 30 V42 L54 48 H10 L16 42 V30 Q16 10 32 8z" fill="var(--f-golden)" /><circle cx="32" cy="52" r="5" fill="var(--f-dough-dark)" /></>,
  "🎉": <><path d="M8 58 L22 20 L46 44z" fill="var(--primary)" /><path d="M30 14 l4 -8 M42 22 l10 -4 M40 10 l2 2" stroke="var(--f-cheese)" strokeWidth="4" strokeLinecap="round" /><circle cx="52" cy="34" r="3" fill="var(--success)" /><circle cx="26" cy="6" r="3" fill="var(--heart)" /></>,
  "📖": <><path d="M32 16 Q20 8 6 12 V54 Q20 50 32 58 Q44 50 58 54 V12 Q44 8 32 16z" fill="var(--paper)" stroke="var(--primary)" strokeWidth="3" /><path d="M32 16 V58" stroke="var(--primary)" strokeWidth="3" /><path d="M12 24 H26 M12 32 H26 M38 24 H52 M38 32 H52" stroke="var(--muted-foreground)" strokeWidth="2" /></>,
  "💌": <><rect x="6" y="14" width="52" height="38" rx="5" fill="var(--paper)" stroke="var(--primary)" strokeWidth="3" /><path d="M8 16 L32 36 L56 16" stroke="var(--primary)" strokeWidth="3" fill="none" /><path d="M32 46 C22 40 22 32 27 31 C29 30 31 31 32 33 C33 31 35 30 37 31 C42 32 42 40 32 46z" fill="var(--heart)" /></>,
  "🔊": <><path d="M8 24 H18 L32 12 V52 L18 40 H8z" fill="var(--foreground)" /><path d="M40 22 Q46 32 40 42 M46 14 Q58 32 46 50" stroke="var(--foreground)" strokeWidth="4" strokeLinecap="round" fill="none" /></>,
  "🔇": <><path d="M8 24 H18 L32 12 V52 L18 40 H8z" fill="var(--foreground)" /><path d="M40 24 L56 40 M56 24 L40 40" stroke="var(--foreground)" strokeWidth="4" strokeLinecap="round" /></>,
  "🎵": <><path d="M24 48 V14 L52 8 V42" stroke="var(--foreground)" strokeWidth="4" fill="none" strokeLinejoin="round" /><ellipse cx="18" cy="48" rx="8" ry="6" fill="var(--foreground)" /><ellipse cx="46" cy="42" rx="8" ry="6" fill="var(--foreground)" /></>,
  "😍": <><circle cx="32" cy="32" r="26" fill="var(--f-cheese)" /><path d="M16 26 c0-5 7-5 6 0 c-1-5 6-5 6 0 c0 5-6 8-6 8 s-6-3-6-8z M36 26 c0-5 7-5 6 0 c-1-5 6-5 6 0 c0 5-6 8-6 8 s-6-3-6-8z" fill="var(--heart)" /><path d="M20 40 Q32 52 44 40" stroke={S} strokeWidth="3.5" fill="none" strokeLinecap="round" /></>,
};

/** Original game drawings for foods that emoji fonts depict poorly or omit. */
export function Item({ v }: { v: string }) {
  let art: ReactNode;
  switch (v) {
    case "noodles":
    case "pasta":
    case "🍝":
      art = <>
        {v === "🍝" && <ellipse cx="32" cy="37" rx="31" ry="25" fill="var(--paper)" stroke="var(--plate-rim)" strokeWidth="3" />}
        <ellipse cx="32" cy="35" rx="24" ry="19" fill="var(--f-dough)" />
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M11 ${23 + k * 6} q5 -6 10 0 t10 0 t10 0 t10 0`} stroke="var(--f-dough-dark)" strokeWidth="4" fill="none" strokeLinecap="round" />)}
        {v !== "noodles" && <><path d="M16 29 Q12 22 23 23 Q24 17 32 22 Q41 16 44 25 Q53 27 45 34 Q35 38 28 32 Q20 37 16 29" fill="var(--f-sauce)" />
          {[20, 27, 37, 43].map((x, i) => <circle key={x} cx={x} cy={26 + i % 2 * 4} r="2.5" fill="var(--f-meat)" />)}
          <path d="M34 22 Q26 9 40 14 Q42 20 34 22 M36 20 Q45 10 49 17 Q46 24 36 20" fill="var(--f-lettuce)" />
          <path d="M24 24 l5 2 m5 2 l6 -2 m-7 6 l4 1" stroke="var(--f-cheese)" strokeWidth="2" strokeLinecap="round" /></>}
      </>;
      break;
    case "🫙":
      art = <><rect x="12" y="9" width="40" height="7" rx="3" fill="var(--steel-dark)" /><rect x="14" y="17" width="36" height="41" rx="8" fill="var(--paper)" stroke="var(--steel-dark)" strokeWidth="2" /><rect x="18" y="27" width="28" height="27" rx="5" fill="var(--f-sauce)" /><rect x="20" y="33" width="24" height="12" rx="2" fill="var(--paper)" /><path d="M26 39 h12" stroke="var(--f-tomato)" strokeWidth="3" /></>;
      break;
    case "🫒":
      art = <><rect x="26" y="4" width="12" height="7" rx="2" fill="var(--f-lettuce)" /><path d="M27 11 h10 v9 l12 12 v23 q0 5 -5 5 H20 q-5 0 -5 -5 V32 l12 -12z" fill="var(--f-oil)" stroke="var(--oil)" strokeWidth="2" /><rect x="18" y="34" width="28" height="17" rx="3" fill="var(--paper)" /><ellipse cx="31" cy="42" rx="6" ry="4" fill="var(--f-lettuce)" /><path d="M21 29 v23" stroke="var(--paper)" strokeWidth="3" opacity=".6" /></>;
      break;
    case "🫑":
      art = <><path d="M30 19 Q32 8 39 6" stroke="var(--f-lettuce)" strokeWidth="6" fill="none" /><path d="M31 20 C13 9 5 33 13 48 Q15 59 24 53 Q32 62 40 53 Q51 55 53 42 C59 23 44 9 31 20" fill="var(--f-lettuce)" /><path d="M24 25 Q18 35 24 47 M39 23 Q46 37 39 48" stroke="var(--accent-foreground)" strokeWidth="2" fill="none" opacity=".4" /><path d="M16 25 Q12 31 15 36" stroke="var(--paper)" strokeWidth="3" fill="none" opacity=".6" /></>;
      break;
    case "🫓":
      art = <><ellipse cx="32" cy="34" rx="29" ry="24" fill="var(--f-tortilla)" stroke="var(--f-dough-dark)" strokeWidth="2" />{[15, 26, 38, 48, 23, 42].map((x, i) => <ellipse key={i} cx={x} cy={23 + i % 3 * 10} rx="3" ry="2" fill="var(--f-golden)" />)}</>;
      break;
    case "mozzarella":
      art = <><ellipse cx="32" cy="36" rx="27" ry="23" fill="var(--f-cream)" stroke="var(--f-dough)" strokeWidth="3" /><ellipse cx="32" cy="32" rx="23" ry="19" fill="var(--f-icing-white)" /><path d="M17 27 Q23 19 30 21 M41 31 q6 4 2 10" stroke="var(--f-dough)" strokeWidth="2" strokeLinecap="round" fill="none" /></>;
      break;
    case "🫧":
      art = <>{[[22, 33, 16], [47, 20, 11], [46, 48, 8]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="var(--water)" fillOpacity=".3" stroke="var(--paper)" strokeWidth="2" /><path d={`M${(x ?? 0) - 5} ${(y ?? 0) - 5} q2 -3 5 -3`} stroke="var(--paper)" fill="none" strokeWidth="2" /></g>)}</>;
      break;
    case "brookie":
      art = <><path d="M8 24 L45 14 L58 24 V50 L22 61 L8 51Z" fill="var(--f-choc)" /><path d="M8 24 L45 14 L58 24 L22 36Z" fill="var(--f-dough-dark)" /><path d="M22 36 V61" stroke="var(--ink)" strokeWidth="2" opacity=".4" />{[18, 29, 40, 48].map((x, i) => <ellipse key={x} cx={x} cy={24 + i % 2 * 4} rx="3" ry="2" fill="var(--f-choc)" />)}</>;
      break;
    default: { const k = v.replace(/\uFE0F/g, ""); const a = ART[k]; if (!a) return <>{v}</>; art = a; }
  }
  return <svg role="img" aria-label={labels[v] ?? v} viewBox="0 0 64 64" width="1em" height="1em" className="inline-block align-middle">{art}</svg>;
}