// OP Systems – erzeugt alle Seiten aus data.js.  Aufruf: node build.mjs
import GUIDES from "./guides.mjs";
import fs from "fs"; import vm from "vm"; import crypto from "crypto"; import path from "path";

const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync("data.js", "utf8"), ctx);
const OP = ctx.window.OP;
const SITE = OP.site;
const today = new Date().toISOString().slice(0, 10);
const hash = f => crypto.createHash("md5").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
const V = { css: hash("shop.css"), js: hash("shop.js"), data: hash("data.js") };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const eur = n => n.toFixed(2).replace(".", ",") + "&nbsp;€";
const eur0 = n => n.toLocaleString("de-DE") + "&nbsp;€";
const write = (p, html) => { const f = p.endsWith("/") ? p + "index.html" : p; fs.mkdirSync(path.dirname("." + f), { recursive: true }); fs.writeFileSync("." + f, html); };
const exists = n => fs.existsSync(`img/${n}.jpg`);
const img = (n, alt, sizes = "(max-width: 700px) 100vw, 600px", lazy = true, cls = "") =>
  `<img${cls ? ` class="${cls}"` : ""} src="/img/${n}.jpg" srcset="/img/${n}-600.jpg 600w, /img/${n}.jpg 1200w" sizes="${sizes}" width="1200" height="1200" alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ""}>`;
const TOWER = `<svg class="tower" viewBox="0 0 120 160" fill="none" aria-hidden="true"><rect x="10" y="6" width="100" height="148" rx="10" stroke="#f5f5f7" stroke-opacity=".75" stroke-width="3"/><rect x="22" y="18" width="52" height="124" rx="5" fill="#fff" fill-opacity=".04" stroke="#f5f5f7" stroke-opacity=".22" stroke-width="2"/>${[40,80,120].map(y=>`<circle cx="92" cy="${y}" r="11" stroke="currentColor" stroke-width="3"/><circle cx="92" cy="${y}" r="3" fill="currentColor"/>`).join("")}<rect x="30" y="70" width="36" height="12" rx="3" fill="currentColor" fill-opacity=".8"/></svg>`;
const pcVis = (p, sizes, lazy = true) => p.imgs.length ? `<img class="bl" src="/img/${p.imgs[0]}-600.jpg" alt="" aria-hidden="true" loading="lazy">` + img(p.imgs[0], p.name + " Gaming-PC", sizes, lazy, "fg") : `<div class="glow"></div>${TOWER}<span class="ph">Foto folgt</span>`;
const order = { da: 0, bald: 1, weg: 2 };
const PCS = OP.pcs.slice().sort((a, b) => order[a.status] - order[b.status]);
const pcUrl = p => `/gaming-pcs/${p.slug}/`, itemUrl = p => `/zubehoer/${p.slug}/`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

/* ---------- Bausteine ---------- */
const clip = (t, n) => { t = String(t || ""); if (t.length <= n) return t; const c = t.slice(0, n - 1); return c.slice(0, c.lastIndexOf(" ")).replace(/[,;:–-]$/, "") + "…"; };
function head({ title, desc, url, image = "/img/og-op.jpg", type = "website", extra = "", noindex = false }) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="object-src 'none'; base-uri 'self'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(clip(desc, 158))}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${url}">`}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="OP Systems">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(clip(desc, 158))}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#000000">
<meta name="msvalidate.01" content="F0BD890872F6A723887EAA8A03EE71D7">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/shop.css?v=${V.css}">
${extra}
</head>
<body>
`;
}
const CART = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>`;
function nav(cur) {
  const a = (h, t, k) => `<a class="nl" href="${h}"${k === cur ? ' aria-current="page"' : ""}>${t}</a>`;
  return `<nav class="top"><div class="wrap">
  <a class="logo" href="/">OP Systems</a>
  ${a("/gaming-pcs/", "Gaming-PCs", "pcs")}
  ${a("/zubehoer/", "Zubehör", "acc")}
  ${a("/wunsch-pc/", "Wunsch-PC", "wunsch")}
  ${a("/ratgeber/", "Ratgeber", "rat")}
  <button class="cartbtn" id="openCart" aria-label="Warenkorb öffnen">${CART}<b id="cartCount" data-n="0">0</b></button>
</div></nav>
`;
}
const FOOT = `<footer class="site"><div class="wrap">
  <div><b>OP Systems</b><p>Gaming-PCs und Setup-Zubehör aus Delitzsch bei Leipzig.</p><p><a href="/gaming-pcs/">Gaming-PCs</a><br><a href="/zubehoer/">Zubehör</a><br><a href="/ratgeber/">Ratgeber</a><br><a href="/ratgeber/gaming-pc-leipzig/">Gaming-PC Leipzig</a></p></div>
  <div><b>Kontakt</b><p><a href="mailto:${OP.mail}">${OP.mail}</a></p><p><a href="${OP.instagram}" target="_blank" rel="noopener">Instagram</a></p><p>Kleinunternehmer nach § 19 UStG, daher ohne ausgewiesene Umsatzsteuer.</p></div>
  <div><b>Rechtliches</b><p><a href="/rechtliches/#impressum">Impressum</a></p><p><a href="/rechtliches/#widerruf">Widerrufsbelehrung</a></p><p><a href="/rechtliches/#datenschutz">Datenschutzerklärung</a></p><p><a href="/rechtliches/#agb">AGB</a></p></div>
  <p class="legal">© ${new Date().getFullYear()} OP Systems, Inhaber Yves Gebert, Am Rödgener Anger 11, 04509 Delitzsch. Controller und AirPods auf den Fotos gehören nicht zum Lieferumfang.</p>
</div></footer>
<div class="ov" id="ov"></div>
<aside class="dr" id="dr" aria-label="Warenkorb">
  <header><h2 id="drTitle">Warenkorb</h2><button class="x" id="closeCart" aria-label="Warenkorb schließen">×</button></header>
  <div class="body" id="drBody"></div>
  <div class="foot" id="drFoot"></div>
