import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  base: "./",
  server: {
    proxy: {
      "/wp-api": {
        target: "https://elikiafrika.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/wp-api/, "/wp-json/wp/v2"),
      },
    },
  },
  build: { outDir: "dist" },
});
