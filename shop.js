{
/* ======================= Einstellungen ======================= */
const PAYPAL_ME = "";                 // z. B. "opsystems" für paypal.me/opsystems
const MAIL = "opsystems.pc@gmail.com";
const INSTAGRAM = "https://www.instagram.com/op_systems_/";
const FREE_FROM = 25, SHIP = 3.99;     // Zubehör: ab 25 € kostenlos, sonst 3,99 €
const SHIP_PC = 14.90;                   // Versand pro PC

/* Zubehör */
const COLORS = [
  {n:"Weiß",c:"#f4f3ef"},{n:"Schwarz",c:"#1d1d1f"},{n:"Rot",c:"#c62a2f"},{n:"Rosa",c:"#f1a9c0"},
  {n:"Beige",c:"#d8c4a2"},{n:"Braun",c:"#74503a"},{n:"Grün",c:"#3f8a4e"}
];
const P = [
  {id:"kissen-ps5", name:"Controller-Kissen PS5", price:14.90, d:"Die Mulde ist auf den PS5 DualSense abgestimmt.",
   imgs:["img/ps5.jpg","img/ps5-3.jpg","img/ps5-2.jpg","img/ps5-4.jpg","img/ps5-5.jpg"]},
  {id:"kissen-xbox", name:"Controller-Kissen Xbox", price:14.90, d:"Getestet mit dem Xbox Elite Series 2, passt auch für den normalen Xbox-Controller.",
   imgs:["img/xbox.jpg","img/xbox-2.jpg","img/xbox-3.jpg"]},
  {id:"airpods", name:"AirPods-Kissen", price:9.90, d:"Ein kleines Sofa für dein AirPods-Pro-Ladecase.",
   imgs:["img/airpods.jpg","img/airpods-4.jpg","img/airpods-2.jpg"]}
];

/* Gaming-PCs
   tier: Einsteiger | Mittelklasse | Pro
   status: da (kaufbar) | bald (im Bau) | weg (verkauft)
   imgs: ["img/pc1-vorne.jpg","img/pc1-seite.jpg"], leer lassen bis Fotos da sind
   fps: optional, nur selbst gemessene Werte, z. B. [{g:"Fortnite",v:144},{g:"CS2",v:220}] */
const PCS = [
  {id:"pc-2070-3800x", tier:"Mittelklasse", cond:"Refurbished", status:"da", price:799, glow:"#2997ff",
   name:"RTX 2070 | Ryzen 7 3800X | 16 GB",
   cpu:"AMD Ryzen 7 3800X, 8 Kerne", gpu:"MSI GeForce RTX 2070 Ventus, 8 GB", ram:"16 GB DDR4 Kingston Fury",
   ssd:"512 GB NVMe SSD", board:"ASUS Prime B550M-A WiFi II", psu:"450 W", caseTxt:"Schwarz, 3 RGB-Lüfter",
   sys:"Windows 11 installiert", extras:"WLAN und Bluetooth", imgs:[], fps:[]},
  {id:"pc-5700x", tier:"Pro", cond:"Refurbished", status:"bald", price:0, glow:"#bf5af2",
   name:"Ryzen 7 5700X | RTX 3060 Ti oder besser",
   cpu:"AMD Ryzen 7 5700X, 8 Kerne", gpu:"ab RTX 3060 Ti", ram:"16 GB DDR4",
   ssd:"NVMe SSD", board:"ASUS Prime B550M-A WiFi II", psu:"Markennetzteil", caseTxt:"Montech HS02, weiß",
   sys:"Windows 11 installiert", extras:"WLAN und Bluetooth", imgs:[], fps:[]}
];
/* =========================================================== */

const $ = id => document.getElementById(id);
const eur = n => n.toFixed(2).replace(".", ",") + "\u00a0€";
const eur0 = n => n.toLocaleString("de-DE") + "\u00a0€";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TOWER = `<svg class="tower" viewBox="0 0 120 160" fill="none" aria-hidden="true"><rect x="10" y="6" width="100" height="148" rx="10" stroke="#f5f5f7" stroke-opacity=".75" stroke-width="3"/><rect x="22" y="18" width="52" height="124" rx="5" fill="#fff" fill-opacity=".04" stroke="#f5f5f7" stroke-opacity=".22" stroke-width="2"/>${[40,80,120].map(y=>`<circle cx="92" cy="${y}" r="11" stroke="currentColor" stroke-width="3"/><circle cx="92" cy="${y}" r="3" fill="currentColor"/>`).join("")}<rect x="30" y="70" width="36" height="12" rx="3" fill="currentColor" fill-opacity=".8"/></svg>`;
const pcVis = (p, i=0) => p.imgs && p.imgs[i] ? `<img src="${p.imgs[i]}" alt="${esc(p.name)}" loading="lazy">`
  : `<div class="glow"></div>${TOWER}<span class="ph">Foto folgt</span>`;
const order = {da:0, bald:1, weg:2};
const shownPCs = () => PCS.slice().sort((a,b)=>order[a.status]-order[b.status]);

/* ---------- Warenkorb-Zustand ---------- */
let cart = [], step = "cart", pickup = false;
try { cart = JSON.parse(localStorage.getItem("op-cart") || "[]"); if(!Array.isArray(cart)) cart = []; } catch(e) { cart = []; }
cart = cart.filter(c => c && (P.some(p=>p.id===c.id) || PCS.some(p=>p.id===c.id && p.status==="da")));
const save = () => { try { localStorage.setItem("op-cart", JSON.stringify(cart)); } catch(e) {} };

/* ---------- PC-Karten ---------- */
const pcCard = p => `<article class="pc${p.status==="weg"?" sold":""}" style="--g:${p.glow}">
  <button class="vis" data-pc="${p.id}" aria-label="${esc(p.name)} ansehen">
    <span class="tags"><span>${esc(p.tier)}</span><span>${esc(p.cond)}</span>${p.status==="bald"?"<span>Im Bau</span>":""}${p.status==="weg"?"<span>Verkauft</span>":""}</span>
    ${pcVis(p)}</button>
  <div class="b"><h3>${esc(p.name)}</h3>
    <ul class="spec"><li>${esc(p.cpu)}</li><li>${esc(p.gpu)}</li><li>${esc(p.ram)}, ${esc(p.ssd)}</li></ul>
    <div class="f"><div class="price">${p.status==="da" ? eur0(p.price)+`<small>+ ${eur(SHIP_PC)} Versand oder Abholung</small>` : (p.status==="bald" ? "Bald da<small>Preis folgt</small>" : "Verkauft")}</div>
      <button class="btn small${p.status==="da"?"":" quiet"}" data-pc="${p.id}">Ansehen</button></div>
  </div></article>`;
function renderPCs(){
  document.querySelectorAll("[data-pcgrid]").forEach(g => {
    const f = g.dataset.filter || "alle", max = +g.dataset.max || 99;
    const list = shownPCs().filter(p => f==="alle" || p.tier===f).slice(0,max);
    g.innerHTML = list.length ? list.map(pcCard).join("")
      : `<p class="lead" style="grid-column:1/-1">Gerade ist kein PC in dieser Klasse fertig. Schreib mir an <a href="mailto:${MAIL}">${MAIL}</a>, dann baue ich dir einen.</p>`;
  });
}
renderPCs();

function openPC(id){
  const p = PCS.find(x=>x.id===id); if(!p) return;
  const inCart = cart.some(c=>c.id===id);
  const imgs = p.imgs || [];
  $("pcBox").style.setProperty("--g", p.glow);
  $("pcBox").innerHTML = `<div class="gal"><div class="main" id="galMain">${pcVis(p)}</div>
      ${imgs.length>1 ? `<div class="thumbs">${imgs.map((s,i)=>`<button data-gal="${i}" aria-label="Bild ${i+1}" aria-current="${i?"false":"true"}"><img src="${s}" alt=""></button>`).join("")}</div>` : ""}</div>
    <div class="in"><button class="x" data-closepc aria-label="Schließen">×</button>
      <p style="font-size:14px;color:var(--mute)">${esc(p.tier)}, ${esc(p.cond)}</p>
      <h3 id="pcTitle">${esc(p.name)}</h3>
      <dl><dt>Prozessor</dt><dd>${esc(p.cpu)}</dd><dt>Grafikkarte</dt><dd>${esc(p.gpu)}</dd><dt>Arbeitsspeicher</dt><dd>${esc(p.ram)}</dd><dt>SSD</dt><dd>${esc(p.ssd)}</dd><dt>Mainboard</dt><dd>${esc(p.board)}</dd><dt>Netzteil</dt><dd>${esc(p.psu)}</dd><dt>Gehäuse</dt><dd>${esc(p.caseTxt)}</dd><dt>System</dt><dd>${esc(p.sys)}</dd>${p.extras?`<dt>Extras</dt><dd>${esc(p.extras)}</dd>`:""}</dl>
      ${p.fps && p.fps.length ? `<div><p style="font-size:14px;color:var(--mute);margin-bottom:8px">Von mir gemessen, Full HD</p><div class="fps">${p.fps.map(f=>`<div><b>${esc(f.v)} FPS</b>${esc(f.g)}</div>`).join("")}</div></div>` : ""}
      <div class="buy">${p.status==="da"
        ? `<div class="price">${eur0(p.price)}</div><p style="font-size:14px;color:var(--mute)">Versand ${eur(SHIP_PC)}, versichert und doppelt verpackt. Abholung in Delitzsch kostenlos. Versand in 1–3 Werktagen nach Zahlungseingang. Vor dem Versand im Stresstest geprüft.</p><p style="font-size:13px;color:var(--mute)">Gebrauchte Ware: Die Gewährleistung beträgt 12 Monate.</p>
           <button class="btn" data-addpc="${p.id}" ${inCart?"disabled":""}>${inCart?"Liegt im Warenkorb":"In den Warenkorb"}</button>`
        : `<p style="color:var(--mute)">${p.status==="bald" ? `Dieser PC ist gerade im Bau. Willst du ihn reservieren? Schreib mir an <a href="mailto:${MAIL}">${MAIL}</a>.` : "Dieser PC ist schon verkauft."}</p>`}</div>
    </div>`;
  $("pcModal").classList.add("on"); $("ov").classList.add("on");
  $("pcBox").querySelector(".x").focus();
}
function closePC(){ const m=$("pcModal"); if(m) m.classList.remove("on"); if(!$("dr").classList.contains("on")) $("ov").classList.remove("on"); }

/* ---------- Zubehör ---------- */
const itemCard = p => `<article class="item">
  <button class="pics" data-item="${p.id}" aria-label="${esc(p.name)} ansehen"><img src="${p.imgs[0]}" alt="${esc(p.name)}" loading="lazy">${p.imgs[1]?`<img class="alt" src="${p.imgs[1]}" alt="" loading="lazy">`:""}<span class="more">${p.imgs.length} Fotos</span></button>
  <h3>${esc(p.name)}</h3><p>${esc(p.d)}</p>
  <div class="dots-c" aria-label="${COLORS.length} Farben">${COLORS.map(c=>`<i style="background:${c.c}"></i>`).join("")}</div>
  <div class="f"><span class="pr">${eur(p.price)}</span><button class="btn small" data-item="${p.id}">Farbe wählen</button></div></article>`;
if($("accGrid")) $("accGrid").innerHTML = P.map(itemCard).join("");

let curColor = "Weiß";
function openItem(id){
  const p = P.find(x=>x.id===id); if(!p) return;
  curColor = "Weiß";
  const box = $("pcBox"); box.style.setProperty("--g","#2997ff");
  box.innerHTML = `<div class="gal"><div class="main" id="galMain"><img src="${p.imgs[0]}" alt="${esc(p.name)}"></div>
      <div class="thumbs">${p.imgs.map((s,i)=>`<button data-gal="${i}" aria-label="Foto ${i+1}" aria-current="${i?"false":"true"}"><img src="${s}" alt=""></button>`).join("")}</div></div>
    <div class="in"><button class="x" data-closepc aria-label="Schließen">×</button>
      <h3 id="pcTitle">${esc(p.name)}</h3>
      <p style="color:var(--mute)">${esc(p.d)}</p>
      <div><p class="clabel">Farbe: <b id="cName">Weiß</b></p>
        <div class="swatches" role="radiogroup" aria-label="Farbe">${COLORS.map((c,i)=>`<button role="radio" aria-checked="${i?"false":"true"}" aria-label="${c.n}" data-color="${c.n}" style="--c:${c.c}"></button>`).join("")}</div>
        <p class="fine" id="cNote">Weiß ist auf Lager und geht sofort raus.</p></div>
      <dl><dt>Material</dt><dd>PLA, 3D-gedruckt</dd></dl>
      <div class="buy"><div class="price">${eur(p.price)}</div>
        <p style="font-size:14px;color:var(--mute)">Versand 3,99 €, ab 25 € kostenlos.</p>
        <button class="btn" data-additem="${p.id}">In den Warenkorb</button></div>
    </div>`;
  $("pcModal").classList.add("on"); $("ov").classList.add("on");
  box.querySelector(".x").focus();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-color]"); if(!b) return;
  curColor = b.dataset.color;
  b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-checked", x===b));
  $("cName").textContent = curColor;
  $("cNote").textContent = curColor==="Weiß" ? "Weiß ist auf Lager und geht sofort raus." : "Andere Farben drucke ich nach deiner Bestellung, das dauert 1–2 Tage länger.";
});

