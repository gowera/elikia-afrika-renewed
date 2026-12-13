import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

const base = process.env["VITE_BASE_PATH"] || "/";

export default defineConfig({
	base,
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: { "@": path.resolve(import.meta.dirname, "./src") },
	},
	server: {
		host: "::",
		port: 8080,
		strictPort: true,
		proxy: {
			"/wp-json": {
				target: "https://elikiafrika.org",
				changeOrigin: true,
				secure: false,
			},
		},
	},
	preview: { host: "::", port: 8080 },
});