</aside>
<div class="toast" id="toast" role="status"></div>
<script src="/data.js?v=${V.data}"></script>
<script src="/shop.js?v=${V.js}"></script>
</body>
</html>
`;
const ORG = { "@context": "https://schema.org", "@type": "ComputerStore", "@id": SITE + "/#shop", name: "OP Systems", image: SITE + "/img/og-op.jpg", priceRange: "€€",
  description: "Refurbished Gaming-PCs, in Delitzsch bei Leipzig gebaut und getestet. Versand deutschlandweit oder Abholung.",
  areaServed: ["Delitzsch", "Leipzig", "Halle (Saale)", "Bitterfeld-Wolfen", "Eilenburg", "Schkeuditz", "Sachsen", "Sachsen-Anhalt", "Deutschland"].map(n => ({ "@type": "Place", name: n })), url: SITE + "/", logo: SITE + "/icon-512.png", email: OP.mail,
  founder: "Yves Gebert", address: { "@type": "PostalAddress", streetAddress: "Am Rödgener Anger 11", postalCode: "04509", addressLocality: "Delitzsch", addressCountry: "DE" },
  sameAs: [OP.instagram] };
const crumbs = list => ld({ "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: list.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) });
const shipping = (rate) => ({ "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: rate, currency: "EUR" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "DE" },
  deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitCode: "DAY" } } });
const returns = { "@type": "MerchantReturnPolicy", applicableCountry: "DE", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 14, returnMethod: "https://schema.org/ReturnByMail", returnFees: "https://schema.org/ReturnFeesCustomerResponsibility" };

const pcCard = p => `<article class="pc${p.status === "weg" ? " sold" : ""}" data-tier="${esc(p.tier)}" style="--g:${p.glow}">
  <a class="vis" href="${pcUrl(p)}" tabindex="-1" aria-hidden="true">
    <span class="tags"><span>${esc(p.tier)}</span><span>${esc(p.cond)}</span>${p.status === "bald" ? "<span>Im Bau</span>" : ""}${p.status === "weg" ? "<span>Verkauft</span>" : ""}</span>
    ${pcVis(p, "(max-width: 620px) 100vw, 380px")}</a>
  <div class="b"><h3><a href="${pcUrl(p)}">${esc(p.name)}</a></h3>
    ${p.chips ? `<div class="chips"><span>${esc(p.chips[0])}</span><span class="gpu">${esc(p.chips[1])}</span><span>${esc(p.chips[2])}</span><span>${esc(p.chips[3])}</span></div>` : `<ul class="spec"><li>${esc(p.cpu)}</li><li>${esc(p.gpu)}</li><li>${esc(p.ram)}, ${esc(p.ssd)}</li></ul>`}
    <div class="f"><div class="price">${p.status === "da" ? eur0(p.price) + `<small>+ ${eur(OP.shipPC)} Versand oder Abholung</small>` : (p.status === "bald" ? "Bald da<small>Preis folgt</small>" : "Verkauft")}</div>
      <a class="btn small${p.status === "da" ? "" : " quiet"}" href="${pcUrl(p)}">Ansehen</a></div>
  </div></article>`;
const dots = `<div class="dots-c" aria-label="In ${OP.colors.length} Farben">${OP.colors.map(c => `<i style="background:${c.c}" title="${c.n}"></i>`).join("")}</div>`;
const itemCard = p => `<article class="item">
  <a class="pics" href="${itemUrl(p)}" tabindex="-1" aria-hidden="true">${img(p.imgs[0], p.seo, "(max-width: 700px) 50vw, 360px")}${p.imgs[1] ? img(p.imgs[1], "", "(max-width: 700px) 50vw, 360px", true, "alt") : ""}<span class="more">${p.imgs.length} Fotos</span></a>
  <h3><a href="${itemUrl(p)}">${esc(p.name)}</a></h3><p>${esc(p.d)}</p>
  ${dots}
  <div class="f"><span class="pr">${eur(p.price)}</span><a class="btn small" href="${itemUrl(p)}">Farbe wählen</a></div></article>`;

const ICON = {
  test: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>' };
const TRUST = `<section class="sec paper trust" aria-label="Darauf kannst du dich verlassen"><div class="wrap">
  <div>${ICON.test}<b>Getestet vor Versand</b><p>Jeder PC wird fertig aufgebaut und getestet, bevor er verpackt wird.</p></div>
  <div>${ICON.doc}<b>Mit Rechnung</b><p>Angemeldetes Gewerbe, Rechnung mit meinem Namen und gesetzliche Gewährleistung.</p></div>
  <div>${ICON.box}<b>Versand oder Abholung</b><p>PCs für ${eur(OP.shipPC)}, Zubehör ab ${OP.freeFrom}&nbsp;€ kostenlos. Abholung in Delitzsch.</p></div>
  <div>${ICON.back}<b>14 Tage Widerruf</b><p>Passt etwas nicht, kannst du innerhalb von 14 Tagen zurückgeben.</p></div>
</div></section>
`;
const faqLd = qs => ld({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ") } })) });
const faq = (title, qs) => `<section class="sec faq" id="faq"><div class="wrap">
  <h2 class="h2">${title}</h2>
  <div class="list">${qs.map(([q, a]) => `
    <details><summary>${q}</summary><p>${a}</p></details>`).join("")}
  </div>