/* ---------- Warenkorb ---------- */
function add(id, color){
  const p = P.find(x=>x.id===id); if(!p) return;
  const v = "Farbe " + (color||"Weiß");
  const key = id + "|" + v, ex = cart.find(c=>c.key===key);
  ex ? ex.q++ : cart.push({key, id, name:p.name, v, price:p.price, img:p.imgs[0], q:1});
  save(); render(); toast(p.name + " liegt im Warenkorb");
}
function addPC(id){
  const p = PCS.find(x=>x.id===id); if(!p || p.status!=="da" || cart.some(c=>c.id===id)) return;
  cart.push({key:id, id, pc:true, name:"Gaming-PC", v:p.name, price:p.price, img:(p.imgs||[])[0]||"", glow:p.glow, q:1});
  save(); closePC(); openCart();
}
let tt;
function toast(t){ const el=$("toast"); el.textContent=t; el.classList.add("on"); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove("on"),1900); }

const sub = () => cart.reduce((s,c)=>s+c.price*c.q,0);
const pcCount = () => cart.filter(c=>c.pc).length;
function ship(){
  if(!cart.length || pickup) return 0;
  if(pcCount()) return pcCount() * SHIP_PC;            // Zubehör reist im PC-Paket mit
  return sub() >= FREE_FROM ? 0 : SHIP;
}
const shipLabel = () => pickup ? "Abholung" : (ship() ? eur(ship()) : "Kostenlos");
const thumb = c => c.img ? `<img src="${c.img}" alt="">` : `<span class="mini" style="color:${c.glow||"#2997ff"}">${TOWER}</span>`;

