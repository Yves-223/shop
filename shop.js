/* OP Systems – Verhalten im Browser (Warenkorb, Galerie, Farbwahl, Filter, Start-Bühne).
   Die Daten kommen aus data.js, die Seiten aus build.mjs. */
(() => {
const OP = window.OP;
try { if (window.top !== window.self) window.top.location = window.location.href; } catch (e) {}
const $ = id => document.getElementById(id);
const eur = n => n.toFixed(2).replace(".", ",") + "\u00a0€";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const item = id => OP.items.find(x => x.id === id);
const pc = id => OP.pcs.find(x => x.id === id);

/* ---------- Besucherzählung (ohne Cookies, ohne Speicherung auf dem Gerät, keine IP) ---------- */
const STAT_URL = "https://alyzkazssklxkkznjiyt.supabase.co/rest/v1/visits", STAT_KEY = "sb_publishable_HNvTs7LGNSmf8mk8bKcYwg_R0taYIQS";
let NOTRACK = false;
try {
  const q = new URLSearchParams(location.search).get("notrack");
  if (q === "1") localStorage.setItem("op-notrack", "1");
  if (q === "0") localStorage.removeItem("op-notrack");
  NOTRACK = localStorage.getItem("op-notrack") === "1";
  if (q === "1" || q === "0") addEventListener("DOMContentLoaded", () => setTimeout(() => toast(q === "1" ? "Dieses Gerät wird nicht mehr gezählt" : "Dieses Gerät wird wieder gezählt"), 300));
} catch (e) {}
function track(ev, it) {
  try {
    if (NOTRACK) return;
    if (navigator.webdriver || /bot|crawl|spider|slurp|google|bing|lighthouse|headless|inspection|preview|facebookexternalhit|whatsapp/i.test(navigator.userAgent)) return;
    if (navigator.doNotTrack === "1" || /localhost|127\.0\.0\.1/.test(location.hostname)) return;
    let ref = "";
    try { const h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "").replace(/^l\.|^lm\.|^m\./, "") : ""; if (h && h !== location.hostname.replace(/^www\./, "")) ref = h.slice(0, 100); } catch (e) {}
    const u = new URLSearchParams(location.search).get("utm_source"); if (u) ref = u.slice(0, 100);
    const w = Math.min(screen.width, screen.height), dev = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Handy" : (/iPad|Tablet/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && w >= 700 && /Mac/.test(navigator.userAgent))) ? "Tablet" : "Computer";
    fetch(STAT_URL, { method: "POST", keepalive: true, headers: { apikey: STAT_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ path: location.pathname.slice(0, 200), ev, ref, dev, item: String(it || "").slice(0, 80) }) }).catch(() => {});
  } catch (e) {}
}
track("aufruf");

/* ---------- Warenkorb-Zustand ---------- */
let cart = [], step = "cart", pickup = false;
try { cart = JSON.parse(localStorage.getItem("op-cart") || "[]"); if (!Array.isArray(cart)) cart = []; } catch (e) { cart = []; }
/* Sicherheit: Namen, Preise und Bilder kommen IMMER aus data.js, nie aus dem gespeicherten Warenkorb.
   So kann niemand im Browser den Preis ändern und dann weniger bezahlen. */
const COLS = (OP.colors || []).map(c => c.n);
function clean(list) {
  return (Array.isArray(list) ? list : []).map(c => {
    if (!c || typeof c.id !== "string") return null;
    const P = pc(c.id);
    if (P) return P.status === "da" ? { key: P.id, id: P.id, pc: true, name: "Gaming-PC", v: P.name, price: P.price, img: P.imgs[0] || "", glow: P.glow, q: 1 } : null;
    const I = item(c.id); if (!I) return null;
    const col = COLS.find(n => typeof c.v === "string" && c.v === "Farbe " + n) || OP.stockColor;
    const q = Math.min(20, Math.max(1, Math.floor(Number(c.q)) || 1));
    return { key: I.id + "|Farbe " + col, id: I.id, name: I.name, v: "Farbe " + col, price: I.price, img: I.imgs[0], q };
  }).filter(Boolean).filter((c, i, a) => a.findIndex(x => x.key === c.key) === i);
}
cart = clean(cart);
const save = () => { try { localStorage.setItem("op-cart", JSON.stringify(cart)); } catch (e) {} };
save();

