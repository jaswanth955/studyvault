import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const packageFile = new URL("../../package.json", import.meta.url);
const nodeModules = new URL("../../node_modules/", import.meta.url);

if (!existsSync(packageFile) || !existsSync(nodeModules)) {
  console.log("StudyVault verification skipped: install dependencies with npm install first.");
  process.exit(0);
}

for (const script of ["lint", "build"]) {
  console.log("\n[StudyVault] Running npm run " + script);
  const result = spawnSync("npm", ["run", script], {
    stdio: "inherit",
    shell: process.platform === "win32"
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(2);
  }
  if (result.status !== 0) {
    console.error("[StudyVault] " + script + " failed. Fix the issue before finishing.");
    process.exit(2);
  }
}

console.log("\n[StudyVault] Lint and production build passed.");
