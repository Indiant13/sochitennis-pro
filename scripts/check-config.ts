import { missingRequired } from "../src/config/site.ts";

const missing = missingRequired();
if (missing.length) {
  console.error("Рабочая сборка остановлена. Заполните в src/config/site.ts:\n" + missing.map((m) => "  • " + m).join("\n"));
  process.exit(1);
}
console.log("Обязательные данные заполнены.");
