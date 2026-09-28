// Статическая сборка в out/ для хостингов без Node (GitHub Pages и т.п.).
// Собирается копия проекта без серверных маршрутов (api) и редактора /edit: исходники не трогаются,
// поэтому скрипт работает и при запущенном dev-сервере (Windows не даёт переносить папки, которые он держит).
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const tmp = resolve(root, ".static-build");
const copy = ["app", "components", "content", "lib", "public", "package.json", "next.config.ts", "tsconfig.json", "postcss.config.mjs"];

rmSync(tmp, { recursive: true, force: true });
for (const p of copy) if (existsSync(p)) cpSync(p, resolve(tmp, p), { recursive: true });
rmSync(resolve(tmp, "app/api"), { recursive: true, force: true });
rmSync(resolve(tmp, "app/edit"), { recursive: true, force: true });

// webpack: копия лежит внутри проекта и берёт node_modules уровнем выше, Turbopack за пределы root не ходит
const r = spawnSync(process.execPath, [resolve(root, "node_modules/next/dist/bin/next"), "build", "--webpack"], {
  cwd: tmp,
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});

if (r.status === 0) {
  rmSync(resolve(root, "out"), { recursive: true, force: true });
  renameSync(resolve(tmp, "out"), resolve(root, "out"));
  // без .nojekyll GitHub Pages не отдаёт папку _next
  writeFileSync(resolve(root, "out/.nojekyll"), "");
}
rmSync(tmp, { recursive: true, force: true });
process.exit(r.status ?? 1);