function render(){
  const n = cart.reduce((s,c)=>s+c.q,0);
  $("cartCount").textContent = n; $("cartCount").dataset.n = n;
  if(step === "done") return;
  const s = sub(), tot = s + ship();
  if(!cart.length){
    $("drTitle").textContent = "Warenkorb";
    $("drBody").innerHTML = `<div class="empty">Dein Warenkorb ist leer.<br><br><a href="pcs.html">Gaming-PCs ansehen</a></div>`;
    $("drFoot").innerHTML = ""; return;
  }
  let info;
  if(pcCount()) info = `<div class="shipinfo">PC-Versand ${eur(SHIP_PC)} pro PC, versichert. Zubehör kommt kostenlos mit ins Paket.</div>`;
  else { const left = Math.max(0, FREE_FROM - s);
    info = `<div class="shipinfo">${left>0 ? `Noch ${eur(left)} bis zum kostenlosen Versand.` : "Dein Versand ist kostenlos."}<div class="bar"><i style="width:${Math.min(100, s/FREE_FROM*100)}%"></i></div></div>`; }
  if(step === "cart"){
    $("drTitle").textContent = "Warenkorb";
    const sug = cart.some(c=>c.id==="airpods") ? (cart.some(c=>c.id.startsWith("kissen")) ? null : P[0]) : P.find(p=>p.id==="airpods");
    $("drBody").innerHTML = info + cart.map((c,i)=>`<div class="it">${thumb(c)}<div><div class="n">${esc(c.name)}</div><div class="v">${esc(c.v)}</div><div class="v">${eur(c.price)}</div></div>
      <div class="qty">${c.pc ? `<button data-dec="${i}" aria-label="${esc(c.v)} entfernen">×</button>` : `<button data-dec="${i}" aria-label="Eins weniger">−</button><span>${c.q}</span><button data-inc="${i}" aria-label="Eins mehr">+</button>`}</div></div>`).join("")
      + (sug ? `<div class="up"><img src="${sug.imgs[0]}" alt=""><div>${esc(sug.name)}<br><span style="color:var(--mute)">${eur(sug.price)}</span></div><button class="txtbtn" data-add="${sug.id}">Hinzufügen</button></div>` : "");
    $("drFoot").innerHTML = `<div class="sum"><span>Zwischensumme</span><span>${eur(s)}</span></div><div class="sum"><span>Versand</span><span>${shipLabel()}</span></div><div class="sum t"><span>Gesamt</span><span>${eur(tot)}</span></div><button class="btn" id="toCheckout">Zur Kasse</button>`;
  } else {
    $("drTitle").textContent = "Lieferung";
    const keep = id => $(id) ? $(id).value : "";
    const v = {n:keep("f-name"),m:keep("f-mail"),s:keep("f-str"),p:keep("f-plz"),o:keep("f-ort"),x:keep("f-msg")};
    $("drBody").innerHTML = `<form class="co" id="co" novalidate>
      <div class="mode" role="radiogroup" aria-label="Lieferart">
        <label><input type="radio" name="mode" value="ship" ${pickup?"":"checked"}> Versand</label>
        <label><input type="radio" name="mode" value="pick" ${pickup?"checked":""}> Abholung in Delitzsch</label></div>
      <label>Vor- und Nachname<input id="f-name" autocomplete="name" value="${esc(v.n)}"></label>
      <label>E-Mail<input id="f-mail" type="email" autocomplete="email" value="${esc(v.m)}"></label>
      ${pickup ? `<p class="fine" style="margin:0">Nach der Zahlung melde ich mich und wir machen einen Abholtermin aus.</p>` : `
      <label>Straße und Hausnummer<input id="f-str" autocomplete="street-address" value="${esc(v.s)}"></label>
      <div class="two"><label>PLZ<input id="f-plz" inputmode="numeric" autocomplete="postal-code" value="${esc(v.p)}"></label><label>Ort<input id="f-ort" autocomplete="address-level2" value="${esc(v.o)}"></label></div>`}
      <label>Nachricht, optional<textarea id="f-msg" rows="2">${esc(v.x)}</textarea></label>
      <p class="err" id="coErr" role="alert"></p></form>`;
    $("drFoot").innerHTML = `<div class="sum"><span>Versand</span><span>${shipLabel()}</span></div><div class="sum t"><span>Gesamt</span><span>${eur(tot)}</span></div><p class="legal-hint">Es gelten die <a href="rechtliches.html#agb" target="_blank">AGB</a>. Hinweise zu deinem <a href="rechtliches.html#widerruf" target="_blank">Widerrufsrecht</a> und zum <a href="rechtliches.html#datenschutz" target="_blank">Datenschutz</a>.</p><button class="btn" id="placeOrder">Zahlungspflichtig bestellen</button><button class="txtbtn" id="back" style="width:100%;margin-top:6px">Zurück zum Warenkorb</button>`;
  }
}