</div></section>
`;
const Q = {
  ship: ["Was kostet der Versand?", `Gaming-PCs verschicke ich sicher verpackt für ${eur(OP.shipPC)} pro PC. Zubehör kostet ${eur(OP.ship)} Versand und ab ${OP.freeFrom}&nbsp;€ nichts. Bestellst du Zubehör zum PC dazu, kommt es kostenlos mit ins Paket. Abholen in Delitzsch kostet nichts.`],
  pay: ["Wie bestelle und bezahle ich?", "Du legst alles in den Warenkorb, wählst Versand oder Abholung und schickst mir die Bestellung mit einem Klick per E-Mail. Bezahlt wird mit PayPal, also mit Käuferschutz. Sobald die Zahlung da ist, verpacke ich deine Bestellung."],
  time: ["Wie schnell ist meine Bestellung da?", "Ich verschicke in der Regel innerhalb von 1–3 Werktagen nach Zahlungseingang. Zubehör in einer anderen Farbe als Weiß drucke ich nach deiner Bestellung, das dauert bis zu 2 Werktage länger."],
  used: ["Sind die PC-Teile neu oder gebraucht?", "Die PCs sind Refurbished: gebaut aus geprüften gebrauchten und teilweise neuen Teilen. Was genau verbaut ist, steht bei jedem PC. Die Gewährleistung für gebrauchte Ware beträgt 12 Monate."],
  pla: ["Aus welchem Material sind die Kissen?", "Aus PLA, einem stabilen Kunststoff für den 3D-Druck. Feine Schichtlinien können sichtbar sein, das gehört zum Look."],
  color: ["Welche Farben gibt es?", `Die Kissen gibt es in ${OP.colors.map(c => c.n).join(", ").replace(/, ([^,]*)$/, " und $1")}. Weiß ist auf Lager, die anderen Farben drucke ich nach deiner Bestellung.`],
  back: ["Kann ich zurückgeben?", "Ja, innerhalb von 14 Tagen ab Erhalt. Die Einzelheiten stehen in der <a href=\"/rechtliches/#widerruf\">Widerrufsbelehrung</a>."],
  fix: ["Was ist, wenn am PC etwas kaputtgeht?", "Du bekommst eine Rechnung und die gesetzliche Gewährleistung. Schreib mir, dann klären wir das direkt, ohne Hotline."],
  up: ["Kann ich den PC später aufrüsten?", "Ja. Platz für mehr Arbeitsspeicher und eine stärkere Grafikkarte ist da. Schreib mir, ich berate dich gern."],
  pick: ["Kann ich den PC abholen?", "Ja, in Delitzsch bei Leipzig, nach Terminabsprache. Die Abholung kostet nichts."]
};

/* ---------- Startseite ---------- */
const slides = PCS.filter(p => p.status !== "weg").slice(0, 4);
write("/", head({ title: "Gebrauchte Gaming-PCs bei Leipzig – geprüft | OP Systems",
  desc: "Gebrauchte Gaming-PCs, refurbished in Delitzsch bei Leipzig: einzeln geprüft, mit Rechnung und 12 Monaten Gewährleistung. Versand deutschlandweit für 14,90 € oder kostenlose Abholung.",
  url: "/", extra: ld(ORG) + ld({ "@context": "https://schema.org", "@type": "WebSite", name: "OP Systems", url: SITE + "/" }) + faqLd([Q.ship, Q.pay, Q.time, Q.used, Q.pla, Q.pick]) })
+ nav("home") + `<main>
<header class="hero"><div class="wrap">
  <h1>Gaming-PCs aus Delitzsch.<span>Fertig zum Spielen.</span></h1>
  <p class="sub">Gebraucht, refurbished und einzeln getestet – bei Leipzig gebaut und bereit für dein nächstes Match.</p>
  <div class="ctas"><a class="btn" href="/gaming-pcs/">Gaming-PCs ansehen</a><a href="/zubehoer/">Zubehör fürs Setup</a></div>
  <ul class="checks"><li>Versand in 1–3 Werktagen</li><li>Mit Rechnung</li><li>14 Tage Widerruf</li></ul>
  <div class="stage" id="stage" aria-label="Aktuelle Gaming-PCs">
    ${slides.map((p, i) => `<a class="slide${i ? "" : " on"}" href="${pcUrl(p)}" style="--g:${p.glow}"${i ? ' aria-hidden="true" tabindex="-1"' : ""}>
      ${p.imgs.length ? `<img class="bl" src="/img/${p.imgs[0]}-600.jpg" alt="" aria-hidden="true">` + (i ? img(p.imgs[0], p.name, "(max-width: 1000px) 100vw, 980px", i > 0, "fg") : img(p.imgs[0], p.name, "(max-width: 1000px) 100vw, 980px", i > 0, "fg").replace("<img", '<img fetchpriority="high"')) : `<div class="glow"></div>${TOWER}<span class="ph">Foto folgt</span>`}
      <span class="cap"><b>${esc(p.name)}</b><span>${p.status === "da" ? eur0(p.price) : "Bald da"}</span></span></a>`).join("\n    ")}
  </div>
</div></header>

<section class="sec" id="pcs"><div class="wrap">
  <div class="head"><div><h2 class="h2">Gerade verfügbar.</h2><p class="lead">Jeder PC ist ein Einzelstück. Wenn er weg ist, ist er weg.</p></div><a href="/gaming-pcs/">Alle Gaming-PCs ansehen</a></div>
  <div class="pcgrid">${PCS.slice(0, 3).map(pcCard).join("\n")}</div>
</div></section>

${TRUST}
<section class="sec" id="zubehoer"><div class="wrap">
  <div class="head"><div><h2 class="h2">Zubehör fürs Setup.</h2><p class="lead">Controller-Halterungen und ein AirPods-Ständer im Kissen-Look, 3D-gedruckt in 7 Farben.</p></div><a href="/zubehoer/">Alles Zubehör</a></div>
  <div class="acc">${OP.items.map(itemCard).join("\n")}</div>
  <p class="note">Versand ${eur(OP.ship)}, ab ${OP.freeFrom}&nbsp;€ kostenlos. Mit einem PC zusammen bestellt, kommt Zubehör ohne Versandkosten mit.</p>
</div></section>

<section class="sec paper maker"><div class="wrap"><div>
  <blockquote>Kein Lager, kein Fließband. Jeder PC geht einmal komplett durch meine Hände.</blockquote>
  <p>Ich bin Yves und baue die PCs selbst in Delitzsch. Ich prüfe die Teile, verlege die Kabel ordentlich und teste das fertige System, bevor es zu dir geht. Bei Fragen erreichst du mich direkt, ohne Hotline.</p>
  <div class="ctas"><a class="btn quiet" href="${OP.instagram}" target="_blank" rel="noopener">Neue Builds auf Instagram</a><a href="mailto:${OP.mail}">${OP.mail}</a></div>
</div></div></section>

<section class="sec"><div class="wrap"><div class="head"><div><h2 class="h2">Ratgeber.</h2><p class="lead">Bevor du kaufst: ehrliche Tipps vom PC-Bauer.</p></div><a href="/ratgeber/">Alle Ratgeber</a></div><div class="guides">${GUIDES.map(g => `<a class="guide" href="/ratgeber/${g.slug}/"><b>${esc(g.title)}</b><span>${esc(g.desc)}</span></a>`).join("")}</div></div></section>

<section class="sec local"><div class="wrap">
  <h2 class="h2">Gaming-PC kaufen in Leipzig und Umgebung.</h2>
  <div class="cols">
    <p>Du suchst einen <b>gebrauchten Gaming-PC</b>, der wirklich läuft? Ich baue jeden PC selbst in <b>Delitzsch</b>, rund 20 Minuten von <b>Leipzig</b>. Jede Grafikkarte, jeder Prozessor und jeder Arbeitsspeicher wird vorher geprüft. Danach kommt ein Stresstest, damit dein PC zu Hause nicht zu heiß wird oder abstürzt.</p>
    <p>Aus <b>Leipzig, Halle, Bitterfeld-Wolfen, Eilenburg oder Schkeuditz</b> holst du deinen PC einfach kostenlos ab und schaust ihn dir vorher an. Überall sonst in Deutschland kommt er sicher verpackt per Paket für ${eur(OP.shipPC)}. Du bekommst eine Rechnung, 12 Monate Gewährleistung und 14 Tage Widerrufsrecht.</p>
  </div>
</div></section>

${faq("Gut zu wissen.", [Q.ship, Q.pay, Q.time, Q.used, Q.pla, Q.pick])}
</main>
` + FOOT);

/* ---------- Gaming-PCs ---------- */
write("/gaming-pcs/", head({ title: "Gebrauchte Gaming-PCs kaufen – refurbished & geprüft | OP Systems",
  desc: "Gebrauchte Gaming-PCs mit RTX und Radeon, refurbished in Delitzsch bei Leipzig. Einzeln getestet, mit Rechnung und 12 Monaten Gewährleistung. Versand 14,90 € oder Abholung.",
  url: "/gaming-pcs/", extra: crumbs([["Start", "/"], ["Gaming-PCs", "/gaming-pcs/"]]) + faqLd([Q.ship, Q.pay, Q.used, Q.fix, Q.back, Q.pick, Q.up]) })
+ nav("pcs") + `<main>
<header class="pagehead"><div class="wrap">
  <h1>Gaming-PCs.</h1>
  <p class="lead">Gebrauchte Gaming-PCs, refurbished in Delitzsch bei Leipzig und vor dem Versand getestet. Jeder ein Einzelstück.</p>
  <ul class="checks"><li>Versand ${eur(OP.shipPC)}</li><li>Abholung kostenlos</li><li>Mit Rechnung</li><li>14 Tage Widerruf</li></ul>
