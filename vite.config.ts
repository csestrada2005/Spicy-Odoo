import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

// Plain TanStack Start + Nitro setup (no host-specific preset).
//  - tsConfigPaths: supplies the "@/*" -> "./src/*" alias from tsconfig.json.
//  - tanstackStart: server entry resolves to src/server.ts (our SSR error
//    wrapper); this plugin already dedupes React/TanStack internally.
//  - nitro: no preset — Nitro auto-detects the target, or honors NITRO_PRESET
//    at deploy time. Keeps `bun run dev`/`bun run build` host-agnostic.
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({ server: { entry: "server" } }),
    nitro(),
    viteReact(),
  ],
});
