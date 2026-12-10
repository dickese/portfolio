import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import projectDemo from "./scripts/project-demo.mjs";

export default defineConfig({
  output: "static",
  integrations: [projectDemo()],
  prefetch: { defaultStrategy: "hover" },
  vite: { plugins: [tailwindcss()] },
});
