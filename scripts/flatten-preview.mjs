// Ја претвора статичната верзија (out/) во папка со релативни патеки (preview/), за преглед без сервер.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

rmSync("preview", { recursive: true, force: true });
mkdirSync("preview");
cpSync("out/icon.png", "preview/icon.png");
cpSync("out/_next", "preview/next", { recursive: true });

const pages = { "mk.html": "index.html", "en.html": "en.html" };
for (const lang of ["mk", "en"]) for (const page of ["menu", "privacy", "terms"]) pages[`${lang}/${page}.html`] = `${lang}-${page}.html`;

const links = (text) =>
  text
    .replaceAll("/_next/", "./next/")
    .replaceAll("/icon.png", "./icon.png")
    .replace(/href=(\\?")\/(mk|en)(?:\/(menu|privacy|terms))?(#[a-z-]+)?\\?"/g, (_, q, lang, page, hash = "") =>
      `href=${q}./${page ? `${lang}-${page}` : lang === "mk" ? "index" : "en"}.html${hash}${q}`);

const about = `<meta name="claude:search" content="Preview of the bilingual Macedonian and English website of the restaurant Veranda Ilindenska (Веранда Илинденска) in Skopje. Visitors see the story, menu, events, guest reviews, gallery and contact, and try a table reservation form that sends nothing. Dark olive, sand and gold, large framed photos and marked placeholders.">`;
for (const [from, to] of Object.entries(pages))
  writeFileSync(join("preview", to), links(readFileSync(join("out", from), "utf8")).replace("</title>", `</title>${about}`));

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
for (const file of walk("preview/next")) {
  if (/\.js$/.test(file)) writeFileSync(file, readFileSync(file, "utf8").replaceAll("/_next/", "./next/"));
  if (/\.css$/.test(file)) writeFileSync(file, readFileSync(file, "utf8").replaceAll("/_next/static/", "../"));
}
console.log(`${walk("preview").length} датотеки во preview/`);
