import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/game/Game";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lenkina kuhinja, igra kuvanja" },
      { name: "description", content: "Ušuškana igra kuvanja sa dvanaest recepata, tajnom vrućom čokoladom, medaljama i posebnom porukom." },
      { property: "og:title", content: "Lenkina kuhinja" },
      { property: "og:description", content: "Dvanaest recepata i tajna vruća čokolada koju on sprema za tebe u Lenkinoj kuhinji." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Game,
});
