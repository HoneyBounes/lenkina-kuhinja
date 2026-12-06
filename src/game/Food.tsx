import type { ReactNode } from "react";

const labels: Record<string, string> = {
  noodles: "Taljatele",
  pasta: "Taljatele bolonjeze",
  "🍝": "Taljatele bolonjeze",
  mozzarella: "Mocarela",
  brookie: "Brookie",
  "🫙": "Tegla sosa",
  "🫒": "Ulje",
  "🫧": "Mehurići",
  burek: "Burek sa mesom",
  pops: "Kuglica na štapiću",
  "cake-ball": "Kuglica od kolača",
  lazanje: "Lazanje",
  sheet: "Kora za lazanje",
  "hot-chocolate": "Vruća čokolada",
};

/** Original drawings are reserved for foods that system emoji depict poorly or omit. */
export function Item({ v }: { v: string }) {
  let art: ReactNode;
  switch (v) {
    case "hot-chocolate":
      art = <><path d="M46 25h5c13 0 13 22 0 22h-5" fill="none" stroke="var(--bowl-rim)" strokeWidth="6" /><path d="M8 23h40v26q0 10-20 10T8 49Z" fill="var(--bowl-rim)" /><ellipse cx="28" cy="23" rx="20" ry="8" fill="var(--paper)" /><ellipse cx="28" cy="23" rx="16" ry="5" fill="var(--f-choc)" /><path d="M22 21c-6-7-12 1 6 9 18-8 12-16 6-9q-6-5-12 0Z" fill="var(--f-icing-pink)" /><path d="M18 14q-5-5 0-10m18 10q-5-5 0-10" stroke="var(--paper)" strokeWidth="2" fill="none" strokeLinecap="round" /></>;
      break;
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
    case "mozzarella":
      art = <><ellipse cx="32" cy="36" rx="27" ry="23" fill="var(--f-cream)" stroke="var(--f-dough)" strokeWidth="3" /><ellipse cx="32" cy="32" rx="23" ry="19" fill="var(--f-icing-white)" /><path d="M17 27 Q23 19 30 21 M41 31 q6 4 2 10" stroke="var(--f-dough)" strokeWidth="2" strokeLinecap="round" fill="none" /></>;
      break;
    case "🫧":
      art = <>{[[22, 33, 16], [47, 20, 11], [46, 48, 8]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="var(--water)" fillOpacity=".3" stroke="var(--paper)" strokeWidth="2" /><path d={`M${(x ?? 0) - 5} ${(y ?? 0) - 5} q2 -3 5 -3`} stroke="var(--paper)" fill="none" strokeWidth="2" /></g>)}</>;
      break;
    case "brookie":
      art = <><path d="M8 24 L45 14 L58 24 V50 L22 61 L8 51Z" fill="var(--f-choc)" /><path d="M8 24 L45 14 L58 24 L22 36Z" fill="var(--f-dough-dark)" /><path d="M22 36 V61" stroke="var(--ink)" strokeWidth="2" opacity=".4" />{[18, 29, 40, 48].map((x, i) => <ellipse key={x} cx={x} cy={24 + i % 2 * 4} rx="3" ry="2" fill="var(--f-choc)" />)}</>;
      break;
    case "burek":
      art = <><ellipse cx="32" cy="35" rx="29" ry="25" fill="var(--f-golden)" stroke="var(--f-dough-dark)" strokeWidth="3" /><ellipse cx="32" cy="31" rx="25" ry="21" fill="var(--f-dough)" /><path d="M32 31c8-8 17 3 10 10-10 10-28 2-27-11 1-18 28-23 40-10 15 17 1 37-22 38C10 60-2 40 6 22" fill="none" stroke="var(--f-golden)" strokeWidth="5" strokeLinecap="round" /><path d="M17 20l5 3m20-5 5 4M12 39l6 2m26 7 6-3" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" opacity=".65" /></>;
      break;
    case "pops":
      art = <><path d="M32 35v25" stroke="var(--wood)" strokeWidth="5" strokeLinecap="round" /><circle cx="32" cy="25" r="20" fill="var(--f-choc)" stroke="var(--f-dough-dark)" strokeWidth="2" /><path d="M14 22c5-9 10 7 16 0s11 7 19-1" fill="none" stroke="var(--f-icing-pink)" strokeWidth="5" strokeLinecap="round" /><path d="M23 12l3 3m12-1-3 3M20 31l4-1m15 4 3-3" stroke="var(--f-icing-white)" strokeWidth="2.5" strokeLinecap="round" /><circle cx="31" cy="34" r="1.8" fill="var(--f-cheese)" /></>;
      break;
    case "cake-ball":
      art = <><circle cx="32" cy="33" r="24" fill="var(--f-choc)" stroke="var(--f-dough-dark)" strokeWidth="3" /><path d="M18 24q7-11 17-9" fill="none" stroke="var(--f-dough-dark)" strokeWidth="4" strokeLinecap="round" opacity=".65" />{[[22, 37], [39, 26], [42, 43], [29, 49]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="var(--f-dough-dark)" opacity=".55" />)}</>;
      break;
    case "lazanje":
      art = <><path d="M8 24 42 12 57 22 23 35Z" fill="var(--f-cheese)" /><path d="M8 24v27l15 11V35Z" fill="var(--f-dough-dark)" /><path d="M23 35 57 22v27L23 62Z" fill="var(--f-sauce)" /><path d="M8 31l15 10 34-13M8 40l15 10 34-13M8 49l15 10 34-13" fill="none" stroke="var(--f-dough)" strokeWidth="5" /><path d="M8 36l15 10 34-13M8 45l15 10 34-13" fill="none" stroke="var(--f-cream)" strokeWidth="3" /><path d="M17 24l8-3m8 2 8-3m-18 8 7-3" stroke="var(--f-sauce)" strokeWidth="3" strokeLinecap="round" /><path d="M38 17q4-7 8-3-1 5-8 3" fill="var(--f-lettuce)" /></>;
      break;
    case "sheet":
      art = <path d="M8 15q6-5 12 0t12 0 12 0 12 0v36q-6 5-12 0t-12 0-12 0-12 0Z" fill="var(--f-dough)" stroke="var(--f-golden)" strokeWidth="3" />;
      break;
    default:
      return <>{v}</>;
  }
  return <svg role="img" aria-label={labels[v] ?? v} viewBox="0 0 64 64" width="1em" height="1em" className="inline-block align-middle">{art}</svg>;
}
