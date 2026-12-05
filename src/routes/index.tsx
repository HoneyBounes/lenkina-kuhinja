import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/game/Game";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lenkina kuhinja, igra kuvanja" },
      { name: "description", content: "Ušuškana igra kuvanja sa jedanaest recepata, medaljama i posebnom porukom." },
      { property: "og:title", content: "Lenkina kuhinja" },
      { property: "og:description", content: "Ušuškana igra kuvanja sa jedanaest recepata i medaljama." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Game,
});
