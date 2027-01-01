// Ја копира статичната верзија (preview/) во docs/, од каде ја чита GitHub Pages.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync("docs", { recursive: true, force: true });
cpSync("preview", "docs", { recursive: true });
writeFileSync("docs/.nojekyll", "");
for (const file of readdirSync("docs").filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(`docs/${file}`, "utf8");
  writeFileSync(`docs/${file}`, html.replace(/<meta name="claude:search"[^>]*>/, ""));
}
