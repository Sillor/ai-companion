// scripts/dev.mjs
import { spawnSync, spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const isWin = process.platform === "win32";
const root = process.cwd();
const apiDir = path.join(root, "api");
const webDir = path.join(root, "web");

const pyPath = isWin
  ? path.join(apiDir, ".venv", "Scripts", "python.exe")
  : path.join(apiDir, ".venv", "bin", "python");

// 1) Ensure venv exists
if (!existsSync(pyPath)) {
  console.log("➡️  Creating Python venv...");
  if (!existsSync(path.join(apiDir, ".venv"))) mkdirSync(path.join(apiDir, ".venv"));
  const createCmd = isWin ? ["-3.13", "-m", "venv", ".venv"] : ["-m", "venv", ".venv"];
  const pyLauncher = isWin ? "py" : "python3";
  let res = spawnSync(pyLauncher, createCmd, { cwd: apiDir, stdio: "inherit", shell: true });
  if (res.status !== 0) {
    console.error("❌ Failed to create venv. Do you have Python installed?");
    process.exit(res.status ?? 1);
  }
}

// 2) Ensure API deps installed
console.log("➡️  Installing API deps (if needed)...");
let res = spawnSync(pyPath, ["-m", "pip", "install", "--upgrade", "pip"], {
  cwd: apiDir,
  stdio: "inherit",
  shell: true,
});
if (res.status !== 0) process.exit(res.status);

res = spawnSync(
  pyPath,
  ["-m", "pip", "install", "fastapi", "uvicorn[standard]", "httpx", "python-dotenv"],
  { cwd: apiDir, stdio: "inherit", shell: true }
);
if (res.status !== 0) process.exit(res.status);

// 3) Ensure web deps installed
console.log("➡️  Installing web deps (if needed)...");
const npmCmd = isWin ? "npm.cmd" : "npm";
res = spawnSync(npmCmd, ["install"], { cwd: webDir, stdio: "inherit", shell: true });
if (res.status !== 0) process.exit(res.status);

// 4) Start API + Web
console.log("🚀 Starting API and Web...");
const apiProc = spawn(
  pyPath,
  ["-m", "uvicorn", "main:app", "--reload", "--port", "8000"],
  { cwd: apiDir, stdio: "inherit", shell: false }
);
const webProc = spawn(npmCmd, ["run", "dev"], { cwd: webDir, stdio: "inherit", shell: true });

// Clean shutdown
const killAll = () => {
  if (apiProc && !apiProc.killed) apiProc.kill("SIGINT");
  if (webProc && !webProc.killed) webProc.kill("SIGINT");
};
process.on("SIGINT", () => { killAll(); process.exit(0); });
process.on("SIGTERM", () => { killAll(); process.exit(0); });

// If either process exits, stop the other
apiProc.on("exit", (code) => { if (code !== 0) console.error(`API exited with ${code}`); try { webProc.kill("SIGINT"); } catch {} });
webProc.on("exit", (code) => { if (code !== 0) console.error(`Web exited with ${code}`); try { apiProc.kill("SIGINT"); } catch {} });