let tt;
function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 1900); }

function addItem(id, color) {
  const p = item(id); if (!p) return;
  const v = "Farbe " + (COLS.includes(color) ? color : OP.stockColor);
  const key = id + "|" + v, ex = cart.find(c => c.key === key);
  ex ? (ex.q = Math.min(20, ex.q + 1)) : cart.push({ key, id, name: p.name, v, price: p.price, img: p.imgs[0], q: 1 });
  track("warenkorb", id);
  step = "cart"; save(); openCart();
}
function addPC(id) {
  const p = pc(id); if (!p || p.status !== "da") return;
  track("warenkorb", id);
  if (!cart.some(c => c.id === id)) cart.push({ key: id, id, pc: true, name: "Gaming-PC", v: p.name, price: p.price, img: p.imgs[0] || "", glow: p.glow, q: 1 });
  step = "cart"; save(); openCart();
}

const sub = () => cart.reduce((s, c) => s + c.price * c.q, 0);
const pcCount = () => cart.filter(c => c.pc).length;
function ship() {
  if (!cart.length || pickup) return 0;
  if (pcCount()) return pcCount() * OP.shipPC;     // Zubehör reist im PC-Paket mit
  return sub() >= OP.freeFrom ? 0 : OP.ship;
}
const shipLabel = () => pickup ? "Abholung" : (ship() ? eur(ship()) : "Kostenlos");
const thumb = c => c.img ? `<img src="/img/${c.img}-600.jpg" alt="">` : `<span class="mini" style="color:${/^#[0-9a-f]{3,8}$/i.test(c.glow || "") ? c.glow : "#2997ff"}">●</span>`;