</div></header>

<section class="sec" id="liste" style="padding-top:clamp(36px,5vw,56px)"><div class="wrap">
  <div class="seg filter" role="group" aria-label="Nach Klasse filtern"><button aria-pressed="true" data-f="alle">Alle</button><button aria-pressed="false" data-f="Einsteiger">Einsteiger</button><button aria-pressed="false" data-f="Mittelklasse">Mittelklasse</button><button aria-pressed="false" data-f="Pro">Pro</button></div>
  <div class="pcgrid" id="pcGrid">${PCS.map(pcCard).join("\n")}</div>
  <p class="lead empty-tier" id="emptyTier" hidden>Gerade ist kein PC in dieser Klasse fertig. Schreib mir an <a href="mailto:${OP.mail}">${OP.mail}</a>, dann baue ich dir einen.</p>
  <div class="ctabox" style="margin-top:28px"><p><b>Nichts Passendes dabei?</b> Ich stelle dir einen PC nach deinem Budget zusammen.</p><a class="btn" href="/wunsch-pc/">Wunsch-PC anfragen</a></div>
</div></section>

<section class="sec paper" id="klassen"><div class="wrap">
  <h2 class="h2">Welcher PC passt zu dir?</h2>
  <p class="lead">Die meisten spielen in Full HD. Dafür reicht oft schon die Mittelklasse.</p>
  <div class="tiers">
    <div class="tier" style="--g:#30d158"><h3>Einsteiger</h3><div class="r">bis etwa 700&nbsp;€</div><p>Für Online-Spiele und schnelle Shooter in Full HD.</p><p class="games">Fortnite, Valorant, CS2, Minecraft</p><button class="btn quiet small" data-f="Einsteiger">Einsteiger-PCs zeigen</button></div>
    <div class="tier" style="--g:#2997ff"><h3>Mittelklasse</h3><div class="r">etwa 700 bis 900&nbsp;€</div><p>Neue, anspruchsvolle Spiele flüssig in Full HD auf hohen Einstellungen.</p><p class="games">Warzone, GTA V, EA FC, Apex Legends</p><button class="btn quiet small" data-f="Mittelklasse">Mittelklasse-PCs zeigen</button></div>
    <div class="tier" style="--g:#bf5af2"><h3>Pro</h3><div class="r">ab etwa 900&nbsp;€</div><p>Mehr Reserven für WQHD, hohe Bildraten und Streaming nebenbei.</p><p class="games">Cyberpunk 2077, Battlefield, Streaming</p><button class="btn quiet small" data-f="Pro">Pro-PCs zeigen</button></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="h2">So entsteht jeder PC.</h2>
  <ol class="steps">
    <li><b>Teile prüfen</b><p>Jede Komponente wird getestet, bevor sie eingebaut wird.</p></li>
    <li><b>Aufbauen</b><p>Saubere Kabelführung und guter Luftstrom, damit der PC leise und kühl bleibt.</p></li>
    <li><b>Einrichten</b><p>Das System wird eingerichtet, damit du direkt loslegen kannst.</p></li>
    <li><b>Stresstest</b><p>Erst wenn Temperaturen und Stabilität stimmen, wird verpackt.</p></li>
  </ol>
