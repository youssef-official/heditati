// Builds the frontend + backend and packages a self-contained archive for Hostinger Node.js hosting.
// Usage (from repo root): npm run package:deploy
// Output: release/hediyati-deploy.zip
//
// Archive layout (package.json at the archive root):
//   package.json, package-lock.json, tsconfig.json, src/, dist/, public/
// Hostinger runs `npm install` + `npm run build` (tsc) and starts `dist/server.js`.
// The Fastify server serves the built frontend from `public/`.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const releaseDir = path.join(root, "release");
const stageDir = path.join(releaseDir, "hediyati-app");
const zipPath = path.join(releaseDir, "hediyati-deploy.zip");

function run(command, args, cwd = root) {
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const backendDir = path.join(root, "backend");
const frontendDir = path.join(root, "frontend");

console.log("→ Building frontend…");
run(npm, ["run", "build"], frontendDir);

console.log("→ Building backend…");
run(npm, ["run", "build"], backendDir);

console.log("→ Assembling release folder…");
fs.rmSync(stageDir, { recursive: true, force: true });
fs.mkdirSync(stageDir, { recursive: true });

for (const file of ["package.json", "package-lock.json", "tsconfig.json"]) {
  fs.copyFileSync(path.join(backendDir, file), path.join(stageDir, file));
}
fs.cpSync(path.join(backendDir, "src"), path.join(stageDir, "src"), { recursive: true });
fs.cpSync(path.join(backendDir, "dist"), path.join(stageDir, "dist"), { recursive: true });
fs.cpSync(path.join(frontendDir, "dist"), path.join(stageDir, "public"), { recursive: true });

console.log("→ Creating zip archive…");
fs.rmSync(zipPath, { force: true });
run("zip", ["-rq", zipPath, "."], stageDir);

const sizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`✔ Created ${path.relative(root, zipPath)} (${sizeMb} MB)`);