function render() {
  const n = cart.reduce((s, c) => s + c.q, 0);
  $("cartCount").textContent = n; $("cartCount").dataset.n = n;
  if (step === "done") return;
  const s = sub(), tot = s + ship();
  if (!cart.length) {
    $("drTitle").textContent = "Warenkorb";
    $("drBody").innerHTML = `<div class="empty">Dein Warenkorb ist leer.<br><br><a href="/gaming-pcs/">Gaming-PCs ansehen</a> · <a href="/zubehoer/">Zubehör</a></div>`;
    $("drFoot").innerHTML = ""; return;
  }
  let info;
  if (pcCount()) info = `<div class="shipinfo">PC-Versand ${eur(OP.shipPC)} pro PC. Zubehör kommt kostenlos mit ins Paket.</div>`;
  else { const left = Math.max(0, OP.freeFrom - s);
    info = `<div class="shipinfo">${left > 0 ? `Noch ${eur(left)} bis zum kostenlosen Versand.` : "Dein Versand ist kostenlos."}<div class="bar"><i style="width:${Math.min(100, s / OP.freeFrom * 100)}%"></i></div></div>`; }
  if (step === "cart") {
    $("drTitle").textContent = "Warenkorb";
    const inCart = id => cart.some(c => c.id === id);
    const sug = OP.items.find(p => !inCart(p.id));
    $("drBody").innerHTML = info + cart.map((c, i) => `<div class="it">${thumb(c)}<div><div class="n">${esc(c.name)}</div><div class="v">${esc(c.v)}</div><div class="v">${eur(c.price)}</div></div>
      <div class="qty">${c.pc ? `<button data-dec="${i}" aria-label="${esc(c.v)} entfernen">×</button>` : `<button data-dec="${i}" aria-label="Eins weniger">−</button><span>${c.q}</span><button data-inc="${i}" aria-label="Eins mehr">+</button>`}</div></div>`).join("")
      + (sug ? `<div class="up"><img src="/img/${sug.imgs[0]}-600.jpg" alt=""><div>${esc(sug.name)}<br><span style="color:var(--mute)">${eur(sug.price)}, Weiß</span></div><button class="txtbtn" data-quick="${sug.id}">Hinzufügen</button></div>` : "");
    $("drFoot").innerHTML = `<div class="sum"><span>Zwischensumme</span><span>${eur(s)}</span></div><div class="sum"><span>Versand</span><span>${shipLabel()}</span></div><div class="sum t"><span>Gesamt</span><span>${eur(tot)}</span></div><button class="btn" id="toCheckout">Zur Kasse</button><p class="fine center">Bezahlen mit PayPal · 14 Tage Widerruf</p>`;
  } else {
    $("drTitle").textContent = "Lieferung";
    const keep = id => $(id) ? $(id).value : "";
    const v = { n: keep("f-name"), m: keep("f-mail"), s: keep("f-str"), p: keep("f-plz"), o: keep("f-ort"), x: keep("f-msg") };
    $("drBody").innerHTML = `<form class="co" id="co" novalidate>
      <div class="mode" role="radiogroup" aria-label="Lieferart">
        <label><input type="radio" name="mode" value="ship" ${pickup ? "" : "checked"}> Versand</label>
        <label><input type="radio" name="mode" value="pick" ${pickup ? "checked" : ""}> Abholung in Delitzsch</label></div>
      <label>Vor- und Nachname<input id="f-name" autocomplete="name" value="${esc(v.n)}"></label>
      <label>E-Mail<input id="f-mail" type="email" autocomplete="email" value="${esc(v.m)}"></label>
      ${pickup ? `<p class="fine nomt">Nach der Zahlung melde ich mich und wir machen einen Abholtermin aus.</p>` : `
      <label>Straße und Hausnummer<input id="f-str" autocomplete="street-address" value="${esc(v.s)}"></label>
      <div class="two"><label>PLZ<input id="f-plz" inputmode="numeric" autocomplete="postal-code" value="${esc(v.p)}"></label><label>Ort<input id="f-ort" autocomplete="address-level2" value="${esc(v.o)}"></label></div>`}
      <label>Nachricht, optional<textarea id="f-msg" rows="2">${esc(v.x)}</textarea></label>
      ${pcCount() ? `<label class="agree"><input type="checkbox" id="f-gw" ${$("f-gw")?.checked ? "checked" : ""}> <span>Ich stimme zu, dass die Gewährleistung für den gebrauchten PC 12 Monate statt 2 Jahre beträgt.</span></label>` : ""}
      <p class="err" id="coErr" role="alert"></p></form>`;
    $("drFoot").innerHTML = `<div class="sum"><span>Versand</span><span>${shipLabel()}</span></div><div class="sum t"><span>Gesamt</span><span>${eur(tot)}</span></div><p class="legal-hint">Es gelten die <a href="/rechtliches/#agb" target="_blank">AGB</a>. Hinweise zu deinem <a href="/rechtliches/#widerruf" target="_blank">Widerrufsrecht</a> und zum <a href="/rechtliches/#datenschutz" target="_blank">Datenschutz</a>.</p><button class="btn" id="placeOrder">Zahlungspflichtig bestellen</button><button class="txtbtn" id="back" style="width:100%;margin-top:6px">Zurück zum Warenkorb</button>`;
  }
}

let order = null;   // die gerade abgeschickte Bestellung

function place() {
  const g = id => ($(id)?.value || "").trim();
  const f = { name: g("f-name"), mail: g("f-mail"), str: g("f-str"), plz: g("f-plz"), ort: g("f-ort"), msg: g("f-msg") };
  const miss = [];
  if (!f.name) miss.push("Name"); if (!/.+@.+\..+/.test(f.mail)) miss.push("E-Mail");
  if (!pickup) { if (!f.str) miss.push("Straße"); if (!/^\d{5}$/.test(f.plz)) miss.push("PLZ mit 5 Ziffern"); if (!f.ort) miss.push("Ort"); }
  if (pcCount() && !$("f-gw")?.checked) miss.push("Zustimmung zur Gewährleistung für gebrauchte Ware");
  if (miss.length) { $("coErr").textContent = "Es fehlt noch: " + miss.join(", ") + "."; return; }
  const before = JSON.stringify(cart); cart = clean(cart); save();
  if (JSON.stringify(cart) !== before) { render(); toast("Warenkorb wurde aktualisiert, bitte nochmal prüfen"); return; }
  const d = new Date(), no = `OP-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(10000 + Math.random() * 90000)}`;
  const tot = sub() + ship();
  const txt = `Bestellung ${no}\n\n` + cart.map(c => `${c.q}x ${c.name}: ${c.v}, ${eur(c.price * c.q)}`).join("\n")
    + `\nVersand: ${pickup ? "Abholung in Delitzsch" : shipLabel()}\nGesamt: ${eur(tot)}\n\n`
    + (pickup ? `Abholung durch: ${f.name}` : `Lieferung an:\n${f.name}\n${f.str}\n${f.plz} ${f.ort}`)
    + `\nE-Mail: ${f.mail}` + (f.msg ? `\nNachricht: ${f.msg}` : "")
    + (pcCount() ? `\nGewährleistung: Ich stimme zu, dass sie für gebrauchte Ware 12 Monate beträgt.` : "")
    + `\n\nIch habe die AGB und die Widerrufsbelehrung gelesen.`;
  order = { no, f, tot, txt, ship: ship(), sub: sub(), pickup, items: cart.map(c => ({ ...c })) };
  step = "done";
  OP.paypalClientId ? showPay() : showMail();
}

