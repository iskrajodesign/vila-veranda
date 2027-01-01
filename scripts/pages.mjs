// Адресите се без index.html и .html, GitHub Pages ги наоѓа и така.
// Ја копира статичната верзија (preview/) во коренот и во docs/, за GitHub Pages да работи со која било од двете поставки.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync("docs", { recursive: true, force: true });
rmSync("next", { recursive: true, force: true });
for (const target of [".", "docs"]) {
  cpSync("preview", target, { recursive: true });
  writeFileSync(`${target}/.nojekyll`, "");
  for (const file of readdirSync("preview").filter((f) => f.endsWith(".html"))) {
    const html = readFileSync(`preview/${file}`, "utf8");
    writeFileSync(`${target}/${file}`, html.replace(/<meta name="claude:search"[^>]*>/, "").replace(/(href=\\?"\.\/)(index|[a-z-]+)\.html/g, (_, start, name) => start + (name === "index" ? "" : name)));
  }
}
