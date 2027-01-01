import c from "../site.config.mjs";
import { heroWide, heroNarrow, spotDesk } from "./scenes.mjs";
import { services } from "./services.mjs";
import { around, farTowns, map, townPages, towns } from "./area.mjs";
import { callBtn, city, faqHtml, faqLd, hoursHtml, mailto, mapUrl, phone, tel, url } from "./layout.mjs";

const years = "od 1994 roku".replace("1994", c.since);

const main = services.filter((s) => s.main), other = services.filter((s) => !s.main);
const subject = (s) => `Wycena: ${s.name[0].toLowerCase()}${s.name.slice(1)}`;

const prepare = `<section class="prep" aria-labelledby="prep-h"><div class="wrap prep-in">
<div><h2 id="prep-h">Co przygotować do wyceny</h2>
<p>Wystarczy, że będziesz mieć to pod ręką, gdy zadzwonisz. Jeśli czegoś brakuje, i tak zadzwoń, ustalimy to po drodze.</p><p>Listy do pozostałych ubezpieczeń są na ich stronach.</p></div>
<div class="tabs" role="group" aria-labelledby="prep-h">
${main.map((s, i) => `<input type="radio" name="prep" id="prep-${i}"${i ? "" : " checked"}><label for="prep-${i}">${s.nav}</label>`).join("")}
${main.map((s, i) => `<div class="sheet sheet-${i}"><h3>${s.name}</h3><ul>${s.prepare.map((p) => `<li>${p}</li>`).join("")}</ul>
<p class="sheet-cta"><a class="btn" href="${tel}">Zadzwoń</a><a class="link" href="${mailto(subject(s), s.mail)}">Wyślij e-mail z gotowym szablonem</a></p></div>`).join("")}
</div></div></section>`;

const homeFaq = [
  ["Czy muszę przyjeżdżać do biura?", `Nie. Ubezpieczenie możemy załatwić przez telefon lub online. Mogę też przyjechać do Ciebie, do ${c.travelKm} km od Strzebinia. Jeśli wolisz porozmawiać na miejscu, zapraszam do biura w Strzebiniu.`],
  ["Czym różni się multiagencja od agenta jednego towarzystwa?", "Agent jednego towarzystwa przedstawia tylko jego ofertę. Multiagencja współpracuje z wieloma, więc mogę porównać kilka propozycji i wskazać tę, która najlepiej pasuje do Twojej sytuacji."],
  ["Kiedy najlepiej się odezwać?", "Kilka tygodni przed końcem obecnej polisy. Jeśli sprawa jest pilna, na przykład właśnie kupujesz auto, po prostu zadzwoń."],
];

const contactBand = (h = "Porozmawiajmy o Twoim ubezpieczeniu") => `<section class="contact" id="kontakt" aria-labelledby="kontakt-h"><div class="wrap contact-in">
<div><h2 id="kontakt-h">${h}</h2>
<a class="bignum" href="${tel}">${phone}</a>
<p><a class="link" href="${mailto()}">${c.email}</a></p>
<p>Nie możesz teraz rozmawiać? <a class="link" href="${c.contactForm}" rel="noopener">Zostaw numer w formularzu</a>.</p></div>
<div><h3>Biuro w Strzebiniu</h3><p>${c.street}<br>${c.postalCode} ${c.city}</p>${hoursHtml}
<p><a class="link" href="${mapUrl}" rel="noopener">Wyznacz trasę w Mapach Google</a></p>${c.googleProfile ? `<p><a class="link" href="${c.googleProfile}" rel="noopener">Zobacz wizytówkę i opinie w Google</a></p>` : ""}</div>
</div></section>`;

const reviews = c.reviews.length ? `<section class="wrap sec"><h2>Opinie klientów</h2><div class="reviews">${c.reviews
  .map((r) => `<figure><blockquote>${r.text}</blockquote><figcaption>${r.author}</figcaption></figure>`).join("")}</div></section>` : "";

const townLinks = `<ul class="towns">${towns.map((t) => `<li><a class="link" href="${t.href}">Ubezpieczenia ${t.at}</a></li>`).join("")}</ul>`;