function orderText(f, tot){
  return "Bestellung bei OP Systems\n" + cart.map(c=>`${c.q}x ${c.name}: ${c.v}, ${eur(c.price*c.q)}`).join("\n")
    + `\nVersand: ${pickup ? "Abholung in Delitzsch" : shipLabel()}\nGesamt: ${eur(tot)}\n\n`
    + (pickup ? `Abholung durch: ${f.name}` : `Lieferung an:\n${f.name}\n${f.str}\n${f.plz} ${f.ort}`)
    + `\nE-Mail: ${f.mail}` + (f.msg ? `\nNachricht: ${f.msg}` : "");
}
function place(){
  const g = id => ($(id)?.value || "").trim();
  const f = {name:g("f-name"), mail:g("f-mail"), str:g("f-str"), plz:g("f-plz"), ort:g("f-ort"), msg:g("f-msg")};
  const miss = [];
  if(!f.name) miss.push("Name"); if(!/.+@.+\..+/.test(f.mail)) miss.push("E-Mail");
  if(!pickup){ if(!f.str) miss.push("Straße"); if(!/^\d{5}$/.test(f.plz)) miss.push("PLZ mit 5 Ziffern"); if(!f.ort) miss.push("Ort"); }
  if(miss.length){ $("coErr").textContent = "Es fehlt noch: " + miss.join(", ") + "."; return; }
  const tot = sub() + ship(), txt = orderText(f, tot);
  step = "done";
  $("drTitle").textContent = "Fast geschafft";
  const pay = PAYPAL_ME ? `https://www.paypal.com/paypalme/${encodeURIComponent(PAYPAL_ME)}/${tot.toFixed(2)}EUR` : "";
  $("drBody").innerHTML = `<p>Kopiere deine Bestellung und bezahle ${eur(tot)} mit PayPal. Füge die Bestellung dort als Nachricht ein, damit ich weiß, was ich wohin schicke.</p>
    <div class="order" id="ordTxt"></div><p class="fine">Du kannst sie auch an ${esc(MAIL)} schicken.</p>`;
  $("ordTxt").textContent = txt;
  $("drFoot").innerHTML = `<button class="btn quiet" id="copy">Bestellung kopieren</button>`
    + (pay ? `<a class="btn" href="${pay}" target="_blank" rel="noopener">Mit PayPal bezahlen</a>` : `<p class="fine">Der PayPal-Link wird gerade eingerichtet. Schick die Bestellung bitte per E-Mail.</p>`)
    + `<button class="txtbtn" id="newOrder" style="width:100%;margin-top:6px">Fertig, Warenkorb leeren</button>`;
}

