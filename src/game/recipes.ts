// Food colors reference CSS tokens in styles.css (--f-*).
const c = (n: string) => `var(--f-${n})`;
export type Layer = {
  name: string;
  color: string;
  h: number;
  shape: "bunTop" | "bunBottom" | "flat" | "patty" | "leaf" | "slice" | "sauce";
};
export type Step =
  | { kind: "wash"; text: string; items: string[] }
  | { kind: "cut"; text: string; items: string[]; cuts: number; dough?: string; pattern?: "wedge" | "grid" }
  | {
      kind: "stir";
      text: string;
      vessel: "bowl" | "pan" | "pot";
      items: string[];
      from: string;
      to: string;
      rounds: number;
      tool?: string;
    }
  | { kind: "pour"; text: string; source: string; liquid: string; vessel: "bowl" | "pan" | "pot" | "mug" }
  | { kind: "roll"; text: string; dough: string; shape: "circle" | "rect" }
  | { kind: "knead"; text: string; dough: string; presses: number }
  | { kind: "season"; text: string; shaker: string; grain: string; base: string[]; count: number }
  | { kind: "add"; text: string; vessel: "bowl" | "pan" | "pot"; items: string[]; fill?: string }
  | {
      kind: "fry";
      text: string;
      vessel: "pan" | "fryer" | "grill" | "pot";
      item: string;
      count: number;
      flip: boolean;
    }
  | { kind: "bake"; text: string; items: string[]; rise?: boolean }
  | { kind: "assemble"; text: string; layers: Layer[]; icon?: string }
  | { kind: "cutter"; text: string; dough: string; shapes: string[]; count: number }
  | { kind: "spread"; text: string; base: string; sauce: string; square?: boolean }
  | {
      kind: "decorate";
      text: string;
      cookies: string[];
      toppings: { e?: string; color?: string }[];
      count: number;
    }
  | { kind: "fold"; text: string; base: string; fill: string[]; folds: number }
  | { kind: "plate"; text: string; items: string[]; base?: string; baseColor?: string }
  | { kind: "multi"; text: string; tasks: Step[] };
export type Recipe = {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  steps: Step[];
  dish: string[];
  secret?: boolean;
  chef?: "boyfriend";
};

export const STEP_ICON: Record<Step["kind"], string> = {
  wash: "💧",
  cut: "🔪",
  stir: "🥄",
  pour: "💧",
  roll: "⭕",
  knead: "✋",
  season: "🧂",
  add: "👇",
  fry: "🍳",
  bake: "🔥",
  assemble: "🍔",
  cutter: "⭐",
  spread: "🖌️",
  decorate: "✨",
  fold: "🌯",
  plate: "🍽️",
  multi: "🔀",
};

const burger: Layer[] = [
  { name: "🍞", color: c("bun"), h: 34, shape: "bunBottom" },
  { name: "🥬", color: c("lettuce"), h: 16, shape: "leaf" },
  { name: "🥩", color: c("meat"), h: 30, shape: "patty" },
  { name: "🧀", color: c("cheese"), h: 10, shape: "slice" },
  { name: "🍅", color: c("tomato"), h: 14, shape: "flat" },
  { name: "🧅", color: c("onion"), h: 10, shape: "flat" },
  { name: "🥫", color: c("sauce"), h: 8, shape: "sauce" },
  { name: "🍞", color: c("bun"), h: 50, shape: "bunTop" },

];

export function isRecipeUnlocked(recipe: Recipe, medals: string[]): boolean {
  return !recipe.secret || RECIPES.filter((r) => !r.secret).every((r) => medals.includes(r.id));
}

