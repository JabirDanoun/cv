// Post-build, exécuté après `next build` (export statique dans out/) :
// 1. le CV n'a aucun composant client : le runtime React (≈ 175 Ko gzip) ne sert
//    qu'à l'hydratation, on retire donc tous les <script> ;
// 2. la feuille de style (< 1 Ko) est intégrée dans un <style> : la page entière
//    se charge en UNE seule requête HTTP.
import { readdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
  );
  return files.flat();
}

const files = await walk(OUT);
const cssCache = new Map();
async function css(href) {
  if (!cssCache.has(href)) {
    const local = join(OUT, href.slice(basePath.length));
    cssCache.set(href, (await readFile(local, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "").trim());
  }
  return cssCache.get(href);
}

// Sépare le bloc `@media print { … }` (accolades équilibrées) du reste du CSS.
function splitPrint(source) {
  const start = source.indexOf("@media print");
  if (start < 0) return { screen: source, print: "" };
  const open = source.indexOf("{", start);
  let depth = 0, end = open;
  for (; end < source.length; end++) {
    if (source[end] === "{") depth++;
    else if (source[end] === "}" && --depth === 0) break;
  }
  return {
    screen: source.slice(0, start) + source.slice(end + 1),
    print: source.slice(open + 1, end),
  };
}

let before = 0, after = 0;
for (const file of files.filter((f) => f.endsWith(".html"))) {
  let html = await readFile(file, "utf8");
  before += html.length;
  html = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
    // Marqueurs de streaming React (Suspense), inutiles sans JS : 1 élément DOM de moins.
    .replace(/<!--\/?\$-->/g, "")
    .replace(/<div hidden="">\s*<\/div>/g, "");
  for (const [tag, href] of [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"[^>]*\/?>/g)].map((m) => [m[0], m[1]])) {
    const { screen, print } = splitPrint(await css(href));
    // Feuille d'impression déclarée à part (media="print") : bonne pratique RWEB_0031.
    html = html.replace(tag, `<style>${screen}</style>` + (print ? `<style media="print">${print}</style>` : ""));
  }
  after += html.length;
  await writeFile(file, html);
}

// JS, payloads RSC et CSS (désormais intégré) ne sont plus publiés.
await Promise.all(
  files.filter((f) => /\.(js|txt|css)$/.test(f)).map((f) => rm(f))
);
console.log(`strip-js : HTML ${before} → ${after} octets, JS supprimé, CSS intégré (${cssCache.size} fichier).`);
