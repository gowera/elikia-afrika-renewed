// Copies the built SPA shell to dist/client/index.html so the output can be
// served by any static host or SPA loader expecting an index.html entry point.
import { copyFileSync, existsSync } from "node:fs";

const shell = "dist/client/_shell.html";
const index = "dist/client/index.html";

if (existsSync(shell)) {
  copyFileSync(shell, index);
  console.log(`[spa-index] wrote ${index}`);
} else {
  console.warn(`[spa-index] ${shell} not found, skipped`);
}