const home = {
  path: "/",
  title: `Ubezpieczenia Strzebiń, Koszęcin, Kalety | ${c.name}`,
  description: `Agentka ubezpieczeniowa w Strzebiniu, Koszęcinie, Kaletach i okolicy. Auto, dom, firma, życie, podróże. Dojazd do ${c.travelKm} km. Tel. ${c.phone}.`,
  ld: [faqLd(homeFaq), { "@type": "WebSite", url: url("/"), name: c.business, alternateName: c.name, inLanguage: "pl-PL" }],
  body: `<section class="hero"><div class="wrap hero-in">
<h1>Ubezpieczenia auta, domu i firmy w Strzebiniu i okolicy</h1>
<div class="hero-side"><p class="lead">Nazywam się ${c.name} i zajmuję się ubezpieczeniami ${years}. Porównam dla Ciebie oferty wielu towarzystw i powiem po ludzku, co z nich wynika.</p>
<p class="cta">${callBtn()}<a class="link" href="#prep-h">Co przygotować do wyceny</a></p></div>
</div><div class="stage">${heroWide()}${heroNarrow()}</div></section>
<section class="wrap offer" aria-label="Oferta">
${main.map((s) => `<article><h2><a href="/${s.slug}/">${s.name}</a></h2><p>${s.teaser}</p><span class="link" aria-hidden="true">Zobacz szczegóły</span></article>`).join("")}
</section>
<section class="wrap also" aria-label="Pozostałe ubezpieczenia">
${other.map((s) => `<article>${s.art()}<div><h2><a href="/${s.slug}/">${s.name}</a></h2><p>${s.teaser}</p></div></article>`).join("")}
</section>
<section class="wrap about" id="o-mnie" aria-labelledby="o-mnie-h">
<div class="about-art">${c.photo ? `<img src="${c.photo}" alt="${c.name}, agentka ubezpieczeniowa" loading="lazy" width="640" height="460">` : spotDesk()}</div>
<div><h2 id="o-mnie-h">Ta sama agentka ${years}</h2>
<p>Prowadzę własną firmę i zapraszam każdego, bez względu na sytuację majątkową i miejsce zamieszkania. Każdą propozycję przygotowuję indywidualnie, a wielu klientów wraca do mnie od lat.</p>
<p>To multiagencja, więc współpracuję z wieloma towarzystwami, a nie z jednym. ${c.insurers.length ? `Są to między innymi: ${c.insurers.join(", ")}.` : ""}</p>
<dl class="ways"><div><dt>W biurze</dt><dd>${c.street}, ${c.city}</dd></div><div><dt>U Ciebie</dt><dd>Dojeżdżam do ${c.travelKm} km od Strzebinia, termin ustalamy telefonicznie</dd></div><div><dt>Zdalnie</dt><dd>Przez telefon i online, z dowolnego miejsca</dd></div></dl>
</div></section>
${prepare}
${reviews}
<section class="wrap sec area" aria-labelledby="okolica-h"><div><h2 id="okolica-h">Koszęcin, Kalety i cała okolica</h2>
<p>Biuro mam w Strzebiniu, ale nie musisz do niego jechać. Dojeżdżam do klientów w promieniu ${c.travelKm} km, a resztę załatwiamy przez telefon.</p>${townLinks}</div>
<div>${map()}</div></section>
<section class="wrap sec split"><h2>Częste pytania</h2>${faqHtml(homeFaq)}</section>
${contactBand()}`,
};

