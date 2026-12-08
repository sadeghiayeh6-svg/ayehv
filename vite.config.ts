import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

// Nitro picks its deployment target automatically: a Node server locally / in Docker
// (`.output/server/index.mjs`), and the Vercel build output when built on Vercel.
// Override with NITRO_PRESET=<preset> if you deploy somewhere else.
export default defineConfig(({ command, isPreview }) => ({
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    ...(command === "build" || isPreview ? [nitro()] : []),
    viteReact(),
  ],
}));
