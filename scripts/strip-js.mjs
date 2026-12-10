// Post-build : le CV n'a aucun composant client, le runtime React (≈175 Ko gzip)
// ne sert donc qu'à l'hydratation. On le retire des pages HTML exportées.
import { readdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
  );
  return files.flat();
}

const files = await walk(OUT);
let before = 0, after = 0;
for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = await readFile(file, "utf8");
  const stripped = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link\b[^>]*rel="(?:preload|modulepreload)"[^>]*as="script"[^>]*\/?>/g, "")
    .replace(/<link\b[^>]*as="script"[^>]*rel="(?:preload|modulepreload)"[^>]*\/?>/g, "");
  before += html.length; after += stripped.length;
  await writeFile(file, stripped);
}
// Fichiers JS et payloads RSC devenus inutiles : on ne les publie pas.
await Promise.all(
  files.filter((f) => f.endsWith(".js") || f.endsWith(".txt")).map((f) => rm(f))
);
console.log(`strip-js : HTML ${before} → ${after} octets, JS et payloads RSC supprimés.`);