/* Weg 1: direkt mit PayPal bezahlen */
let sdk;
function loadPayPal() {
  if (window.paypal) return Promise.resolve();
  if (sdk) return sdk;
  sdk = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(OP.paypalClientId)}&currency=EUR&intent=capture&commit=true&locale=de_DE&components=buttons&enable-funding=paylater`;
    s.onload = () => window.paypal ? ok() : fail(); s.onerror = fail;
    setTimeout(fail, 15000);
    document.head.appendChild(s);
  });
  sdk.catch(() => { sdk = null; });
  return sdk;
}
function showPay(note = "") {
  const o = order;
  $("drTitle").textContent = "Bezahlen";
  $("drBody").innerHTML = `<p class="ordno">Bestellnummer <b>${o.no}</b></p>
    <div class="paysum">${o.items.map(c => `<div class="sum"><span>${c.q}× ${esc(c.name)}<br><small>${esc(c.v)}</small></span><span>${eur(c.price * c.q)}</span></div>`).join("")}
    <div class="sum"><span>Versand</span><span>${o.pickup ? "Abholung" : (o.ship ? eur(o.ship) : "Kostenlos")}</span></div>
    <div class="sum t"><span>Gesamt</span><span>${eur(o.tot)}</span></div></div>
    <p class="fine">${o.pickup ? "Abholung in Delitzsch, den Termin machen wir nach der Zahlung aus." : `Lieferung an ${esc(o.f.name)}, ${esc(o.f.str)}, ${esc(o.f.plz)} ${esc(o.f.ort)}`}</p>
    ${note ? `<p class="err" role="alert">${note}</p>` : ""}
    <div id="ppBtns" class="ppbtns"><p class="fine center">PayPal wird geladen …</p></div>
    <p class="fine center">Du kannst mit deinem PayPal-Konto bezahlen oder, wenn angeboten, ohne Konto mit Karte.</p>`;
  $("drFoot").innerHTML = `<button class="txtbtn" id="back" style="width:100%">Angaben ändern</button>`;
  loadPayPal().then(renderButtons, showMail.bind(null, "PayPal konnte nicht geladen werden, zum Beispiel wegen eines Werbeblockers. Schick mir die Bestellung einfach per E-Mail."));
}
function renderButtons() {
  const o = order, box = $("ppBtns"); if (!box) return;
  box.innerHTML = "";
  const two = n => n.toFixed(2);
  const pu = {
    reference_id: o.no, invoice_id: o.no, custom_id: o.no,
    description: (`Bestellung ${o.no}` + (o.f.msg ? ` · ${o.f.msg}` : "")).slice(0, 127),
    items: o.items.map(c => ({ name: (c.pc ? `Gaming-PC ${c.v}` : c.name).slice(0, 127), description: (c.pc ? "Refurbished, 12 Monate Gewährleistung" : c.v).slice(0, 127), unit_amount: { currency_code: "EUR", value: two(c.price) }, quantity: String(c.q), category: "PHYSICAL_GOODS", sku: c.id })),
    amount: { currency_code: "EUR", value: two(o.tot), breakdown: { item_total: { currency_code: "EUR", value: two(o.sub) }, shipping: { currency_code: "EUR", value: two(o.ship) } } }
  };
  if (!o.pickup) pu.shipping = { name: { full_name: o.f.name.slice(0, 300) }, address: { address_line_1: o.f.str, admin_area_2: o.f.ort, postal_code: o.f.plz, country_code: "DE" } };
  paypal.Buttons({
    style: { layout: "vertical", color: "gold", shape: "pill", label: "pay", height: 48 },
    createOrder: (d, actions) => actions.order.create({ intent: "CAPTURE", purchase_units: [pu],
      application_context: { brand_name: "OP Systems", locale: "de-DE", user_action: "PAY_NOW", shipping_preference: o.pickup ? "NO_SHIPPING" : "SET_PROVIDED_ADDRESS" } }),
    onApprove: (d, actions) => actions.order.capture().then(r => paid(r)),
    onCancel: () => showPay("Zahlung abgebrochen. Du kannst es einfach nochmal versuchen."),
    onError: () => showMail("Bei PayPal ist etwas schiefgegangen, es wurde nichts abgebucht. Schick mir die Bestellung per E-Mail, dann klären wir die Zahlung.")
  }).render(box).catch(() => showMail("PayPal konnte nicht geladen werden. Schick mir die Bestellung einfach per E-Mail."));
}
function paid(r) {
  track("bezahlt");
  const o = order, id = r?.purchase_units?.[0]?.payments?.captures?.[0]?.id || "";
  cart = []; pickup = false; save();
  $("cartCount").textContent = 0; $("cartCount").dataset.n = 0;
  $("drTitle").textContent = "Danke!";
  $("drBody").innerHTML = `<div class="paid"><b>Bezahlt.</b> Deine Bestellung <b>${o.no}</b> ist bei mir angekommen.</div>
    <ol class="next"><li>PayPal schickt dir gleich eine Bestätigung an deine PayPal-E-Mail.</li>
    <li>${o.pickup ? "Ich melde mich bei dir und wir machen einen Abholtermin aus." : "Ich verpacke deine Bestellung und schicke sie in 1–3 Werktagen los. Die Sendungsnummer bekommst du per E-Mail."}</li></ol>
    <p class="fine">Fragen? Schreib an <a href="mailto:${OP.mail}?subject=${encodeURIComponent("Bestellung " + o.no)}">${esc(OP.mail)}</a> und nenne die Bestellnummer.${id ? ` PayPal-Transaktion: ${esc(id)}` : ""}</p>`;
  $("drFoot").innerHTML = `<button class="btn" id="newOrder">Weiter einkaufen</button>`;
}

/* Weg 2: Bestellung per E-Mail (wenn PayPal nicht geht) */
function showMail(note = "") {
  const o = order, tot = o.tot;
  $("drTitle").textContent = "Fast geschafft";
  const mailto = `mailto:${OP.mail}?subject=${encodeURIComponent("Bestellung " + o.no)}&body=${encodeURIComponent(o.txt)}`;
  const pay = OP.paypalMe ? `https://www.paypal.com/paypalme/${encodeURIComponent(OP.paypalMe)}/${tot.toFixed(2)}EUR` : "";
  $("drBody").innerHTML = `<p class="ordno">Bestellnummer <b>${o.no}</b></p>${note ? `<p class="err" role="alert">${note}</p>` : ""}
    <ol class="next"><li><b>Bestellung senden.</b> Tippe auf den Button, dein E-Mail-Programm öffnet sich mit allen Angaben. Dann nur noch auf Senden.</li>
    <li><b>Bezahlen.</b> ${pay ? `Bezahle ${eur(tot)} mit PayPal und gib die Bestellnummer als Nachricht an.` : `Ich schicke dir eine PayPal-Zahlungsanforderung über ${eur(tot)} an ${esc(o.f.mail)}.`}</li>
    <li><b>Fertig.</b> Sobald das Geld da ist, verpacke ich deine Bestellung.</li></ol>
    <details class="copybox"><summary>E-Mail öffnet sich nicht?</summary><p class="fine">Kopiere die Bestellung und schick sie an ${esc(OP.mail)}.</p><div class="order" id="ordTxt"></div><button class="txtbtn" id="copy">Bestellung kopieren</button></details>`;
  $("ordTxt").textContent = o.txt;
  $("drFoot").innerHTML = `<a class="btn" href="${mailto}">Bestellung per E-Mail senden</a>`
    + (pay ? `<a class="btn quiet" href="${pay}" target="_blank" rel="noopener">Mit PayPal bezahlen</a>` : "")
    + `<button class="txtbtn" id="newOrder" style="width:100%;margin-top:6px">Gesendet, Warenkorb leeren</button>`;
}

