import c from "../site.config.mjs";
import { services } from "./services.mjs";
import { around, farTowns, towns } from "./area.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const url = (path) => c.siteUrl.replace(/\/$/, "") + path;
export const tel = `tel:${c.phoneIntl}`;
export const mailto = (subject, body) =>
  `mailto:${c.email}` + (subject ? `?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}` : "");
export const mapUrl = `https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(`${c.street}, ${c.postalCode} ${c.city}`)}`;
export const phone = c.phone.replace(/ /g, "&nbsp;");

const icon = {
  phone: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1z"/></svg>`,
};
export const callBtn = (cls = "") => `<a class="btn ${cls}" href="${tel}">${icon.phone}<span>Zadzwoń: ${phone}</span></a>`;
export const callShort = `<a class="btn btn-sm" href="${tel}">${icon.phone}<span>${phone}</span></a>`;

export const faqHtml = (items) =>
  `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
export const faqLd = (items) => ({
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const hoursHtml = `<dl class="hours">${c.hours
  .map((h) => `<div data-days="${h.days.join(",")}"><dt>${h.label}</dt><dd>${h.open ? `${h.open}–${h.close}` : "zamknięte"}</dd></div>`)
  .join("")}</dl>`;

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const city = (t) => ({ "@type": "City", name: t.name, ...(t.wiki && { sameAs: t.wiki }) });
const agencyLd = () => ({
  "@type": "InsuranceAgency",
  "@id": url("/#agencja"),
  name: c.business,
  url: url("/"),
  image: url("/og.png"),
  telephone: c.phoneIntl,
  email: c.email,
  ...(c.nip && { taxID: c.nip }),
  address: { "@type": "PostalAddress", streetAddress: c.street, postalCode: c.postalCode, addressLocality: c.city, addressRegion: c.region, addressCountry: "PL" },
  geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
  openingHoursSpecification: c.hours.filter((h) => h.open).map((h) => ({
    "@type": "OpeningHoursSpecification", dayOfWeek: h.days.map((d) => days[d]), opens: h.open, closes: h.close,
  })),
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.street}, ${c.postalCode} ${c.city}`)}`,
  areaServed: [{ "@type": "City", name: c.city, sameAs: "https://en.wikipedia.org/wiki/Strzebi%C5%84" }, ...[...towns, ...farTowns].map(city), { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng }, geoRadius: c.travelKm * 1000 }],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ubezpieczenia",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: url(`/${s.slug}/`) } })),
  },
  employee: { "@type": "Person", name: c.name, jobTitle: "Agentka ubezpieczeniowa" },
  sameAs: [c.facebook, c.googleProfile].filter(Boolean),
});

export function layout({ path, title, description, body, ld = [], crumbs, noindex, asset }) {
  const link = ([h, t]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ""}>${t}</a>`;
  const offer = services.map((s) => link([`/${s.slug}/`, s.name])).join("");
  const rest = [[`/${around.slug}/`, "Okolica"], ["/#o-mnie", "O mnie"], ["/kontakt/", "Kontakt"]].map(link).join("");
  const inOffer = services.some((s) => `/${s.slug}/` === path);
  const graph = [agencyLd(), ...ld];
  const trail = crumbs && [["Strona główna", "/"], ...crumbs];
  if (trail) graph.push({
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(p) })),
  });
  const trailHtml = trail
    ? `<nav class="crumbs" aria-label="Jesteś tutaj"><ol class="wrap">${trail.map(([name, p]) => `<li>${p === path ? `<span aria-current="page">${name}</span>` : `<a href="${p}">${name}</a>`}</li>`).join("")}</ol></nav>\n`
    : "";
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(path)}">`}
<meta name="theme-color" content="#dceff2">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="${esc(c.business)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(path)}">
<meta property="og:image" content="${url("/og.png")}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.business)}: auto, dom i firma">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/gabarito-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset("style.css")}">
<script src="${asset("site.js")}" defer></script>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#tresc">Przejdź do treści</a>
<header class="top"><div class="wrap top-in">
<a class="brand" href="/"><strong>${c.name}</strong><span>ubezpieczenia</span></a>
<nav class="nav" aria-label="Główna"><details class="drop${inOffer ? " on" : ""}"><summary>Oferta</summary><div>${offer}</div></details>${rest}</nav>
${callShort}
<details class="menu"><summary>Menu</summary><nav aria-label="Menu mobilne">${offer}${rest}</nav></details>
</div></header>
<main id="tresc">
${trailHtml}${body}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-grid">
<div><p class="foot-name">${c.business}</p><p>${c.street}<br>${c.postalCode} ${c.city}</p>${c.nip ? `<p>NIP: ${c.nip}</p>` : ""}${c.rau ? `<p>Nr w rejestrze agentów (KNF): ${c.rau}</p>` : ""}</div>
<div><p><a href="${tel}">${phone}</a><br><a href="${mailto()}">${c.email}</a><br><a href="${c.facebook}" rel="noopener">Facebook</a></p></div>
<nav aria-label="Oferta">${services.map((s) => `<a href="/${s.slug}/">${s.name}</a>`).join("")}<a href="/polityka-prywatnosci/">Polityka prywatności</a></nav>
<nav aria-label="Okolica">${towns.map((t) => `<a href="${t.href}">Ubezpieczenia ${t.name}</a>`).join("")}</nav>
</div>
<p class="small">Treści na stronie mają charakter informacyjny i nie stanowią oferty w rozumieniu Kodeksu cywilnego. O zakresie ochrony decydują umowa i ogólne warunki ubezpieczenia (OWU) danego towarzystwa.</p>
</div></footer>
<div class="callbar"><a href="${tel}">${icon.phone}Zadzwoń</a><a href="${mailto()}">Napisz e-mail</a></div>
</body>
</html>
`;
}
