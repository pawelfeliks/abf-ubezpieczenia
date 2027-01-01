import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import c from "./site.config.mjs";
import { layout, url } from "./src/layout.mjs";
import { pages } from "./src/pages.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "dist");
rmSync(out, { recursive: true, force: true });
cpSync(join(root, "static"), out, { recursive: true });

// CSS i JS dostają skrót treści w nazwie, więc przeglądarka może je trzymać w pamięci bez końca.
mkdirSync(join(out, "assets"));
const names = {};
for (const f of ["style.css", "site.js"]) {
  const buf = readFileSync(join(root, "src", f));
  const [base, ext] = f.split(".");
  names[f] = `/assets/${base}.${createHash("sha256").update(buf).digest("hex").slice(0, 10)}.${ext}`;
  writeFileSync(join(out, names[f]), buf);
}

// Jednoliterowe spójniki i przyimki nie zostają na końcu wiersza, a liczba nie odrywa się od jednostki.
const orphans = (html) =>
  html.replace(/>[^<]+</g, (t) => t.replace(/(^|[\s>(„])([aiouwzAIOUWZ]) (?=\S)/g, "$1$2\u00a0").replace(/(\d) (?=(?:km|m²|ha|zł|\d{3})(?![\p{L}\d]))/gu, "$1\u00a0"));

for (const p of pages) {
  const file = join(out, p.file ?? join(p.path, "index.html"));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout({ ...p, body: orphans(p.body), asset: (f) => names[f] }));
}

const indexed = pages.filter((p) => !p.noindex);
writeFileSync(join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((p) => `  <url><loc>${url(p.path)}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${url("/sitemap.xml")}\n`);

console.log(`Zbudowano ${pages.length} stron w dist/ dla ${c.siteUrl}`);
const missing = Object.entries({
  nip: "NIP", rau: "numer w rejestrze agentów KNF", insurers: "lista towarzystw", googleProfile: "link do wizytówki Google", photo: "zdjęcie Anny", reviews: "opinie klientów",
}).filter(([k]) => !c[k] || c[k].length === 0).map(([k, v]) => `  - ${v} (${k})`);
if (missing.length) console.log(`DO UZUPEŁNIENIA w site.config.mjs:\n${missing.join("\n")}`);