const servicePages = services.map((s) => ({
  path: `/${s.slug}/`,
  title: s.title,
  description: s.description,
  crumbs: [[s.name, `/${s.slug}/`]],
  ld: [{ "@type": "Service", name: s.name, serviceType: s.name, url: url(`/${s.slug}/`), description: s.description, provider: { "@id": url("/#agencja") }, areaServed: [{ "@type": "City", name: c.city }, ...towns.map(city)] }, faqLd(s.faq)],
  body: `<section class="phero"><div class="wrap phero-in"><div>
<h1>${s.h1}</h1><p class="lead">${s.lead}</p><p>${s.local}</p><p class="cta">${callBtn()}<a class="link" href="${mailto(subject(s), s.mail)}">Napisz e-mail</a></p></div>
<div class="phero-art">${s.art()}</div></div></section>
<section class="wrap sec two">${s.blocks.map(([h, t]) => `<div><h2>${h}</h2><p>${t}</p></div>`).join("")}</section>
<section class="wrap sec split"><h2>${s.askTitle}</h2><dl class="ask">${s.ask.map(([h, t]) => `<div><dt>${h}</dt><dd>${t}</dd></div>`).join("")}</dl></section>
<section class="prep" aria-labelledby="prep-h"><div class="wrap prep-in"><div><h2 id="prep-h">Co przygotować do wyceny</h2><p>Jeśli czegoś nie masz pod ręką, i tak zadzwoń. Ustalimy to po drodze.</p></div>
<div class="sheet"><ul>${s.prepare.map((p) => `<li>${p}</li>`).join("")}</ul></div></div></section>
<section class="wrap sec split"><h2>Częste pytania</h2>${faqHtml(s.faq)}</section>
<section class="wrap sec more"><h2>Zobacz też</h2><p>${services.filter((o) => o !== s).map((o) => `<a class="link" href="/${o.slug}/">${o.name}</a>`).join("")}${townPages.map((t) => `<a class="link" href="/${t.slug}/">Ubezpieczenia ${t.town.at}</a>`).join("")}<a class="link" href="/${around.slug}/">Boronów, Woźniki, Lubliniec</a></p></section>
${contactBand("Zadzwoń po wycenę")}`,
}));

const block = (s) => `<div${s.town ? ` id="${s.town.id}"` : ""}><h2>${s.h}</h2>${s.p.map((t) => `<p>${t}</p>`).join("")}${s.link ? `<p><a class="link" href="${s.link[0]}">${s.link[1]}</a></p>` : ""}</div>`;
const placeHero = (p, active) => `<section class="phero"><div class="wrap phero-in"><div>
<h1>${p.h1}</h1><p class="lead">${p.lead}</p><p class="cta">${callBtn()}<a class="link" href="${mailto()}">Napisz e-mail</a></p></div>
<div class="phero-art">${map(active)}</div></div></section>`;
const areaCrumb = ["Okolica", `/${around.slug}/`];

const areaPages = townPages.map((p) => ({
  path: `/${p.slug}/`,
  title: p.title,
  description: p.description,
  crumbs: [areaCrumb, [p.town.name, `/${p.slug}/`]],
  ld: [{ "@type": "Service", name: p.h1, serviceType: "Pośrednictwo ubezpieczeniowe", url: url(`/${p.slug}/`), description: p.description, provider: { "@id": url("/#agencja") }, areaServed: city(p.town) }, faqLd(p.faq)],
  body: `${placeHero(p, p.town.id)}
<section class="wrap sec flow">${p.sections.map(block).join("")}</section>
<section class="wrap sec split"><h2>Częste pytania</h2>${faqHtml(p.faq)}</section>
<section class="wrap sec more"><h2>Co ubezpieczam</h2><p>${services.map((s) => `<a class="link" href="/${s.slug}/">${s.name}</a>`).join("")}<a class="link" href="/${around.slug}/">Inne miejscowości w okolicy</a></p></section>
${contactBand("Zadzwoń po wycenę")}`,
}));

const aroundPage = {
  path: `/${around.slug}/`,
  title: around.title,
  description: around.description,
  crumbs: [areaCrumb],
  ld: [{ "@type": "Service", name: around.h1, serviceType: "Pośrednictwo ubezpieczeniowe", url: url(`/${around.slug}/`), description: around.description, provider: { "@id": url("/#agencja") }, areaServed: [...towns, ...farTowns].map(city) }],
  body: `${placeHero(around)}
<section class="wrap sec two near">${townPages.map((t) => `<div><h2><a href="/${t.slug}/">${t.town.name}</a></h2><p>${t.teaser}</p><span class="link" aria-hidden="true">Ubezpieczenia ${t.town.at}</span></div>`).join("")}</section>
<section class="wrap sec flow">${around.sections.map(block).join("")}</section>
${contactBand("Zadzwoń, ustalimy spotkanie")}`,
};

