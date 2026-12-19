/* OP Systems – Verhalten im Browser (Warenkorb, Galerie, Farbwahl, Filter, Start-Bühne).
   Die Daten kommen aus data.js, die Seiten aus build.mjs. */
(() => {
const OP = window.OP;
const $ = id => document.getElementById(id);
const eur = n => n.toFixed(2).replace(".", ",") + "\u00a0€";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const item = id => OP.items.find(x => x.id === id);
const pc = id => OP.pcs.find(x => x.id === id);

/* ---------- Warenkorb-Zustand ---------- */
let cart = [], step = "cart", pickup = false;
try { cart = JSON.parse(localStorage.getItem("op-cart") || "[]"); if (!Array.isArray(cart)) cart = []; } catch (e) { cart = []; }
cart = cart.filter(c => c && (item(c.id) || (pc(c.id) && pc(c.id).status === "da")));
const save = () => { try { localStorage.setItem("op-cart", JSON.stringify(cart)); } catch (e) {} };

let tt;
function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 1900); }

function addItem(id, color) {
  const p = item(id); if (!p) return;
  const v = "Farbe " + (color || OP.stockColor);
  const key = id + "|" + v, ex = cart.find(c => c.key === key);
  ex ? ex.q++ : cart.push({ key, id, name: p.name, v, price: p.price, img: p.imgs[0], q: 1 });
  save(); openCart();
}
function addPC(id) {
  const p = pc(id); if (!p || p.status !== "da") return;
  if (!cart.some(c => c.id === id)) cart.push({ key: id, id, pc: true, name: "Gaming-PC", v: p.name, price: p.price, img: p.imgs[0] || "", glow: p.glow, q: 1 });
  save(); openCart();
}

const sub = () => cart.reduce((s, c) => s + c.price * c.q, 0);
const pcCount = () => cart.filter(c => c.pc).length;
function ship() {
  if (!cart.length || pickup) return 0;
  if (pcCount()) return pcCount() * OP.shipPC;     // Zubehör reist im PC-Paket mit
  return sub() >= OP.freeFrom ? 0 : OP.ship;
}
const shipLabel = () => pickup ? "Abholung" : (ship() ? eur(ship()) : "Kostenlos");
const thumb = c => c.img ? `<img src="/img/${c.img}-600.jpg" alt="">` : `<span class="mini" style="color:${c.glow || "#2997ff"}">●</span>`;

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

function place() {
  const g = id => ($(id)?.value || "").trim();
  const f = { name: g("f-name"), mail: g("f-mail"), str: g("f-str"), plz: g("f-plz"), ort: g("f-ort"), msg: g("f-msg") };
  const miss = [];
  if (!f.name) miss.push("Name"); if (!/.+@.+\..+/.test(f.mail)) miss.push("E-Mail");
  if (!pickup) { if (!f.str) miss.push("Straße"); if (!/^\d{5}$/.test(f.plz)) miss.push("PLZ mit 5 Ziffern"); if (!f.ort) miss.push("Ort"); }
  if (pcCount() && !$("f-gw")?.checked) miss.push("Zustimmung zur Gewährleistung für gebrauchte Ware");
  if (miss.length) { $("coErr").textContent = "Es fehlt noch: " + miss.join(", ") + "."; return; }
  const d = new Date(), no = `OP-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
  const tot = sub() + ship();
  const txt = `Bestellung ${no}\n\n` + cart.map(c => `${c.q}x ${c.name}: ${c.v}, ${eur(c.price * c.q)}`).join("\n")
    + `\nVersand: ${pickup ? "Abholung in Delitzsch" : shipLabel()}\nGesamt: ${eur(tot)}\n\n`
    + (pickup ? `Abholung durch: ${f.name}` : `Lieferung an:\n${f.name}\n${f.str}\n${f.plz} ${f.ort}`)
    + `\nE-Mail: ${f.mail}` + (f.msg ? `\nNachricht: ${f.msg}` : "")
    + (pcCount() ? `\nGewährleistung: Ich stimme zu, dass sie für gebrauchte Ware 12 Monate beträgt.` : "")
    + `\n\nIch habe die AGB und die Widerrufsbelehrung gelesen.`;
  step = "done";
  $("drTitle").textContent = "Fast geschafft";
  const mailto = `mailto:${OP.mail}?subject=${encodeURIComponent("Bestellung " + no)}&body=${encodeURIComponent(txt)}`;
  const pay = OP.paypalMe ? `https://www.paypal.com/paypalme/${encodeURIComponent(OP.paypalMe)}/${tot.toFixed(2)}EUR` : "";
  $("drBody").innerHTML = `<p class="ordno">Bestellnummer <b>${no}</b></p>
    <ol class="next"><li><b>Bestellung senden.</b> Tippe auf den Button, dein E-Mail-Programm öffnet sich mit allen Angaben. Dann nur noch auf Senden.</li>
    <li><b>Bezahlen.</b> ${pay ? `Bezahle ${eur(tot)} mit PayPal und gib die Bestellnummer als Nachricht an.` : `Ich schicke dir eine PayPal-Zahlungsanforderung über ${eur(tot)} an ${esc(f.mail)}.`}</li>
    <li><b>Fertig.</b> Sobald das Geld da ist, verpacke ich deine Bestellung.</li></ol>
    <details class="copybox"><summary>E-Mail öffnet sich nicht?</summary><p class="fine">Kopiere die Bestellung und schick sie an ${esc(OP.mail)}.</p><div class="order" id="ordTxt"></div><button class="txtbtn" id="copy">Bestellung kopieren</button></details>`;
  $("ordTxt").textContent = txt;
  $("drFoot").innerHTML = `<a class="btn" href="${mailto}">Bestellung per E-Mail senden</a>`
    + (pay ? `<a class="btn quiet" href="${pay}" target="_blank" rel="noopener">Mit PayPal bezahlen</a>` : "")
    + `<button class="txtbtn" id="newOrder" style="width:100%;margin-top:6px">Gesendet, Warenkorb leeren</button>`;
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
    const m = $("gmain").querySelector("img");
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
  else if (d.inc) { cart[+d.inc].q++; save(); render(); }
  else if (d.dec) { const i = +d.dec; cart[i].q--; if (cart[i].q < 1 || cart[i].pc) cart.splice(i, 1); save(); render(); }
  else if (t.id === "openCart") openCart();
  else if (t.id === "closeCart") close();
  else if (t.id === "toCheckout") { step = "checkout"; render(); }
  else if (t.id === "back") { step = "cart"; render(); }
  else if (t.id === "placeOrder") place();
  else if (t.id === "copy") { const txt = $("ordTxt").textContent; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("Bestellung kopiert"), () => toast("Bitte den Text markieren und kopieren")); }
  else if (t.id === "newOrder") { cart = []; pickup = false; save(); step = "cart"; render(); close(); toast("Danke für deine Bestellung"); }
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
