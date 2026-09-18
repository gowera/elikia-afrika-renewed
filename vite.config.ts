// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { copyFileSync, existsSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Emits dist/client/index.html (copy of the SPA shell) so the build can be
// served by any static host / SPA loader with an index.html fallback.
const spaIndexHtml = {
  name: "spa-index-html",
  closeBundle() {
    const shell = "dist/client/_shell.html";
    if (existsSync(shell)) copyFileSync(shell, "dist/client/index.html");
  },
};

export default defineConfig({
  vite: {
    plugins: [spaIndexHtml],
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Single Page Application mode: one shell is served, routing happens in the browser.
    spa: {
      enabled: true,
    },
  },
});
