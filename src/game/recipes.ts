export type Vessel = "board" | "pot" | "pan" | "bowl" | "tray" | "plate" | "fryer" | "sink" | "oven" | "grill";
export type Step =
  | { kind: "tap"; vessel: Vessel; text: string; item: string; taps: number; piece: string; tool?: string }
  | { kind: "drag"; vessel: Vessel; text: string; items: string[]; base?: string }
  | { kind: "rub"; vessel: Vessel; text: string; contents: string[]; amount: number; tool: string }
  | { kind: "hold"; vessel: Vessel; text: string; item: string; done: string; heat: "fry" | "boil" | "bake" | "deep" };
export type Recipe = { id: string; name: string; emoji: string; desc: string; steps: Step[]; dish: string[] };

export const RECIPES: Recipe[] = [
  { id: "taljatele", name: "Taljatele bolonjeze", emoji: "🍝", desc: "Bogat sos od mlevenog mesa i taljatele", dish: ["🍝", "🌿", "🧀"], steps: [
    { kind: "rub", vessel: "sink", text: "Operi paradajz pod vodom", contents: ["🍅", "🍅"], amount: 900, tool: "🧽" },
    { kind: "tap", vessel: "board", text: "Iseckaj crni luk", item: "🧅", taps: 6, piece: "🧅", tool: "🔪" },
    { kind: "tap", vessel: "board", text: "Iseckaj paradajz", item: "🍅", taps: 6, piece: "🍅", tool: "🔪" },
    { kind: "drag", vessel: "pan", text: "Ubaci luk i meso u tiganj", items: ["🧅", "🥩", "🥩"] },
    { kind: "hold", vessel: "pan", text: "Drži da se meso isprži", item: "🥩", done: "🍖", heat: "fry" },
    { kind: "drag", vessel: "pan", text: "Dodaj paradajz i začine", items: ["🍅", "🍅", "🌿", "🧂"] },
    { kind: "rub", vessel: "pan", text: "Promešaj sos", contents: ["🍅", "🍖", "🌿"], amount: 1400, tool: "🥄" },
    { kind: "hold", vessel: "pot", text: "Skuvaj taljatele u vodi", item: "🍜", done: "🍝", heat: "boil" },
    { kind: "drag", vessel: "plate", text: "Složi tanjir", items: ["🍝", "🍅", "🧀", "🌿"] },
  ]},
  { id: "tortilje", name: "Tortilje sa piletinom", emoji: "🌯", desc: "Sočna piletina i sveže povrće", dish: ["🌯", "🥑", "🌶️"], steps: [
    { kind: "rub", vessel: "sink", text: "Operi povrće", contents: ["🫑", "🥬", "🍅"], amount: 900, tool: "🧽" },
    { kind: "tap", vessel: "board", text: "Iseci piletinu na trake", item: "🍗", taps: 7, piece: "🍗", tool: "🔪" },
    { kind: "tap", vessel: "board", text: "Iseckaj papriku", item: "🫑", taps: 6, piece: "🫑", tool: "🔪" },
    { kind: "drag", vessel: "pan", text: "Stavi piletinu u tiganj", items: ["🍗", "🍗", "🧂", "🌶️"] },
    { kind: "hold", vessel: "pan", text: "Drži da se piletina ispeče", item: "🍗", done: "🍗", heat: "fry" },
    { kind: "drag", vessel: "board", text: "Napuni tortilju", base: "🫓", items: ["🍗", "🫑", "🥬", "🍅", "🧀"] },
    { kind: "rub", vessel: "board", text: "Zarolaj tortilju", contents: ["🫓"], amount: 1000, tool: "🤲" },
    { kind: "drag", vessel: "plate", text: "Posluži sa prilozima", items: ["🌯", "🌯", "🥑", "🌶️"] },
  ]},
  { id: "burgeri", name: "Burgeri", emoji: "🍔", desc: "Domaći burgeri sa svim dodacima", dish: ["🍔", "🍟", "🥤"], steps: [
    { kind: "drag", vessel: "bowl", text: "Stavi meso i začine u činiju", items: ["🥩", "🥩", "🧂", "🧅"] },
    { kind: "rub", vessel: "bowl", text: "Umesi meso rukama", contents: ["🥩", "🧂"], amount: 1300, tool: "🤲" },
    { kind: "tap", vessel: "board", text: "Oblikuj pljeskavice", item: "🥩", taps: 4, piece: "🟤", tool: "✋" },
    { kind: "hold", vessel: "grill", text: "Drži da se pljeskavice ispeku", item: "🥩", done: "🟤", heat: "fry" },
    { kind: "tap", vessel: "board", text: "Iseci paradajz i salatu", item: "🍅", taps: 5, piece: "🍅", tool: "🔪" },
    { kind: "drag", vessel: "plate", text: "Složi burger redom", base: "🍞", items: ["🥬", "🟤", "🧀", "🍅", "🍞"] },
    { kind: "drag", vessel: "plate", text: "Dodaj pomfrit i piće", items: ["🍔", "🍟", "🥤"] },
  ]},
  { id: "kiflice", name: "Domaće kiflice", emoji: "🥐", desc: "Mekane kiflice kao kod bake", dish: ["🥐", "🥐", "🥛"], steps: [
    { kind: "drag", vessel: "bowl", text: "Dodaj brašno, mleko, kvasac i jaje", items: ["🌾", "🥛", "🧈", "🥚", "🧂"] },
    { kind: "rub", vessel: "bowl", text: "Umesi testo", contents: ["🌾", "🥛", "🥚"], amount: 1600, tool: "🤲" },
    { kind: "rub", vessel: "board", text: "Razvij testo oklagijom", contents: ["⚪"], amount: 1200, tool: "🪵" },
    { kind: "tap", vessel: "board", text: "Iseci testo na trouglove", item: "⚪", taps: 8, piece: "🔺", tool: "🔪" },
    { kind: "drag", vessel: "tray", text: "Uvij kiflice i složi na pleh", items: ["🥐", "🥐", "🥐", "🥐", "🥐"] },
    { kind: "hold", vessel: "oven", text: "Peci kiflice u rerni", item: "🥐", done: "🥐", heat: "bake" },
    { kind: "drag", vessel: "plate", text: "Posluži kiflice", items: ["🥐", "🥐", "🥐", "🥛"] },
  ]},
  { id: "kolacici", name: "Novogodišnji kolačići", emoji: "🍪", desc: "Praznični kolačići sa ukrasima", dish: ["🍪", "⭐", "🎄"], steps: [
    { kind: "drag", vessel: "bowl", text: "Dodaj sastojke za testo", items: ["🌾", "🧈", "🍯", "🥚", "🫚"] },
    { kind: "rub", vessel: "bowl", text: "Umuti testo", contents: ["🌾", "🧈", "🍯"], amount: 1400, tool: "🥄" },
    { kind: "rub", vessel: "board", text: "Razvij testo oklagijom", contents: ["🟫"], amount: 1200, tool: "🪵" },
    { kind: "tap", vessel: "board", text: "Iseci praznične oblike", item: "🟫", taps: 6, piece: "⭐", tool: "🎄" },
    { kind: "drag", vessel: "tray", text: "Složi kolačiće na pleh", items: ["⭐", "🎄", "❄️", "⭐", "🎄"] },
    { kind: "hold", vessel: "oven", text: "Peci kolačiće", item: "🍪", done: "🍪", heat: "bake" },
    { kind: "tap", vessel: "tray", text: "Ukrasi kolačiće glazurom", item: "🍪", taps: 6, piece: "✨", tool: "🧁" },
    { kind: "drag", vessel: "plate", text: "Složi kolačiće na tanjir", items: ["⭐", "🎄", "❄️", "🍪"] },
  ]},
  { id: "brookie", name: "Brookie", emoji: "🍫", desc: "Pola braunijs, pola keks — sve ljubav", dish: ["🍫", "🍪", "🥛"], steps: [
    { kind: "drag", vessel: "bowl", text: "Braunijs: dodaj čokoladu, puter i jaja", items: ["🍫", "🍫", "🧈", "🥚", "🥚"] },
    { kind: "rub", vessel: "bowl", text: "Umuti braunijs smesu", contents: ["🍫", "🧈", "🥚"], amount: 1300, tool: "🥄" },
    { kind: "drag", vessel: "bowl", text: "Keks: dodaj brašno, šećer i komadiće čokolade", items: ["🌾", "🍬", "🧈", "🍫"] },
    { kind: "rub", vessel: "bowl", text: "Umesi keks testo", contents: ["🌾", "🍬", "🍫"], amount: 1300, tool: "🤲" },
    { kind: "drag", vessel: "tray", text: "Rasporedi obe smese u pleh", items: ["🟫", "🟫", "🍪", "🍪"] },
    { kind: "hold", vessel: "oven", text: "Peci brookie", item: "🟫", done: "🍫", heat: "bake" },
    { kind: "tap", vessel: "board", text: "Iseci na kocke", item: "🍫", taps: 6, piece: "🟫", tool: "🔪" },
    { kind: "drag", vessel: "plate", text: "Posluži sa mlekom", items: ["🍫", "🍫", "🍪", "🥛"] },
  ]},
  { id: "pica", name: "Pica margarita", emoji: "🍕", desc: "Klasika: paradajz, mocarela, bosiljak", dish: ["🍕", "🌿", "🍅"], steps: [
    { kind: "drag", vessel: "bowl", text: "Dodaj brašno, vodu, kvasac i ulje", items: ["🌾", "💧", "🫒", "🧂"] },
    { kind: "rub", vessel: "bowl", text: "Umesi testo", contents: ["🌾", "💧"], amount: 1500, tool: "🤲" },
    { kind: "rub", vessel: "board", text: "Razvuci testo u krug", contents: ["⚪"], amount: 1300, tool: "🤲" },
    { kind: "rub", vessel: "board", text: "Razmaži paradajz sos", contents: ["🔴"], amount: 1100, tool: "🥄" },
    { kind: "tap", vessel: "board", text: "Iseckaj mocarelu", item: "🧀", taps: 5, piece: "⚪", tool: "🔪" },
    { kind: "drag", vessel: "board", text: "Pospi mocarelu i bosiljak", base: "🔴", items: ["⚪", "⚪", "⚪", "🌿", "🌿"] },
    { kind: "hold", vessel: "oven", text: "Peci picu", item: "🍕", done: "🍕", heat: "bake" },
    { kind: "tap", vessel: "board", text: "Iseci picu na parčad", item: "🍕", taps: 4, piece: "🍕", tool: "🔪" },
  ]},
  { id: "box", name: "Pileći box", emoji: "🍗", desc: "Hrskava piletina sa pomfritom", dish: ["🍗", "🍟", "🥫"], steps: [
    { kind: "tap", vessel: "board", text: "Iseci piletinu na komade", item: "🍗", taps: 6, piece: "🍗", tool: "🔪" },
    { kind: "drag", vessel: "bowl", text: "Začini piletinu", items: ["🍗", "🧂", "🌶️", "🧄"] },
    { kind: "rub", vessel: "bowl", text: "Promešaj da se začini upiju", contents: ["🍗", "🌶️"], amount: 1000, tool: "🥄" },
    { kind: "drag", vessel: "bowl", text: "Uvaljaj u brašno i jaje", items: ["🌾", "🥚", "🍗", "🍗"] },
    { kind: "hold", vessel: "fryer", text: "Prži piletinu u dubokom ulju", item: "🍗", done: "🍗", heat: "deep" },
    { kind: "tap", vessel: "board", text: "Iseci krompir na štapiće", item: "🥔", taps: 7, piece: "🍟", tool: "🔪" },
    { kind: "hold", vessel: "fryer", text: "Isprži pomfrit", item: "🥔", done: "🍟", heat: "deep" },
    { kind: "drag", vessel: "plate", text: "Spakuj u box", items: ["🍗", "🍗", "🍟", "🥫"] },
  ]},
];