const openCart = () => { $("dr").classList.add("on"); $("ov").classList.add("on"); render(); $("closeCart").focus(); };
const close = () => { $("dr").classList.remove("on"); closePC(); $("ov").classList.remove("on"); };

document.addEventListener("click", e => {
  const t = e.target.closest("button,a"); if(!t) return;
  const d = t.dataset;
  if(d.add) add(d.add);
  else if(d.pc) openPC(d.pc);
  else if(d.item) openItem(d.item);
  else if(d.additem){ add(d.additem, curColor); closePC(); }
  else if(d.addpc) addPC(d.addpc);
  else if(t.hasAttribute("data-closepc")) closePC();
  else if(d.f){ document.querySelectorAll("[data-pcgrid]").forEach(g=>g.dataset.filter=d.f); document.querySelectorAll(".seg [data-f]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.f===d.f)); renderPCs(); if(!t.closest(".seg")) $("pcs")?.scrollIntoView({behavior:"smooth"}); }
  else if(d.inc){ cart[+d.inc].q++; save(); render(); }
  else if(d.dec){ const i=+d.dec; cart[i].q--; if(cart[i].q<1 || cart[i].pc) cart.splice(i,1); save(); render(); }
  else if(t.id==="openCart") openCart();
  else if(t.id==="closeCart") close();
  else if(t.id==="toCheckout"){ step="checkout"; render(); }
  else if(t.id==="back"){ step="cart"; render(); }
  else if(t.id==="placeOrder") place();
  else if(t.id==="copy"){ const txt=$("ordTxt").textContent; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(()=>toast("Bestellung kopiert"), ()=>toast("Bitte den Text markieren und kopieren")); }
  else if(t.id==="newOrder"){ cart=[]; pickup=false; save(); step="cart"; render(); close(); toast("Danke für deine Bestellung"); }
});
/* Galerie im PC-Fenster */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-gal]"); if(!b) return;
  const img = b.querySelector("img").getAttribute("src");
  $("galMain").querySelector("img")?.setAttribute("src", img);
  b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current", x===b));
});
document.addEventListener("change", e => { if(e.target.name==="mode"){ pickup = e.target.value==="pick"; render(); } });
$("ov").addEventListener("click", close);
addEventListener("keydown", e => { if(e.key==="Escape") close(); });
document.querySelectorAll("[data-mail]").forEach(el => { el.textContent = MAIL; if(el.tagName==="A") el.href = "mailto:"+MAIL; });
document.querySelectorAll("[data-insta]").forEach(el => el.href = INSTAGRAM);
document.querySelectorAll("[data-yr]").forEach(el => el.textContent = new Date().getFullYear());
document.querySelectorAll("[data-shippc]").forEach(el => el.textContent = eur(SHIP_PC));
document.querySelectorAll("[data-count]").forEach(el => el.textContent = PCS.filter(p=>p.status==="da").length);

