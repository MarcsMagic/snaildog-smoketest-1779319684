import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Server output keeps the kit deployable as a static site on Vercel /
  // Cloudflare Pages without extra config. Each generated site builds in
  // the cloud — never locally.
  output: "static",
});