function fillBack() {
  const f = order.f, set = (id, v) => { if ($(id)) $(id).value = v; };
  set("f-name", f.name); set("f-mail", f.mail); set("f-str", f.str); set("f-plz", f.plz); set("f-ort", f.ort); set("f-msg", f.msg);
  if ($("f-gw")) $("f-gw").checked = true;
}
function openCart() { step = step === "done" ? "done" : "cart"; $("dr").classList.add("on"); $("ov").classList.add("on"); render(); $("closeCart").focus(); }
function close() { $("dr").classList.remove("on"); $("ov").classList.remove("on"); }

/* ---------- Klicks ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button,a"); if (!t) return;
  const d = t.dataset;
  if (d.additem) { const box = t.closest("[data-item]") || document.querySelector(`.info[data-item="${d.additem}"]`); addItem(d.additem, box ? box.dataset.color : OP.stockColor); }
  else if (d.quick) addItem(d.quick, OP.stockColor);
  else if (d.addpc) addPC(d.addpc);
  else if (d.color && t.closest(".swatches")) {
    const box = t.closest("[data-item]"); box.dataset.color = d.color;
    t.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-checked", b === t));
    document.querySelectorAll("[data-cname]").forEach(el => el.textContent = d.color);
    box.querySelector("[data-cnote]").textContent = d.color === OP.stockColor ? `${d.color} ist auf Lager und geht in 1–3 Werktagen raus.` : `${d.color} drucke ich nach deiner Bestellung, das dauert bis zu 2 Werktage länger.`;
  }
  else if (d.g) {
    const m = $("gmain").querySelector("img.fg") || $("gmain").querySelector("img"); const bl = $("gmain").querySelector("img.bl"); if (bl) bl.src = `/img/${d.g}-600.jpg`;
    m.src = `/img/${d.g}.jpg`; m.srcset = `/img/${d.g}-600.jpg 600w, /img/${d.g}.jpg 1200w`;
    t.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-current", b === t));
  }
  else if (d.f) {
    document.querySelectorAll("[data-f]").forEach(b => b.closest(".seg") && b.setAttribute("aria-pressed", b.dataset.f === d.f));
    let shown = 0;
    document.querySelectorAll("#pcGrid .pc").forEach(c => { const on = d.f === "alle" || c.dataset.tier === d.f; c.hidden = !on; shown += on; });
    $("emptyTier").hidden = shown > 0;
    if (!t.closest(".seg")) $("liste").scrollIntoView({ behavior: "smooth" });
  }
  else if (d.inc) { cart[+d.inc].q = Math.min(20, cart[+d.inc].q + 1); save(); render(); }
  else if (d.dec) { const i = +d.dec; cart[i].q--; if (cart[i].q < 1 || cart[i].pc) cart.splice(i, 1); save(); render(); }
  else if (t.id === "openCart") openCart();
  else if (t.id === "closeCart") close();
  else if (t.id === "toCheckout") { step = "checkout"; render(); track("kasse"); }
  else if (t.id === "back") { if (step === "done" && order) { step = "checkout"; pickup = order.pickup; render(); fillBack(); } else { step = "cart"; render(); } }
  else if (t.id === "placeOrder") { track("bestellen"); place(); }
  else if (t.id === "copy") { const txt = $("ordTxt").textContent; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("Bestellung kopiert"), () => toast("Bitte den Text markieren und kopieren")); }
  else if (t.id === "newOrder") { cart = []; pickup = false; order = null; save(); step = "cart"; render(); close(); }
});
document.addEventListener("change", e => { if (e.target.name === "mode") { pickup = e.target.value === "pick"; render(); } });
$("ov").addEventListener("click", close);
addEventListener("keydown", e => { if (e.key === "Escape") close(); });

/* ---------- Kauf-Leiste auf dem Handy ---------- */
const buy = $("mainBuy"), bar = $("buybar");
if (buy && bar && "IntersectionObserver" in window)
  new IntersectionObserver(([en]) => bar.classList.toggle("on", !en.isIntersecting && en.boundingClientRect.top < 0)).observe(buy);