</div></section>
${TRUST}${faq("Häufige Fragen.", [Q.ship, Q.pay, Q.used, Q.fix, Q.back, Q.pick, Q.up])}
</main>
` + FOOT);

/* ---------- PC-Seiten ---------- */
const GAMES = { Einsteiger: ["Fortnite", "Valorant", "CS2", "Minecraft", "Rocket League", "League of Legends"],
  Mittelklasse: ["Fortnite", "Warzone", "GTA V", "EA FC", "Apex Legends", "CS2"], Pro: ["Cyberpunk 2077", "Battlefield", "Warzone", "Streaming nebenbei"] };
const TIERTXT = { Einsteiger: "Online-Spiele und schnelle Shooter laufen flüssig in Full HD. Sehr anspruchsvolle neue Spiele laufen mit niedrigeren Einstellungen.",
  Mittelklasse: "Auch neue, anspruchsvolle Spiele laufen flüssig in Full HD auf hohen Einstellungen. Bei Shootern reicht die Leistung für einen 144-Hz-Monitor.",
  Pro: "Genug Reserven für WQHD, hohe Bildraten und Streaming nebenbei." };
const GUIDE_FOR = { Einsteiger: ["gaming-pc-unter-500-euro", "Gaming-PC unter 500 €: Was bekommst du dafür?"], Mittelklasse: ["gaming-pc-fuer-fortnite", "Welcher Gaming-PC für Fortnite, Warzone & Co.?"], Pro: ["gaming-pc-fuer-fortnite", "Welcher Gaming-PC für Fortnite, Warzone & Co.?"] };
const pcAbout = p => { const c = p.chips || [p.cpu, p.gpu, p.ram, p.ssd]; const g = GUIDE_FOR[p.tier] || GUIDE_FOR.Mittelklasse;
  return `<h2 class="h3">Über diesen PC</h2>
      <p class="about">Dieser ${esc(p.tier)}-Gaming-PC ist refurbished und in Delitzsch bei Leipzig gebaut: ${esc(c[0])}, ${esc(c[1])}, ${esc(c[2])} Arbeitsspeicher und ${esc(c[3])}. ${esc(TIERTXT[p.tier] || "")} Jedes Teil ist geprüft, der PC ist gereinigt und hat einen Stresstest bestanden. ${p.sys ? esc(p.sys) + "." : ""} Du kannst ihn kostenlos in Delitzsch abholen oder bekommst ihn sicher verpackt nach Hause.</p>
      <p class="about"><b>Gut geeignet für:</b> ${(GAMES[p.tier] || GAMES.Mittelklasse).join(", ")}.</p>
      <p class="fine">Mehr dazu: <a href="/ratgeber/${g[0]}/">${esc(g[1])}</a></p>`; };
function pcDesc(p) { return `Gebrauchter Gaming-PC, refurbished und getestet: ${p.cpu}, ${p.gpu}, ${p.ram}, ${p.ssd}${p.board ? ", " + p.board : ""}${p.psu ? ", Netzteil " + p.psu : ""}${p.caseTxt ? ", Gehäuse " + p.caseTxt : ""}. ${p.sys || ""}. In Delitzsch bei Leipzig gebaut, mit Rechnung und 12 Monaten Gewährleistung. Versand deutschlandweit oder Abholung.`.replace(/\. \./g, "."); }
for (const p of OP.pcs) {
  const url = pcUrl(p);
  const others = PCS.filter(x => x.id !== p.id && x.status !== "weg").slice(0, 3);
  let jl = crumbs([["Start", "/"], ["Gaming-PCs", "/gaming-pcs/"], [p.name, url]]);
  if (p.imgs.length && p.status !== "bald") jl += ld({ "@context": "https://schema.org", "@type": "Product", name: "Gaming-PC " + p.name, image: p.imgs.map(n => `${SITE}/img/${n}.jpg`),
    description: pcDesc(p), brand: { "@type": "Brand", name: "OP Systems" }, sku: p.id, mpn: p.id, category: "Gaming-PC", color: p.caseTxt && /weiß/i.test(p.caseTxt) ? "Weiß" : "Schwarz",
    offers: { "@type": "Offer", url: SITE + url, priceCurrency: "EUR", price: p.price, itemCondition: "https://schema.org/RefurbishedCondition",
      availability: p.status === "da" ? "https://schema.org/InStock" : "https://schema.org/SoldOut", seller: { "@type": "Organization", name: "OP Systems" },
      shippingDetails: shipping(OP.shipPC), hasMerchantReturnPolicy: returns } });
  const spec = [["Prozessor", p.cpu], ["Grafikkarte", p.gpu], ["Arbeitsspeicher", p.ram], ["SSD", p.ssd], ["Mainboard", p.board], ["Netzteil", p.psu], ["Gehäuse", p.caseTxt], ["System", p.sys], ["Extras", p.extras]].filter(r => r[1]);
  write(url, head({ title: `Gaming-PC ${p.chips ? p.chips[1] + " + " + p.chips[0] : p.name} – ${p.status === "da" ? p.price + " €" : "bald da"} | OP Systems`,
    desc: `Refurbished Gaming-PC: ${p.chips ? p.chips.join(", ") : p.cpu + ", " + p.gpu}. Getestet, mit Rechnung. ${p.status === "da" ? `${p.price} €, Versand oder Abholung bei Leipzig.` : "Bald verfügbar."}`,
    url, image: p.imgs.length ? `/img/${p.imgs[0]}.jpg` : "/img/og-op.jpg", type: "product", extra: jl, noindex: p.status === "weg" })
  + nav("pcs") + `<main class="pdp"><div class="wrap">
  <nav class="crumbs" aria-label="Brotkrümel"><a href="/">Start</a><span>›</span><a href="/gaming-pcs/">Gaming-PCs</a><span>›</span><span aria-current="page">${esc(p.name)}</span></nav>
  <div class="pdp-grid">
    <div class="gallery" style="--g:${p.glow}">
      <div class="main${p.imgs.length ? "" : " empty"}" id="gmain">${pcVis(p, "(max-width: 900px) 100vw, 560px", false)}</div>
      ${p.imgs.length > 1 ? `<div class="thumbs">${p.imgs.map((n, i) => `<button data-g="${n}" aria-label="Foto ${i + 1}" aria-current="${i ? "false" : "true"}"><img src="/img/${n}-600.jpg" alt="" loading="lazy" width="600" height="600"></button>`).join("")}</div>` : ""}
    </div>
    <div class="info" data-pc="${p.id}">
      <p class="kicker">${esc(p.tier)}, ${esc(p.cond)}${p.status === "bald" ? ", im Bau" : p.status === "weg" ? ", verkauft" : ""}</p>
      <h1>Gaming-PC ${esc(p.name)}</h1>
      ${p.status === "da" ? `<div class="price big">${eur0(p.price)}</div>
      <p class="fine nomt">Endpreis, keine Umsatzsteuer nach § 19 UStG · + ${eur(OP.shipPC)} Versand oder kostenlose Abholung in Delitzsch</p>
      <button class="btn wide" data-addpc="${p.id}" id="mainBuy">In den Warenkorb</button>
      <ul class="assure"><li>Versand in 1–3 Werktagen, sicher verpackt</li><li>Vor dem Versand getestet</li><li>Mit Rechnung · 12 Monate Gewährleistung (gebrauchte Ware)</li><li>14 Tage Widerrufsrecht</li></ul>`
      : p.status === "bald" ? `<p class="lead">Dieser PC ist gerade im Bau. Willst du ihn reservieren?</p><a class="btn wide" href="mailto:${OP.mail}?subject=${encodeURIComponent("Reservierung " + p.name)}">Per E-Mail reservieren</a>`
      : `<p class="lead">Dieser PC ist schon verkauft. Schau dir die <a href="/gaming-pcs/">aktuellen PCs</a> an.</p>`}
      ${p.status !== "weg" ? pcAbout(p) : ""}
      <h2 class="h3">Ausstattung</h2>
      <dl class="specs">${spec.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
      ${p.fps.length ? `<h2 class="h3">Von mir gemessen, Full HD</h2><div class="fps">${p.fps.map(f => `<div><b>${esc(f.v)} FPS</b>${esc(f.g)}</div>`).join("")}</div>` : ""}
      <p class="fine">Fragen zu diesem PC? <a href="mailto:${OP.mail}?subject=${encodeURIComponent("Frage zu " + p.name)}">Schreib mir</a>.</p>
    </div>
  </div>
  ${others.length ? `<section class="related"><h2 class="h2s">Weitere Gaming-PCs</h2><div class="pcgrid">${others.map(pcCard).join("")}</div></section>` : ""}
</div></main>
${p.status === "da" ? `<div class="buybar" id="buybar"><div><b>${eur0(p.price)}</b><span>+ Versand oder Abholung</span></div><button class="btn" data-addpc="${p.id}">In den Warenkorb</button></div>` : ""}
` + FOOT);
}

/* ---------- Zubehör ---------- */
write("/zubehoer/", head({ title: "Controller-Halterung & AirPods-Ständer im Kissen-Look | OP Systems",
  desc: "Controller-Halterungen für PS5 und Xbox und ein AirPods-Ständer im Kissen-Look, 3D-gedruckt in Delitzsch. 7 Farben, ab 9,90 €, Versand ab 25 € kostenlos.",
  url: "/zubehoer/", extra: crumbs([["Start", "/"], ["Zubehör", "/zubehoer/"]]) })
+ nav("acc") + `<main>
<header class="pagehead"><div class="wrap">
  <h1>Zubehör fürs Setup.</h1>
  <p class="lead">Controller-Halterungen und ein AirPods-Ständer im Kissen-Look. Sieht weich aus, ist fester Kunststoff aus meinem 3D-Drucker in Delitzsch.</p>
  <ul class="checks"><li>7 Farben</li><li>Versand ab ${OP.freeFrom}&nbsp;€ kostenlos</li><li>Weiß sofort lieferbar</li></ul>
</div></header>
<section class="sec" style="padding-top:clamp(36px,5vw,56px)"><div class="wrap">
  <div class="acc">${OP.items.map(itemCard).join("\n")}</div>
  <p class="note">Versand ${eur(OP.ship)}, ab ${OP.freeFrom}&nbsp;€ kostenlos. Mit einem PC zusammen bestellt, kommt Zubehör ohne Versandkosten mit.</p>
</div></section>
${faq("Gut zu wissen.", [Q.color, Q.pla, Q.time, Q.ship, Q.back])}
</main>
` + FOOT);

for (const p of OP.items) {
  const url = itemUrl(p); const others = OP.items.filter(x => x.id !== p.id);
  const jl = crumbs([["Start", "/"], ["Zubehör", "/zubehoer/"], [p.name, url]]) + ld({ "@context": "https://schema.org", "@type": "Product", name: p.seo, image: p.imgs.map(n => `${SITE}/img/${n}.jpg`),
    description: p.long.join(" "), brand: { "@type": "Brand", name: "OP Systems" }, sku: p.id, material: "PLA", color: OP.colors.map(c => c.n).join(", "),
    offers: { "@type": "Offer", url: SITE + url, priceCurrency: "EUR", price: p.price, itemCondition: "https://schema.org/NewCondition", availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "OP Systems" }, shippingDetails: shipping(OP.ship), hasMerchantReturnPolicy: returns } });
  write(url, head({ title: `${p.seo} – ${p.price.toFixed(2).replace(".", ",")} € | OP Systems`, desc: p.meta, url, image: `/img/${p.imgs[0]}.jpg`, type: "product", extra: jl })
  + nav("acc") + `<main class="pdp"><div class="wrap">
  <nav class="crumbs" aria-label="Brotkrümel"><a href="/">Start</a><span>›</span><a href="/zubehoer/">Zubehör</a><span>›</span><span aria-current="page">${esc(p.name)}</span></nav>
  <div class="pdp-grid">
    <div class="gallery">
      <div class="main" id="gmain">${img(p.imgs[0], p.seo, "(max-width: 900px) 100vw, 560px", false)}</div>
      <div class="thumbs">${p.imgs.map((n, i) => `<button data-g="${n}" aria-label="Foto ${i + 1}" aria-current="${i ? "false" : "true"}"><img src="/img/${n}-600.jpg" alt="" loading="lazy" width="600" height="600"></button>`).join("")}</div>
    </div>
    <div class="info" data-item="${p.id}" data-color="${OP.stockColor}">
      <p class="kicker">${esc(p.name)}</p>
      <h1>${esc(p.seo)}</h1>
      <p class="lead nomt">${esc(p.d)}</p>
      <div class="price big">${eur(p.price)}</div>
      <p class="fine nomt">Endpreis, keine Umsatzsteuer nach § 19 UStG · + ${eur(OP.ship)} Versand, ab ${OP.freeFrom}&nbsp;€ kostenlos</p>
      <div class="pick"><p class="clabel">Farbe: <b data-cname>${OP.stockColor}</b></p>
        <div class="swatches" role="radiogroup" aria-label="Farbe">${OP.colors.map(c => `<button role="radio" aria-checked="${c.n === OP.stockColor}" aria-label="${c.n}" data-color="${c.n}" style="--c:${c.c}"></button>`).join("")}</div>
        <p class="fine" data-cnote>${OP.stockColor} ist auf Lager und geht in 1–3 Werktagen raus.</p></div>
      <button class="btn wide" data-additem="${p.id}" id="mainBuy">In den Warenkorb</button>
      <ul class="assure"><li>3D-gedruckt in Delitzsch</li><li>Bezahlen mit PayPal-Käuferschutz</li><li>14 Tage Widerrufsrecht</li></ul>
      <h2 class="h3">Beschreibung</h2>
      ${p.long.map(t => `<p class="txt">${esc(t)}</p>`).join("")}
      <ul class="bul">${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
    </div>
  </div>
  <section class="related"><h2 class="h2s">Passt dazu</h2><div class="acc two">${others.map(itemCard).join("")}</div></section>
</div></main>
<div class="buybar" id="buybar"><div><b>${eur(p.price)}</b><span data-cname>${OP.stockColor}</span></div><button class="btn" data-additem="${p.id}">In den Warenkorb</button></div>
` + FOOT);
}

/* ---------- Rechtliches ---------- */
write("/rechtliches/", head({ title: "Impressum, AGB, Widerruf & Datenschutz | OP Systems", desc: "Impressum, Widerrufsbelehrung, Datenschutzerklärung und AGB von OP Systems, Yves Gebert, Delitzsch.", url: "/rechtliches/" })
+ nav("") + `<main class="legaltxt"><div class="wrap">
<h1>Rechtliches.</h1>
<p class="lead">Impressum, Widerrufsbelehrung, Datenschutzerklärung und AGB.</p>
<nav class="toc" aria-label="Inhalt"><a href="#impressum">Impressum</a><a href="#widerruf">Widerruf</a><a href="#datenschutz">Datenschutz</a><a href="#agb">AGB</a></nav>
${fs.readFileSync("partials/legal.html", "utf8").replace(OP.paypalClientId ? /<!--mail-->[\s\S]*?<!--\/mail-->/g : /<!--checkout-->[\s\S]*?<!--\/checkout-->/g, "").replace(/<!--\/?(mail|checkout)-->/g, "")}
</div></main>
` + FOOT);

/* ---------- Ratgeber ---------- */
const guideUrl = g => `/ratgeber/${g.slug}/`;
const live = PCS.filter(p => p.status === "da");
const cheap = live.slice().sort((a, b) => a.price - b.price)[0], mid = live.slice().sort((a, b) => b.price - a.price)[0];
const pcLink = p => p ? `<a href="${pcUrl(p)}">${esc(p.name)} für ${eur0(p.price)}</a>` : `<a href="/gaming-pcs/">aktuelle Gaming-PCs</a>`;
const fillCta = t => esc(t).replace("{PC_CHEAP}", pcLink(cheap)).replace("{PC_MID}", pcLink(mid));
write("/ratgeber/", head({ title: "Ratgeber Gaming-PC: Kaufen, Hardware, Budget | OP Systems",
  desc: "Ratgeber zum Gaming-PC: gebraucht kaufen, Gaming-PC unter 500 €, der richtige PC für Fortnite und Warzone, Gaming-PC in Leipzig. Von OP Systems aus Delitzsch.",
  url: "/ratgeber/", extra: crumbs([["Start", "/"], ["Ratgeber", "/ratgeber/"]]) })
+ nav("rat") + `<main>
<header class="pagehead"><div class="wrap"><h1>Ratgeber.</h1><p class="lead">Ehrliche Tipps vom PC-Bauer: worauf du achten solltest und welcher PC zu dir passt.</p></div></header>
<section class="sec"><div class="wrap"><div class="guides">${GUIDES.map(g => `<a class="guide" href="${guideUrl(g)}"><b>${esc(g.title)}</b><span>${esc(g.desc)}</span></a>`).join("")}</div></div></section>
</main>
` + FOOT);
for (const g of GUIDES) {
  const url = guideUrl(g);
  const jl = crumbs([["Start", "/"], ["Ratgeber", "/ratgeber/"], [g.title, url]]) + faqLd(g.faq)
    + ld({ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.desc, inLanguage: "de-DE", mainEntityOfPage: SITE + url,
      author: { "@type": "Person", name: "Yves Gebert" }, publisher: { "@type": "Organization", name: "OP Systems", logo: { "@type": "ImageObject", url: SITE + "/icon-512.png" } }, datePublished: "2026-12-22", dateModified: today });
  const more = GUIDES.filter(x => x !== g);
  write(url, head({ title: g.seo, desc: g.desc, url, type: "article", extra: jl })
  + nav("rat") + `<main class="article"><div class="wrap">
  <nav class="crumbs" aria-label="Brotkrümel"><a href="/">Start</a><span>›</span><a href="/ratgeber/">Ratgeber</a><span>›</span><span aria-current="page">${esc(g.title)}</span></nav>
  <h1>${esc(g.title)}</h1>
  <p class="lead">${esc(g.lead)}</p>
  ${g.sections.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join("\n  ")}
  <div class="checkbox"><h2>Kurz-Checkliste</h2><ul>${g.check.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>
  <h2>Häufige Fragen</h2>
  ${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
  <div class="ctabox"><p>${fillCta(g.cta)}</p><a class="btn" href="/gaming-pcs/">Alle Gaming-PCs ansehen</a></div>
  <h2>Weitere Ratgeber</h2>
  <ul class="more">${more.map(x => `<li><a href="${guideUrl(x)}">${esc(x.title)}</a></li>`).join("")}</ul>
</div></main>
` + FOOT);
}

/* ---------- Wunsch-PC ---------- */
const WQ = [["Was kostet ein Wunsch-PC?", "Das hängt von deinem Budget ab. Sinnvoll sind etwa 400 € für Online-Spiele in Full HD und 700 bis 900 € für neue Spiele auf hohen Einstellungen."],
  ["Wie lange dauert es?", "Meist 1 bis 2 Wochen, je nachdem, welche Teile gerade da sind. Du bekommst vorher ein Angebot mit allen Teilen und dem Preis."],
  ["Muss ich etwas anzahlen?", "Nein. Du bezahlst erst, wenn dir das Angebot gefällt, ganz normal über den Shop mit PayPal."],
  ["Bekomme ich eine Rechnung?", "Ja, mit 12 Monaten Gewährleistung und 14 Tagen Widerrufsrecht beim Online-Kauf."]];
write("/wunsch-pc/", head({ title: "Gaming-PC zusammenstellen lassen – nach deinem Budget | OP Systems",
  desc: "Lass dir deinen Gaming-PC zusammenstellen: Budget und Spiele angeben, Angebot bekommen, geprüft und mit Rechnung. Aus Delitzsch bei Leipzig, Abholung oder Versand.",
  url: "/wunsch-pc/", extra: crumbs([["Start", "/"], ["Wunsch-PC", "/wunsch-pc/"]]) + faqLd(WQ) })
+ nav("wunsch") + `<main class="article"><div class="wrap">
  <nav class="crumbs" aria-label="Brotkrümel"><a href="/">Start</a><span>›</span><span aria-current="page">Wunsch-PC</span></nav>
  <h1>Gaming-PC zusammenstellen lassen.</h1>
  <p class="lead">Sag mir dein Budget und was du spielst. Ich stelle dir einen passenden PC zusammen, baue ihn in Delitzsch und teste ihn, bevor er zu dir geht.</p>
  <ol class="steps steps3"><li><b>Anfrage schicken</b><p>Budget und Spiele angeben. Dauert eine Minute.</p></li><li><b>Angebot bekommen</b><p>Ich schicke dir alle Teile mit Preis. Unverbindlich.</p></li><li><b>Bauen und testen</b><p>Nach deinem OK baue ich den PC und mache einen Stresstest.</p></li></ol>
  <form id="wunschForm" class="wform">
    <label>Budget<select name="budget" required><option>bis 400 €</option><option>400–600 €</option><option selected>600–800 €</option><option>800–1.000 €</option><option>über 1.000 €</option></select></label>
    <label>Was spielst du?<input name="spiele" required placeholder="z. B. Fortnite, Warzone, GTA"></label>
    <label>Monitor<select name="monitor"><option>Full HD, 60 Hz</option><option selected>Full HD, 144 Hz</option><option>WQHD</option><option>Weiß ich nicht</option></select></label>
    <label>Farbe und Wünsche<input name="wunsch" placeholder="z. B. weißes Gehäuse, RGB, leise"></label>
    <label>Lieferung<select name="lieferung"><option>Versand</option><option>Abholung in Delitzsch</option></select></label>
    <label>Dein Name<input name="name" required autocomplete="name"></label>
    <button class="btn wide" type="submit">Anfrage per E-Mail senden</button>
    <p class="fine">Öffnet dein E-Mail-Programm mit der fertigen Anfrage. Kostenlos und unverbindlich.</p>
  </form>
  <h2>Häufige Fragen</h2>
  ${WQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
  <div class="ctabox"><p>Lieber sofort einen fertigen PC?</p><a class="btn" href="/gaming-pcs/">Gaming-PCs ansehen</a></div>
</div></main>
` + FOOT);

/* ---------- 404, Weiterleitungen, Sitemap ---------- */
fs.writeFileSync("404.html", head({ title: "Seite nicht gefunden | OP Systems", desc: "Diese Seite gibt es nicht.", url: "/404.html", noindex: true }) + nav("") +
  `<main><header class="pagehead"><div class="wrap"><h1>Diese Seite gibt es nicht.</h1><p class="lead">Vielleicht ist der PC schon verkauft. Hier geht es weiter:</p><div class="ctas left"><a class="btn" href="/gaming-pcs/">Gaming-PCs ansehen</a><a href="/zubehoer/">Zubehör</a></div></div></header><div style="height:120px"></div></main>` + FOOT);
const redirect = to => `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${SITE}${to}"><meta name="robots" content="noindex"><title>Weiterleitung</title></head><body><a href="${to}">Weiter</a></body></html>`;
fs.writeFileSync("pcs.html", redirect("/gaming-pcs/"));
fs.writeFileSync("rechtliches.html", redirect("/rechtliches/"));
const urls = ["/", "/gaming-pcs/", "/zubehoer/", ...OP.items.map(itemUrl), ...OP.pcs.filter(p => p.status !== "weg").map(pcUrl), "/wunsch-pc/", "/ratgeber/", ...GUIDES.map(guideUrl), "/rechtliches/"];
const IMGS = {}; OP.pcs.filter(p => p.status !== "weg").forEach(p => IMGS[pcUrl(p)] = p.imgs); OP.items.forEach(p => IMGS[itemUrl(p)] = p.imgs);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod>${(IMGS[u] || []).map(n => `<image:image><image:loc>${SITE}/img/${n}.jpg</image:loc></image:image>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log("gebaut:", urls.length, "Seiten im Sitemap");

/* ---------- Produkt-Feed für Google Merchant Center ---------- */
const x = s => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const feedItem = f => `  <item>
    <g:id>${x(f.id)}</g:id>
    <title>${x(f.title)}</title>
    <description>${x(f.desc)}</description>
    <link>${SITE}${f.url}</link>
    <g:image_link>${SITE}/img/${f.imgs[0]}.jpg</g:image_link>
${f.imgs.slice(1, 10).map(n => `    <g:additional_image_link>${SITE}/img/${n}.jpg</g:additional_image_link>`).join("\n")}
    <g:availability>${f.avail}</g:availability>
    <g:price>${f.price.toFixed(2)} EUR</g:price>
    <g:condition>${f.cond}</g:condition>
    <g:brand>OP Systems</g:brand>
    <g:identifier_exists>no</g:identifier_exists>
    <g:google_product_category>${x(f.cat)}</g:google_product_category>
    <g:product_type>${x(f.type)}</g:product_type>${f.color ? `\n    <g:color>${x(f.color)}</g:color>` : ""}${f.group ? `\n    <g:item_group_id>${x(f.group)}</g:item_group_id>` : ""}
${(f.hl || []).slice(0, 10).map(h => `    <g:product_highlight>${x(h)}</g:product_highlight>`).join("\n")}
${(f.det || []).map(([a, v]) => `    <g:product_detail><g:section_name>Ausstattung</g:section_name><g:attribute_name>${x(a)}</g:attribute_name><g:attribute_value>${x(v)}</g:attribute_value></g:product_detail>`).join("\n")}
    <g:custom_label_0>${x(f.label || "")}</g:custom_label_0>
    <g:shipping><g:country>DE</g:country><g:service>Paket</g:service><g:price>${f.ship.toFixed(2)} EUR</g:price></g:shipping>
  </item>`;
const pcTitle = p => { const c = p.chips || [p.cpu, p.gpu, p.ram, p.ssd]; const col = p.caseTxt && /weiß/i.test(p.caseTxt) ? "weiß" : "schwarz";
  return `Gaming PC ${c[0]} ${c[1]} ${c[2]} RAM ${c[3]}${p.sys && /Windows 11/.test(p.sys) ? " Windows 11" : ""} – refurbished, ${col}`.slice(0, 150); };
const feed = [
  ...OP.pcs.filter(p => p.status === "da" && p.imgs.length).map(p => ({ id: p.id, title: pcTitle(p), desc: pcDesc(p), url: pcUrl(p), imgs: p.imgs,
    avail: "in_stock", price: p.price, cond: "refurbished", cat: "Electronics > Computers > Desktop Computers", type: "Gaming-PCs > " + p.tier,
    color: p.caseTxt && /weiß/i.test(p.caseTxt) ? "Weiß" : "Schwarz", ship: OP.shipPC, label: p.tier,
    hl: ["Einzeln geprüft und mit Stresstest getestet", "Windows 11 installiert, sofort spielbereit", `Gut für ${(GAMES[p.tier] || GAMES.Mittelklasse).slice(0, 4).join(", ")}`, "Rechnung und 12 Monate Gewährleistung", "Kostenlose Abholung in Delitzsch bei Leipzig", "Versand in 1–3 Werktagen, sicher verpackt"],
    det: [["Prozessor", p.cpu], ["Grafikkarte", p.gpu], ["Arbeitsspeicher", p.ram], ["SSD", p.ssd], ["Mainboard", p.board], ["Netzteil", p.psu], ["Gehäuse", p.caseTxt]].filter(r => r[1]) })),
  ...OP.items.flatMap(p => OP.colors.map(c => ({ id: `${p.id}-${c.n.toLowerCase().replace("ß", "ss")}`, group: p.id, title: `${p.seo}, ${c.n} – 3D-Druck`, desc: p.long.join(" ") + " " + p.bullets.join(". ") + ".",
    url: itemUrl(p) + "?farbe=" + encodeURIComponent(c.n), imgs: p.imgs, avail: "in_stock", price: p.price, cond: "new", cat: "Electronics > Video Game Console Accessories", type: "Zubehör > Halterungen",
    color: c.n, ship: p.price >= OP.freeFrom ? 0 : OP.ship, label: "Zubehör", hl: p.bullets })))
];
fs.writeFileSync("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
  <title>OP Systems</title>
  <link>${SITE}/</link>
  <description>Gaming-PCs und Zubehör von OP Systems</description>
${feed.map(feedItem).join("\n")}
</channel>
</rss>
`);

/* ---------- llms.txt für KI-Suchen (ChatGPT, Perplexity, Gemini) ---------- */
fs.writeFileSync("llms.txt", `# OP Systems

> Refurbished Gaming-PCs aus Delitzsch bei Leipzig (Sachsen). Jeder PC wird von Yves Gebert selbst gebaut, gereinigt und mit Stresstest geprüft. Verkauf mit Rechnung und 12 Monaten Gewährleistung, Versand deutschlandweit für ${OP.shipPC.toFixed(2).replace(".", ",")} € oder kostenlose Abholung in Delitzsch. Dazu 3D-gedrucktes Setup-Zubehör.

## Gaming-PCs
${PCS.filter(p => p.status === "da").map(p => `- [Gaming-PC ${p.name}](${SITE}${pcUrl(p)}): ${p.tier}, ${p.price} €. ${p.cpu}; ${p.gpu}; ${p.ram}; ${p.ssd}.`).join("\n")}
- [Alle Gaming-PCs](${SITE}/gaming-pcs/)
- [Wunsch-PC zusammenstellen lassen](${SITE}/wunsch-pc/): PC nach Budget und Spielen, unverbindliches Angebot

## Zubehör
${OP.items.map(p => `- [${p.seo}](${SITE}${itemUrl(p)}): ${p.price.toFixed(2).replace(".", ",")} €`).join("\n")}

## Ratgeber
${GUIDES.map(g => `- [${g.title}](${SITE}/ratgeber/${g.slug}/): ${g.desc}`).join("\n")}

## Kontakt
- E-Mail: ${OP.mail}
- Standort: 04509 Delitzsch, Sachsen (bei Leipzig)
- [Impressum, AGB, Widerruf, Datenschutz](${SITE}/rechtliches/)
`);