/* ---------- Start: PCs wechseln alle paar Sekunden ---------- */
(function stage(){
  const box = $("stage"); if(!box) return;
  const items = shownPCs().filter(p=>p.status!=="weg").slice(0,4);
  box.insertAdjacentHTML("beforeend", items.map((p,i)=>`<a class="slide${i?"":" on"}" href="pcs.html#pc=${encodeURIComponent(p.id)}" style="--g:${p.glow}" ${i?'aria-hidden="true" tabindex="-1"':""}>
    ${p.imgs && p.imgs[0] ? `<img src="${p.imgs[0]}" alt="${esc(p.name)}">` : `<div class="glow"></div>${TOWER}<span class="ph">Foto folgt</span>`}
    <div class="cap"><b>${esc(p.name)}</b><span>${p.status==="da" ? eur0(p.price) : "Bald da"}</span></div></a>`).join(""));
  const slides = [...box.querySelectorAll(".slide")];
  if(slides.length < 2) return;
  const dots = document.createElement("div"); dots.className = "dots";
  dots.innerHTML = slides.map((_,i)=>`<button aria-label="PC ${i+1} zeigen" aria-current="${i?"false":"true"}" data-slide="${i}"></button>`).join("");
  box.appendChild(dots);
  let cur = 0, timer;
  const show = n => { cur = (n+slides.length)%slides.length;
    slides.forEach((s,i)=>{ const on=i===cur; s.classList.toggle("on", on); on ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden","true"); s.tabIndex = on?0:-1; });
    [...dots.children].forEach((d,i)=>d.setAttribute("aria-current", i===cur)); };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const run = () => { clearInterval(timer); if(!still) timer = setInterval(()=>{ if(!document.hidden) show(cur+1); }, 5000); };
  dots.addEventListener("click", e => { const b=e.target.closest("[data-slide]"); if(b){ e.preventDefault(); show(+b.dataset.slide); run(); } });
  box.addEventListener("mouseenter", ()=>clearInterval(timer)); box.addEventListener("mouseleave", run);
  run();
})();

const hp = location.hash.match(/^#pc=(.+)/); if(hp) openPC(decodeURIComponent(hp[1]));
render();
}