/* ---------- Start: PCs wechseln alle paar Sekunden ---------- */
const box = $("stage");
if (box) {
  const slides = [...box.querySelectorAll(".slide")];
  if (slides.length > 1) {
    const dots = document.createElement("div"); dots.className = "dots";
    dots.innerHTML = slides.map((_, i) => `<button aria-label="PC ${i + 1} zeigen" aria-current="${i ? "false" : "true"}" data-slide="${i}"></button>`).join("");
    box.appendChild(dots);
    let cur = 0, timer;
    const show = n => { cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { const on = i === cur; s.classList.toggle("on", on); on ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true"); s.tabIndex = on ? 0 : -1; });
      [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === cur)); };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => { clearInterval(timer); if (!still) timer = setInterval(() => { if (!document.hidden) show(cur + 1); }, 5000); };
    dots.addEventListener("click", e => { const b = e.target.closest("[data-slide]"); if (b) { e.preventDefault(); e.stopPropagation(); show(+b.dataset.slide); run(); } });
    box.addEventListener("mouseenter", () => clearInterval(timer)); box.addEventListener("mouseleave", run);
    run();
  }
}

render();
})();

/* Farbe aus Link vorauswählen (?farbe=Rot) */
try { const f = new URLSearchParams(location.search).get("farbe"); if (f) { const b = document.querySelector(`.swatches [data-color="${CSS.escape(f)}"]`); if (b) b.click(); } } catch (e) {}

