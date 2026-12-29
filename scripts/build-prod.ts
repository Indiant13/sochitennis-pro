// Проверяет данные и собирает сайт в рабочем режиме. Работает одинаково в Windows, macOS и Linux.
import { execSync } from "node:child_process";

try {
  execSync("node scripts/check-config.ts", { stdio: "inherit" });
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_SITE_MODE: "production" } });
} catch {
  process.exit(1);
}
