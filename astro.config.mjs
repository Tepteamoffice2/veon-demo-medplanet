// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  // Class strategy: a `class` passed to a child component (FutureLink) carries the parent's scope.
  scopedStyleStrategy: "class",
  devToolbar: { enabled: false },
});