/* Wunsch-PC-Anfrage per E-Mail */
(function () {
  const f = document.getElementById("wunschForm"); if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault(); const d = new FormData(f);
    const body = `Hallo Yves,\n\nich suche einen Gaming-PC.\n\nBudget: ${d.get("budget")}\nSpiele: ${d.get("spiele")}\nMonitor: ${d.get("monitor")}\nFarbe/Wünsche: ${d.get("wunsch") || "-"}\nLieferung: ${d.get("lieferung")}\n\nName: ${d.get("name")}\n`;
    location.href = `mailto:${OP.mail}?subject=${encodeURIComponent("Wunsch-PC Anfrage – " + d.get("budget"))}&body=${encodeURIComponent(body)}`;
  });
})();

/* ---------- Bewegung & Feedback ---------- */
(function () {
  const root = document.documentElement; root.classList.add("js");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  // Scroll-Reveal: Abschnitte blenden einmal von unten ein
  const sel = ".sec .head, .sec .h2, .pcgrid > *, .acc > *, .guides > *, .trust > div, .tiers > *, .steps li, .faq details, .local .cols > *, .related, .article h2, .checkbox, .ctabox, .wform";
  const els = [...document.querySelectorAll(sel)];
  if (!calm && "IntersectionObserver" in window) {
    els.forEach(el => { const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.style.setProperty("--d", Math.min(sib, 5) * 0.07 + "s"); el.classList.add("rv"); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach(el => io.observe(el));
  }
  // Menü wird beim Scrollen kompakter, „Nach oben“-Button
  const nav = document.querySelector("nav.top");
  if (document.getElementById("buybar")) document.body.classList.add("has-buybar");
  const tt = document.createElement("button"); tt.id = "toTop"; tt.type = "button"; tt.setAttribute("aria-label", "Nach oben"); tt.textContent = "↑";
  tt.onclick = () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); document.body.appendChild(tt);
  const onScroll = () => { const y = scrollY; if (nav) nav.classList.toggle("scrolled", y > 10); tt.classList.toggle("on", y > 900); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (calm || !fine) return;
  // Lichtkreis folgt der Maus im dunklen Startbereich
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); hero.style.setProperty("--mx", (e.clientX - r.left) + "px"); hero.style.setProperty("--my", (e.clientY - r.top) + "px"); hero.classList.add("lit"); });
    hero.addEventListener("pointerleave", () => hero.classList.remove("lit"));
  }
  // PC-Karten neigen sich leicht zur Maus
  document.querySelectorAll(".pc").forEach(c => {
    c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`; });
    c.addEventListener("pointerleave", () => { c.style.transform = ""; });
  });
})();