const contact = {
  path: "/kontakt/",
  title: `Kontakt: agentka ubezpieczeniowa Strzebiń | ${c.name}`,
  description: `${c.street}, ${c.postalCode} ${c.city}. Telefon ${c.phone}, e-mail ${c.email}. Biuro czynne od poniedziałku do soboty.`,
  crumbs: [["Kontakt", "/kontakt/"]],
  body: `<section class="wrap plain"><h1>Kontakt</h1><p class="lead">Najszybciej dogadamy się przez telefon. Przed wizytą w biurze zadzwoń, żebym na pewno miała dla Ciebie czas.</p></section>
${contactBand("Zadzwoń, napisz albo umów wizytę")}
<section class="wrap sec split"><h2>Dojazd i okolica</h2><div><p>Biuro jest w Strzebiniu, w gminie Koszęcin, w powiecie lublinieckim. Do klientów dojeżdżam w promieniu ${c.travelKm} km, termin ustalamy telefonicznie. Jeśli mieszkasz dalej, wszystko załatwimy zdalnie.</p>${townLinks}</div></section>`,
};

const privacy = {
  path: "/polityka-prywatnosci/",
  title: `Polityka prywatności | ${c.name}`,
  description: `Jak ${c.business} przetwarza dane osób, które kontaktują się przez stronę.`,
  crumbs: [["Polityka prywatności", "/polityka-prywatnosci/"]],
  body: `<article class="wrap plain prose"><h1>Polityka prywatności</h1>
<h2>Kto odpowiada za Twoje dane</h2><p>Administratorem danych jest ${c.name}, ${c.street}, ${c.postalCode} ${c.city}${c.nip ? `, NIP ${c.nip}` : ""}. W sprawach danych napisz na <a href="${mailto()}">${c.email}</a> lub zadzwoń: ${phone}.</p>
<h2>Co zbiera ta strona</h2><p>Strona nie używa plików cookie, narzędzi analitycznych ani reklamowych i nie ma własnego formularza. Hostingiem zajmuje się Cloudflare, które przetwarza dane techniczne połączenia, takie jak adres IP, żeby dostarczyć stronę i chronić ją przed atakami.</p>
<h2>Gdy się skontaktujesz</h2><p>Jeśli zadzwonisz, napiszesz e-mail lub wypełnisz formularz, przetwarzam dane, które podasz, żeby odpowiedzieć i przygotować propozycję ubezpieczenia. Podstawą jest art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy na Twoje żądanie) oraz lit. f (odpowiedź na wiadomość jako prawnie uzasadniony interes). Podanie danych jest dobrowolne, ale bez nich nie przygotuję wyceny.</p>
<p>Formularz kontaktowy działa w usłudze Formularze Google, więc wpisane w nim dane przetwarza również Google. Link do niego otwiera się poza tą stroną.</p>
<h2>Komu przekazuję dane</h2><p>Towarzystwom ubezpieczeniowym, w których sprawdzam ofertę lub zawierasz umowę, oraz dostawcom poczty i formularza. Niektórzy dostawcy mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, z zabezpieczeniami wymaganymi przez RODO.</p>
<h2>Jak długo</h2><p>Przez czas potrzebny na odpowiedź i przygotowanie propozycji. Jeśli zawrzesz umowę, przez okres wymagany przepisami i do przedawnienia roszczeń.</p>
<h2>Twoje prawa</h2><p>Możesz żądać dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, a także wnieść sprzeciw. Masz też prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p></article>`,
};

const notFound = {
  path: "/404.html", file: "404.html", noindex: true,
  title: `Nie ma takiej strony | ${c.name}`,
  description: "Strona nie istnieje.",
  body: `<section class="wrap plain"><h1>Nie ma takiej strony</h1><p class="lead">Adres mógł się zmienić. Wróć na <a class="link" href="/">stronę główną</a> albo po prostu zadzwoń.</p><p class="cta">${callBtn()}</p></section>`,
};

export const pages = [home, ...servicePages, aroundPage, ...areaPages, contact, privacy, notFound];
