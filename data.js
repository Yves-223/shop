/* OP Systems – alle Shop-Daten an einer Stelle.
   Nach Änderungen: node build.mjs ausführen (erzeugt alle Seiten neu). */
window.OP = {
  site: "https://opsystems.eu",
  paypalClientId: "BAARKVFGhA96_kGiyVhGUeqIAh_I_MU8hb53uaf4c6O0efBeuOmIJ-I3gpwLjLtdL8rZdapmyjPLMmZ6Wg",               // Live-Client-ID von developer.paypal.com (leer = Bestellung per E-Mail)
  paypalMe: "",                       // nur Notlösung, falls der PayPal-Button nicht lädt
  mail: "opsystems.pc@gmail.com",
  instagram: "https://www.instagram.com/op_systems_/",
  tiktok: "https://www.tiktok.com/@opsystems_",
  freeFrom: 25, ship: 3.99,           // Zubehör: ab 25 € kostenlos, sonst 3,99 €
  shipPC: 14.90,                      // Versand pro PC

  colors: [
    {n:"Weiß", c:"#f4f3ef"}, {n:"Schwarz", c:"#1d1d1f"}, {n:"Rot", c:"#c62a2f"}, {n:"Rosa", c:"#f1a9c0"},
    {n:"Beige", c:"#d8c4a2"}, {n:"Braun", c:"#74503a"}, {n:"Grün", c:"#3f8a4e"}
  ],
  stockColor: "Weiß",                 // diese Farbe liegt fertig auf Lager

  /* Zubehör */
  items: [
    {id:"kissen-ps5", slug:"ps5-controller-halterung", name:"Controller-Kissen PS5", price:14.90,
     seo:"PS5 Controller-Halterung im Kissen-Look",
     meta:"Controller-Halterung für den PS5 DualSense im Kissen-Look, 3D-gedruckt in Delitzsch. 7 Farben, 14,90 €, Versand ab 25 € kostenlos.",
     d:"Die Mulde ist auf den PS5 DualSense abgestimmt.",
     long:["Dein DualSense liegt hier wie auf einem echten Kissen. Die Halterung sieht aus wie weicher Stoff, ist aber fester Kunststoff aus dem 3D-Drucker. Die Mulde in der Mitte hält den Controller sicher.",
           "Auf dem Schreibtisch, neben dem Fernseher oder im Regal: Dein Controller hat einen festen Platz und liegt nicht mehr irgendwo herum."],
     bullets:["Für den PS5 DualSense Controller","PLA, 3D-gedruckt in Delitzsch","In 7 Farben erhältlich","Lieferumfang: nur das Kissen, ohne Controller"],
     imgs:["ps5","ps5-3","ps5-2","ps5-4","ps5-5"]},
    {id:"kissen-xbox", slug:"xbox-controller-halterung", name:"Controller-Kissen Xbox", price:14.90,
     seo:"Xbox Controller-Halterung im Kissen-Look",
     meta:"Controller-Halterung für Xbox im Kissen-Look, getestet mit dem Xbox Elite Series 2. 3D-gedruckt in Delitzsch, 7 Farben, 14,90 €.",
     d:"Getestet mit dem Xbox Elite Series 2.",
     long:["Die Halterung für deinen Xbox-Controller sieht aus wie ein zerknautschtes Kissen und ist fester Kunststoff aus dem 3D-Drucker. Getestet habe ich sie mit dem Xbox Elite Controller Series 2 ohne Paddles.",
           "So hat dein Controller einen festen Platz im Setup und wird zum Hingucker auf dem Schreibtisch."],
     bullets:["Getestet mit dem Xbox Elite Series 2 (ohne Paddles)","PLA, 3D-gedruckt in Delitzsch","In 7 Farben erhältlich","Lieferumfang: nur das Kissen, ohne Controller"],
     imgs:["xbox","xbox-2","xbox-3"]},
    {id:"airpods", slug:"airpods-staender", name:"AirPods-Kissen", price:9.90,
     seo:"AirPods Pro Ständer im Kissen-Look",
     meta:"Ständer für das AirPods-Pro-Ladecase im Kissen-Look, 3D-gedruckt in Delitzsch. 7 Farben, 9,90 €, Versand ab 25 € kostenlos.",
     d:"Ein kleines Sofa für dein AirPods-Pro-Ladecase.",
     long:["Dein AirPods-Ladecase bekommt ein eigenes kleines Sofa. Der Ständer sieht weich aus, ist aber fester Kunststoff aus dem 3D-Drucker, und das Case liegt sicher in der Mulde.",
           "Klein genug für jeden Nachttisch und jeden Schreibtisch, und ein schönes Geschenk für alle mit AirPods."],
     bullets:["Für das Ladecase der AirPods Pro","PLA, 3D-gedruckt in Delitzsch","In 7 Farben erhältlich","Lieferumfang: nur das Kissen, ohne AirPods"],
     imgs:["airpods","airpods-4","airpods-2"]}
  ],

  /* Gaming-PCs
     tier: Einsteiger | Mittelklasse | Pro
     status: da (kaufbar) | bald (im Bau) | weg (verkauft)
     imgs: Bildnamen aus /img ohne .jpg, z. B. ["pc1","pc1-seite"]; leer lassen bis Fotos da sind
     fps: nur selbst gemessene Werte, z. B. [{g:"Fortnite",v:144}] */
  pcs: [
    {id:"pc-2070-3800x", slug:"rtx-2070-ryzen-7-3800x", tier:"Mittelklasse", cond:"Refurbished", status:"da", price:799, glow:"#2997ff",
     name:"RTX 2070 | Ryzen 7 3800X | 16 GB",
     cpu:"AMD Ryzen 7 3800X, 8 Kerne", gpu:"MSI GeForce RTX 2070 Ventus, 8 GB", ram:"16 GB DDR4 Kingston Fury",
     ssd:"512 GB NVMe SSD", board:"ASUS Prime B550M-A WiFi II", psu:"450 W", caseTxt:"Schwarz, 3 RGB-Lüfter",
     sys:"Windows 11 installiert", extras:"WLAN und Bluetooth", imgs:[], fps:[]},
    {id:"pc-5700x", slug:"ryzen-7-5700x-rtx-3060-ti", tier:"Pro", cond:"Refurbished", status:"bald", price:0, glow:"#bf5af2",
     name:"Ryzen 7 5700X | RTX 3060 Ti oder besser",
     cpu:"AMD Ryzen 7 5700X, 8 Kerne", gpu:"ab RTX 3060 Ti", ram:"16 GB DDR4",
     ssd:"NVMe SSD", board:"ASUS Prime B550M-A WiFi II", psu:"Markennetzteil", caseTxt:"Montech HS02, weiß",
     sys:"Windows 11 installiert", extras:"WLAN und Bluetooth", imgs:[], fps:[]}
  ]
};
