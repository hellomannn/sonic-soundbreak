import { createFileRoute } from "@tanstack/react-router";

import App from "@/components/SoundbreakApp";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sonic Soundbreak" },
      {
        name: "description",
        content:
          "Something Has Taken the Death Egg, You Won't Believe Who.. Sonic Soundbreak is here..",
      },
      { property: "og:title", content: "Sonic Soundbreak" },
      {
        property: "og:description",
        content:
          "Something Has Taken the Death Egg, You Won't Believe Who.. Watch as Sonic tries to find why, Shadow battling his deepest darkness, and the thing plotting its ultimate revenge.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: App,
});