export const RECIPES: Recipe[] = [
  {
    id: "taljatele",
    name: "Taljatele bolonjeze",
    emoji: "🍝",
    desc: "Bogat sos od mlevenog mesa i taljatele",
    dish: ["🍝", "🌿", "🧀"],
    steps: [
      { kind: "wash", text: "Operi povrće pod vodom", items: ["🍅", "🥕", "🍅"] },
      {
        kind: "multi",
        text: "Iseckaj povrće, ti biraš redosled",
        tasks: [
          { kind: "cut", text: "Iseckaj luk i šargarepu", items: ["🧅", "🥕"], cuts: 5 },
          { kind: "cut", text: "Iseckaj paradajz", items: ["🍅", "🍅"], cuts: 4 },
        ],
      },
      {
        kind: "pour",
        text: "Sipaj malo ulja u tiganj",
        source: "🫒",
        liquid: c("oil"),
        vessel: "pan",
      },
      {
        kind: "add",
        text: "Ubaci luk i šargarepu u tiganj",
        vessel: "pan",
        items: ["🧅", "🧅", "🥕", "🥕"],
        fill: c("oil"),
      },
      {
        kind: "stir",
        text: "Proprži povrće mešajući",
        vessel: "pan",
        items: ["🧅", "🥕", "🧅", "🥕"],
        from: c("oil"),
        to: c("veg"),
        rounds: 3,
        tool: "🥄",
      },
      {
        kind: "add",
        text: "Dodaj mleveno meso",
        vessel: "pan",
        items: ["🥩", "🥩", "🥩"],
        fill: c("veg"),
      },
      {
        kind: "stir",
        text: "Mešaj dok meso ne porumeni",
        vessel: "pan",
        items: ["🥩", "🥩", "🥕", "🧅"],
        from: c("meat-raw"),
        to: c("meat"),
        rounds: 4,
        tool: "🥄",
      },
      {
        kind: "season",
        text: "Posoli i pobiberi",
        shaker: "🧂",
        grain: c("flour"),
        base: ["🥩", "🍖"],
        count: 14,
      },
      { kind: "pour", text: "Dodaj paradajz sos", source: "🫙", liquid: c("sauce"), vessel: "pan" },
      {
        kind: "stir",
        text: "Promešaj sos da se krčka",
        vessel: "pan",
        items: ["🍅", "🍖", "🌿", "🍅"],
        from: c("meat"),
        to: c("sauce"),
        rounds: 3,
        tool: "🥄",
      },
      { kind: "pour", text: "Sipaj vodu u šerpu", source: "💧", liquid: c("water"), vessel: "pot" },
      {
        kind: "fry",
        text: "Ubaci taljatele u vodu i kuvaj",
        vessel: "pot",
        item: "noodles",
        count: 3,
        flip: false,
      },
      {
        kind: "plate",
        text: "Složi tanjir po svom ukusu",
        items: ["🍝", "🍝", "🍅", "🧀", "🌿", "🌿"],
      },
    ],
  },
  {
    id: "tortilje",
    name: "Tortilje sa piletinom",
    emoji: "🌯",
    desc: "Sočna piletina i sveže povrće",
    dish: ["🌯", "🥑", "🌶️"],
    steps: [
      { kind: "wash", text: "Operi povrće", items: ["🫑", "🥬", "🍅"] },
      { kind: "cut", text: "Iseci piletinu na trake", items: ["🍗", "🍗"], cuts: 5 },
      {
        kind: "season",
        text: "Začini piletinu",
        shaker: "🌶️",
        grain: c("tomato"),
        base: ["🍗", "🍗", "🍗"],
        count: 14,
      },
      { kind: "pour", text: "Sipaj ulje u tiganj", source: "🫒", liquid: c("oil"), vessel: "pan" },
      {
        kind: "fry",
        text: "Prži piletinu i okreni je",
        vessel: "pan",
        item: "🍗",
        count: 3,
        flip: true,
      },
      {
        kind: "multi",
        text: "Pripremi povrće, ti biraš redosled",
        tasks: [
          { kind: "cut", text: "Iseckaj papriku i paradajz", items: ["🫑", "🍅"], cuts: 5 },
          { kind: "cut", text: "Iseckaj salatu", items: ["🥬"], cuts: 6 },
        ],
      },
      {
        kind: "fry",
        text: "Zagrej tortilje na tiganju",
        vessel: "grill",
        item: "🫓",
        count: 2,
        flip: true,
      },
      { kind: "spread", text: "Premaži tortilju pavlakom", base: c("tortilla"), sauce: c("cream") },
      {
        kind: "plate",
        text: "Rasporedi fil po tortilji",
        items: ["🍗", "🍗", "🫑", "🥬", "🍅", "🧀"],
        base: "tortilla",
        baseColor: c("tortilla"),
      },
      {
        kind: "fold",
        text: "Zarolaj tortilju",
        base: c("tortilla"),
        fill: ["🍗", "🫑", "🥬"],
        folds: 3,
      },
      { kind: "plate", text: "Posluži sa prilozima", items: ["🌯", "🌯", "🥑", "🌶️"] },
    ],
  },
  {
    id: "burgeri",
    name: "Burgeri",
    emoji: "🍔",
    desc: "Domaći burgeri sa svim dodacima",
    dish: ["🍔", "🍟", "🥤"],
    steps: [
      {
        kind: "add",
        text: "Stavi meso, luk i jaje u činiju",
        vessel: "bowl",
        items: ["🥩", "🥩", "🧅", "🥚"],
      },
      {
        kind: "season",
        text: "Začini meso",
        shaker: "🧂",
        grain: c("flour"),
        base: ["🥩", "🥩"],
        count: 12,
      },
      { kind: "knead", text: "Umesi meso rukama", dough: c("meat-raw"), presses: 10 },
      { kind: "roll", text: "Spljošti pljeskavicu", dough: c("meat-raw"), shape: "circle" },
      {
        kind: "multi",
        text: "Pripremi dodatke za burger",
        tasks: [
          { kind: "cut", text: "Iseci paradajz na kriške", items: ["🍅"], cuts: 5 },
          { kind: "cut", text: "Iseci luk i salatu", items: ["🧅", "🥬"], cuts: 4 },
        ],
      },
      {
        kind: "fry",
        text: "Peci pljeskavice i okreni ih",
        vessel: "grill",
        item: "🥩",
        count: 2,
        flip: true,
      },
      { kind: "fry", text: "Prepeci zemičke", vessel: "grill", item: "🍞", count: 2, flip: false },
      { kind: "assemble", text: "Složi burger redom", layers: burger },
      { kind: "cut", text: "Iseci krompir za pomfrit", items: ["🥔", "🥔"], cuts: 5 },
      { kind: "fry", text: "Isprži pomfrit", vessel: "fryer", item: "🍟", count: 3, flip: false },
      { kind: "plate", text: "Posluži burger", items: ["🍔", "🍟", "🍟", "🥤"] },
    ],
  },
  {
    id: "kiflice",
    name: "Domaće kiflice",
    emoji: "🥐",
    desc: "Mekane kiflice kao kod bake",
    dish: ["🥐", "🥐", "🥛"],
    steps: [
      {
        kind: "pour",
        text: "Sipaj mleko u činiju",
        source: "🥛",
        liquid: c("milk"),
        vessel: "bowl",
      },
      {
        kind: "add",
        text: "Dodaj brašno, kvasac, jaje i puter",
        vessel: "bowl",
        items: ["🌾", "🌾", "🥚", "🧈", "🧂"],
        fill: c("milk"),
      },
      {
        kind: "stir",
        text: "Zamešaj smesu",
        vessel: "bowl",
        items: ["🌾", "🥚", "🧈", "🌾"],
        from: c("milk"),
        to: c("dough"),
        rounds: 4,
      },
      { kind: "knead", text: "Umesi glatko testo", dough: c("dough"), presses: 12 },
      { kind: "bake", text: "Ostavi testo da naraste na toplom", items: ["⚪"], rise: true },
      { kind: "roll", text: "Razvij testo oklagijom", dough: c("dough"), shape: "circle" },
      { kind: "cut", text: "Iseci testo na trouglove", items: [], dough: c("dough"), cuts: 4, pattern: "wedge" },
      { kind: "fold", text: "Uvij kiflice", base: c("dough"), fill: ["🧀"], folds: 3 },
      { kind: "bake", text: "Peci kiflice u rerni", items: ["🥐", "🥐", "🥐", "🥐", "🥐", "🥐"] },
      {
        kind: "multi",
        text: "Premaži i pospi kiflice",
        tasks: [
          { kind: "spread", text: "Premaži kiflice jajetom", base: c("golden"), sauce: c("cheese") },
          {
            kind: "season",
            text: "Pospi susam",
            shaker: "🫙",
            grain: c("sesame"),
            base: ["🥐", "🥐", "🥐"],
            count: 14,
          },
        ],
      },
      { kind: "plate", text: "Posluži kiflice", items: ["🥐", "🥐", "🥐", "🥐", "🥛"] },
    ],
  },
  {
    id: "kolacici",
    name: "Novogodišnji kolačići",
    emoji: "🍪",
    desc: "Praznični kolačići sa ukrasima",
    dish: ["🍪", "⭐", "🎄"],
    steps: [
      {
        kind: "season",
        text: "Prosej brašno u činiju",
        shaker: "🌾",
        grain: c("flour"),
        base: [],
        count: 16,
      },
      {
        kind: "add",
        text: "Dodaj puter, med i jaje",
        vessel: "bowl",
        items: ["🧈", "🧈", "🍯", "🥚"],
        fill: c("flour"),
      },
      {
        kind: "stir",
        text: "Umuti testo",
        vessel: "bowl",
        items: ["🧈", "🍯", "🥚", "🧈"],
        from: c("flour"),
        to: c("dough-dark"),
        rounds: 4,
      },
      {
        kind: "multi",
        text: "Pripremi testo za kolačiće",
        tasks: [
          { kind: "knead", text: "Umesi testo", dough: c("dough-dark"), presses: 10 },
          { kind: "roll", text: "Razvij testo oklagijom", dough: c("dough-dark"), shape: "rect" },
        ],
      },
      {
        kind: "cutter",
        text: "Kalupom iseci praznične oblike",
        dough: c("dough-dark"),
        shapes: ["⭐", "🎄", "❄️", "❤️"],
        count: 8,
      },
      { kind: "bake", text: "Peci kolačiće", items: ["⭐", "🎄", "❄️", "❤️", "⭐", "🎄"] },
      {
        kind: "decorate",
        text: "Ukrasi kolačiće glazurom i mrvicama",
        cookies: ["⭐", "🎄", "❤️"],
        toppings: [
          { color: c("icing-white") },
          { color: c("icing-pink") },
          { color: c("icing-green") },
          { e: "✨" },
          { e: "🍬" },
        ],
        count: 15,
      },
      {
        kind: "plate",
        text: "Složi kolačiće na tanjir",
        items: ["⭐", "🎄", "❄️", "❤️", "🍪", "🥛"],
      },
    ],
  },
  {
    id: "brookie",
    name: "Brookie",
    emoji: "🍫",
    desc: "Pola braunijs, pola keks, sve ljubav",
    dish: ["🍫", "🍪", "🥛"],
    steps: [
      {
        kind: "add",
        text: "Stavi čokoladu i puter u šerpu",
        vessel: "pot",
        items: ["🍫", "🍫", "🧈"],
      },
      {
        kind: "stir",
        text: "Otopi čokoladu mešanjem",
        vessel: "pot",
        items: ["🍫", "🍫", "🧈"],
        from: c("milk"),
        to: c("choc"),
        rounds: 3,
      },
      {
        kind: "add",
        text: "Dodaj jaja i šećer",
        vessel: "bowl",
        items: ["🥚", "🥚", "🍬"],
        fill: c("choc"),
      },
      {
        kind: "stir",
        text: "Umuti braunijs smesu",
        vessel: "bowl",
        items: ["🥚", "🍬", "🥚"],
        from: c("choc"),
        to: c("choc"),
        rounds: 3,
        tool: "🥢",
      },
      {
        kind: "add",
        text: "Keks: brašno, puter i šećer",
        vessel: "bowl",
        items: ["🌾", "🧈", "🍬"],
      },
      {
        kind: "stir",
        text: "Zamešaj keks testo",
        vessel: "bowl",
        items: ["🌾", "🧈", "🍬"],
        from: c("flour"),
        to: c("dough"),
        rounds: 3,
      },
      {
        kind: "multi",
        text: "Braunijs i keks, ti biraš redosled",
        tasks: [
          { kind: "knead", text: "Umesi komadiće čokolade u testo", dough: c("dough"), presses: 8 },
          {
            kind: "spread",
            text: "Razmaži braunijs u pleh",
            base: c("flour"),
            sauce: c("choc"),
            square: true,
          },
        ],
      },
      {
        kind: "plate",
        text: "Rasporedi keks testo preko braunijsa",
        items: ["🍪", "🍪", "🍪", "🍪", "🍪"],
        base: "tray",
        baseColor: c("choc"),
      },
      { kind: "bake", text: "Peci brookie", items: ["🍪", "🍪", "🍪", "🍪"] },
      { kind: "cut", text: "Iseci brookie na kocke", items: [], dough: c("choc"), cuts: 4, pattern: "grid" },
      { kind: "plate", text: "Posluži sa mlekom", items: ["🍫", "🍫", "🍪", "🥛"] },
    ],
  },
  {
    id: "pica",
    name: "Pica margarita",
    emoji: "🍕",
    desc: "Klasika: paradajz, mocarela, bosiljak",
    dish: ["🍕", "🌿", "🍅"],
    steps: [
      {
        kind: "pour",
        text: "Sipaj mlaku vodu u činiju",
        source: "💧",
        liquid: c("water"),
        vessel: "bowl",
      },
      {
        kind: "add",
        text: "Dodaj brašno, kvasac, so i ulje",
        vessel: "bowl",
        items: ["🌾", "🌾", "🧂", "🫒"],
        fill: c("water"),
      },
      {
        kind: "stir",
        text: "Zamešaj testo",
        vessel: "bowl",
        items: ["🌾", "🌾", "🫒"],
        from: c("water"),
        to: c("dough"),
        rounds: 3,
      },
      { kind: "knead", text: "Umesi testo", dough: c("dough"), presses: 12 },
      { kind: "bake", text: "Ostavi testo da naraste", items: ["⚪"], rise: true },
      { kind: "roll", text: "Razvuci testo u krug", dough: c("dough"), shape: "circle" },
      {
        kind: "multi",
        text: "Iseckaj paradajz i mocarelu",
        tasks: [
          { kind: "cut", text: "Iseckaj paradajz za sos", items: ["🍅", "🍅"], cuts: 4 },
          { kind: "cut", text: "Iseci mocarelu", items: ["mozzarella"], cuts: 5 },
        ],
      },
      {
        kind: "stir",
        text: "Napravi sos od paradajza",
        vessel: "pot",
        items: ["🍅", "🍅", "🌿"],
        from: c("tomato"),
        to: c("sauce"),
        rounds: 3,
      },
      { kind: "spread", text: "Razmaži sos po testu", base: c("dough"), sauce: c("sauce") },
      {
        kind: "plate",
        text: "Stavi mocarelu i bosiljak",
        items: ["mozzarella", "mozzarella", "mozzarella", "mozzarella", "🌿", "🌿"],
        base: "pizza",
        baseColor: c("sauce"),
      },
      { kind: "bake", text: "Peci picu", items: ["🍕"] },
      { kind: "cut", text: "Iseci picu na parčad", items: ["🍕"], cuts: 4, pattern: "wedge" },
    ],
  },
  {
    id: "box",
    name: "Pileći box",
    emoji: "🍗",
    desc: "Hrskava piletina sa pomfritom",
    dish: ["🍗", "🍟", "🥫"],
    steps: [
      { kind: "wash", text: "Operi piletinu", items: ["🍗", "🍗"] },
      { kind: "cut", text: "Iseci piletinu na komade", items: ["🍗", "🍗"], cuts: 4 },
      {
        kind: "add",
        text: "Stavi piletinu i začine u činiju",
        vessel: "bowl",
        items: ["🍗", "🍗", "🧄", "🌶️"],
      },
      {
        kind: "season",
        text: "Posoli piletinu",
        shaker: "🧂",
        grain: c("flour"),
        base: ["🍗", "🍗"],
        count: 12,
      },
      {
        kind: "stir",
        text: "Promešaj da se začini upiju",
        vessel: "bowl",
        items: ["🍗", "🍗", "🌶️", "🧄"],
        from: c("meat-raw"),
        to: c("tomato"),
        rounds: 3,
      },
      {
        kind: "multi",
        text: "Operi krompir i uvaljaj piletinu",
        tasks: [
          { kind: "wash", text: "Operi krompir", items: ["🥔", "🥔"] },
          {
            kind: "season",
            text: "Uvaljaj u brašno",
            shaker: "🌾",
            grain: c("flour"),
            base: ["🍗", "🍗", "🍗"],
            count: 18,
          },
        ],
      },
      { kind: "pour", text: "Sipaj ulje u fritezu", source: "🫒", liquid: c("oil"), vessel: "pot" },
      {
        kind: "fry",
        text: "Prži piletinu i okreni je",
        vessel: "fryer",
        item: "🍗",
        count: 4,
        flip: true,
      },
      { kind: "cut", text: "Iseci krompir na štapiće", items: ["🥔", "🥔"], cuts: 5 },
      { kind: "fry", text: "Isprži pomfrit", vessel: "fryer", item: "🍟", count: 3, flip: false },
      {
        kind: "season",
        text: "Posoli pomfrit",
        shaker: "🧂",
        grain: c("flour"),
        base: ["🍟", "🍟", "🍟"],
        count: 10,
      },
      {
        kind: "plate",
        text: "Spakuj u box",
        items: ["🍗", "🍗", "🍗", "🍟", "🍟", "🥫"],
        base: "box",
      },
    ],
  },
  {
    id: "burek",
    name: "Burek sa mesom",
    emoji: "burek",
    desc: "Hrskave kore i sočan fil od mesa",
    dish: ["burek", "🥛", "🌿"],
    steps: [
      {
        kind: "multi",
        text: "Pripremi luk i meso, ti biraš redosled",
        tasks: [
          { kind: "cut", text: "Sitno iseckaj luk", items: ["🧅", "🧅"], cuts: 5 },
          { kind: "season", text: "Začini mleveno meso", shaker: "🧂", grain: c("flour"), base: ["🥩", "🥩"], count: 14 },
        ],
      },
      { kind: "add", text: "Pomešaj meso, luk i jaje", vessel: "bowl", items: ["🥩", "🥩", "🧅", "🧅", "🥚"] },
      { kind: "stir", text: "Umesi fil od mesa", vessel: "bowl", items: ["🥩", "🧅", "🥚", "🥩"], from: c("meat-raw"), to: c("meat"), rounds: 3 },
      { kind: "pour", text: "Sipaj ulje u tiganj", source: "🫒", liquid: c("oil"), vessel: "pan" },
      { kind: "fry", text: "Proprži fil od mesa", vessel: "pan", item: "🥩", count: 3, flip: false },
      { kind: "roll", text: "Razvuci kore u pravougaonik", dough: c("dough"), shape: "rect" },
      { kind: "spread", text: "Premaži kore uljem", base: c("dough"), sauce: c("oil"), square: true },
      { kind: "plate", text: "Rasporedi meso po korama", items: ["🥩", "🥩", "🥩", "🧅", "🧅"], base: "tray", baseColor: c("dough") },
      { kind: "fold", text: "Uvij burek", base: c("dough"), fill: ["🥩", "🧅"], folds: 3 },
      { kind: "spread", text: "Premaži burek jajetom", base: c("golden"), sauce: c("cheese") },
      { kind: "bake", text: "Peci burek do zlatne boje", items: ["burek"] },
      { kind: "cut", text: "Iseci burek na parčad", items: [], dough: c("golden"), cuts: 4, pattern: "wedge" },
      { kind: "plate", text: "Posluži burek sa jogurtom", items: ["burek", "burek", "🥛", "🌿"] },
    ],
  },
  {
    id: "pops",
    name: "Kuglice na štapiću",
    emoji: "pops",
    desc: "Čokoladne kuglice sa šarenim ukrasima",
    dish: ["pops", "pops", "🍬"],
    steps: [
      { kind: "pour", text: "Sipaj mleko u činiju", source: "🥛", liquid: c("milk"), vessel: "bowl" },
      { kind: "add", text: "Dodaj brašno, čokoladu, jaje i puter", vessel: "bowl", items: ["🌾", "🌾", "🍫", "🥚", "🧈", "🍬"], fill: c("milk") },
      { kind: "stir", text: "Umuti smesu za kolač", vessel: "bowl", items: ["🌾", "🍫", "🥚", "🧈"], from: c("milk"), to: c("choc"), rounds: 4 },
      { kind: "bake", text: "Ispeci mekan kolač", items: ["🎂"] },
      {
        kind: "multi",
        text: "Pripremi kolač i glazuru",
        tasks: [
          { kind: "knead", text: "Izmrvicej kolač i umesi kuglice", dough: c("choc"), presses: 12 },
          { kind: "stir", text: "Otopi čokoladu za glazuru", vessel: "pot", items: ["🍫", "🍫", "🧈"], from: c("milk"), to: c("choc"), rounds: 3 },
        ],
      },
      { kind: "cutter", text: "Oblikuj jednake kuglice", dough: c("choc"), shapes: ["cake-ball"], count: 6 },
      { kind: "plate", text: "Složi kuglice na pleh", items: ["cake-ball", "cake-ball", "cake-ball", "cake-ball", "cake-ball", "cake-ball"], base: "tray", baseColor: "var(--paper)" },
      {
        kind: "decorate",
        text: "Ukrasi kuglice na štapiću",
        cookies: ["pops", "pops", "pops"],
        toppings: [{ color: c("icing-pink") }, { color: c("icing-white") }, { color: c("icing-green") }, { e: "✨" }, { e: "🍬" }],
        count: 18,
      },
      { kind: "plate", text: "Posluži kuglice na štapiću", items: ["pops", "pops", "pops", "🍬", "🍬"] },
    ],
  },
  {
    id: "lazanje",
    name: "Lazanje",
    emoji: "lazanje",
    desc: "Slojevi testa, mesnog sosa i bešamela",
    dish: ["lazanje", "🌿", "🧀"],
    steps: [
      { kind: "wash", text: "Operi povrće za sos", items: ["🍅", "🥕", "🧅"] },
      {
        kind: "multi",
        text: "Iseckaj povrće, ti biraš redosled",
        tasks: [
          { kind: "cut", text: "Iseckaj luk i šargarepu", items: ["🧅", "🥕"], cuts: 5 },
          { kind: "cut", text: "Iseckaj paradajz", items: ["🍅", "🍅"], cuts: 4 },
        ],
      },
      { kind: "pour", text: "Sipaj ulje u tiganj", source: "🫒", liquid: c("oil"), vessel: "pan" },
      { kind: "add", text: "Dodaj meso i povrće", vessel: "pan", items: ["🥩", "🥩", "🧅", "🥕", "🍅"], fill: c("oil") },
      { kind: "stir", text: "Proprži meso i povrće", vessel: "pan", items: ["🥩", "🧅", "🥕", "🍅"], from: c("meat-raw"), to: c("meat"), rounds: 4 },
      { kind: "pour", text: "Dodaj paradajz sos", source: "🫙", liquid: c("sauce"), vessel: "pan" },
      { kind: "stir", text: "Kuvaj mesni sos", vessel: "pan", items: ["🥩", "🍅", "🌿", "🥕"], from: c("meat"), to: c("sauce"), rounds: 4 },
      { kind: "pour", text: "Sipaj mleko za bešamel", source: "🥛", liquid: c("milk"), vessel: "pot" },
      { kind: "add", text: "Dodaj puter i brašno", vessel: "pot", items: ["🧈", "🌾", "🌾"], fill: c("milk") },
      { kind: "stir", text: "Mešaj kremasti bešamel", vessel: "pot", items: ["🧈", "🌾", "🧀"], from: c("milk"), to: c("cream"), rounds: 4 },
      {
        kind: "assemble",
        text: "Složi lazanje redom",
        icon: "lazanje",
        layers: [
          { name: "sheet", color: c("dough"), h: 12, shape: "flat" },
          { name: "🥩", color: c("sauce"), h: 24, shape: "patty" },
          { name: "🥛", color: c("cream"), h: 10, shape: "sauce" },
          { name: "sheet", color: c("dough"), h: 12, shape: "flat" },
          { name: "🥩", color: c("sauce"), h: 24, shape: "patty" },
          { name: "🥛", color: c("cream"), h: 10, shape: "sauce" },
          { name: "sheet", color: c("dough"), h: 12, shape: "flat" },
          { name: "🧀", color: c("cheese"), h: 12, shape: "slice" },
        ],
      },
      { kind: "bake", text: "Peci lazanje u rerni", items: ["lazanje"] },
      { kind: "cut", text: "Iseci lazanje na kocke", items: [], dough: c("golden"), cuts: 4, pattern: "grid" },
      { kind: "plate", text: "Posluži lazanje", items: ["lazanje", "lazanje", "🌿", "🧀"] },
    ],
  },
  {
    id: "palacinke",
    name: "Domaće palačinke",
    emoji: "🥞",
    desc: "Slatko iznenađenje za dvoje",
    dish: ["🥞", "🍓", "🍫"],
    steps: [
      { kind: "pour", text: "Sipaj mleko u činiju", source: "🥛", liquid: c("milk"), vessel: "bowl" },
      { kind: "add", text: "Dodaj brašno, jaja i šećer", vessel: "bowl", items: ["🌾", "🌾", "🥚", "🥚", "🍬"], fill: c("milk") },
      { kind: "stir", text: "Umuti glatku smesu za palačinke", vessel: "bowl", items: ["🌾", "🥚", "🍬"], from: c("milk"), to: c("batter"), rounds: 4 },
      { kind: "pour", text: "Dodaj malo ulja u tiganj", source: "🫒", liquid: c("oil"), vessel: "pan" },
      { kind: "fry", text: "Ispeci palačinke sa obe strane", vessel: "pan", item: "🥞", count: 3, flip: true },
      { kind: "multi", text: "Pripremi slatki fil, ti biraš redosled", tasks: [
        { kind: "cut", text: "Iseckaj jagode", items: ["🍓", "🍓"], cuts: 4 },
        { kind: "stir", text: "Otopi čokoladu sa puterom", vessel: "pot", items: ["🍫", "🍫", "🧈"], from: c("choc"), to: c("choc"), rounds: 3 },
      ] },
      { kind: "spread", text: "Premaži palačinku čokoladom", base: c("golden"), sauce: c("choc") },
      { kind: "plate", text: "Rasporedi jagode po palačinki", items: ["🍓", "🍓", "🍓"], base: "tortilla", baseColor: c("golden") },
      { kind: "fold", text: "Zarolaj punjenu palačinku", base: c("golden"), fill: ["🍓", "🍫"], folds: 3 },
      { kind: "plate", text: "Posluži slatko iznenađenje", items: ["🥞", "🥞", "🍓", "🍫"] },
    ],
  },
  {
    id: "vruca-cokolada",
    name: "Vruća čokolada",
    emoji: "hot-chocolate",
    desc: "Ovog puta on sprema nešto slatko za tebe",
    secret: true,
    chef: "boyfriend",
    dish: ["hot-chocolate", "hot-chocolate", "❤️"],
    steps: [
      { kind: "pour", text: "Sipaj mleko u šerpu", source: "🥛", liquid: c("milk"), vessel: "pot" },
      { kind: "stir", text: "Polako zagrej mleko mešanjem", vessel: "pot", items: ["🥛"], from: c("milk"), to: c("cream"), rounds: 3 },
      { kind: "add", text: "Dodaj čokoladu i šećer", vessel: "pot", items: ["🍫", "🍫", "🍫", "🍬"], fill: c("milk") },
      { kind: "stir", text: "Mešaj dok se čokolada ne otopi", vessel: "pot", items: ["🍫", "🍫", "🍬"], from: c("milk"), to: c("choc"), rounds: 4 },
      { kind: "multi", text: "Pripremi slatke dodatke", tasks: [
        { kind: "stir", text: "Umuti kremasti šlag", vessel: "bowl", items: ["🥛", "🍬"], from: c("milk"), to: c("icing-white"), rounds: 3 },
        { kind: "cut", text: "Iseckaj čokoladu za posipanje", items: ["🍫"], cuts: 5 },
      ] },
      { kind: "pour", text: "Sipaj toplu čokoladu u šolju", source: "hot-chocolate", liquid: c("choc"), vessel: "mug" },
      { kind: "decorate", text: "Dodaj šlag, čokoladu i srca", cookies: ["hot-chocolate", "hot-chocolate"], toppings: [{ color: c("icing-white") }, { e: "❤️" }, { e: "🍫" }], count: 12 },
      { kind: "plate", text: "Posluži čokoladu za dvoje", items: ["hot-chocolate", "hot-chocolate", "🍪", "❤️"] },
    ],
  },
];
