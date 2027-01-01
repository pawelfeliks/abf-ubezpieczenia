// Szybka kontrola gotowego dist/: linki, kotwice, nagłówki, meta i dane strukturalne.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const out = new URL("./dist/", import.meta.url).pathname;
const files = readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html"));
const errors = [];
const seen = { title: new Map(), description: new Map() };
const linked = new Set();
const read = (f) => readFileSync(join(out, f), "utf8");
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

for (const f of files) {
  const html = read(f);
  const fail = (msg) => errors.push(`${f}: ${msg}`);
  const one = (re) => html.match(re)?.[1];

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) fail(`liczba <h1>: ${h1}`);
  const all = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(all).size !== all.length) fail("powtórzone id");

  const meta = { title: one(/<title>([^<]+)</), description: one(/<meta name="description" content="([^"]+)"/) };
  if (!meta.title || meta.title.length > 70) fail(`tytuł ma ${meta.title?.length ?? 0} znaków`);
  if (!meta.description || meta.description.length > 160) fail(`opis ma ${meta.description?.length ?? 0} znaków`);
  for (const k of ["title", "description"]) {
    if (seen[k].has(meta[k])) fail(`${k} taki sam jak w ${seen[k].get(meta[k])}`);
    seen[k].set(meta[k], f);
  }

  for (const [, ld] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(ld); } catch (e) { fail(`błędne JSON-LD: ${e.message}`); }
  }
  if (/undefined|\[object Object\]|\bnull\b/.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) fail("w treści został undefined, null albo [object Object]");

  for (const [, raw] of html.matchAll(/\s(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
    const [path, hash] = raw.split("#");
    if (path.endsWith("/") && join(path, "index.html").slice(1) !== f) linked.add(path);
    let target = path ? join(out, path) : join(out, f);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, "index.html");
    if (!existsSync(target)) fail(`martwy link ${raw}`);
    else if (hash && !ids(readFileSync(target, "utf8")).has(hash)) fail(`brak kotwicy ${raw}`);
  }
}

// Każda strona z sitemap.xml musi mieć link z innej strony, inaczej Google trudniej ją znajdzie.
for (const [, loc] of readFileSync(join(out, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(loc).pathname;
  if (!linked.has(path)) errors.push(`${path}: żadna inna strona do niej nie linkuje`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Sprawdzono ${files.length} stron, bez błędów.`);
